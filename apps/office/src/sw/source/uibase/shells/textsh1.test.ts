/** @fileoverview Exercises Writer text-shell commands through generated slots. */
/* eslint-disable @typescript-eslint/no-non-null-assertion -- Local test fixtures keep setup and assertions concise. */

import { describe, expect, it, vi } from "vitest";

import { createDocument } from "../../../../sfx2/source/doc/objsh";
import { createRequestArguments, SfxRequest } from "../../../../sfx2/source/control/request";
import { projectWriterCharacterAttributes } from "../../core/txtnode/txatbase";
import { createWriterDocument } from "../../core/doc/doc";
import { SwPaM, SwPosition } from "../../core/crsr/pam";
import { SvxLineSpacingItem } from "../../../../editeng/inc/lspcitem";
import { SvxBreak, SvxLineSpaceRule } from "../../../../editeng/inc/svxenum";
import { SfxInt16Item } from "../../../../svl/source/items/intitem";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { Size } from "../../../../tools/inc/gen";
import { Graphic } from "../../../../vcl/source/gdi/graph";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { aFrameFormatSetRange } from "../../core/bastyp/init";
import {
  RES_BREAK,
  RES_PAGEDESC,
  RES_PARATR_LIST_ID,
  RES_PARATR_LIST_RESTARTVALUE,
  RES_PARATR_NUMRULE,
} from "../../../inc/hintids";
import { SwFormatPageDesc } from "../../core/attr/fmtpdsc";
import { SwNumRuleItem } from "../../core/para/paratr";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { SwDocShell } from "../app/docsh";
import { WriterDialogController } from "../dialog/writer-dialog-controller";
import { SwWrtShell } from "../wrtsh/wrtsh1";
import type { WriterParagraphFormatValue } from "./textsh1";

/** Runs the createFixture test helper. @returns Test callback result. */ function createFixture() {
  const dialogs = new WriterDialogController();
  const shell = new SwWrtShell(
    new SwDocShell(
      createWriterDocument(),
      createDocument({ id: "text-shell", suiteId: "writer", title: "Text shell" }),
    ),
    dialogs,
  );
  /** Runs the run test helper. @param commandUrl - Test input. @param value - Test input. @returns Test callback result. */ function run(
    commandUrl: string,
    value?: unknown,
  ) {
    const slot = shell.GetCommandShell().GetInterface().GetSlot(commandUrl)!;
    const resolved = shell.GetCommandShell().ResolveSlot(slot.slotId)!;
    return resolved.execute(
      new SfxRequest(slot.slotId, createRequestArguments(slot.slotId, value)),
    );
  }
  /** Runs the runValue test helper. @param commandUrl - Test input. @param value - Test input. @returns Test callback result. */ function runValue(
    commandUrl: string,
    value?: unknown,
  ) {
    const result = run(commandUrl, value);
    if (result.status !== "executed") throw new Error(`${commandUrl} was not executable`);
    return result.value;
  }
  return { dialogs, run, runValue, shell };
}

