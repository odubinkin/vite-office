/** @fileoverview Verifies selected fly deletion and native Unfloat Frame Content history. */
import { assert, expect, it, vi } from "vitest";
import { SfxItemSet } from "../../../../svl/inc/itemset";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { createWriterDocumentSession } from "../../../browser/composition/writer-module";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { SwFormatFlySplit } from "../../../inc/formatflysplit";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { aFrameFormatSetRange } from "../../core/bastyp/init";
import { SwPaM, SwPosition } from "../../core/crsr/pam";
import { MakeFlySection } from "../../core/doc/doclay";

/** Creates an original connected text fly and its text or table. @param floatingTable - Whether to place a complete table in the fly. @param type - Native anchor kind. @returns Actual model and shell owners. */
function fixture(floatingTable: boolean, type = RndStdIds.FLY_AT_PARA) {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const anchor = shell.GetActiveParagraph();
  anchor.SetText("Before");
  const nodes = doc.GetNodes();
  const point = new SwPosition(anchor, 2);
  const items = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  items.Put(new SwFormatAnchor(type), true);
  if (floatingTable) items.Put(new SwFormatFlySplit(true), true);
  const fly = MakeFlySection(doc, type, point, items);
  items.Dispose();
  point.Dispose();
  const start = fly.GetContent().GetContentIdx()?.GetNode();
  assert(start?.IsStartNode());
  const seed = nodes.at(start.GetIndex() + 1);
  const table = floatingTable
    ? nodes.MakeTableNodeBefore(seed, "Floating", { width: 3600 })
    : undefined;
  let text = seed.GetTextNode();
  if (table) {
    table.AddColumnWidth(3600);
    const box = nodes.AppendTableRow(table, 1).GetTabBoxes()[0];
    text = box?.GetParagraphs()[0] ?? null;
    nodes.RemoveNode(seed.GetIndex(), 1, true);
  }
  assert(text);
  text.SetText("Frame text");
  expect(shell.GotoFly(fly)).toBe(true);
  return { session, view, shell, doc, nodes, anchor, fly, start, text, table };
}

it("deletes a floating table as one frame and disposes its detached graph when history expires", /** Exercises native complete fly deletion and actual retained table ownership. @returns Nothing. */ () => {
  const f = fixture(true, RndStdIds.FLY_AT_CHAR);
  assert(f.table);
  const tableNode = f.table.GetTableNode();
  const disposeTable = vi.spyOn(f.table, "Dispose");
  const registered = new SwPosition(f.text, 3);
  try {
    f.shell.FocusNode(f.text);
    assert(f.shell.GotoFly(f.fly));
    expect(f.shell.DelRight()).toBe(true);
    expect(f.nodes.indexOfOrUndefined(tableNode)).toBeUndefined();
    expect(f.doc.GetSpzFrameFormats().IsAlive(f.fly)).toBe(false);
    expect(f.shell.GetCursor().GetPoint().GetNodeIndex()).toBe(f.anchor.GetIndex());
    expect(registered.GetNodeIndex()).toBe(f.anchor.GetIndex());
    expect(registered.GetContentIndex()).toBe(2);
    expect(disposeTable).not.toHaveBeenCalled();
    expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(1);
    expect(f.shell.Undo()).toBe(true);
    expect(f.shell.GetSelectedFlyFrame()).toBe(f.fly);
    expect(f.shell.GetCursor().GetPoint().GetNodeIndex()).toBe(f.text.GetIndex());
    expect(f.nodes.GetSectionContent(f.start)).toEqual([tableNode]);
    expect(f.text.GetText()).toBe("Frame text");
    expect(f.shell.Redo()).toBe(true);
    expect(f.nodes.indexOfOrUndefined(tableNode)).toBeUndefined();
    f.doc.GetUndoManager().Clear();
    expect(disposeTable).toHaveBeenCalledOnce();
    expect(f.doc.GetUndoManager().GetUndoNodes().Count()).toBe(0);
  } finally {
    registered.Dispose();
    f.session.Close();
  }
});

it.each([
  { floatingTable: true, type: RndStdIds.FLY_AT_PARA },
  { floatingTable: false, type: RndStdIds.FLY_AT_PARA },
  { floatingTable: false, type: RndStdIds.FLY_AS_CHAR },
])(
  "unfloats the original content before the anchor and restores the fly on Undo (%j)",
  /** Ports testSplitFlyUnfloat and verifies original text, section and bookmark owners. @param scenario - Original content and native anchor. @returns Nothing. */ ({
    floatingTable,
    type,
  }) => {
    const f = fixture(floatingTable, type);
    const original = f.table?.GetTableNode() ?? f.text;
    const position = new SwPosition(f.text, 1);
    const bookmarkRange = new SwPaM(position);
    try {
      const mark = f.doc.GetIDocumentMarkAccess().MakeBookmark(bookmarkRange, "Inside");
      expect(f.view.QueryState(WRITER_COMMAND_IDS.unfloatFrame).enabled).toBe(true);
      const result = f.view.Execute(WRITER_COMMAND_IDS.unfloatFrame);
      assert(result.status === "executed");
      expect(result.value).toBe(true);
      expect(f.nodes.getBodyContent()).toEqual([original, f.anchor]);
      expect(f.anchor.GetText()).toBe("Before");
      expect(f.doc.GetSpzFrameFormats().IsAlive(f.fly)).toBe(false);
      expect(f.shell.GetSelectedFlyFrame()).toBeUndefined();
      expect(f.shell.GetCursor().GetPoint().GetNodeIndex()).toBe(f.anchor.GetIndex());
      expect(mark.GetMarkStart().GetNode()).toBe(f.text);
      expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(1);

      expect(f.shell.Undo()).toBe(true);
      expect(f.nodes.getBodyContent()).toEqual([f.anchor]);
      expect(f.nodes.GetSectionContent(f.start)).toEqual([original]);
      expect(f.shell.GetSelectedFlyFrame()).toBe(f.fly);
      if (type === RndStdIds.FLY_AS_CHAR)
        expect(f.anchor.GetpSwpHints()?.GetTextAttrForCharAt(2)?.GetAttr().GetFrameFormat()).toBe(
          f.fly,
        );
      expect(mark.GetMarkStart().GetNode()).toBe(f.text);
      expect(f.shell.Redo()).toBe(true);
      expect(f.nodes.getBodyContent()).toEqual([original, f.anchor]);
      f.doc.GetUndoManager().Clear();
      expect(f.text.GetText()).toBe("Frame text");
      expect(mark.GetMarkStart().GetContentIndex()).toBe(1);
    } finally {
      bookmarkRange.Dispose();
      position.Dispose();
      f.session.Close();
    }
  },
);
