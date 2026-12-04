/** @fileoverview Reviews saved redline sections through Writer's native slots and Manage Changes. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SvxWeightItem } from "../../../editeng/source/items/textitem";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { FontWeight } from "../../../tools/inc/fontenum";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { DocumentArchive } from "../../../package/source/zippackage/document-archive";
import { RES_CHRATR_WEIGHT } from "../../inc/hintids";
import { RedlineFlags } from "../../inc/IDocumentRedlineAccess";
import { SwStartNodeType } from "../../inc/ndtyp";
import { SwPosition } from "../../source/core/crsr/pam";
import { InsertRedlineAuthor, SwRangeRedline, SwRedlineData } from "../../source/core/doc/docredln";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import { WRITER_COMMAND_IDS as commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { decodeWriterDocument, encodeWriterDocument } from "../filter/xml/writer-document-codec";
import { WriterWorkbench } from "./writer-view";

/** Creates an editable Writer view with an original collapsed insertion anchor. @param text - Visible body text. @returns Native document, cursor and owning shell. */
function fixture(text: string) {
  const session = createWriterDocumentSession();
  const view = session.view;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const node = shell.GetActiveParagraph();
  node.SetText(text);
  const access = doc.GetIDocumentRedlineAccess();
  return { session, view, shell, doc, node, access, table: access.GetRedlineTable() };
}

/** Stores saved deletion text under the native redline section rather than the document body. @param f - Native Writer owners. @param offset - Original insertion point. @param parts - Saved paragraphs in source order. @param author - Original author. @returns Attached change and its saved text owner. */
function store(
  f: ReturnType<typeof fixture>,
  offset: number,
  parts: readonly string[],
  author = "Saved editor",
) {
  const nodes = f.doc.GetNodes();
  const section = nodes.MakeTextSection(
    nodes.GetEndOfRedlines(),
    SwStartNodeType.SwNormalStartNode,
    f.doc.GetDfltTextFormatColl(),
  );
  const first = nodes.at(section.GetIndex() + 1).GetTextNode();
  assert(first);
  first.SetText(parts[0] ?? "");
  const content = [first];
  for (const text of parts.slice(1)) {
    const next = nodes.MakeTextNode(section.EndOfSectionNode(), f.doc.GetDfltTextFormatColl());
    next.SetText(text);
    content.push(next);
  }
  const anchor = new SwPosition(f.node, offset, "redline", "before");
  try {
    const data = new SwRedlineData(
      RedlineType.Delete,
      InsertRedlineAuthor(author),
      new DateTime(DateTime.EMPTY),
      0,
      "",
    );
    const change = new SwRangeRedline(data, anchor);
    change.SetContentIdx(section);
    f.table.Insert(change);
    return { change, section, content };
  } finally {
    anchor.Dispose();
  }
}

/** Places the Writer cursor at a known model coordinate. @param f - Native shell owners. @param offset - UTF-16 cursor position. @returns Nothing. */
function select(f: ReturnType<typeof fixture>, offset: number): void {
  const point = new SwPosition(f.node, offset);
  try {
    f.shell.SetCursor(point);
  } finally {
    point.Dispose();
  }
}

it("downloads a saved deletion as a Word revision without changing the active document", /** Checks the native saved section, cursor and view state across the package export. @returns Completion. */ async () => {
  const f = fixture("before after");
  try {
    const { change, section } = store(f, 7, ["first", "second"]);
    f.access.SetHideRedlines(true);
    select(f, 2);
    const generation = f.session.docShell.GetContentGeneration();
    const archive = await DocumentArchive.open(await f.session.docShell.SerializeDocx());
    const body = await archive.readTextEntry("word/document.xml");
    expect(body).toContain("<w:delText>first</w:delText>");
    expect(body).toContain("<w:delText>second</w:delText>");
    const markup = new DOMParser().parseFromString(body, "application/xml");
    const marker = Array.from(markup.getElementsByTagName("w:del")).find(
      /** Locates the original tracked paragraph marker. @param revision - Word revision XML. @returns Whether it marks the paragraph break. */ (
        revision,
      ) =>
        revision.parentElement?.tagName === "w:rPr" &&
        revision.parentElement.parentElement?.tagName === "w:pPr",
    );
    expect(marker?.getAttribute("w:author")).toBe("Saved editor");
    expect(await archive.readTextEntry("word/settings.xml")).toContain("<w:revisionView");
    expect(f.table.entries()).toEqual([change]);
    expect(change.GetContentStart()).toBe(section);
    expect(f.node.GetText()).toBe("before after");
    expect(f.shell.getShellCursor().GetPoint().GetContentIndex()).toBe(2);
    expect(f.access.IsHideRedlines()).toBe(true);
    expect(f.session.docShell.GetContentGeneration()).toBe(generation);
  } finally {
    f.session.Close();
  }
});