describe("Writer text-shell commands", /** Groups Writer text-shell commands. @returns Test callback result. */ () => {
  for (const format of ["bold", "italic", "underline"] as const)
    it(`uses one ${format} request across mixed paragraph ranges`, /** Preserves the original endpoints, outside text and unrelated direct formatting. @returns Nothing. */ () => {
      const { shell, runValue } = createFixture();
      const first = shell.GetActiveParagraph();
      first.SetText("Xone");
      const last = shell.GetDoc().GetNodes().MakeTextNode("twoY");
      first.ToggleTextRangeFormat(1, 4, format);
      const other = format === "italic" ? "bold" : "italic";
      last.ToggleTextRangeFormat(0, 2, other);
      shell.SetPaM(new SwPosition(first, 1), new SwPosition(last, 3));
      const history = shell.GetDocShell().GetUndoManager();
      const before = history.GetUndoActionCount();
      const text = shell.GetTextShell();
      expect(text.GetCharacterFormatState(format)).toBe("mixed");
      runValue(WRITER_COMMAND_IDS[format]);
      expect(first.GetTextRangeFormatState(1, 4, format)).toBe("on");
      expect(last.GetTextRangeFormatState(0, 3, format)).toBe("on");
      expect(first.GetTextRangeFormatState(0, 1, format)).toBe("off");
      expect(last.GetTextRangeFormatState(3, 4, format)).toBe("off");
      expect(text.GetCharacterFormatState(format)).toBe("on");
      expect(history.GetUndoActionCount()).toBe(before + 1);
      expect(shell.Undo()).toBe(true);
      expect(text.GetCharacterFormatState(format)).toBe("mixed");
      expect(first.GetTextRangeFormatState(1, 4, format)).toBe("on");
      expect(last.GetTextRangeFormatState(0, 3, format)).toBe("off");
      expect(shell.Redo()).toBe(true);
      expect(text.GetCharacterFormatState(format)).toBe("on");
      runValue(WRITER_COMMAND_IDS[format]);
      expect(text.GetCharacterFormatState(format)).toBe("off");
      expect(last.GetTextRangeFormatState(0, 2, other)).toBe("on");
      expect(shell.GetCursor().GetPoint().GetNode()).toBe(first);
      expect(shell.GetCursor().GetMark().GetNode()).toBe(last);
    });
  for (const [text, start, point, end, link] of [
    ["one two three", 4, 5, 7, false],
    ["a привет!", 2, 6, 8, false],
    ["one two three", 0, 5, 7, true],
    ["hello", 0, 2, 5, false],
  ] as const)
    it(`formats ${text} at ${point} with link=${link} without selecting it`, /** Checks the unmarked InsertItemSet path and reversible native cursor state. @returns Nothing. */ () => {
      const { runValue, shell } = createFixture();
      shell.Insert(text);
      const node = shell.GetActiveParagraph();
      if (link) node.SetHyperlink(start, end, { url: "https://example.test/" });
      shell.SetPaM(new SwPosition(node, point));
      const history = shell.GetDocShell().GetUndoManager();
      const count = history.GetUndoActionCount();
      runValue(WRITER_COMMAND_IDS.bold);
      expect(node.GetTextRangeFormatState(start, end, "bold")).toBe("on");
      if (start) expect(node.GetTextRangeFormatState(0, start, "bold")).toBe("off");
      if (end < text.length)
        expect(node.GetTextRangeFormatState(end, text.length, "bold")).toBe("off");
      expect(history.GetUndoActionCount()).toBe(count + 1);
      expect(shell.GetCursor().HasMark()).toBe(false);
      expect(shell.Undo()).toBe(true);
      expect(node.GetTextRangeFormatState(start, end, "bold")).toBe("off");
      expect(shell.Redo()).toBe(true);
      expect(node.GetTextRangeFormatState(start, end, "bold")).toBe("on");
      expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(point);
      expect(shell.GetCursor().HasMark()).toBe(false);
      runValue(WRITER_COMMAND_IDS.bold);
      expect(node.GetTextRangeFormatState(start, end, "bold")).toBe("off");
    });
  it("formats only the current word with font and color requests", /** Checks that each request preserves prior properties and has one independent undo action. @returns Nothing. */ () => {
    const { shell } = createFixture();
    shell.Insert("one two three");
    const node = shell.GetActiveParagraph();
    shell.SetPaM(new SwPosition(node, 5));
    /** Reads native formatting at a point. @param offset - Position within a word. @returns Character values. */
    function attributes(offset: number) {
      const items = node.GetCharacterItemsAt(offset);
      try {
        return projectWriterCharacterAttributes(items);
      } finally {
        items.Dispose();
      }
    }
    const before = attributes(5);
    expect(shell.SetFontFamily("Liberation Mono")).toBe(true);
    expect(shell.SetFontSize(19)).toBe(true);
    expect(shell.SetCharacterColor("color", "#123456")).toBe(true);
    expect(shell.SetCharacterColor("highlight", "#654321")).toBe(true);
    expect(attributes(6)).toMatchObject({
      fontFamily: "Liberation Mono",
      fontSizeTwips: 380,
      color: "#123456",
      highlight: "#654321",
    });
    expect(attributes(2)).toEqual(before);
    expect(attributes(10)).toEqual(before);
    for (let step = 0; step < 4; step++) expect(shell.Undo()).toBe(true);
    expect(attributes(5)).toEqual(before);
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(5);
  });

  for (const point of [0, 3, 4, 7])
    it(`keeps formatting pending at word boundary ${point}`, /** Checks strict interior bounds. @returns Nothing. */ () => {
      const { runValue, shell } = createFixture();
      shell.Insert("one two");
      const node = shell.GetActiveParagraph();
      shell.SetPaM(new SwPosition(node, point));
      const history = shell.GetDocShell().GetUndoManager();
      const count = history.GetUndoActionCount();
      runValue(WRITER_COMMAND_IDS.italic);
      expect(history.GetUndoActionCount()).toBe(count);
      expect(node.GetTextRangeFormatState(0, 7, "italic")).toBe("off");
      shell.Insert("X");
      expect(node.GetTextRangeFormatState(point, point + 1, "italic")).toBe("on");
    });
  it("undoes and redoes a toolbar page break before an inline graphic in an already broken paragraph", /** Checks one native history entry for the split, existing break and original image anchor. @returns Nothing. */ () => {
    const { runValue, shell } = createFixture();
    const doc = shell.GetDoc();
    const first = shell.GetActiveParagraph();
    first.SetText("First");
    const original = doc.GetNodes().MakeTextNode("Following image");
    const pageBreak = new SfxInt16Item(RES_BREAK, SvxBreak.PageBefore);
    const where = new SwPosition(original, original.Len());
    const beforeBreak = new SwPosition(original, 0);
    const graphicSelection = new SwPaM(where);
    const frameItems = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
    try {
      original.SetAttr(pageBreak);
      frameItems.Put(new SwFormatAnchor(RndStdIds.FLY_AS_CHAR), true);
      const graphic = doc
        .GetDocumentContentOperationsManager()
        .InsertGraphic(
          graphicSelection,
          new Graphic(new Uint8Array([1]), "image/png", new Size(600, 600)),
          frameItems,
        );
      const table = doc.GetNodes().MakeTableNode("After image", { width: 3600 }, original);
      table.AddColumnWidth(3600);
      doc.GetNodes().AppendTableRow(table, 1);
      const before = [...doc.paragraphs];
      const text = original.GetText();
      shell.SetPaM(beforeBreak);
      const undo = doc.GetUndoManager();
      const undoCount = undo.GetUndoActionCount();
      expect(runValue(WRITER_COMMAND_IDS.insertPageBreak)).toBe(true);
      expect(doc.paragraphs).toHaveLength(before.length + 1);
      expect(graphic.GetAnchor().GetAnchorNode()).toBe(shell.GetActiveParagraph());
      expect(graphic.GetAnchor().GetAnchorContentOffset()).toBe("Following image".length);
      expect(undo.GetUndoActionCount()).toBe(undoCount + 1);
      expect(shell.Undo()).toBe(true);
      expect(doc.paragraphs).toEqual(before);
      expect(original.GetText()).toBe(text);
      expect((original.GetAttr(RES_BREAK) as SfxInt16Item).GetValue()).toBe(SvxBreak.PageBefore);
      expect(graphic.GetAnchor().GetAnchorNode()).toBe(original);
      expect(shell.Redo()).toBe(true);
      expect(doc.paragraphs).toHaveLength(before.length + 1);
      expect((shell.GetActiveParagraph().GetAttr(RES_BREAK) as SfxInt16Item).GetValue()).toBe(
        SvxBreak.PageBefore,
      );
      expect(graphic.GetAnchor().GetAnchorNode()).toBe(shell.GetActiveParagraph());
      expect(graphic.GetAnchor().GetAnchorContentOffset()).toBe("Following image".length);
    } finally {
      frameItems.Dispose();
      graphicSelection.Dispose();
      beforeBreak.Dispose();
      where.Dispose();
      pageBreak.Dispose();
    }
  });

  it("clears the direct rule of an empty list item when inserting a page break", /** Exercises native ClearLineNumAttrs and its DelNumRules redo path. @returns Nothing. */ () => {
    const { runValue, shell } = createFixture();
    const doc = shell.GetDoc();
    shell.Insert("Continue here");
    const first = shell.GetActiveParagraph();
    const direct = doc.EnsureNumRule("Break list", "numbered");
    first.SetNumRule(direct.GetName());
    first.SetListId(direct.GetDefaultListId());
    first.SetListRestart(true);
    first.SetAttrListRestartValue(4);
    const originalList = first.GetListId();
    shell.SetPaM(new SwPosition(first, 0));
    expect(first.GetListLabel()).toBe("4.");

    expect(runValue(WRITER_COMMAND_IDS.insertPageBreak)).toBe(true);
    expect(first.GetText()).toBe("");
    expect(first.GetListLabel()).toBeUndefined();
    expect(first.GetpSwAttrSet()?.GetItemIfSet(RES_PARATR_NUMRULE, false)?.QueryValue()).toBe("");
    expect(first.GetpSwAttrSet()?.GetItemIfSet(RES_PARATR_LIST_ID, false)).toBeDefined();
    expect(first.GetpSwAttrSet()?.GetItemIfSet(RES_PARATR_LIST_RESTARTVALUE, false)).toBeDefined();
    const trailing = shell.GetActiveParagraph();
    expect(trailing.GetListId()).toBe(originalList);
    expect(trailing.GetListLabel()).toBe("1.");
    expect(shell.Undo()).toBe(true);
    expect(first.GetText()).toBe("Continue here");
    expect(first.GetListLabel()).toBe("4.");
    expect(shell.Redo()).toBe(true);
    expect(first.GetListLabel()).toBeUndefined();
    expect(first.GetpSwAttrSet()?.GetItemIfSet(RES_PARATR_LIST_ID, false)).toBeUndefined();
    expect(
      first.GetpSwAttrSet()?.GetItemIfSet(RES_PARATR_LIST_RESTARTVALUE, false),
    ).toBeUndefined();
    expect(shell.GetActiveParagraph()).toBe(trailing);
    expect(trailing.GetListId()).toBe(originalList);
    shell.GetDocShell().Close();
  });

  it("keeps numbering inherited from a paragraph style across the page break", /** Checks ClearLineNumAttrs requires a direct rule. @returns Nothing. */ () => {
    const { runValue, shell } = createFixture();
    const first = shell.GetActiveParagraph();
    const doc = shell.GetDoc();
    const rule = doc.EnsureNumRule("Style list", "numbered");
    const style = doc.MakeTextFormatColl("Break list style");
    style.SetFormatAttr(new SwNumRuleItem(rule.GetName()));
    first.ChgFormatColl(style);
    expect(first.IsNumbered()).toBe(true);
    expect(runValue(WRITER_COMMAND_IDS.insertPageBreak)).toBe(true);
    expect(first.IsNumbered()).toBe(true);
    expect(first.GetpSwAttrSet()?.GetItemIfSet(RES_PARATR_NUMRULE, false)).toBeUndefined();
    shell.GetDocShell().Close();
  });

  it("applies a named page descriptor to the next paragraph and restores it on redo", /** Covers the page-break portion of native testPageDescCreate with optional restart. @returns Nothing. */ () => {
    const { runValue, shell } = createFixture();
    const doc = shell.GetDoc();
    const style = doc.MakePageDesc("Further pages");
    shell.Insert("First page");
    expect(
      runValue(WRITER_COMMAND_IDS.insertBreak, {
        breakKind: "page",
        pageStyleName: style.GetName(),
        pageNumber: 9,
      }),
    ).toBe(true);
    const trailing = shell.GetActiveParagraph();
    expect(trailing.GetAttr(RES_PAGEDESC).equals(new SwFormatPageDesc(style.GetName(), 9))).toBe(
      true,
    );
    expect(trailing.GetpSwAttrSet()?.GetItemIfSet(RES_BREAK, false)).toBeUndefined();
    expect(shell.Undo()).toBe(true);
    expect(doc.paragraphs).toHaveLength(1);
    expect(shell.Redo()).toBe(true);
    expect(shell.GetActiveParagraph()).toBe(trailing);
    expect((trailing.GetAttr(RES_PAGEDESC) as SwFormatPageDesc).GetNumOffset()).toBe(9);
    shell.GetDocShell().Close();
  });

  it("places a manual page break at the table frame without splitting the cell paragraph", /** Exercises native RES_PAGEDESC and RES_BREAK table ownership. @returns Nothing. */ () => {
    const { runValue, shell } = createFixture();
    const doc = shell.GetDoc();
    const table = doc
      .GetNodes()
      .MakeTableNode("Break table", { width: 3600 }, shell.GetActiveParagraph());
    table.AddColumnWidth(3600);
    doc.GetNodes().AppendTableRow(table, 1);
    const cell = table.GetTabLines()[0]!.GetTabBoxes()[0]!.GetParagraphs()[0]!;
    cell.SetText("Keep the cell");
    shell.SetPaM(new SwPosition(cell, 4));
    const style = doc.MakePageDesc("Table page");
    expect(
      runValue(WRITER_COMMAND_IDS.insertBreak, {
        breakKind: "page",
        pageStyleName: style.GetName(),
        pageNumber: 12,
      }),
    ).toBe(true);
    const attributes = table.GetFrameFormat();
    expect(
      attributes.GetAttrSet().Get(RES_PAGEDESC).equals(new SwFormatPageDesc(style.GetName(), 12)),
    ).toBe(true);
    expect(cell.GetpSwAttrSet()?.GetItemIfSet(RES_PAGEDESC, false)).toBeUndefined();
    expect(cell.GetText()).toBe("Keep the cell");
    expect(shell.Undo()).toBe(true);
    expect(table.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_PAGEDESC, false)).toBeUndefined();
    expect(runValue(WRITER_COMMAND_IDS.insertPageBreak)).toBe(true);
    expect(table.GetFrameFormat().GetAttrSet().Get(RES_BREAK).QueryValue()).toBe(
      SvxBreak.PageBefore,
    );
    expect(cell.GetpSwAttrSet()?.GetItemIfSet(RES_BREAK, false)).toBeUndefined();
    shell.GetDocShell().Close();
  });

  it("inserts ordinary line breaks through both Insert Break slots", /** Exercises plain native line breaks, selection deletion and history in one paragraph. @returns Completion. */ async () => {
    const { dialogs, runValue, shell } = createFixture();
    shell.Insert("one two three");
    const paragraph = shell.GetActiveParagraph();
    const point = new SwPosition(paragraph, 3);
    const mark = new SwPosition(paragraph, 8);
    try {
      shell.SetPaM(point, mark);
      expect(runValue(WRITER_COMMAND_IDS.insertLineBreak)).toBe(true);
      expect(shell.GetDoc().paragraphs).toEqual([paragraph]);
      expect(paragraph.GetText()).toBe("one\nthree");
      expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(4);
      expect(shell.Undo()).toBe(true);
      expect(paragraph.GetText()).toBe("onethree");
      expect(shell.Undo()).toBe(true);
      expect(paragraph.GetText()).toBe("one two three");
      expect(shell.Redo()).toBe(true);
      expect(shell.Redo()).toBe(true);
      expect(paragraph.GetText()).toBe("one\nthree");
      const pending = runValue(WRITER_COMMAND_IDS.insertBreak) as Promise<boolean>;
      expect(dialogs.Complete(dialogs.GetSnapshot()!.id, { breakKind: "line" })).toBe(true);
      expect(await pending).toBe(true);
      expect(shell.GetDoc().paragraphs).toEqual([paragraph]);
      expect(paragraph.GetText()).toBe("one\n\nthree");
    } finally {
      point.Dispose();
      mark.Dispose();
      shell.GetDocShell().Close();
    }
  });

  it("creates, navigates, renames and removes bookmarks and inserts a hard break through Writer slots", /** Checks the generated bookmark and break commands against canonical positions. @returns Completion. */ async () => {
    const { dialogs, runValue, shell } = createFixture();
    shell.Insert("AlphaBeta");
    const paragraph = shell.GetActiveParagraph();
    shell.SetPaM(new SwPosition(paragraph, 5));
    const create = runValue(WRITER_COMMAND_IDS.insertBookmark) as Promise<boolean>;
    expect(dialogs.GetSnapshot()?.request.kind).toBe("bookmark");
    expect(dialogs.Complete(dialogs.GetSnapshot()!.id, { action: "create", name: "Middle" })).toBe(
      true,
    );
    expect(await create).toBe(true);
    const marks = shell.GetDoc().GetIDocumentMarkAccess();
    expect(marks.FindMark("Middle")?.GetMarkPos().GetContentIndex()).toBe(5);
    shell.SetPaM(new SwPosition(paragraph, 0));
    for (let visit = 0; visit < 2; ++visit) {
      expect(
        runValue(WRITER_COMMAND_IDS.insertBookmark, {
          bookmark: { action: "navigate", name: "Middle" },
        }),
      ).toBe(true);
      expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(5);
    }
    expect(
      runValue(WRITER_COMMAND_IDS.insertBookmark, {
        bookmark: { action: "rename", name: "Middle", newName: "Renamed" },
      }),
    ).toBe(true);
    expect(marks.FindMark("Renamed")?.GetMarkPos().GetContentIndex()).toBe(5);
    expect(
      runValue(WRITER_COMMAND_IDS.insertBookmark, {
        bookmark: { action: "remove", name: "Renamed" },
      }),
    ).toBe(true);
    expect(marks.GetBookmarks()).toHaveLength(0);
    expect(
      runValue(WRITER_COMMAND_IDS.insertBookmark, {
        bookmark: { action: "navigate", name: "missing" },
      }),
    ).toBe(false);
    const cancelledBookmark = runValue(WRITER_COMMAND_IDS.insertBookmark) as Promise<boolean>;
    expect(dialogs.Cancel(dialogs.GetSnapshot()!.id)).toBe(true);
    expect(await cancelledBookmark).toBe(false);
    const directBreak = runValue(WRITER_COMMAND_IDS.insertBreak, { breakKind: "page" });
    expect(directBreak).toBe(true);
    const breakRequest = runValue(WRITER_COMMAND_IDS.insertBreak) as Promise<boolean>;
    expect(dialogs.GetSnapshot()?.request.kind).toBe("insert-break");
    expect(dialogs.Cancel(dialogs.GetSnapshot()!.id)).toBe(true);
    expect(await breakRequest).toBe(false);
    shell.SetPaM(new SwPosition(shell.GetDoc().paragraphs[0]!, 1));
    const acceptedBreak = runValue(WRITER_COMMAND_IDS.insertBreak) as Promise<boolean>;
    expect(dialogs.Complete(dialogs.GetSnapshot()!.id, { breakKind: "page" })).toBe(true);
    expect(await acceptedBreak).toBe(true);
    expect(shell.GetDoc().paragraphs).toHaveLength(3);
    expect(shell.GetDoc().paragraphs[2]?.GetAttr(RES_BREAK).QueryValue()).toBe(4);
    shell.SetPaM(new SwPosition(shell.GetDoc().paragraphs[0]!, 1));
    const split = vi.spyOn(shell, "SplitNode").mockReturnValueOnce(false);
    expect(runValue(WRITER_COMMAND_IDS.insertBreak, { breakKind: "page" })).toBe(false);
    split.mockReturnValueOnce(false);
    expect(runValue(WRITER_COMMAND_IDS.insertPageBreak)).toBe(false);
    split.mockRestore();
    shell.GetDocShell().Close();
  });
  it("validates page flow values through the paragraph shell", /** Checks accepted page breaks and rejected page references. @returns Nothing. */ () => {
    const { shell } = createFixture();
    const slot = shell
      .GetCommandShell()
      .GetInterface()
      .GetSlot(WRITER_COMMAND_IDS.paragraphDialog)!;
    const base = shell.GetCommandShell().ResolveSlot(slot.slotId)!.getState()
      .value as WriterParagraphFormatValue;
    expect(shell.ApplyParagraphFormat({ ...base, breakBefore: "page", breakAfter: "auto" })).toBe(
      true,
    );
    expect(shell.ApplyParagraphFormat({ ...base, breakBefore: "auto", breakAfter: "page" })).toBe(
      true,
    );
    expect(
      shell.ApplyParagraphFormat({
        ...base,
        breakBefore: "auto",
        breakAfter: "auto",
        pageStyleName: "Standard",
        pageNumber: "auto",
      }),
    ).toBe(true);
    expect(shell.ApplyParagraphFormat({ ...base, pageStyleName: "Missing" })).toBe(false);
    expect(shell.ApplyParagraphFormat({ ...base, pageNumber: 0 })).toBe(true);
    expect(shell.ApplyParagraphFormat({ ...base, pageNumber: 65536 })).toBe(false);
    const { firstLineIndentPt, pageStyleName, ...withoutOptionalMetrics } = base;
    void firstLineIndentPt;
    void pageStyleName;
    expect(
      shell.ApplyParagraphFormat({
        ...withoutOptionalMetrics,
        autoTextIndent: true,
        pageNumber: 8,
      }),
    ).toBe(true);
    shell.GetDocShell().Close();
  });
  it("inserts and edits links through accepted and cancelled dialog requests", /** Checks inserts and edits links through accepted and cancelled dialog requests. @returns Test callback result. */ async () => {
    const { dialogs, run, runValue, shell } = createFixture();
    shell.Insert("Example");
    const insert = runValue(WRITER_COMMAND_IDS.hyperlinkDialog) as Promise<boolean>;
    const request = dialogs.GetSnapshot()!;
    expect(request.request.kind).toBe("hyperlink");
    expect(
      dialogs.Complete(request.id, { hyperlink: { url: "https://example.com" }, text: "Link" }),
    ).toBe(true);
    expect(await insert).toBe(true);

    expect(run(WRITER_COMMAND_IDS.editHyperlink).status).toBe("disabled");
    const inside = new SwPosition(
      shell.GetActiveParagraph(),
      shell.GetCursor().GetPoint().GetContentIndex() - 1,
    );
    try {
      shell.SetPaM(inside);
    } finally {
      inside.Dispose();
    }
    const edit = runValue(WRITER_COMMAND_IDS.editHyperlink) as Promise<boolean>;
    expect(dialogs.Cancel(dialogs.GetSnapshot()!.id)).toBe(true);
    expect(await edit).toBe(false);
    const acceptedEdit = runValue(WRITER_COMMAND_IDS.editHyperlink) as Promise<boolean>;
    expect(
      dialogs.Complete(dialogs.GetSnapshot()!.id, {
        hyperlink: { url: "https://updated.example" },
        text: "",
      }),
    ).toBe(true);
    expect(await acceptedEdit).toBe(true);
    expect(run(WRITER_COMMAND_IDS.removeHyperlink).status).toBe("executed");
    shell.GetDocShell().Close();
  });

  it("keeps StyleApply outside the text-shell command owner", /** Checks the document-owned slot is absent while text-format argument guards remain. @returns Nothing. */ () => {
    const { runValue, shell } = createFixture();
    expect(shell.GetCommandShell().GetInterface().GetSlot(".uno:StyleApply")).toBeUndefined();
    expect(shell.GetCommandShell().ResolveSlot(5552)).toBeUndefined();
    expect(runValue(WRITER_COMMAND_IDS.fontName, {})).toBe(false);
    expect(runValue(WRITER_COMMAND_IDS.fontHeight, {})).toBe(false);
    shell.GetDocShell().Close();
  });

  it("accepts direct hyperlink command arguments and leaves cancelled insert unchanged", /** Checks accepts direct hyperlink command arguments and leaves cancelled insert unchanged. @returns Test callback result. */ async () => {
    const { dialogs, run, runValue, shell } = createFixture();
    shell.Insert("Body");
    const cancelled = runValue(WRITER_COMMAND_IDS.hyperlinkDialog) as Promise<boolean>;
    dialogs.Cancel(dialogs.GetSnapshot()!.id);
    expect(await cancelled).toBe(false);
    expect(
      runValue(WRITER_COMMAND_IDS.hyperlinkDialog, {
        hyperlink: { url: "https://example.com" },
        text: "Link",
      }),
    ).toBe(true);
    expect(run(WRITER_COMMAND_IDS.editHyperlink).status).toBe("disabled");
    const inside = new SwPosition(
      shell.GetActiveParagraph(),
      shell.GetCursor().GetPoint().GetContentIndex() - 1,
    );
    try {
      shell.SetPaM(inside);
    } finally {
      inside.Dispose();
    }
    expect(
      runValue(WRITER_COMMAND_IDS.editHyperlink, {
        hyperlink: { url: "https://edited.example" },
      }),
    ).toBe(true);
    shell.GetDocShell().Close();
  });

  it("routes color, spacing, and paragraph dialog through generated slot state", /** Verifies the pinned text toolbar slots and one dialog owner. @returns Test callback result. */ async () => {
    const { dialogs, runValue, shell } = createFixture();
    const state =
      /** Reads one generated slot state. @param commandUrl - Command URL. @returns Bound slot state. */ (
        commandUrl: string,
      ) => {
        const slot = shell.GetCommandShell().GetInterface().GetSlot(commandUrl)!;
        return shell.GetCommandShell().ResolveSlot(slot.slotId)!.getState();
      };
    expect(runValue(WRITER_COMMAND_IDS.color, { color: "#ff0000" })).toBe(false);
    expect(state(WRITER_COMMAND_IDS.color).value).toBe("#ff0000");
    expect(runValue(WRITER_COMMAND_IDS.charBackColor, { color: "#00ff00" })).toBe(false);
    expect(state(WRITER_COMMAND_IDS.charBackColor).value).toBe("#00ff00");
    expect(runValue(WRITER_COMMAND_IDS.color)).toBe(false);
    expect(runValue(WRITER_COMMAND_IDS.lineSpacing, { percent: 150 })).toBe(true);
    expect(
      (state(WRITER_COMMAND_IDS.lineSpacing).value as SvxLineSpacingItem).GetPropLineSpace(),
    ).toBe(150);
    expect(runValue(WRITER_COMMAND_IDS.lineSpacing)).toBe(false);
    expect(runValue(WRITER_COMMAND_IDS.lineSpacing, { percent: -1 })).toBe(false);

    const cancelled = runValue(WRITER_COMMAND_IDS.paragraphDialog) as Promise<boolean>;
    const request = dialogs.GetSnapshot()!;
    expect(request.request.kind).toBe("paragraph");
    if (request.request.kind !== "paragraph") throw new Error("Expected paragraph request");
    expect(request.request.initialValue.lineValue).toBe(150);
    expect(state(WRITER_COMMAND_IDS.paragraphDialog).value).toMatchObject({ lineValue: 150 });
    expect(dialogs.Cancel(request.id)).toBe(true);
    expect(await cancelled).toBe(false);

    const accepted = runValue(WRITER_COMMAND_IDS.paragraphDialog) as Promise<boolean>;
    const next = dialogs.GetSnapshot()!;
    if (next.request.kind !== "paragraph") throw new Error("Expected paragraph request");
    expect(
      dialogs.Complete(next.id, {
        paragraphFormat: { ...next.request.initialValue, upperPt: 6 },
        paintLineNumbers: true,
      }),
    ).toBe(true);
    expect(await accepted).toBe(true);
    expect(state(WRITER_COMMAND_IDS.paragraphDialog).value).toMatchObject({ upperPt: 6 });
    expect(shell.GetLineNumberInfo().IsPaintLineNumbers()).toBe(true);
    const visibilityOnly = runValue(WRITER_COMMAND_IDS.paragraphDialog) as Promise<boolean>;
    const visibilityRequest = dialogs.GetSnapshot()!;
    if (visibilityRequest.request.kind !== "paragraph")
      throw new Error("Expected paragraph request");
    dialogs.Complete(visibilityRequest.id, {
      paragraphFormat: visibilityRequest.request.initialValue,
      paintLineNumbers: false,
    });
    expect(await visibilityOnly).toBe(true);
    const unchanged = runValue(WRITER_COMMAND_IDS.paragraphDialog) as Promise<boolean>;
    const unchangedRequest = dialogs.GetSnapshot()!;
    if (unchangedRequest.request.kind !== "paragraph")
      throw new Error("Expected paragraph request");
    dialogs.Complete(unchangedRequest.id, {
      paragraphFormat: unchangedRequest.request.initialValue,
      paintLineNumbers: false,
    });
    expect(await unchanged).toBe(false);
    expect(
      shell.ApplyParagraphFormat({
        ...unchangedRequest.request.initialValue,
        lineMode: "fixed",
        lineValue: 240,
      }),
    ).toBe(true);
    expect(
      (state(WRITER_COMMAND_IDS.lineSpacing).value as SvxLineSpacingItem).GetLineSpaceRule(),
    ).toBe(SvxLineSpaceRule.Fix);
    shell.GetDocShell().Close();
  });
});

