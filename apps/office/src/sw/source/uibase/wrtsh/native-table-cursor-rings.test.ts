/** @fileoverview Checks actual native table editing cursor rings and formatting history. */
import { SwFormatPageDesc } from "../../core/attr/fmtpdsc";
import { RedlineFlags } from "../../../inc/IDocumentRedlineAccess";
import { RES_BREAK, RES_PAGEDESC } from "../../../inc/hintids";
import { SfxInt16Item } from "../../../../svl/source/items/intitem";
import { SvxBreak } from "../../../../editeng/inc/svxenum";
import { selectTableRow } from "../../../../../test-support/table-mouse";
import { it, expect, describe } from "vitest";
import { SwDoc } from "../../core/doc/doc";
import { SwPosition, getWriterSelectedTextRanges } from "../../core/crsr/pam";
import { SwCursor, SwTableCursor } from "../../core/crsr/swcrsr";

import { SwDocShell } from "../app/docsh";
import { SwEditWin } from "../docvw/edtwin";
import { createDocument } from "../../../../sfx2/source/doc/objsh";
import { projectWriterCharacterAttributes } from "../../core/txtnode/txatbase";
import { SwView } from "../uiview/view";
/** Requires an actual test owner. @param value - Optional owner. @returns Owner. */
function required<T>(value: T | undefined): T {
  if (value === undefined) throw new Error("Missing cursor-ring owner");
  return value;
}
/** Builds a real grid with multiple paragraphs and text in unselected columns. @returns Native owners. */
function fixture() {
  const doc = new SwDoc(),
    body = required(doc.paragraphs[0]);
  body.SetText("Body");
  const table = doc.nodes.MakeTableNode("Grid", {}, body);
  for (const width of [2000, 2000, 2000]) table.AddColumnWidth(width);
  for (let row = 0; row < 3; row++) doc.nodes.AppendTableRow(table, 3);
  const boxes = table
      .GetTabLines()
      .flatMap(
        /** Checks actual table selection behavior. @param row - Current owner. @returns Operation result. */ (
          row,
        ) => row.GetTabBoxes(),
      ),
    nodes = boxes.map(
      /** Checks actual table selection behavior. @param box - Current owner. @returns Operation result. */ (
        box,
      ) => required(box.GetParagraphs()[0]),
    );
  nodes.forEach(
    /** Checks actual table selection behavior. @param node - Current owner. @param i - Current owner. @returns Operation result. */ (
      node,
      i,
    ) => node.SetText("Cell" + i),
  );
  const tail = doc.nodes.AppendTableCellParagraph(required(boxes[4]));
  tail.SetText("Tail");
  const empty = doc.nodes.AppendTableCellParagraph(required(boxes[7]));
  const shell = new SwView(
      new SwDocShell(doc, createDocument({ id: "rings", suiteId: "writer", title: "Rings" })),
    ).GetWrtShell(),
    edit = new SwEditWin(shell.GetView());
  return { doc, body, table, boxes, nodes, tail, empty, shell, edit };
}
/** Selects the real middle column without selecting neighboring columns. @param f - Owners. @returns Displayed table owner. */
function column(f: ReturnType<typeof fixture>) {
  selectTableRow(f.edit, required(f.nodes[1]).GetIndex());
  const display = f.shell.getShellCursor() as SwTableCursor;
  display.GetPoint().Assign(required(f.nodes[1]), 0);
  display.GetMark().Assign(f.empty, 0);
  f.shell.NotifySelectionChanged();
  return display;
}
it("native circular owners attach traverse detach and retain registered endpoints", /** Checks actual table selection behavior.  @returns Operation result. */ () => {
  const f = fixture(),
    p = new SwPosition(f.body, 1),
    first = new SwCursor(p),
    second = first.Create(first),
    third = first.Create(first);
  p.Dispose();
  expect([...first.GetRingContainer()]).toEqual([first, second, third]);
  expect(first.GetPrev()).toBe(third);
  expect(third.GetNext()).toBe(first);
  expect(first.IsMultiSelection()).toBe(true);
  second.Dispose();
  expect([...first.GetRingContainer()]).toEqual([first, third]);
  third.Dispose();
  expect(first.GetPrev()).toBe(first);
  expect(first.IsMultiSelection()).toBe(false);
  expect(getWriterSelectedTextRanges(first)).toBeUndefined();
  first.Dispose();
  f.shell.Close();
});
it("default editing cursor materializes complete cell ranges separate from displayed endpoints", /** Checks actual table selection behavior.  @returns Operation result. */ () => {
  const f = fixture(),
    display = column(f),
    editing = f.shell.GetCursor(),
    ranges = [...editing.GetRingContainer()];
  expect(editing).not.toBe(display);
  expect(ranges).toHaveLength(3);
  expect(
    ranges.map(
      /** Checks actual table selection behavior. @param range - Current owner. @returns Operation result. */ (
        range,
      ) => range.GetMark().GetNode(),
    ),
  ).toEqual([f.nodes[1], f.nodes[4], f.nodes[7]]);
  expect(
    ranges.map(
      /** Checks actual table selection behavior. @param range - Current owner. @returns Operation result. */ (
        range,
      ) => range.GetPoint().GetNode(),
    ),
  ).toEqual([f.nodes[1], f.tail, f.empty]);
  expect(
    ranges.map(
      /** Checks actual table selection behavior. @param range - Current owner. @returns Operation result. */ (
        range,
      ) => range.GetMark().GetContentIndex(),
    ),
  ).toEqual([0, 0, 0]);
  expect(
    ranges.map(
      /** Checks actual table selection behavior. @param range - Current owner. @returns Operation result. */ (
        range,
      ) => range.GetPoint().GetContentIndex(),
    ),
  ).toEqual([5, 4, 0]);
  expect(
    getWriterSelectedTextRanges(editing)?.map(
      /** Checks actual table selection behavior. @param range - Current owner. @returns Operation result. */ (
        range,
      ) => [range.node, range.start, range.end],
    ),
  ).toEqual([
    [f.nodes[1], 0, 5],
    [f.nodes[4], 0, 5],
    [f.tail, 0, 4],
    [f.nodes[7], 0, 5],
  ]);
  expect(display.GetPoint().GetNode()).toBe(f.nodes[1]);
  expect(display.GetPoint().GetContentIndex()).toBe(0);
  expect(display.GetMark().GetNode()).toBe(f.empty);
  expect(display.IsChgd()).toBe(false);
  expect(display.IsCursorMovedUpdate()).toBe(false);
  expect(f.shell.GetCursor()).toBe(editing);
  expect(f.shell.GetCursor(false)).toBe(editing);
  expect(display.MakeBoxSels(editing)).toBe(editing);
  f.edit.SetSelection({ point: { nodeIndex: f.body.GetIndex(), contentIndex: 1 } });
  expect(f.shell.GetCursor().IsMultiSelection()).toBe(false);
  expect(f.shell.getShellCursor()).toBe(f.shell.GetCursor());
  expect(f.shell.HasBoxSelection()).toBe(false);
  f.shell.Close();
});
it("retains matching full-cell cursors and removes deselected or newly empty selections", /** Checks actual table selection behavior.  @returns Operation result. */ () => {
  const f = fixture(),
    display = column(f),
    editing = f.shell.GetCursor(),
    middle = required([...editing.GetRingContainer()][1]);
  display.GetPoint().Assign(required(f.nodes[4]), 1);
  display.GetMark().Assign(f.tail, 2);
  f.shell.NotifySelectionChanged();
  const retained = f.shell.GetCursor();
  expect(retained).toBe(middle);
  expect([...retained.GetRingContainer()]).toEqual([middle]);
  expect(retained.GetMark().GetNode()).toBe(f.nodes[4]);
  expect(retained.GetMark().GetContentIndex()).toBe(0);
  expect(retained.GetPoint().GetNode()).toBe(f.tail);
  expect(retained.GetPoint().GetContentIndex()).toBe(4);
  display.ActualizeSelection([]);
  expect(display.MakeBoxSels(retained)).toBe(retained);
  expect(retained.HasMark()).toBe(false);
  expect(display.IsChgd()).toBe(false);
  f.shell.Close();
});
it("false refresh keeps represented selected boxes until default endpoint refresh", /** Checks actual table selection behavior.  @returns Operation result. */ () => {
  const f = fixture(),
    display = column(f),
    editing = f.shell.GetCursor();
  display.GetPoint().Assign(required(f.nodes[0]), 0);
  expect(f.shell.GetCursor(false)).toBe(editing);
  expect([...editing.GetRingContainer()]).toHaveLength(3);
  expect([...f.shell.GetCursor().GetRingContainer()]).toHaveLength(6);
  expect(display.GetSelectedBoxes()).toEqual([
    f.boxes[0],
    f.boxes[1],
    f.boxes[3],
    f.boxes[4],
    f.boxes[6],
    f.boxes[7],
  ]);
  f.shell.Close();
});
it("mixed native rings ignore collapsed owners without expanding selected text", /** Checks native marked and collapsed ownership. @returns Nothing. */ () => {
  const f = fixture(),
    position = new SwPosition(f.body, 1),
    selected = new SwCursor(position),
    collapsed = selected.Create(selected);
  position.Dispose();
  selected.SetMark();
  selected.GetPoint().Assign(f.body, 3);
  expect(getWriterSelectedTextRanges(selected)).toEqual([{ node: f.body, start: 1, end: 3 }]);
  expect(collapsed.HasMark()).toBe(false);
  collapsed.Dispose();
  selected.Dispose();
  f.shell.Close();
});
it("dirty duplicate boxes retain selected owners and detach an unrelated marked range", /** Checks native dirty reconciliation. @returns Nothing. */ () => {
  const f = fixture(),
    display = column(f),
    editing = f.shell.GetCursor(),
    selected = [...editing.GetRingContainer()],
    unrelated = editing.Create(editing);
  unrelated.GetPoint().Assign(f.body, 1);
  unrelated.SetMark();
  unrelated.GetPoint().Assign(f.body, 3);
  display.InsertBox(required(f.boxes[1]));
  expect(display.IsChgd()).toBe(true);
  expect(display.GetSelectedBoxesCount()).toBe(3);
  expect(display.MakeBoxSels(editing)).toBe(editing);
  expect([...editing.GetRingContainer()]).toEqual(selected);
  expect(unrelated.GetNext()).toBe(unrelated);
  expect(display.IsChgd()).toBe(false);
  f.shell.Close();
});
describe("native table character ring history", /** Checks actual table selection behavior.  @returns Operation result. */ () => {
  it("uses the typing attributes of empty selected cells when toggling bold", /** Checks the native table cursor ring including zero-length marks. @returns Nothing. */ () => {
    const f = fixture();
    try {
      const cells = [
        required(f.nodes[1]),
        required(f.nodes[4]),
        f.tail,
        required(f.nodes[7]),
        f.empty,
      ];
      for (const node of cells) node.SetText("");
      column(f);
      const text = f.shell.GetTextShell();
      expect(text.GetCharacterFormatState("bold")).toBe("off");
      for (const enabled of [true, false]) {
        expect(f.shell.ToggleCharacterFormat("bold")).toBe(true);
        for (const node of cells)
          expect(projectWriterCharacterAttributes(node.GetCharacterItemsAt(0)).bold).toBe(enabled);
        expect(text.GetCharacterFormatState("bold")).toBe(enabled ? "on" : "off");
      }
      expect(f.shell.Undo()).toBe(true);
      expect(text.GetCharacterFormatState("bold")).toBe("on");
    } finally {
      f.shell.Close();
    }
  });
  it.each(["bold", "italic"] as const)(
    "formats full selected cells with %s and one history unit",
    /** Checks actual table selection behavior. @param format - Current owner. @returns Operation result. */ (
      format,
    ) => {
      const f = fixture(),
        display = column(f),
        point = display.GetPoint().GetNode(),
        mark = display.GetMark().GetNode();
      expect(f.shell.ToggleCharacterFormat(format)).toBe(true);
      for (const node of [required(f.nodes[1]), required(f.nodes[4]), f.tail, required(f.nodes[7])])
        expect(node.GetTextRangeFormatState(0, node.Len(), format)).toBe("on");
      for (const i of [0, 2, 3, 5, 6, 8])
        expect(required(f.nodes[i]).GetTextRangeFormatState(0, 5, format)).toBe("off");
      expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(1);
      expect(f.shell.HasBoxSelection()).toBe(true);
      expect(f.shell.getShellCursor().GetPoint().GetNode()).toBe(point);
      expect(f.shell.getShellCursor().GetMark().GetNode()).toBe(mark);
      expect(f.shell.Undo()).toBe(true);
      expect(f.shell.HasBoxSelection()).toBe(true);
      expect([...f.shell.GetCursor().GetRingContainer()]).toHaveLength(3);
      for (const node of [required(f.nodes[1]), required(f.nodes[4]), f.tail, required(f.nodes[7])])
        expect(node.GetTextRangeFormatState(0, node.Len(), format)).toBe("off");
      expect(f.shell.Redo()).toBe(true);
      for (const node of [required(f.nodes[1]), required(f.nodes[4]), f.tail, required(f.nodes[7])])
        expect(node.GetTextRangeFormatState(0, node.Len(), format)).toBe("on");
      expect(f.shell.getShellCursor().GetPoint().GetNode()).toBe(point);
      expect(f.shell.getShellCursor().GetMark().GetNode()).toBe(mark);
      expect(f.shell.HasBoxSelection()).toBe(true);
      f.shell.Close();
    },
  );
  it("applies a font size once to an entirely empty column", /** Tests the history boundary and the first typed character after leaving table mode. @returns Nothing. */ () => {
    const f = fixture();
    try {
      const cells = [
        required(f.nodes[1]),
        required(f.nodes[4]),
        f.tail,
        required(f.nodes[7]),
        f.empty,
      ];
      for (const node of cells) node.SetText("");
      column(f);
      expect(f.shell.SetFontSize(19)).toBe(true);
      expect(f.shell.SetFontSize(19)).toBe(false);
      expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(1);
      expect(f.shell.Undo()).toBe(true);
      expect(f.shell.Redo()).toBe(true);
      for (const node of cells) {
        const items = node.GetCharacterItemsAt(0);
        try {
          expect(projectWriterCharacterAttributes(items).fontSizeTwips).toBe(380);
        } finally {
          items.Dispose();
        }
      }
      f.shell.ClearMark();
      f.shell.SetPaM(new SwPosition(f.empty, 0));
      f.shell.Insert("X");
      expect(f.empty.GetText()).toBe("X");
      const typed = f.empty.GetCharacterItemsAt(1);
      try {
        expect(projectWriterCharacterAttributes(typed).fontSizeTwips).toBe(380);
      } finally {
        typed.Dispose();
      }
    } finally {
      f.shell.Close();
    }
  });
  it.each(["family", "size", "color", "highlight"] as const)(
    "applies %s to full native selected cell text and restores history",
    /** Checks actual table selection behavior. @param property - Current owner. @returns Operation result. */ (
      property,
    ) => {
      const f = fixture();
      column(f);
      /** Reads the first character or the empty cell's insertion attributes. @param node - Original paragraph. @returns Formatting snapshot. */
      function value(node: typeof f.body) {
        const items = node.GetCharacterItemsAt(Math.min(node.Len(), 1));
        try {
          return projectWriterCharacterAttributes(items);
        } finally {
          items.Dispose();
        }
      }
      const original = value(f.empty);
      expect(
        property === "family"
          ? f.shell.SetFontFamily("Liberation Sans")
          : property === "size"
            ? f.shell.SetFontSize(18)
            : f.shell.SetCharacterColor(property === "color" ? "color" : "highlight", "#123456"),
      ).toBe(true);
      for (const node of [
        required(f.nodes[1]),
        required(f.nodes[4]),
        f.tail,
        f.empty,
        required(f.nodes[7]),
      ]) {
        const attributes = value(node);
        expect(
          property === "family"
            ? attributes.fontFamily
            : property === "size"
              ? attributes.fontSizeTwips
              : attributes[property],
        ).toBe(property === "family" ? "Liberation Sans" : property === "size" ? 360 : "#123456");
      }
      expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(1);
      const applied = value(f.empty);
      expect(f.shell.Undo()).toBe(true);
      expect(value(f.empty)).toEqual(original);
      expect(f.shell.HasBoxSelection()).toBe(true);
      expect(f.shell.Redo()).toBe(true);
      expect(value(f.empty)).toEqual(applied);
      expect(f.shell.HasBoxSelection()).toBe(true);
      expect(required(f.nodes[0]).GetText()).toBe("Cell0");
      expect(value(required(f.nodes[0]))).not.toEqual(value(required(f.nodes[1])));
      f.shell.Close();
    },
  );
});