/** Queries effective native weight within restored text. @param node - Restored text owner. @param offset - Query position. @returns Actual font weight. */
function weight(node: SwTextNode, offset: number): FontWeight {
  const set = node.GetCharacterItemsAt(offset);
  try {
    return (set.Get(RES_CHRATR_WEIGHT) as SvxWeightItem).GetWeight();
  } finally {
    set.Dispose();
  }
}

it.each([
  [commands.rejectTrackedChange, "left saved right"],
  [commands.acceptTrackedChange, "left right"],
] as const)(
  "forces a saved deletion visible before %s",
  /** Ports the native forced Show and the decision's visible-history boundary. @param command - Original review slot. @param body - Reviewed body. @returns Nothing. */ (
    command,
    body,
  ) => {
    const f = fixture("left right");
    try {
      const { change, section, content } = store(f, 5, ["saved "]);
      const source = content[0];
      assert(source);
      source.SetAttr(new SvxWeightItem(FontWeight.WEIGHT_BOLD, RES_CHRATR_WEIGHT));
      select(f, 5);
      const flags = f.access.GetRedlineFlags() | RedlineFlags.On;
      f.access.SetRedlineFlags(flags);
      expect(f.view.QueryState(command).enabled).toBe(true);
      expect(change.GetContentStart()).toBe(section);
      expect(f.node.GetText()).toBe("left right");
      expect(f.view.Execute(command).status).toBe("executed");
      expect(f.node.GetText()).toBe(body);
      expect(f.table.entries()).toEqual([]);
      expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(1);
      expect(f.access.GetRedlineFlags()).toBe(flags);
      expect(f.shell.Undo()).toBe(true);
      expect(f.node.GetText()).toBe("left saved right");
      expect(weight(f.node, 7)).toBe(FontWeight.WEIGHT_BOLD);
      expect(f.table.entries()).toEqual([change]);
      expect(change.GetContentStart()).toBeUndefined();
      expect(change.Start().GetContentIndex()).toBe(5);
      expect(change.End().GetContentIndex()).toBe(11);
      expect(f.shell.Redo()).toBe(true);
      expect(f.node.GetText()).toBe(body);
      expect(f.table.entries()).toEqual([]);
    } finally {
      f.session.Close();
    }
  },
);

it("rejects two saved deletions at the same original boundary in table order", /** Verifies the forward visibility pass, restored endpoints, and one grouped decision. @returns Nothing. */ () => {
  const f = fixture("ab");
  try {
    const { change: first } = store(f, 1, ["one"], "First saved");
    const { change: second } = store(f, 1, ["two"], "Second saved");
    select(f, 2);
    expect(f.view.QueryState(commands.rejectAllTrackedChanges).enabled).toBe(true);
    expect(f.view.Execute(commands.rejectAllTrackedChanges).status).toBe("executed");
    expect(f.node.GetText()).toBe("aonetwob");
    expect(f.shell.GetCursor().GetPoint().GetContentIndex()).toBe(8);
    expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(1);
    expect(f.shell.Undo()).toBe(true);
    expect(f.table.entries()).toEqual([first, second]);
    expect(first.Start().GetContentIndex()).toBe(1);
    expect(first.End().GetContentIndex()).toBe(4);
    expect(second.Start().GetContentIndex()).toBe(4);
    expect(second.End().GetContentIndex()).toBe(7);
  } finally {
    f.session.Close();
  }
});

it("reviews a restored browser document through Manage Changes", /** Uses the actual graph codec for a multi-paragraph saved deletion, then checks the modal activation and review. @returns Nothing. */ () => {
  const f = fixture("before after");
  const session = createWriterDocumentSession();
  let mounted: ReturnType<typeof render> | undefined;
  try {
    const { content } = store(f, 7, ["first", "second"]);
    content[1]?.ChgFormatColl(f.doc.GetTextFormatColl("heading-2"));
    f.access.SetHideRedlines(true);
    const restored = decodeWriterDocument(encodeWriterDocument(f.doc));
    session.docShell.ReplaceDocument(restored, session.docShell.GetDocumentState(), {
      kind: "untitled",
      name: "Saved change",
    });
    const change = restored.GetIDocumentRedlineAccess().GetRedlineTable().entries()[0];
    assert(change);
    assert(change.GetContentStart());
    expect(session.docShell.IsModified()).toBe(false);
    mounted = render(<WriterWorkbench view={session.view} isActive />);
    act(
      /** Shows saved changes through the real modeless child slot. @returns Nothing. */ () => {
        session.view.Execute(commands.acceptTrackedChanges);
      },
    );
    expect(change.GetContentStart()).toBeUndefined();
    expect(
      restored.paragraphs.map(
        /** Reads actual text nodes in document order. @param node - Native paragraph. @returns Paragraph text. */ (
          node,
        ) => node.GetText(),
      ),
    ).toEqual(["before first", "secondafter"]);
    expect(restored.paragraphs[1]?.GetParagraphStyle()).toBe("heading-2");
    expect(restored.GetUndoManager().GetUndoActionCount()).toBe(0);
    expect(session.docShell.IsModified()).toBe(false);
    const dialog = within(screen.getByRole("dialog", { name: "Manage Changes" }));
    fireEvent.click(dialog.getByRole("button", { name: "Accept All" }));
    expect(restored.paragraphs[0]?.GetText()).toBe("before after");
    expect(restored.GetIDocumentRedlineAccess().GetRedlineTable().entries()).toEqual([]);
    expect(restored.GetUndoManager().GetUndoActionCount()).toBe(1);
    act(
      /** Undoes review without introducing a separate visibility action. @returns Nothing. */ () => {
        session.view.GetWrtShell().Undo();
      },
    );
    expect(restored.paragraphs[0]?.GetText()).toBe("before first");
    expect(restored.paragraphs[1]?.GetText()).toBe("secondafter");
    expect(restored.GetIDocumentRedlineAccess().GetRedlineTable().entries()).toEqual([change]);
  } finally {
    mounted?.unmount();
    session.Close();
    f.session.Close();
  }
});

