/** @fileoverview Verifies the native Writer view slots for directional navigation. */
import { assert, expect, it, vi } from "vitest";
import { SvxSearchCmd } from "../../../../svl/inc/srchitem";
import { SvxProtectItem } from "../../../../editeng/source/items/frmitems";
import { Size } from "../../../../tools/inc/gen";
import { Graphic } from "../../../../vcl/source/gdi/graph";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { MakeFlySection } from "../../core/doc/doclay";
import { RES_FRMATR_BEGIN, RES_FRMATR_END, RES_PROTECT } from "../../../inc/hintids";
import { SfxUInt32Item } from "../../../../svl/source/items/intitem";
import { createWriterDocumentSession } from "../../../browser/composition/writer-module";
import { getWriterSlotId } from "../../../sdi/swriter";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { SwPaM, SwPosition } from "../../core/crsr/pam";
import { SwNavigationElement } from "../ribbar/workctrl";
import { GetNavigationPage } from "./viewmdi";

it("wraps physical scrolling around the complete visible range", /** Checks the native page range, including a viewport containing several pages. @returns Nothing. */ () => {
  expect(GetNavigationPage({ first: 2, last: 3 }, 5, true)).toBe(4);
  expect(GetNavigationPage({ first: 2, last: 3 }, 5, false)).toBe(1);
  expect(GetNavigationPage({ first: 4, last: 5 }, 5, true)).toBe(1);
  expect(GetNavigationPage({ first: 1, last: 2 }, 5, false)).toBe(5);
});

it("dispatches the source navigation slots to the viewport and the real cursor", /** Sends the unsigned native choice and exercises both directional slots. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const document = shell.GetDoc();
  const first = document.paragraphs[0];
  assert(first);
  first.SetText("First");
  first.SetAttrOutlineLevel(1);
  const second = document.nodes.MakeTextNode("Second");
  second.SetAttrOutlineLevel(1);
  const viewport = vi.fn();
  const originalPoint = new SwPosition(first, 2);
  try {
    shell.SetCursor(originalPoint);
    view.SetMoveType(SwNavigationElement.Page);
    view.SetNavigationViewport({
      /** Reports the visible page for the viewport fixture. @returns The sole visible page. */
      GetVisiblePageNumbers: () => ({ first: 1, last: 1 }),
      GoToPage: viewport,
    });
    expect(view.Execute(WRITER_COMMAND_IDS.scrollToNext)).toMatchObject({ value: true });
    expect(viewport).toHaveBeenCalledWith(1);
    expect(shell.GetCursor().GetPoint().compare(originalPoint)).toBe(0);
    const slot = getWriterSlotId(WRITER_COMMAND_IDS.navElement);
    expect(
      view.Execute(WRITER_COMMAND_IDS.navElement, [
        new SfxUInt32Item(slot, SwNavigationElement.Heading),
      ]).status,
    ).toBe("executed");
    expect(view.GetMoveType()).toBe(SwNavigationElement.Heading);
    expect(view.Execute(WRITER_COMMAND_IDS.scrollToNext)).toMatchObject({ value: true });
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(second);
    expect(view.Execute(WRITER_COMMAND_IDS.scrollToPrevious)).toMatchObject({ value: true });
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(first);
  } finally {
    originalPoint.Dispose();
    view.SetMoveType(SwNavigationElement.Page);
    session.Close();
  }
});