it("Delete before a table removes only an empty paragraph and transfers a direct break reversibly", /** Checks actual section nodes, cursor and history. @returns Nothing. */ () => {
  const { shell, body, table, nodes, doc } = fixture();
  try {
    const frame = table.GetFrameFormat();
    const position = new SwPosition(body, body.Len());
    shell.SetCursor(position);
    position.Dispose();
    expect(shell.DelRight()).toBe(false);
    expect(body.GetText()).toBe("Body");
    body.SetText("");
    body.SetAttr(new SwFormatPageDesc("Standard", 3));
    body.SetAttr(new SfxInt16Item(RES_BREAK, SvxBreak.PageBefore));
    frame.SetFormatAttr(new SfxInt16Item(RES_BREAK, SvxBreak.PageAfter));
    const start = new SwPosition(body, 0);
    shell.SetCursor(start);
    start.Dispose();
    expect(shell.DelRight()).toBe(true);
    expect(doc.nodes.entries()).not.toContain(body);
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(nodes[0]);
    expect((frame.GetAttrSet().GetItemIfSet(RES_BREAK, false) as SfxInt16Item).GetValue()).toBe(
      SvxBreak.PageBefore,
    );
    expect(
      (frame.GetAttrSet().GetItemIfSet(RES_PAGEDESC, false) as SwFormatPageDesc).GetNumOffset(),
    ).toBe(3);
    expect(shell.Undo()).toBe(true);
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(body);
    expect((frame.GetAttrSet().GetItemIfSet(RES_BREAK, false) as SfxInt16Item).GetValue()).toBe(
      SvxBreak.PageAfter,
    );
    expect(frame.GetAttrSet().GetItemIfSet(RES_PAGEDESC, false)).toBeUndefined();
    expect(
      (body.GetpSwAttrSet()?.GetItemIfSet(RES_PAGEDESC, false) as SwFormatPageDesc).GetNumOffset(),
    ).toBe(3);
    expect(shell.Redo()).toBe(true);
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(nodes[0]);
    expect(shell.DelLeft()).toBe(false);
    expect(nodes[0]?.GetText()).toBe("Cell0");
  } finally {
    shell.Close();
  }
});