it("exposes the saved text through Show Tracked Changes without creating undo history", /** Checks the ordinary View slot, document flags, and idempotent repeated showing. @returns Nothing. */ () => {
  const f = fixture("start end");
  try {
    const { change } = store(f, 6, ["infix "]);
    f.access.SetHideRedlines(true);
    const flags = f.access.GetRedlineFlags() | RedlineFlags.On;
    f.access.SetRedlineFlags(flags);
    expect(f.view.Execute(commands.showTrackedChanges).status).toBe("executed");
    expect(f.node.GetText()).toBe("start infix end");
    expect(change.GetContentStart()).toBeUndefined();
    expect(f.access.IsHideRedlines()).toBe(false);
    expect(f.access.GetRedlineFlags()).toBe(flags);
    expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(0);
    f.view.GetLayout().SetHideRedlines(false);
    expect(f.node.GetText()).toBe("start infix end");
  } finally {
    f.session.Close();
  }
});

it("keeps whole-paragraph hard attributes when restoring into an empty destination", /** Tests the original CutImpl branch for an empty native text node. @returns Nothing. */ () => {
  const f = fixture("");
  try {
    const { content } = store(f, 0, ["saved"]);
    const source = content[0];
    assert(source);
    source.ChgFormatColl(f.doc.GetTextFormatColl("text-body"));
    source.SetParagraphAlignment("center");
    source.SetAttr(new SvxWeightItem(FontWeight.WEIGHT_BOLD, RES_CHRATR_WEIGHT));
    expect(f.view.Execute(commands.rejectTrackedChange).status).toBe("executed");
    expect(f.node.GetText()).toBe("saved");
    expect(f.node.GetParagraphStyle()).toBe("text-body");
    expect(f.node.GetParagraphAlignment()).toBe("center");
    expect(weight(f.node, 3)).toBe(FontWeight.WEIGHT_BOLD);
  } finally {
    f.session.Close();
  }
});

it("keeps the clipped selection after showing an earlier saved deletion", /** Reviews stored and inline changes in one selection without consuming its unselected end. @returns Nothing. */ () => {
  const f = fixture("abcde");
  try {
    const { change: saved } = store(f, 1, ["XX"]);
    const start = new SwPosition(f.node, 2);
    const end = new SwPosition(f.node, 5);
    const selectedEnd = new SwPosition(f.node, 4);
    const first = new SwPosition(f.node, 0);
    let insertion: SwRangeRedline;
    try {
      insertion = new SwRangeRedline(
        new SwRedlineData(
          RedlineType.Insert,
          InsertRedlineAuthor("Inline editor"),
          new DateTime(DateTime.EMPTY),
          0,
          "",
        ),
        end,
        start,
      );
      f.table.Insert(insertion);
      f.shell.SetPaM(selectedEnd, first);
    } finally {
      start.Dispose();
      end.Dispose();
      first.Dispose();
      selectedEnd.Dispose();
    }
    expect(f.view.Execute(commands.rejectTrackedChange).status).toBe("executed");
    expect(f.node.GetText()).toBe("aXXbe");
    const remainder = f.table.entries()[0];
    expect(f.table.entries()).toHaveLength(1);
    expect(remainder?.Start().GetContentIndex()).toBe(4);
    expect(remainder?.End().GetContentIndex()).toBe(5);
    expect(f.shell.Undo()).toBe(true);
    expect(f.node.GetText()).toBe("aXXbcde");
    expect(f.table.entries()).toEqual([saved, insertion]);
  } finally {
    f.session.Close();
  }
});
