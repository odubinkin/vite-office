/** @fileoverview Verifies semantic Writer actions, grouping, cursor restoration, lifecycle, limits, and payload scaling. */

import { SwInsertFlags } from "../../../inc/IDocumentContentOperations";
import { describe, expect, it } from "vitest";
import { encodeWriterDocument } from "../../../browser/filter/xml/writer-document-codec";
import { createDocument } from "../../../../sfx2/source/doc/objsh";
import { createWriterDocument } from "../doc/doc";
import { createWriterListItemSet, projectWriterParagraphList } from "../doc/list";
import { SwPaM, SwPosition } from "../crsr/pam";
import type { SwTextNode } from "../txtnode/ndtxt";
import { projectWriterCharacterAttributes } from "../txtnode/txatbase";
import { copyWriterTextRangeRuns, projectWriterTextRuns } from "../txtnode/ndtxt";
import { createWriterTextFragment, type WriterTextRun } from "../../filter/basflt/writer-transfer";
import { SwDocShell } from "../../uibase/app/docsh";
import { SwWrtShell } from "../../uibase/wrtsh/wrtsh1";
import { SwUndoDelete, SwUndoJoinParagraphs } from "./undel";
import { SwUndoFormatColl } from "./unfmco";
import { SfxListUndoAction } from "../../../../svl/source/undo/undo";
import { SwUndoInsert, SwUndoReplace } from "./unins";
import {
  SwUndoAttr,
  SwUndoMoveLeftMargin,
  SwUndoParagraphFormat,
  SwUndoParagraphItem,
} from "./unattr";
import { SwUndoInsNum, SwUndoNumUpDown } from "./unnum";
import { SwUndoSplitNode } from "./unspnd";
import {
  textUndoRewriter,
  GetUndoTextNode,
  type SwUndoCursorState,
  type SwUndoRedoContext,
} from "./undobj";
import { UndoManager } from "./docundo";
import {
  handleTestInput,
  fixtureMergeParagraphWithNext,
  fixtureMergeParagraphWithPrevious,
  fixtureReplaceRange,
  setTestCursor,
  fixtureSplitParagraph,
  toggleTestFormat,
  setTestSelection,
} from "../../../../test/wrtsh-test-helpers";

/** Creates a clean document/session fixture with optional plain text. @param text - Initial first-paragraph text. @returns Document, document shell, and Writer shell. */
function createSession(text = "") {
  const document = createWriterDocument();
  const documentState = createDocument({
    id: "undo-document",
    suiteId: "writer",
    title: "Undo document",
  });
  if (text.length > 0) document.paragraphs[0]?.InsertText(text, 0);
  const docShell = new SwDocShell(document, documentState, {
    kind: "primary",
    name: documentState.title,
    storageKey: documentState.id,
  });
  return { docShell, document, shell: new SwWrtShell(docShell) };
}

/** Creates one formatted text fragment. @param text - Visible text. @param bold - Bold state. @param italic - Italic state. @param underline - Underline state. @returns Writer run. */
function run(text: string, bold = false, italic = false, underline = false): WriterTextRun {
  return { attributes: { bold, italic, underline }, text };
}

/** Converts boundary runs into the native text/hint payload retained by undo. @param node - Owning text node. @param runs - Boundary runs. @returns Native fragment. */
function fragment(node: SwTextNode, runs: readonly WriterTextRun[]) {
  return createWriterTextFragment(node, runs);
}

/** Creates a collapsed action cursor state. @param paragraphId - Stable node identity. @param offset - Content offset. @returns Complete Writer cursor state. */
function cursorState(paragraph: SwTextNode, offset = 0): SwUndoCursorState {
  return {
    activeParagraph: paragraph,
    pendingCharacterItems: paragraph.GetCharacterItemsAt(Math.min(offset, paragraph.Len())),
    point: { node: paragraph, offset },
  };
}