it("keeps a tracked empty paragraph before the table and supports deletion without retaining undo", /** Verifies the full paragraph guard and disabled history path. @returns Nothing. */ () => {
  const { shell, body, doc, nodes } = fixture();
  try {
    body.SetText("");
    const start = new SwPosition(body, 0);
    shell.SetCursor(start);
    start.Dispose();
    const access = doc.GetIDocumentRedlineAccess();
    const original = access.GetRedlineFlags();
    access.SetRedlineFlags(original | RedlineFlags.On);
    expect(shell.DelRight()).toBe(false);
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(body);
    access.SetRedlineFlags(original);
    doc.GetUndoManager().DoUndo(false);
    expect(shell.DelRight()).toBe(true);
    expect(doc.nodes.indexOfOrUndefined(body)).toBeUndefined();
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(nodes[0]);
    expect(shell.Undo()).toBe(false);
  } finally {
    shell.Close();
  }
});

it("Escape releases all editing ranges at the displayed table point without history", /** Checks cancellation after materializing complete cell ranges. @returns Nothing. */ () => {
  const f = fixture();
  try {
    const display = column(f);
    const point = display.GetPoint().GetNode();
    const offset = display.GetPoint().GetContentIndex();
    expect(f.shell.GetCursor().IsMultiSelection()).toBe(true);
    expect(f.edit.CancelSelection()).toBe(true);
    expect(f.shell.IsTableMode()).toBe(false);
    const cursor = f.shell.GetCursor();
    expect(cursor.IsMultiSelection()).toBe(false);
    expect(cursor.HasMark()).toBe(false);
    expect(cursor.GetPoint().GetNode()).toBe(point);
    expect(cursor.GetPoint().GetContentIndex()).toBe(offset);
    expect(f.edit.CancelSelection()).toBe(false);
    expect(f.shell.Undo()).toBe(false);
  } finally {
    f.shell.Close();
  }
});