it("keeps the native single-heading backward wrap result from WRITER-790", /** Moves backward and forward from the paragraph before the sole heading. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const before = shell.GetDoc().paragraphs[0];
  assert(before);
  const heading = shell.GetDoc().nodes.MakeTextNode("Only heading");
  heading.SetAttrOutlineLevel(1);
  const cursor = new SwPosition(before);
  try {
    shell.SetCursor(cursor);
    const navigator = session.view.GetNavigator();
    expect(navigator.MoveContent("outline", false)).toBe(false);
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(before);
    expect(navigator.MoveContent("outline", true)).toBe(true);
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(heading);
  } finally {
    cursor.Dispose();
    session.Close();
  }
});

it("traverses table starts and bookmark ranges in positional order with wrapping", /** Checks the original model targets beyond simple page and heading navigation. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const document = shell.GetDoc();
  const body = document.paragraphs[0];
  assert(body);
  body.SetText("First bookmark and last bookmark");
  const start = new SwPosition(body, 0);
  const end = new SwPosition(body, 5);
  const range = new SwPaM(end, start);
  const marks = document.GetIDocumentMarkAccess();
  const navigator = session.view.GetNavigator();
  try {
    marks.MakeBookmark(range, "First bookmark");
    marks.MakeMark(body, 19, "Last bookmark");
    const first = document.nodes.MakeTableNode("First table", { width: 6000 });
    first.AddColumnWidth(6000);
    document.nodes.AppendTableRow(first, 1);
    const second = document.nodes.MakeTableNode("Second table", { width: 6000 });
    second.AddColumnWidth(6000);
    document.nodes.AppendTableRow(second, 1);
    shell.SetCursor(start);
    expect(navigator.MoveContent("bookmark", true)).toBe(true);
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(19);
    expect(navigator.MoveContent("bookmark", false)).toBe(true);
    expect(shell.GetCursor().GetPoint().compare(start)).toBe(0);
    expect(shell.GetCursor().GetMark().compare(end)).toBe(0);
    expect(navigator.MoveContent("table", true)).toBe(true);
    expect(shell.GetCursor().GetPoint().GetNode().FindTableNode()?.GetTable()).toBe(first);
    expect(navigator.MoveContent("table", true)).toBe(true);
    expect(shell.GetCursor().GetPoint().GetNode().FindTableNode()?.GetTable()).toBe(second);
    expect(navigator.MoveContent("table", true)).toBe(true);
    expect(shell.GetCursor().GetPoint().GetNode().FindTableNode()?.GetTable()).toBe(first);
  } finally {
    range.Dispose();
    start.Dispose();
    end.Dispose();
    session.Close();
  }
});

it("skips protected table content and reaches the first accessible cell", /** Covers navigation past a protected table and into a partially protected table. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const document = shell.GetDoc();
  const protect = new SvxProtectItem(RES_PROTECT);
  protect.SetContentProtect(true);
  try {
    const blocked = document.nodes.MakeTableNode("Protected table", { width: 6000 });
    blocked.AddColumnWidth(6000);
    document.nodes.AppendTableRow(blocked, 1);
    blocked.GetFrameFormat().SetFormatAttr(protect);
    const partial = document.nodes.MakeTableNode("Partially protected table", { width: 6000 });
    partial.AddColumnWidth(3000);
    partial.AddColumnWidth(3000);
    const line = document.nodes.AppendTableRow(partial, 2);
    const [locked, writable] = line.GetTabBoxes();
    assert(locked);
    assert(writable);
    locked.GetFrameFormat().SetFormatAttr(protect);
    expect(session.view.GetNavigator().MoveContent("table", true)).toBe(true);
    expect(shell.GetCursor().GetPoint().GetNode().GetTableBox()).toBe(writable);
  } finally {
    protect.Dispose();
    session.Close();
  }
});

it("deletes and restores the native table section with its cell bookmarks", /** Verifies the Table Delete slot and the original model layout owners across undo and redo. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const doc = shell.GetDoc();
  const table = doc.nodes.MakeTableNode("Deletable", { width: 5000 });
  table.AddColumnWidth(5000);
  const line = doc.nodes.AppendTableRow(table, 1);
  const box = line.GetTabBoxes()[0];
  assert(box);
  const tableCellStart = box.GetSttNd();
  assert(tableCellStart);
  const cell = doc.nodes.at(tableCellStart.GetIndex() + 1).GetTextNode();
  assert(cell);
  cell.SetText("Selected cell");
  const following = doc.nodes.MakeTextNode("After table");
  const marks = doc.GetIDocumentMarkAccess();
  marks.MakeMark(cell, 3, "Cell bookmark");
  const point = new SwPosition(cell, 5);
  try {
    shell.SetCursor(point);
    expect(session.view.Execute(WRITER_COMMAND_IDS.deleteTable)).toMatchObject({
      status: "executed",
      value: true,
    });
    expect(doc.GetTables()).toEqual([]);
    expect(marks.FindMark("Cell bookmark")).toBeUndefined();
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(following);
    expect(shell.Undo()).toBe(true);
    expect(doc.GetTables()[0]).toBe(table);
    expect(box.GetSttNd()).toBe(cell.StartOfSectionNode());
    expect(marks.FindMark("Cell bookmark")?.GetMarkStart().GetNode()).toBe(cell);
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(cell);
    expect(shell.Redo()).toBe(true);
    expect(doc.GetTables()).toEqual([]);
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(following);
  } finally {
    point.Dispose();
    session.Close();
  }
});

it("deletes the Navigator table category in one undo group", /** Checks adjacent table deletion, protection and exact table restoration. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const doc = shell.GetDoc();
  const navigator = session.view.GetNavigator();
  const protect = new SvxProtectItem(RES_PROTECT);
  protect.SetContentProtect(true);
  try {
    const tables = ["First", "Second", "Protected"].map(
      /** Creates an adjacent native table. @param name - Table name. @returns Native table owner. */
      (name) => {
        const table = doc.nodes.MakeTableNode(name, { width: 5000 });
        table.AddColumnWidth(5000);
        doc.nodes.AppendTableRow(table, 1);
        return table;
      },
    );
    const protectedTable = tables[2];
    assert(protectedTable);
    protectedTable.GetFrameFormat().SetFormatAttr(protect);
    /** Reads the original body text. @param paragraph - Body paragraph. @returns Its text. */
    function paragraphText(paragraph: (typeof doc.paragraphs)[number]) {
      return paragraph.GetText();
    }
    const bodyBefore = doc.paragraphs.map(paragraphText);
    expect(navigator.DeleteTables()).toBe(true);
    expect(doc.GetTables()).toEqual([protectedTable]);
    expect(doc.paragraphs.map(paragraphText)).toEqual(bodyBefore);
    expect(navigator.CanDeleteTable()).toBe(false);
    expect(shell.Undo()).toBe(true);
    expect(doc.GetTables()).toEqual(tables);
    expect(shell.Redo()).toBe(true);
    expect(doc.GetTables()).toEqual([protectedTable]);
  } finally {
    protect.Dispose();
    session.Close();
  }
});