describe("Writer action-based undo" /** Groups Stage 3 Writer action acceptance coverage. @returns Nothing. */, function defineWriterUndoTests(): void {
  it("records same-text fragment formatting as one attribute action", /** Text and bookmark positions stay stable through formatting-only replacement history. @returns Nothing. */ () => {
    const { docShell, document, shell } = createSession("abc"),
      node = document.paragraphs[0] as SwTextNode;
    document.GetIDocumentMarkAccess().MakeMark(node, 2, "inside");
    try {
      expect(
        fixtureReplaceRange(shell, { paragraphId: "p-1", start: 0, end: 3 }, [run("abc", true)]),
      ).toBe(true);
      expect(docShell.GetUndoManager().GetUndoAction()).toBeInstanceOf(SwUndoAttr);
      expect(projectWriterTextRuns(node)).toEqual([run("abc", true)]);
      expect(shell.Undo()).toBe(true);
      expect(projectWriterTextRuns(node)).toEqual([run("abc")]);
      expect(shell.Redo()).toBe(true);
      expect(projectWriterTextRuns(node)).toEqual([run("abc", true)]);
      expect(
        document.GetIDocumentMarkAccess().FindMark("inside")?.GetMarkPos().GetContentIndex(),
      ).toBe(2);
    } finally {
      shell.Close();
      docShell.Close();
    }
  });
  it("owns removed text and paragraphs in Writer history and releases them with discarded actions" /** Verifies native action-owned deletion text and undo-node replacement/join retention across stack disposal. @returns Nothing. */, function ownsUndoNodes(): void {
    const { docShell, document, shell } = createSession("abcd");
    const manager = docShell.GetUndoManager();
    expect(manager).toBeInstanceOf(UndoManager);
    const undoNodes = manager.GetUndoNodes();
    setTestCursor(shell, "p-1", 4);
    handleTestInput(shell, "deleteContentBackward", null);
    handleTestInput(shell, "deleteContentBackward", null);
    expect(manager.GetUndoActionCount()).toBe(1);
    expect(undoNodes.Count()).toBe(0);
    expect(shell.Undo()).toBe(true);
    expect(document.paragraphs[0]?.GetText()).toBe("abcd");
    expect(undoNodes.Count()).toBe(0);
    shell.Insert("X");
    expect(undoNodes.Count()).toBe(0);
    expect(manager.GetRedoActionCount()).toBe(0);
    fixtureReplaceRange(shell, { paragraphId: "p-1", start: 0, end: 1 }, [run("Y")]);
    expect(undoNodes.Count()).toBe(0);
    manager.Clear();
    expect(undoNodes.Count()).toBe(0);

    fixtureSplitParagraph(shell, "p-1", 2);
    expect(fixtureMergeParagraphWithNext(shell, "p-1")).toBe(true);
    expect(undoNodes.Count()).toBe(1);
    expect(shell.Undo()).toBe(true);
    expect(undoNodes.Count()).toBe(1);
    manager.Clear();
    expect(undoNodes.Count()).toBe(0);
  });

  it("uses Writer command grouping while keeping the Sfx action stack" /** Checks Writer group policy and explicit compound commands. @returns Nothing. */, function groupsWriterCommands(): void {
    const { docShell, document, shell } = createSession();
    const manager = docShell.GetUndoManager();
    manager.DoGroupUndo(false);
    expect(manager.DoesGroupUndo()).toBe(false);
    shell.Insert("a");
    shell.Insert("b");
    expect(manager.GetUndoActionCount()).toBe(2);
    manager.DoGroupUndo(true);
    manager.StartUndo("Typing");
    shell.Insert("c");
    shell.Insert("d");
    expect(manager.EndUndo()).toBe(1);
    expect(manager.GetUndoActionCount()).toBe(3);
    expect(shell.Undo()).toBe(true);
    expect(document.paragraphs[0]?.GetText()).toBe("ab");
    expect(shell.Redo()).toBe(true);
    expect(document.paragraphs[0]?.GetText()).toBe("abcd");
  });

  it("rejects foreign undo contexts and mismatched retained node types" /** Checks document and undo-node ownership boundaries. @returns Nothing. */, function validatesWriterUndoOwnership(): void {
    const { document } = createSession("a");
    const manager = document.GetUndoManager();
    const paragraph = document.paragraphs[0] as SwTextNode;
    const nodes = manager.GetUndoNodes();
    const textId = nodes.RetainText(fragment(paragraph, [run("a")]));
    const nodeId = nodes.RetainNode(paragraph);
    expect(nodes.GetText(textId).text).toBe("a");
    expect(nodes.GetNode(nodeId)).toBe(paragraph);
    expect(
      /** Runs the focused test callback. @returns Operation result. */ () => nodes.GetText(nodeId),
    ).toThrow("Missing Writer undo text");
    expect(
      /** Runs the focused test callback. @returns Operation result. */ () => nodes.GetNode(textId),
    ).toThrow("Missing Writer undo node");
    nodes.Release(textId);
    nodes.Release(nodeId);
    expect(
      /** Runs the focused test callback. @returns Operation result. */ () => nodes.GetText(textId),
    ).toThrow("Missing Writer undo text");
    expect(
      /** Runs the focused test callback. @returns Operation result. */ () => nodes.GetNode(nodeId),
    ).toThrow("Missing Writer undo node");
    const foreign = createWriterDocument();
    const context: SwUndoRedoContext = {
      GetDoc: /** Runs the focused test callback. @returns Operation result. */ () => foreign,
      RestoreCursor: /** Runs the focused test callback. @returns Operation result. */ () =>
        undefined,
    };
    expect(
      /** Runs the focused test callback. @returns Operation result. */ () => manager.Undo(context),
    ).toThrow("another document");
    expect(
      /** Runs the focused test callback. @returns Operation result. */ () => manager.Redo(context),
    ).toThrow("another document");
  });

  it("formats Writer history fragments" /** Checks resource wording and shortening. @returns Nothing. */, () => {
    expect(textUndoRewriter("abcdefghijklmnopqrstuvwxyz").Apply("$1")).toBe("“abcdefgh...tuvwxyz”");
    expect(textUndoRewriter("a\t\tb").Apply("$1")).toBe("“a”2 tabs“b”");
    expect(textUndoRewriter("\u0007x\u0008\u0001").Apply("$1")).toBe("“x”field");
    expect(textUndoRewriter("\n").Apply("$1")).toBe("One line break");
  });

  it("groups compatible typing, separates delimiter and cursor boundaries, and truncates redo" /** Verifies SwUndoInsert::CanGrouping behavior and branch replacement. @returns Nothing. */, function groupsTyping(): void {
    const { docShell, document, shell } = createSession();
    handleTestInput(shell, "insertText", "a");
    expect(docShell.GetUndoManager().GetUndoAction()?.GetComment()).toBe("Typing: “a”");
    handleTestInput(shell, "insertText", "b");
    expect(docShell.GetUndoManager().GetUndoAction()?.GetComment()).toBe("Typing: “ab”");
    expect(docShell.GetUndoManager().GetUndoActionCount()).toBe(1);
    expect(docShell.GetUndoManager().GetUndoAction()).toBeInstanceOf(SwUndoInsert);
    expect(document.paragraphs[0]?.GetText()).toBe("ab");
    handleTestInput(shell, "insertText", " ");
    expect(docShell.GetUndoManager().GetUndoActionCount()).toBe(2);
    expect(shell.Undo()).toBe(true);
    expect(document.paragraphs[0]?.GetText()).toBe("ab");
    expect(shell.Undo()).toBe(true);
    expect(document.paragraphs[0]?.GetText()).toBe("");
    expect(shell.Redo()).toBe(true);
    expect(document.paragraphs[0]?.GetText()).toBe("ab");
    setTestCursor(shell, "p-1", 2);
    handleTestInput(shell, "insertText", "x");
    expect(docShell.GetUndoManager().GetUndoActionCount()).toBe(2);
    expect(docShell.GetUndoManager().GetRedoActionCount()).toBe(0);
    expect(shell.Redo()).toBe(false);
  });

  it("groups backward and forward deletion separately while restoring formatted content" /** Verifies SwUndoDelete grouping direction and retained hints. @returns Nothing. */, function groupsDeletion(): void {
    const backward = createSession();
    fixtureReplaceRange(backward.shell, { paragraphId: "p-1", start: 0, end: 0 }, [
      run("ab", true),
      run("cd", false, true),
    ]);
    backward.docShell.GetUndoManager().Clear();
    setTestCursor(backward.shell, "p-1", 4);
    handleTestInput(backward.shell, "deleteContentBackward", null);
    handleTestInput(backward.shell, "deleteContentBackward", null);
    expect(backward.docShell.GetUndoManager().GetUndoActionCount()).toBe(1);
    expect(backward.docShell.GetUndoManager().GetUndoAction()).toBeInstanceOf(SwUndoDelete);
    expect(backward.docShell.GetUndoManager().GetUndoAction()?.GetComment()).toBe("Delete “cd”");
    backward.shell.Undo();
    expect(projectWriterTextRuns(backward.document.paragraphs[0])).toEqual([
      run("ab", true),
      run("cd", false, true),
    ]);

    const forward = createSession("abcd");
    setTestCursor(forward.shell, "p-1", 0);
    handleTestInput(forward.shell, "deleteContentForward", null);
    handleTestInput(forward.shell, "deleteContentForward", null);
    expect(forward.docShell.GetUndoManager().GetUndoActionCount()).toBe(1);
    forward.shell.Undo();
    expect(forward.document.paragraphs[0]?.GetText()).toBe("abcd");

    const delimiter = createSession("a ");
    setTestCursor(delimiter.shell, "p-1", 2);
    handleTestInput(delimiter.shell, "deleteContentBackward", null);
    expect(delimiter.docShell.GetUndoManager().GetUndoAction()).toBeInstanceOf(SwUndoDelete);
  });

  it("keeps composition outside typing groups and rejects whole-paragraph DOM fallback" /** Verifies explicit input grouping and canonical-operation ownership. @returns Nothing. */, function separatesInputKinds(): void {
    const { docShell, document, shell } = createSession();
    shell.StartComposition();
    shell.UpdateComposition("あい");
    shell.EndComposition();
    expect(docShell.GetUndoManager().GetUndoActionCount()).toBe(1);
    expect(handleTestInput(shell, "insertTranspose", "AX")).toBe(false);
    expect(document.paragraphs[0]?.GetText()).toBe("あい");
    shell.Undo();
    expect(document.paragraphs[0]?.GetText()).toBe("");
  });

  it("undoes paste and cut as range actions with exact direct formatting" /** Verifies compound replacement semantics without document snapshots. @returns Nothing. */, function replacesRanges(): void {
    const { docShell, document, shell } = createSession("hello");
    fixtureReplaceRange(shell, { paragraphId: "p-1", start: 1, end: 4 }, [run("EY", true)]);
    expect(docShell.GetUndoManager().GetUndoAction()).toBeInstanceOf(SfxListUndoAction);
    expect(projectWriterTextRuns(document.paragraphs[0])).toEqual([
      run("h"),
      run("EY", true),
      run("o"),
    ]);
    shell.Undo();
    expect(projectWriterTextRuns(document.paragraphs[0])).toEqual([run("hello")]);
    shell.Redo();
    fixtureReplaceRange(shell, { paragraphId: "p-1", start: 1, end: 3 }, []);
    expect(document.paragraphs[0]?.GetText()).toBe("ho");
    shell.Undo();
    expect(projectWriterTextRuns(document.paragraphs[0])).toEqual([
      run("h"),
      run("EY", true),
      run("o"),
    ]);
    expect(
      fixtureReplaceRange(shell, { paragraphId: "p-1", start: 1, end: 3 }, [run("EY", true)]),
    ).toBe(false);
  });

  it("restores split and join structure, node formatting, and caret" /** Verifies SwUndoSplitNode and SwUndoJoinParagraphs structural payloads. @returns Nothing. */, function restoresParagraphStructure(): void {
    const { docShell, document, shell } = createSession("abcd");
    const nextId = fixtureSplitParagraph(shell, "p-1", 2);
    expect(docShell.GetUndoManager().GetUndoAction()).toBeInstanceOf(SwUndoSplitNode);
    expect(
      document.paragraphs.map(
        /** Returns visible paragraph text. @param paragraph - Writer paragraph. @returns Its text. */
        (paragraph) => paragraph.GetText(),
      ),
    ).toEqual(["ab", "cd"]);
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(document.paragraphs[1]);
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(0);
    shell.Undo();
    expect(
      document.paragraphs.map(
        /** Returns visible paragraph text. @param paragraph - Writer paragraph. @returns Its text. */
        (paragraph) => paragraph.GetText(),
      ),
    ).toEqual(["abcd"]);
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(document.paragraphs[0]);
    shell.Redo();
    setTestCursor(shell, nextId, 2);
    shell.SetParagraphStyle("heading-1");
    shell.SetParagraphListKind("numbered");
    toggleTestFormat(shell, "italic", { paragraphId: nextId, start: 0, end: 2 });
    const trailingSnapshot = encodeWriterDocument(document).textNodes[1];
    fixtureMergeParagraphWithPrevious(shell, nextId);
    expect(docShell.GetUndoManager().GetUndoAction()).toBeInstanceOf(SwUndoJoinParagraphs);
    expect(document.paragraphs).toHaveLength(1);
    shell.Undo();
    // Native list activation already writes this heading collection's unique direct level 0.
    expect(trailingSnapshot?.autoAttributes).toContainEqual({ value: 0, which: 87 });
    expect(encodeWriterDocument(document).textNodes[1]).toEqual(trailingSnapshot);
    shell.Redo();
    expect(
      document.paragraphs.map(
        /** Returns visible paragraph text. @param paragraph - Writer paragraph. @returns Its text. */
        (paragraph) => paragraph.GetText(),
      ),
    ).toEqual(["abcd"]);
  });

  it("restores character hints, selection direction, pending attributes, paragraph items, styles, and numbering" /** Verifies formatting actions retain semantic item/hint and cursor payloads. @returns Nothing. */, function restoresFormattingAndCursor(): void {
    const { docShell, document, shell } = createSession("abcd");
    const paragraph = document.paragraphs[0] as NonNullable<(typeof document.paragraphs)[number]>;
    shell.GetCursor().Assign(new SwPosition(paragraph, 1), new SwPosition(paragraph, 3));
    toggleTestFormat(shell, "bold", { paragraphId: "p-1", start: 1, end: 3 });
    expect(docShell.GetUndoManager().GetUndoAction()).toBeInstanceOf(SwUndoAttr);
    expect(projectWriterTextRuns(paragraph)).toEqual([run("a"), run("bc", true), run("d")]);
    shell.Undo();
    expect(projectWriterTextRuns(paragraph)).toEqual([run("abcd")]);
    expect(shell.GetCursor().HasMark()).toBe(true);
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(1);
    expect(shell.GetCursor().GetMark().GetContentIndex()).toBe(3);
    expect(projectWriterCharacterAttributes(shell.GetPendingCharacterItems()).bold).toBe(false);
    shell.Redo();
    expect(shell.GetCursor().HasMark()).toBe(true);
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(1);
    expect(shell.GetCursor().GetMark().GetContentIndex()).toBe(3);
    expect(projectWriterCharacterAttributes(shell.GetPendingCharacterItems()).bold).toBe(true);

    shell.SetParagraphAlignment("center");
    expect(docShell.GetUndoManager().GetUndoAction()).toBeInstanceOf(SwUndoParagraphItem);
    shell.SetParagraphStyle("heading-1");
    expect(docShell.GetUndoManager().GetUndoAction()).toBeInstanceOf(SfxListUndoAction);
    const outline = document.GetOutlineNumRule();
    expect(paragraph.GetNumRule()).toBe(outline);
    const list = document.GetDocumentListsManager().CreateAutomaticNumRule("numbered");
    expect(shell.SetCurNumRule(list, false, "", true)).toBe(true);
    expect(docShell.GetUndoManager().GetUndoAction()).toBeInstanceOf(SfxListUndoAction);
    expect(shell.ChangeParagraphListLevel("demote")).toBe(true);
    expect(docShell.GetUndoManager().GetUndoAction()).toBeInstanceOf(SwUndoNumUpDown);
    expect(paragraph.GetParagraphAlignment()).toBe("left");
    expect(paragraph.GetParagraphStyle()).toBe("heading-1");
    expect(projectWriterParagraphList(paragraph)).toMatchObject({ kind: "numbered", level: 1 });
    shell.Undo();
    expect(projectWriterParagraphList(paragraph).level).toBe(0);
    shell.Undo();
    expect(paragraph.GetNumRule()).toBe(outline);
    shell.Undo();
    expect(paragraph.GetParagraphStyle()).toBe("default");
    expect(paragraph.GetParagraphAlignment()).toBe("center");
    shell.Undo();
    expect(paragraph.GetParagraphAlignment()).toBe("left");
  });

  it("preserves lifecycle generations and the moved save mark across action navigation" /** Verifies document lifecycle ownership after removing historical snapshots. @returns A fulfilled assertion promise. */, async function preservesSaveMark(): Promise<void> {
    const { docShell, shell } = createSession();
    handleTestInput(shell, "insertText", "a");
    await docShell.Save(
      /** Confirms the generation accepted by the test primary medium. @returns Matching storage evidence. */ async () => ({
        generation: docShell.GetDocumentState().contentGeneration,
      }),
    );
    handleTestInput(shell, "insertText", "b");
    expect(docShell.GetDocumentState()).toMatchObject({
      contentGeneration: 2,
      isModified: true,
    });
    shell.Undo();
    expect(docShell.GetDocumentState()).toMatchObject({
      contentGeneration: 3,
      isModified: false,
    });
    shell.Redo();
    expect(docShell.GetDocumentState()).toMatchObject({
      contentGeneration: 4,
      isModified: true,
    });
  });

  it("restores the save mark across page and hyperlink actions" /** Checks Writer history position and modified state for unlike actions around a primary save. @returns A fulfilled assertion promise. */, async function restoresMixedActionSaveMark(): Promise<void> {
    const { docShell, document, shell } = createSession("abc");
    shell.SetParagraphAlignment("center");
    await docShell.Save(
      /** Runs the focused test callback. @returns Operation result. */ async () => ({
        generation: docShell.GetDocumentState().contentGeneration,
      }),
    );
    const beforePage = document.GetPageDesc().GetValue();
    const afterPage = { ...beforePage, leftMargin: beforePage.leftMargin + 120 };
    expect(shell.SetPageDescriptor(afterPage)).toBe(true);
    setTestSelection(shell, {
      mark: { offset: 0, paragraphId: "p-1" },
      point: { offset: 3, paragraphId: "p-1" },
    });
    expect(shell.SetHyperlink({ url: "https://example.test" })).toBe(true);
    expect(docShell.IsModified()).toBe(true);
    expect(shell.Undo()).toBe(true);
    expect(shell.Undo()).toBe(true);
    expect(document.GetPageDesc().GetValue()).toEqual(beforePage);
    expect(docShell.IsModified()).toBe(false);
    expect(shell.Redo()).toBe(true);
    expect(shell.Redo()).toBe(true);
    expect(document.GetPageDesc().GetValue()).toEqual(afterPage);
    expect(docShell.IsModified()).toBe(true);
  });

  it("keeps bounded history state valid after old actions are discarded" /** Verifies the current document is never rolled back merely because history reaches its limit. @returns Nothing. */, function boundsWriterHistory(): void {
    const { docShell, document, shell } = createSession();
    docShell.GetUndoManager().SetMaxUndoActionCount(2);
    shell.Insert("a");
    docShell.GetUndoManager().BreakUndoGrouping();
    shell.Insert("b");
    docShell.GetUndoManager().BreakUndoGrouping();
    shell.Insert("c");
    expect(docShell.GetUndoManager().GetUndoActionCount()).toBe(2);
    shell.Undo();
    shell.Undo();
    expect(document.paragraphs[0]?.GetText()).toBe("a");
    expect(shell.Undo()).toBe(false);
  });

  it("stores constant insert payload and never clones or snapshots the interactive document" /** Verifies representative-size insertion cost depends on the edit, not retained SwDoc size. @returns Nothing. */, function avoidsFullDocumentSnapshots(): void {
    const small = createSession("x");
    const large = createSession("x".repeat(20_000));
    for (let index = 2; index <= 200; index += 1)
      large.document.nodes.MakeTextNode("y".repeat(200));
    const smallStart = performance.now();
    small.shell.Insert("a");
    const smallLatency = performance.now() - smallStart;
    setTestCursor(large.shell, "p-1", 20_000);
    const largeStart = performance.now();
    large.shell.Insert("a");
    const largeLatency = performance.now() - largeStart;
    const smallUndoStart = performance.now();
    small.shell.Undo();
    const smallUndoLatency = performance.now() - smallUndoStart;
    const largeUndoStart = performance.now();
    large.shell.Undo();
    const largeUndoLatency = performance.now() - largeUndoStart;
    const smallRedoStart = performance.now();
    small.shell.Redo();
    const smallRedoLatency = performance.now() - smallRedoStart;
    const largeRedoStart = performance.now();
    large.shell.Redo();
    const largeRedoLatency = performance.now() - largeRedoStart;
    expect(large.docShell.GetUndoManager().GetHistoryPayloadSize()).toBe(
      small.docShell.GetUndoManager().GetHistoryPayloadSize(),
    );
    expect({
      largeLatency,
      largeRedoLatency,
      largeUndoLatency,
      smallLatency,
      smallRedoLatency,
      smallUndoLatency,
    }).toEqual({
      largeLatency: expect.any(Number),
      largeRedoLatency: expect.any(Number),
      largeUndoLatency: expect.any(Number),
      smallLatency: expect.any(Number),
      smallRedoLatency: expect.any(Number),
      smallUndoLatency: expect.any(Number),
    });
    expect(Math.max(largeLatency, largeRedoLatency, largeUndoLatency)).toBeLessThan(250);
  });

  it("rejects invalid action targets and preserves disabled command no-ops" /** Covers bounded shell validation and command-state branches. @returns Nothing. */, function rejectsInvalidActions(): void {
    const { docShell, shell } = createSession("abc");
    expect(
      /** Replaces content in an absent paragraph. @returns Invalid transition that never returns. */
      () => fixtureReplaceRange(shell, { paragraphId: "missing", start: 0, end: 0 }, []),
    ).toThrow("Unknown test paragraph");
    expect(
      /** Replaces content through an invalid range. @returns Invalid transition that never returns. */
      () => fixtureReplaceRange(shell, { paragraphId: "p-1", start: -1, end: 0 }, []),
    ).toThrow("outside the paragraph");
    expect(
      /** Splits an absent paragraph. @returns Invalid transition that never returns. */
      () => fixtureSplitParagraph(shell, "missing", 0),
    ).toThrow("Unknown test paragraph");
    expect(
      /** Splits beyond paragraph content. @returns Invalid transition that never returns. */
      () => fixtureSplitParagraph(shell, "p-1", 4),
    ).toThrow("outside its node");
    expect(fixtureMergeParagraphWithPrevious(shell, "p-1")).toBe(false);
    expect(fixtureMergeParagraphWithNext(shell, "p-1")).toBe(false);
    expect(shell.SetParagraphAlignment("left")).toBe(false);
    expect(shell.SetParagraphStyle("default")).toBe(true);
    expect(shell.SetParagraphListKind("none")).toBe(false);
    expect(shell.ChangeParagraphListLevel("promote")).toBe(false);
    expect(docShell.GetUndoManager().GetUndoActionCount()).toBe(1);
  });

  it("reports bounded action payloads and rejects empty or incompatible grouped actions" /** Covers retained-payload contracts and SwUndo grouping guards directly. @returns Nothing. */, function validatesActionPayloads(): void {
    const document = createWriterDocument();
    const target = document.paragraphs[0] as SwTextNode;
    const trailing = document.nodes.MakeTextNode();
    const state = cursorState(target);
    const insert = new SwUndoInsert(
      target,
      0,
      fragment(target, [run("a")]),
      "word",
      state,
      cursorState(target, 1),
      SwInsertFlags.DEFAULT,
    );
    const deletion = new SwUndoDelete(
      target,
      0,
      fragment(target, [run("a")]).text,
      "delete",
      "word",
      cursorState(target, 1),
      state,
    );
    const replacementRange = new SwPaM(new SwPosition(target, 0), new SwPosition(target, 0));
    const replacement = new SwUndoReplace(replacementRange, "B", false);
    expect(replacement.GetComment()).toBe("Replace “” → “B”");
    replacementRange.Dispose();
    const attr = new SwUndoAttr(
      target,
      0,
      fragment(target, [run("a")]),
      fragment(target, [run("a", true)]),
      state,
      state,
    );
    const paragraph = new SwUndoParagraphFormat(target, "left", "center", state, state);
    const marginRange = new SwPaM(new SwPosition(target, 0));
    const margin = new SwUndoMoveLeftMargin(marginRange, true, true, state);
    marginRange.Dispose();
    const styleRange = new SwPaM(new SwPosition(target, 0));
    const style = new SwUndoFormatColl(
      styleRange,
      document.GetTextFormatColl("heading-1"),
      state,
      state,
    );
    styleRange.Dispose();
    const numbering = new SwUndoInsNum(
      target,
      createWriterListItemSet(target, { kind: "none", level: 0 }),
      createWriterListItemSet(target, { kind: "numbered", level: 0 }),
      state,
      state,
    );
    const split = new SwUndoSplitNode(target, 1, state, state);
    const undoContext: SwUndoRedoContext = {
      GetDoc: /** Returns the active graph. @returns Test document. */ () => document,
      RestoreCursor: /** Ignores cursor restoration. @returns Nothing. */ () => undefined,
    };
    expect(
      /** Undoes before the first redo. @returns Invalid transition. */ () =>
        split.UndoWithContext(undoContext),
    ).toThrow("requires the adjacent continuation");
    const generatedSplit = new SwUndoSplitNode(target, 0, state, state);
    generatedSplit.RedoWithContext(undoContext);
    generatedSplit.UndoWithContext(undoContext);
    const joined = new SwUndoJoinParagraphs(target, 1, trailing, state, state);
    expect(insert.GetComment()).toBe("Typing: “a”");
    expect([
      insert.GetPayloadSize(),
      deletion.GetPayloadSize(),
      replacement.GetPayloadSize(),
      attr.GetPayloadSize(),
      paragraph.GetPayloadSize(),
      margin.GetPayloadSize(),
      style.GetPayloadSize(),
      numbering.GetPayloadSize(),
      split.GetPayloadSize(),
      joined.GetPayloadSize(),
    ]).toEqual([1, 1, 1, 6, 2, 0, 3, 6, 1, expect.any(Number)]);
    expect(insert.Merge(deletion)).toBe(false);
    expect(
      deletion.Merge(
        new SwUndoDelete(
          target,
          2,
          fragment(target, [run("b")]).text,
          "delete",
          "word",
          state,
          state,
        ),
      ),
    ).toBe(false);
    expect(
      deletion.Merge(
        new SwUndoDelete(
          target,
          0,
          fragment(target, [run(" ")]).text,
          "backspace",
          "delimiter",
          state,
          state,
        ),
      ),
    ).toBe(false);
    expect(
      /** Constructs an insertion without domain payload. @returns Invalid construction that never returns. */
      () =>
        new SwUndoInsert(
          target,
          0,
          fragment(target, []),
          undefined,
          state,
          state,
          SwInsertFlags.DEFAULT,
        ),
    ).toThrow("non-empty text");
    expect(
      /** Constructs a deletion without domain payload. @returns Invalid construction that never returns. */
      () =>
        new SwUndoDelete(target, 0, fragment(target, []).text, "delete", undefined, state, state),
    ).toThrow("non-empty text");
  });

  it("validates undo helper targets, shell formatting ranges, list commands, and cursor fallbacks" /** Covers defensive action and Writer-shell command branches. @returns Nothing. */, function validatesUndoBoundaries(): void {
    const { docShell, document, shell } = createSession("abc");
    expect(
      /** Resolves an absent action target. @returns Invalid lookup that never returns. */
      () => GetUndoTextNode(document, createWriterDocument().paragraphs[0] as never),
    ).toThrow("another document");
    const paragraph = document.paragraphs[0];
    if (paragraph === undefined) throw new Error("Expected the initial Writer paragraph.");
    expect(
      /** Copies an invalid action range. @returns Invalid range operation that never returns. */
      () => copyWriterTextRangeRuns(paragraph, -1, 0),
    ).toThrow("outside the text node");
    expect(
      /** Formats an absent paragraph. @returns Invalid lookup that never returns. */
      () => toggleTestFormat(shell, "bold", { paragraphId: "missing", start: 0, end: 0 }),
    ).toThrow("Unknown test paragraph");
    expect(
      /** Formats an invalid paragraph range. @returns Invalid range operation that never returns. */
      () => toggleTestFormat(shell, "bold", { paragraphId: "p-1", start: -1, end: 1 }),
    ).toThrow("outside the paragraph");
    // An explicit empty mark stores a typing hint without changing the surrounding text.
    expect(toggleTestFormat(shell, "bold", { paragraphId: "p-1", start: 1, end: 1 })).toBe(true);
    expect(projectWriterTextRuns(paragraph)).toEqual([run("abc")]);
    expect(projectWriterCharacterAttributes(shell.GetPendingCharacterItems()).bold).toBe(true);
    expect(shell.Undo()).toBe(true);
    expect(projectWriterCharacterAttributes(shell.GetPendingCharacterItems()).bold).toBe(false);
    expect(projectWriterTextRuns(paragraph)).toEqual([run("abc")]);
    expect(
      /** Passes a runtime-invalid list kind through the public command boundary. @returns Invalid command that never returns. */
      () => shell.SetParagraphListKind("invalid" as never),
    ).toThrow("Unsupported Writer paragraph list kind");
    expect(
      /** Passes a runtime-invalid list level command through the public command boundary. @returns Invalid command that never returns. */
      () => shell.ChangeParagraphListLevel("invalid" as never),
    ).toThrow("Unsupported Writer list-level command");
    shell.SetParagraphListKind("numbered");
    expect(shell.ChangeParagraphListLevel("promote")).toBe(false);
    while (shell.ChangeParagraphListLevel("demote")) continue;
    expect(projectWriterParagraphList(document.paragraphs[0] as SwTextNode).level).toBe(9);

    const context = (shell as unknown as { undoContext: SwUndoRedoContext }).undoContext;
    const foreign = createWriterDocument().paragraphs[0] as SwTextNode;
    expect(
      /** Resolves a missing private action endpoint. @returns Invalid state. */ () =>
        (
          shell as unknown as {
            CreateCollapsedCursorState: (
              paragraph: SwTextNode,
              offset: number,
            ) => SwUndoCursorState;
          }
        ).CreateCollapsedCursorState(foreign, 0),
    ).toThrow("Writer cursor node is foreign");
    docShell.ApplyUndoAction(
      new SwUndoParagraphFormat(
        paragraph,
        "left",
        "right",
        cursorState(paragraph),
        cursorState(foreign, 0),
      ),
      context,
    );
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(document.paragraphs[0]);
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(0);
  });
});