for (const backward of [false, true]) {
  for (const key of ["Delete", "Backspace", "type"]) {
    it(`preserves the moving cell for tracked ${key} backward=${backward}`, /** Exercises a multi-paragraph selection with a trailing empty paragraph. @returns Nothing. */ () => {
      const f = fixture();
      try {
        const access = f.doc.GetIDocumentRedlineAccess();
        access.SetRedlineFlags(access.GetRedlineFlags() | RedlineFlags.On);
        const display = column(f);
        if (!backward) display.Exchange();
        const active = display.GetPoint().GetNode();
        const revision = f.shell.GetCursorRevealRevision();
        expect(
          key === "type"
            ? f.shell.Insert("X")
            : key === "Delete"
              ? f.edit.DeleteRight()
              : f.edit.DeleteLeft(),
        ).toBe(true);
        expect(f.shell.IsTableMode()).toBe(false);
        expect(f.shell.GetCursor().GetPoint().GetNode().GetIndex()).toBe(active.GetIndex());
        if (key !== "type") expect(f.shell.GetCursorRevealRevision()).toBeGreaterThan(revision);
        expect(f.shell.Undo()).toBe(true);
        expect(f.shell.GetTableCrs()?.GetSelectedBoxesCount()).toBe(3);
        const restored = f.shell.GetCursorRevealRevision();
        expect(f.shell.Redo()).toBe(true);
        if (key !== "type") expect(f.shell.GetCursorRevealRevision()).toBeGreaterThan(restored);
        expect(f.shell.GetCursor().GetPoint().GetNode().GetIndex()).toBe(active.GetIndex());
      } finally {
        f.shell.Close();
      }
    });
  }
}