it("projects native table protection and unprotects the named table with undo", /** Covers Writer slots, read-only editing, mixed protection and whole-table history. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  try {
    const { view } = session;
    const shell = view.GetWrtShell();
    const doc = shell.GetDoc();
    const table = doc.nodes.MakeTableNode("Protection", { width: 6000 });
    table.AddColumnWidth(3000);
    table.AddColumnWidth(3000);
    const [first, second] = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
    assert(first);
    assert(second);
    const firstText = first.GetParagraphs()[0];
    assert(firstText);
    const start = new SwPosition(firstText, 0);
    try {
      shell.SetCursor(start);
      expect(view.Execute(WRITER_COMMAND_IDS.protectCells)).toMatchObject({
        status: "executed",
        value: true,
      });
      expect(second.GetFrameFormat().GetProtect().IsContentProtected()).toBe(false);
      const navigator = view.GetNavigator();
      const id = navigator.GetContents().find(
        /** Finds the native table category. @param group - Navigator category. @returns Whether it holds the table. */
        (group) => group.type === "table",
      )?.contents[0]?.id;
      assert(id);
      // Reverse source traversal ignores the writable later box before finding protection.
      expect(navigator.GetTableProtection(id)).toEqual({ any: true, full: true });
      expect(navigator.CanDeleteTable(id)).toBe(false);
      shell.SetCursor(start);
      expect(shell.Insert("blocked")).toBe(false);
      expect(view.Execute(WRITER_COMMAND_IDS.unprotectCells)).toMatchObject({
        status: "executed",
        value: true,
      });
      expect(shell.Undo()).toBe(true);
      expect(first.GetFrameFormat().GetProtect().IsContentProtected()).toBe(true);
      expect(navigator.UnProtectTable(id)).toBe(true);
      expect(navigator.GetTableProtection(id)).toEqual({ any: false, full: false });
      expect(shell.Undo()).toBe(true);
      expect(navigator.GetTableProtection(id)?.any).toBe(true);
      expect(shell.Redo()).toBe(true);
      expect(navigator.GetTableProtection(id)?.any).toBe(false);
      shell.SetCursor(start);
      expect(shell.SelectTable()).toBe(true);
      expect(view.Execute(WRITER_COMMAND_IDS.protectCells)).toMatchObject({
        status: "executed",
        value: true,
      });
      expect(second.GetFrameFormat().GetProtect().IsContentProtected()).toBe(true);
      shell.SetCursor(start);
      expect(view.Execute(WRITER_COMMAND_IDS.unprotectCells)).toMatchObject({
        status: "executed",
        value: true,
      });
      expect(first.GetFrameFormat().GetProtect().IsContentProtected()).toBe(false);
      expect(second.GetFrameFormat().GetProtect().IsContentProtected()).toBe(true);
      expect(navigator.GetTableProtection(id)).toEqual({ any: true, full: false });
    } finally {
      start.Dispose();
    }
  } finally {
    session.Close();
  }
});