it("edits common fields from the insertion dialog without inserting the hidden empty Text value", /** Existing native link range remains owned by the real core action and history. @returns Completion. */ async () => {
  const { dialogs, runValue, shell } = createFixture();
  shell.Insert("Linked");
  const node = shell.GetActiveParagraph();
  shell.SetPaM(new SwPosition(node, 6), new SwPosition(node, 0));
  shell.SetHyperlink({ url: "https://example.test/old", name: " Old ", targetFrame: "_blank" });
  shell.SetPaM(new SwPosition(node, 3));
  const change = runValue(WRITER_COMMAND_IDS.hyperlinkDialog) as Promise<boolean>;
  const request = dialogs.GetSnapshot();
  if (request === undefined || request.request.kind !== "hyperlink")
    throw Error("Missing actual hyperlink request");
  expect(request.request.initialHyperlink).toMatchObject({ name: " Old ", targetFrame: "_blank" });
  dialogs.Complete(request.id, {
    hyperlink: { url: "https://example.test/new", name: "  ", targetFrame: " Custom " },
    text: "",
  });
  expect(await change).toBe(true);
  expect(node.GetText()).toBe("Linked");
  expect(shell.GetTextShell().GetHyperlinkAtCursor()).toMatchObject({
    url: "https://example.test/new",
    name: "  ",
    targetFrame: " Custom ",
  });
  shell.Undo();
  expect(node.GetText()).toBe("Linked");
  expect(shell.GetTextShell().GetHyperlinkAtCursor()).toMatchObject({
    name: " Old ",
    targetFrame: "_blank",
  });
  shell.Redo();
  expect(node.GetText()).toBe("Linked");
  expect(shell.GetTextShell().GetHyperlinkAtCursor()).toMatchObject({
    name: "  ",
    targetFrame: " Custom ",
  });
  shell.GetDocShell().Close();
});