for (const tracked of [true, false]) {
  it(`reveals the cursor after clearing empty cells without creating history tracked=${tracked}`, /** Checks the empty range path of SwWrtShell::DelRight. @returns Nothing. */ () => {
    const f = fixture();
    try {
      const access = f.doc.GetIDocumentRedlineAccess();
      if (tracked) access.SetRedlineFlags(access.GetRedlineFlags() | RedlineFlags.On);
      for (const node of f.nodes.slice(0, 3)) node.SetText("");
      selectTableRow(f.edit, required(f.nodes[0]).GetIndex());
      expect(f.shell.IsTableMode()).toBe(true);
      const revision = f.shell.GetCursorRevealRevision();
      expect(f.edit.DeleteRight()).toBe(true);
      expect(f.shell.GetCursorRevealRevision()).toBe(revision + 1);
      expect(f.shell.IsTableMode()).toBe(false);
      expect(f.shell.Undo()).toBe(false);
    } finally {
      f.shell.Close();
    }
  });
}

for (const leading of [true, false]) {
  it(`clears a column with a ${leading ? "leading" : "trailing"} nested table in one action`, /** Exercises cell section boundaries without erasing other columns. @returns Nothing. */ () => {
    const f = fixture();
    try {
      const box = required(f.boxes[4]);
      const inner = f.doc.nodes.MakeTableNodeBefore(
        leading ? required(f.nodes[4]) : box.GetStartNode().EndOfSectionNode(),
        "Inner",
        { width: 1800 },
      );
      inner.AddColumnWidth(900);
      inner.AddColumnWidth(900);
      const cells = f.doc.nodes.AppendTableRow(inner, 2).GetTabBoxes();
      const left = required(required(cells[0]).GetParagraphs()[0]),
        right = required(required(cells[1]).GetParagraphs()[0]);
      left.SetText("A");
      right.SetText("B");
      column(f);
      expect(f.edit.DeleteLeft()).toBe(true);
      expect(f.shell.IsTableMode()).toBe(false);
      expect([left.GetText(), right.GetText(), f.nodes[4]?.GetText()]).toEqual(["", "", ""]);
      expect(f.nodes[3]?.GetText()).toBe("Cell3");
      expect(f.nodes[5]?.GetText()).toBe("Cell5");
      expect(f.shell.Undo()).toBe(true);
      expect(f.shell.GetTableCrs()?.GetSelectedBoxesCount()).toBe(3);
      expect([left.GetText(), right.GetText(), f.nodes[4]?.GetText(), f.tail.GetText()]).toEqual([
        "A",
        "B",
        "Cell4",
        "Tail",
      ]);
      expect(f.shell.Redo()).toBe(true);
      expect([left.GetText(), right.GetText(), f.nodes[4]?.GetText()]).toEqual(["", "", ""]);
    } finally {
      f.shell.Close();
    }
  });
}