it("tracks native frame identity and selects the next physical frame without moving the caret", /** Exercises original frame content, selection, track state and physical ordering. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const document = shell.GetDoc();
  const anchor = new SwPosition(shell.GetActiveParagraph(), 0);
  const items = new SfxItemSet(document.GetAttrPool(), [[RES_FRMATR_BEGIN, RES_FRMATR_END - 1]]);
  try {
    const upper = MakeFlySection(document, RndStdIds.FLY_AT_PARA, anchor, items);
    const lower = MakeFlySection(document, RndStdIds.FLY_AT_PARA, anchor, items);
    assert(upper);
    assert(lower);
    upper.SetFormatName("Upper frame");
    lower.SetFormatName("Lower frame");
    const anchorRange = new SwPaM(anchor);
    const graphic = document
      .GetDocumentContentOperationsManager()
      .InsertGraphic(
        anchorRange,
        new Graphic(new Uint8Array([137, 80, 78, 71]), "image/png", new Size(100, 100)),
      );
    anchorRange.Dispose();
    graphic.SetFormatName("Near graphic");
    let sameHeight = false;
    const release = shell.SetFlyNavigationLayout({
      GetFramePosition:
        /** Supplies a measured origin opposite to construction order. @param format - Writer frame. @returns Physical position. */
        (format) => ({
          x: format === graphic ? 15 : format === upper ? 20 : 10,
          y: format === upper && !sameHeight ? 100 : 50,
        }),
      GetCursorPosition:
        /** Supplies the retained caret position. @returns Physical center. */
        () => ({ x: 0, y: 0 }),
    });
    try {
      const navigator = view.GetNavigator();
      const frames = navigator.GetContents().find(
        /** Resolves the native text-frame category. @param group - Navigator category. @returns Whether it contains text frames. */
        (group) => group.type === "frame",
      );
      expect(
        frames?.contents.map(
          /** Reads native frame names. @param row - Navigator entry. @returns Display name. */
          (row) => row.title,
        ),
      ).toEqual(["Lower frame", "Upper frame"]);
      const firstRow = frames?.contents[0];
      assert(firstRow);
      view.SetMoveType(SwNavigationElement.Frame);
      expect(view.Execute(WRITER_COMMAND_IDS.scrollToNext)).toMatchObject({ value: true });
      expect(shell.GetSelectedFlyFrame()).toBe(lower);
      expect(navigator.UpdateTracking("frame")).toBe(firstRow.id);
      navigator.SetContentTypeTracking("frame", false);
      expect(navigator.UpdateTracking("frame")).toBeNull();
      sameHeight = true;
      expect(view.Execute(WRITER_COMMAND_IDS.scrollToNext)).toMatchObject({ value: true });
      expect(shell.GetSelectedFlyFrame()).toBe(graphic);
      sameHeight = false;
      expect(view.Execute(WRITER_COMMAND_IDS.scrollToNext)).toMatchObject({ value: true });
      expect(shell.GetSelectedFlyFrame()).toBe(upper);
      expect(shell.getShellCursor().GetPoint().compare(anchor)).toBe(0);
      expect(navigator.GotoContent(firstRow.id)).toBe(true);
      expect(shell.GetSelectedFlyFrame()).toBe(lower);
      expect(shell.UnselectFrame()).toBe(true);
      expect(shell.GetSelectedFlyFrame()).toBeUndefined();
    } finally {
      release();
    }
  } finally {
    anchor.Dispose();
    items.Dispose();
    view.SetMoveType(SwNavigationElement.Page);
    session.Close();
  }
});

