/** @fileoverview Ports structural Writer review scenarios from tdf146145 and uiwriter10. */
import { assert, expect, it } from "vitest";
import { SfxUInt32Item } from "../../../svl/source/items/intitem";
import { SvxPrintItem } from "../../../editeng/inc/prntitem";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { RES_PRINT } from "../../inc/hintids";
import { getWriterSlotId } from "../../sdi/swriter";
import { SwPosition } from "../../source/core/crsr/pam";
import { SwRangeRedline, SwRedlineData } from "../../source/core/doc/docredln";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import { GetTextChangesOnly } from "../../source/core/table/swtable-redline";
import { WRITER_COMMAND_IDS as Commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";

/** Creates the original native table and editable paragraph owners. @param rows - Number of physical rows. @param columns - Number of physical columns. @returns Original Writer table and shell. */
function fixture(rows: number, columns: number) {
  const session = createWriterDocumentSession(),
    view = session.view,
    shell = view.GetWrtShell(),
    doc = shell.GetDoc(),
    table = doc.nodes.MakeTableNode("Tracked", { width: columns * 1200 }, doc.paragraphs[0]),
    cells: SwTextNode[][] = [];
  for (let index = 0; index < columns; index++) table.AddColumnWidth(1200);
  for (let index = 0; index < rows; index++) {
    const line = doc.nodes.AppendTableRow(table, columns),
      texts: SwTextNode[] = [];
    for (const box of line.GetTabBoxes()) {
      const text = box.GetParagraphs()[0];
      assert(text);
      texts.push(text);
    }
    cells.push(texts);
  }
  return {
    session,
    view,
    shell,
    doc,
    table,
    cells,
    ranges: doc.GetIDocumentRedlineAccess().GetRedlineTable(),
  };
}

/** Authors an original imported text range and row or cell marker. @param node - Actual text owner. @param type - Native redline type. @param column - Whether the change marks its column. @param author - Native author index. @returns Live range. */
function mark(node: SwTextNode, type: RedlineType, column = false, author = 0): SwRangeRedline {
  const box = node.GetTableBox(),
    line = box?.GetUpper();
  assert(box && line);
  (column ? box : line).ClaimFrameFormat().SetFormatAttr(new SvxPrintItem(RES_PRINT, false));
  const first = new SwPosition(node, 0),
    last = new SwPosition(node, node.Len());
  try {
    const change = new SwRangeRedline(
      new SwRedlineData(type, author, new DateTime(DateTime.EMPTY), 0, ""),
      last,
      first,
    );
    node.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().Insert(change);
    return change;
  } finally {
    last.Dispose();
    first.Dispose();
  }
}

/** Parks the collapsed caret after the cell text, outside its inline change. @param shell - Current editing shell. @param node - Original paragraph. @returns Nothing. */
function focusEnd(shell: ReturnType<typeof fixture>["shell"], node: SwTextNode): void {
  const end = new SwPosition(node, node.Len());
  try {
    shell.UpdateCursor(end);
  } finally {
    end.Dispose();
  }
}

it.each([
  [RedlineType.Delete, Commands.acceptTrackedChange],
  [RedlineType.Insert, Commands.rejectTrackedChange],
] as const)(
  "reviews all three changes of a structural row from its trailing caret (%i)",
  /** Ports structural row removal and undo from tdf146145. @param type - Native structural change. @param command - Original review slot. @returns Nothing. */ (
    type,
    command,
  ) => {
    const f = fixture(4, 3);
    try {
      const row = f.cells[0],
        normal = f.cells[1]?.[0];
      assert(row && row[0] && normal);
      const original = row.map(
        /** Adds one original full-text change in each cell. @param node - Cell content. @returns Original redline. */ (
          node,
        ) => {
          node.SetText("changed");
          return mark(node, type);
        },
      );
      f.shell.FocusNode(normal);
      expect(f.view.QueryState(command).enabled).toBe(false);
      focusEnd(f.shell, row[0]);
      expect(f.view.QueryState(command).enabled).toBe(true);
      expect(f.view.Execute(command).status).toBe("executed");
      for (let pass = 0; pass < 2; ++pass) {
        expect(f.table.GetTabLines()).toHaveLength(3);
        expect(f.ranges.entries()).toHaveLength(0);
        expect(f.shell.GetCursor().GetPoint().GetNode()).toBe(normal);
        expect(f.shell.Undo()).toBe(true);
        expect(f.table.GetTabLines()).toHaveLength(4);
        expect(f.ranges.entries()).toEqual(original);
        expect(row[0].GetText()).toBe("changed");
        expect(f.table.GetTabLines()[0]?.GetRedlineType()).toBe(type);
        expect(f.shell.Redo()).toBe(true);
      }
    } finally {
      f.session.Close();
    }
  },
);

it.each([
  [RedlineType.Delete, Commands.rejectTrackedChange],
  [RedlineType.Insert, Commands.acceptTrackedChange],
] as const)(
  "keeps the reviewed physical row and clears its tracking marker (%i)",
  /** Verifies explicit marker ownership and reversible review. @param type - Native change type. @param command - Review slot. @returns Nothing. */ (
    type,
    command,
  ) => {
    const f = fixture(2, 2);
    try {
      const row = f.cells[0];
      assert(row && row[0]);
      for (const node of row) {
        node.SetText("keep");
        mark(node, type);
      }
      focusEnd(f.shell, row[0]);
      expect(f.view.Execute(command).status).toBe("executed");
      const line = f.table.GetTabLines()[0];
      assert(line);
      expect(f.table.GetTabLines()).toHaveLength(2);
      expect(GetTextChangesOnly(line.GetFrameFormat(), false)).toBe(true);
      expect(row[0].GetText()).toBe("keep");
      expect(f.ranges.entries()).toHaveLength(0);
      expect(f.shell.Undo()).toBe(true);
      expect(GetTextChangesOnly(line.GetFrameFormat(), false)).toBe(false);
      expect(line.GetRedlineType()).toBe(type);
      expect(f.shell.Redo()).toBe(true);
      expect(f.ranges.entries()).toHaveLength(0);
    } finally {
      f.session.Close();
    }
  },
);

it("retains other change owners when accepting one tracked cell removes its column", /** Ports native early column finalization and verifies complete history for WRITER-848. @returns Nothing. */ () => {
  const f = fixture(2, 3);
  try {
    const top = f.cells[0]?.[1],
      bottom = f.cells[1]?.[1],
      kept = f.cells[1]?.[2];
    assert(top && bottom && kept);
    top.SetText("deleted");
    bottom.SetText("different author");
    kept.SetText("retained");
    const first = mark(top, RedlineType.Delete, true),
      other = mark(bottom, RedlineType.Delete, true, 1),
      command = Commands.acceptTrackedChange;
    f.shell.FocusNode(kept);
    expect(f.view.QueryState(command).enabled).toBe(false);
    expect(
      f.view.Execute(command, [new SfxUInt32Item(getWriterSlotId(command), first.GetId())]).status,
    ).toBe("executed");
    expect(f.table.GetTabSortBoxes().size()).toBe(4);
    expect(f.ranges.entries()).toHaveLength(0);
    expect(f.shell.Undo()).toBe(true);
    expect(f.table.GetTabSortBoxes().size()).toBe(6);
    expect(f.ranges.entries()).toEqual([first, other]);
    expect(bottom.GetText()).toBe("different author");
    expect(f.shell.Redo()).toBe(true);
    expect(f.table.GetTabSortBoxes().size()).toBe(4);
  } finally {
    f.session.Close();
  }
});

it("accepts all change ranges of an actual table selection in reverse cell order", /** Ports the table-selection tdf147182 review path. @returns Nothing. */ () => {
  const f = fixture(3, 2);
  try {
    const deleted = f.cells[0],
      inserted = f.cells[2];
    assert(deleted && inserted && deleted[0]);
    for (const text of deleted) {
      text.SetText("deleted");
      mark(text, RedlineType.Delete);
    }
    for (const text of inserted) {
      text.SetText("inserted");
      mark(text, RedlineType.Insert);
    }
    f.shell.FocusNode(deleted[0]);
    expect(f.view.Execute(Commands.selectTable).status).toBe("executed");
    expect(f.shell.IsTableMode()).toBe(true);
    expect(f.view.Execute(Commands.acceptTrackedChange).status).toBe("executed");
    expect(f.table.GetTabLines()).toHaveLength(2);
    expect(f.ranges.entries()).toHaveLength(0);
    expect(f.shell.IsTableMode()).toBe(false);
    expect(f.shell.Undo()).toBe(true);
    expect(f.table.GetTabLines()).toHaveLength(3);
    expect(f.ranges.entries()).toHaveLength(4);
    expect(f.shell.IsTableMode()).toBe(true);
    expect(f.shell.Redo()).toBe(true);
    expect(f.table.GetTabLines()).toHaveLength(2);
  } finally {
    f.session.Close();
  }
});

it("rejects the structural column group and skips a neighboring author", /** Checks the native column grouping path from outside changed text. @returns Nothing. */ () => {
  const f = fixture(2, 2);
  try {
    const first = f.cells[0]?.[0],
      next = f.cells[1]?.[0],
      other = f.cells[1]?.[1];
    assert(first && next && other);
    first.SetText("matching");
    next.SetText("matching");
    other.SetText("different");
    const original = [
      mark(first, RedlineType.Delete, true),
      mark(next, RedlineType.Delete, true),
      mark(other, RedlineType.Delete, true, 1),
    ];
    focusEnd(f.shell, first);
    expect(f.view.Execute(Commands.rejectTrackedChange).status).toBe("executed");
    expect(f.ranges.entries()).toEqual([original[2]]);
    expect(f.table.GetTabSortBoxes().size()).toBe(4);
    expect(f.shell.Undo()).toBe(true);
    expect(f.ranges.entries()).toEqual(original);
  } finally {
    f.session.Close();
  }
});

it("removes the whole table when the accepted structural column is its only column", /** Checks whole-table retention and the remaining redlines on undo. @returns Nothing. */ () => {
  const f = fixture(2, 1);
  try {
    const first = f.cells[0]?.[0],
      next = f.cells[1]?.[0];
    assert(first && next);
    first.SetText("one");
    next.SetText("two");
    const original = [mark(first, RedlineType.Delete, true), mark(next, RedlineType.Delete, true)];
    focusEnd(f.shell, first);
    expect(f.view.Execute(Commands.acceptTrackedChange).status).toBe("executed");
    expect(f.doc.GetTables()).toHaveLength(0);
    expect(f.ranges.entries()).toHaveLength(0);
    expect(f.shell.Undo()).toBe(true);
    expect(f.doc.GetTables()).toEqual([f.table]);
    expect(f.ranges.entries()).toEqual(original);
    expect(f.shell.Redo()).toBe(true);
    expect(f.doc.GetTables()).toHaveLength(0);
  } finally {
    f.session.Close();
  }
});

it("preserves the unrecorded native fallback when a row no longer classifies as structural", /** Covers the source FIXME about undoing the fallback marker reset. @returns Nothing. */ () => {
  const f = fixture(2, 2);
  try {
    const first = f.cells[0]?.[0],
      plain = f.cells[0]?.[1],
      line = f.table.GetTabLines()[0];
    assert(first && plain && line);
    first.SetText("deleted");
    plain.SetText("not tracked");
    const redline = mark(first, RedlineType.Delete);
    f.shell.FocusNode(first);
    expect(f.view.Execute(Commands.acceptTrackedChange).status).toBe("executed");
    expect(f.table.GetTabLines()).toHaveLength(2);
    expect(first.GetText()).toBe("");
    expect(GetTextChangesOnly(line.GetFrameFormat(), false)).toBe(true);
    expect(f.shell.Undo()).toBe(true);
    expect(f.ranges.entries()).toEqual([redline]);
    expect(first.GetText()).toBe("deleted");
    expect(GetTextChangesOnly(line.GetFrameFormat(), false)).toBe(true);
  } finally {
    f.session.Close();
  }
});