for (const replacement of [true, false]) {
  it(`keeps the outer cell active after ${replacement ? "replacement" : "deletion"} beside a leading nested table`, /** Checks the displayed point and history apart from the editing ring. @returns Nothing. */ () => {
    const f = fixture();
    const outer = required(f.nodes[4]);
    const point = new SwPosition(f.tail, 2),
      mark = new SwPosition(required(f.nodes[5]), 1);
    try {
      const inner = f.doc.nodes.MakeTableNodeBefore(outer, "Inner", { width: 1800 });
      inner.AddColumnWidth(1800);
      const nested = required(
        required(f.doc.nodes.AppendTableRow(inner, 1).GetTabBoxes()[0]).GetParagraphs()[0],
      );
      nested.SetText("Nested");
      f.shell.UpdateCursor(point, mark);
      expect(f.shell.GetTableCrs()?.GetSelectedBoxesCount()).toBe(2);
      expect(replacement ? f.shell.Insert("X") : f.edit.DeleteRight()).toBe(true);
      /** Checks the surviving paragraph and offset. @returns Nothing. */
      function checkCaret() {
        const current = f.shell.GetCursor().GetPoint();
        expect(current.GetNode()).toBe(outer);
        expect(current.GetContentIndex()).toBe(replacement ? 1 : 0);
        expect(outer.GetText()).toBe(replacement ? "X" : "");
        expect(nested.GetText()).toBe("");
      }
      checkCaret();
      expect(f.shell.Undo()).toBe(true);
      expect(f.shell.GetTableCrs()?.GetSelectedBoxesCount()).toBe(2);
      expect([nested.GetText(), outer.GetText(), f.tail.GetText()]).toEqual([
        "Nested",
        "Cell4",
        "Tail",
      ]);
      expect(f.shell.Redo()).toBe(true);
      checkCaret();
    } finally {
      point.Dispose();
      mark.Dispose();
      f.shell.Close();
    }
  });
}