it("renames and deletes native frames and images without replacing their model identity", /** Exercises native ownership, protected admission and grouped undo from Navigator. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const document = shell.GetDoc();
  const anchor = new SwPosition(shell.GetActiveParagraph(), 0);
  const items = new SfxItemSet(document.GetAttrPool(), [[RES_FRMATR_BEGIN, RES_FRMATR_END - 1]]);
  const range = new SwPaM(anchor);
  const protect = new SvxProtectItem(RES_PROTECT);
  try {
    const first = MakeFlySection(document, RndStdIds.FLY_AT_PARA, anchor, items);
    const second = MakeFlySection(document, RndStdIds.FLY_AT_PARA, anchor, items);
    const image = document
      .GetDocumentContentOperationsManager()
      .InsertGraphic(
        range,
        new Graphic(new Uint8Array([137, 80, 78, 71]), "image/png", new Size(100, 100)),
      );
    assert(first);
    assert(second);
    first.SetFormatName("One");
    second.SetFormatName("Two");
    image.SetFormatName("Picture");
    const navigator = view.GetNavigator();
    const frames = navigator.GetContents().find(
      /** Selects the native frame group. @param group - Navigator group. @returns Whether it contains text frames. */
      (group) => group.type === "frame",
    );
    const entry = frames?.contents[0];
    assert(entry);
    expect(navigator.RenameContent(entry.id, "Picture")).toBe(false);
    expect(navigator.RenameContent(entry.id, "New frame")).toBe(true);
    expect(document.GetSpzFrameFormats().FindFormatByName("New frame")).toBe(first);
    const original = first.GetContent().GetContentIdx()?.GetNode();
    assert(original);
    protect.SetContentProtect(true);
    second.SetFormatAttr(protect);
    expect(navigator.DeleteFlyContent("frame")).toBe(true);
    expect(document.GetSpzFrameFormats().IsAlive(first)).toBe(false);
    expect(document.GetSpzFrameFormats().IsAlive(second)).toBe(true);
    expect(shell.Undo()).toBe(true);
    expect(first.GetContent().GetContentIdx()?.GetNode()).toBe(original);
    second.ResetFormatAttr(RES_PROTECT);
    expect(navigator.DeleteFlyContent("frame")).toBe(true);
    expect(document.GetSpzFrameFormats().IsAlive(first)).toBe(false);
    expect(document.GetSpzFrameFormats().IsAlive(second)).toBe(false);
    expect(shell.Undo()).toBe(true);
    expect(document.GetSpzFrameFormats().IsAlive(first)).toBe(true);
    expect(document.GetSpzFrameFormats().IsAlive(second)).toBe(true);
    expect(shell.Redo()).toBe(true);
    expect(document.GetSpzFrameFormats().IsAlive(first)).toBe(false);
    expect(document.GetSpzFrameFormats().IsAlive(second)).toBe(false);
    expect(document.GetSpzFrameFormats().IsAlive(image)).toBe(true);
  } finally {
    protect.Dispose();
    range.Dispose();
    items.Dispose();
    anchor.Dispose();
    session.Close();
  }
});

it.each([false, true])(
  "repeats the only match at the selection boundary backward=%s",
  /** Checks native Navigator cursor orientation before wrap detection. @param backward - Requested direction. @returns Nothing. */ (
    backward,
  ) => {
    const session = createWriterDocumentSession();
    const { view } = session;
    const shell = view.GetWrtShell();
    shell.Insert("hit");
    const node = shell.GetActiveParagraph();
    const position = new SwPosition(node, backward ? node.Len() : 0);
    try {
      shell.SetCursor(position);
      const search = view.GetSearch();
      const request = { ...search.GetSearchItem(), search: "hit" };
      expect(search.ExecSearch(request, SvxSearchCmd.FIND, backward).matches).toBe(1);
      view.SetMoveType(SwNavigationElement.RepeatSearch);
      const command = backward
        ? WRITER_COMMAND_IDS.scrollToPrevious
        : WRITER_COMMAND_IDS.scrollToNext;
      expect(view.Execute(command)).toMatchObject({ status: "executed", value: true });
      expect(search.GetFeedback()).toMatchObject({
        kind: "result",
        backward,
        result: { matches: 1, wrapped: true },
      });
      expect(shell.GetSelText()).toBe("hit");
    } finally {
      position.Dispose();
      view.SetMoveType(SwNavigationElement.Page);
      session.Close();
    }
  },
);
