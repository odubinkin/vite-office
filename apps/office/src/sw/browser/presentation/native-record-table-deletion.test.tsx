/** @fileoverview Ports native Writer structural change recording and ODT review scenarios. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it, vi } from "vitest";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { SfxUInt32Item } from "../../../svl/source/items/intitem";
import { CH_TXT_TRACKED_DUMMY_CHAR } from "../../inc/hintids";
import { RedlineFlags } from "../../inc/IDocumentRedlineAccess";
import { getWriterSlotId } from "../../sdi/swriter";
import { SwPosition } from "../../source/core/crsr/pam";
import { InsertRedlineAuthor, SwRangeRedline, SwRedlineData } from "../../source/core/doc/docredln";
import { GetTextChangesOnly } from "../../source/core/table/swtable-redline";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { WRITER_COMMAND_IDS as Commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Sets the existing native change-recording mode used by loaded Writer documents. @param doc - Original document owner. @returns Nothing. */
function record(doc: ReturnType<typeof fixture>["doc"]): void {
  doc.GetIDocumentRedlineAccess().SetRedlineFlags(RedlineFlags.On | RedlineFlags.ShowMask);
}

/** Builds a table with editable original paragraphs. @param rows - Number of rows. @param columns - Number of columns. @returns Original Writer owners and cell paragraphs. */
function fixture(rows: number, columns: number) {
  const session = createWriterDocumentSession(),
    view = session.view,
    shell = view.GetWrtShell(),
    doc = shell.GetDoc(),
    table = doc.nodes.MakeTableNode("Recorded table", { width: columns * 1200 }, doc.paragraphs[0]),
    cells: SwTextNode[][] = [];
  for (let column = 0; column < columns; ++column) table.AddColumnWidth(1200);
  for (let row = 0; row < rows; ++row) {
    const line = doc.nodes.AppendTableRow(table, columns),
      paragraphs: SwTextNode[] = [];
    for (const box of line.GetTabBoxes()) {
      const node = box.GetParagraphs()[0];
      assert(node);
      paragraphs.push(node);
    }
    cells.push(paragraphs);
  }
  record(doc);
  return { session, view, shell, doc, table, cells, access: doc.GetIDocumentRedlineAccess() };
}

/** Accepts or rejects a specific native range as the source indexed review does. @param view - Active Writer view. @param command - Native review slot. @param change - Original tracked change. @returns Nothing. */
function review(
  view: ReturnType<typeof fixture>["view"],
  command: typeof Commands.acceptTrackedChange | typeof Commands.rejectTrackedChange,
  change: SwRangeRedline | undefined,
): void {
  assert(change);
  expect(
    view.Execute(command, [new SfxUInt32Item(getWriterSlotId(command), change.GetId())]).status,
  ).toBe("executed");
}

it.each([
  [Commands.deleteRows, 2, 0],
  [Commands.deleteColumns, 1, 1],
] as const)(
  "records %s, reloads its ODT markers and deletes the physical area after review",
  /** Ports the native row and column ODT recording sequences. @param command - Structural delete slot. @param count - Expected tracked changes. @param survivors - Expected remaining physical cell count. @returns Completion. */ async (
    command,
    count,
    survivors,
  ) => {
    const f = fixture(1, 2);
    const metadata = { title: "Recorded deletion" };
    try {
      const [first, next] = f.cells[0] ?? [];
      assert(first && next);
      first.SetText("first");
      next.SetText("second");
      f.shell.FocusNode(first);
      expect(f.view.Execute(command).status).toBe("executed");
      expect(f.table.GetTabSortBoxes().size()).toBe(2);
      expect(f.access.GetRedlineTable().entries()).toHaveLength(count);
      if (command === Commands.deleteRows)
        expect(f.view.QueryState(Commands.deleteColumns).enabled).toBe(false);
      expect(first.GetText()).toBe("first");
      expect(f.shell.Undo()).toBe(true);
      expect(f.access.GetRedlineTable().entries()).toHaveLength(0);
      expect(f.shell.Redo()).toBe(true);
      const loaded = await readOdtDocument(await writeOdtDocument(f.doc, metadata), metadata);
      const session = createWriterDocumentSession();
      try {
        session.docShell.ReplaceDocument(loaded.document, session.docShell.GetDocumentState(), {
          kind: "untitled",
          name: metadata.title,
        });
        const table = loaded.document.GetTables()[0],
          access = loaded.document.GetIDocumentRedlineAccess();
        assert(table);
        expect(access.IsRedlineOn()).toBe(true);
        const ranges = access.GetRedlineTable();
        expect(ranges.entries()).toHaveLength(count);
        const affected = table.GetTabLines()[0],
          cell = affected?.GetTabBoxes()[0];
        assert(affected && cell);
        expect(
          GetTextChangesOnly(
            command === Commands.deleteRows ? affected.GetFrameFormat() : cell.GetFrameFormat(),
            false,
          ),
        ).toBe(false);
        if (count > 1) {
          review(session.view, Commands.acceptTrackedChange, ranges.entries()[0]);
          expect(table.GetTabSortBoxes().size()).toBe(2);
        }
        review(session.view, Commands.acceptTrackedChange, ranges.entries()[0]);
        expect(loaded.document.GetTables()[0]?.GetTabSortBoxes().size() ?? 0).toBe(survivors);
        expect(session.view.GetWrtShell().Undo()).toBe(true);
        expect(loaded.document.GetTables()[0]?.GetTabSortBoxes().size()).toBe(2);
        expect(session.view.GetWrtShell().Redo()).toBe(true);
        expect(loaded.document.GetTables()[0]?.GetTabSortBoxes().size() ?? 0).toBe(survivors);
      } finally {
        session.Close();
      }
    } finally {
      f.session.Close();
    }
  },
);

it("records one dummy for an empty row and one for each empty selected column cell", /** Verifies source placeholder placement and recording Undo ownership. @returns Nothing. */ () => {
  const f = fixture(2, 2);
  try {
    const [first, right] = f.cells[0] ?? [],
      lower = f.cells[1]?.[0];
    assert(first && right && lower);
    f.shell.FocusNode(first);
    expect(f.view.Execute(Commands.deleteRows).status).toBe("executed");
    expect(first.GetText()).toBe(CH_TXT_TRACKED_DUMMY_CHAR);
    expect(right.GetText()).toBe("");
    expect(lower.GetText()).toBe("");
    expect(f.access.GetRedlineTable().entries()).toHaveLength(1);
    expect(f.view.QueryState(Commands.deleteRows).enabled).toBe(false);
    expect(f.shell.Undo()).toBe(true);
    expect(first.GetText()).toBe("");
    expect(f.view.Execute(Commands.deleteColumns).status).toBe("executed");
    expect(first.GetText()).toBe(CH_TXT_TRACKED_DUMMY_CHAR);
    expect(lower.GetText()).toBe(CH_TXT_TRACKED_DUMMY_CHAR);
    expect(right.GetText()).toBe("");
    expect(f.access.GetRedlineTable().entries()).toHaveLength(2);
    review(f.view, Commands.rejectTrackedChange, f.access.GetRedlineTable().entries()[0]);
    expect(first.GetText()).toBe(CH_TXT_TRACKED_DUMMY_CHAR);
    expect(f.table.GetTabSortBoxes().size()).toBe(4);
    expect(f.shell.Undo()).toBe(true);
    expect(f.shell.Undo()).toBe(true);
    expect(first.GetText()).toBe("");
    expect(lower.GetText()).toBe("");
    expect(f.shell.Redo()).toBe(true);
    expect(f.shell.Redo()).toBe(true);
    expect(f.access.GetRedlineTable().entries()).toHaveLength(1);
    expect(first.GetText()).toBe(CH_TXT_TRACKED_DUMMY_CHAR);
  } finally {
    f.session.Close();
  }
});

it.each([
  [Commands.deleteRows, 1, 2, 2],
  [Commands.deleteColumns, 2, 1, 2],
  [Commands.deleteTable, 0, 0, 3],
] as const)(
  "uses the native %s toolbar or slot and updates hidden-change table geometry",
  /** Checks retained versus displayed structure and a surviving caret. @param command - Structural command. @param shownRows - Rows visible after recording. @param shownColumns - Columns visible after recording. @param changes - Expected recorded range count. @returns Nothing. */ (
    command,
    shownRows,
    shownColumns,
    changes,
  ) => {
    const f = fixture(2, 2);
    const first = f.cells[0]?.[0],
      next = f.cells[0]?.[1],
      below = f.cells[1]?.[0];
    assert(first && next && below);
    first.SetText("first");
    next.SetText("next");
    below.SetText("below");
    f.view.GetLayout().SetHideRedlines(true);
    const mounted = render(<WriterWorkbench isActive view={f.view} />);
    try {
      act(
        /** Sets the native caret before invoking the table command. @returns Nothing. */ () =>
          f.shell.FocusNode(first),
      );
      if (command === Commands.deleteTable) {
        act(
          /** Dispatches the complete table command. @returns Nothing. */ () => {
            expect(f.view.Execute(command).status).toBe("executed");
          },
        );
      } else {
        fireEvent.click(
          screen.getByRole("button", {
            name: command === Commands.deleteRows ? "Delete Rows" : "Delete Columns",
          }),
        );
      }
      expect(f.table.GetTabSortBoxes().size()).toBe(4);
      expect(f.access.GetRedlineTable().entries()).toHaveLength(changes);
      const rendered = screen.queryByRole("table", { name: "Recorded table" });
      if (shownRows === 0) expect(rendered).toBeNull();
      else {
        assert(rendered);
        const rows = within(rendered).getAllByRole("row");
        expect(rows).toHaveLength(shownRows);
        const firstRow = rows[0];
        assert(firstRow);
        expect(firstRow.querySelectorAll("td, th")).toHaveLength(shownColumns);
      }
      expect(f.shell.GetCursor().GetPoint().GetNode()).not.toBe(first);
      act(
        /** Undoes recording without a physical table replacement. @returns Nothing. */ () => {
          expect(f.shell.Undo()).toBe(true);
        },
      );
      expect(screen.getByRole("table", { name: "Recorded table" })).toBeInTheDocument();
      expect(f.shell.GetCursor().GetPoint().GetNode()).toBe(first);
    } finally {
      mounted.unmount();
      f.session.Close();
    }
  },
);

it("keeps an existing text deletion and records only its uncovered cell text", /** Checks distinct existing authors and disjoint range ownership in a structurally recorded row. @returns Nothing. */ () => {
  const f = fixture(2, 1);
  try {
    const node = f.cells[0]?.[0];
    assert(node);
    node.SetText("abcdef");
    const left = new SwPosition(node, 2),
      right = new SwPosition(node, 4);
    const old = new SwRangeRedline(
      new SwRedlineData(RedlineType.Delete, 0, new DateTime(DateTime.EMPTY), 0, ""),
      right,
      left,
    );
    left.Dispose();
    right.Dispose();
    const ranges = f.access.GetRedlineTable();
    ranges.Insert(old);
    f.shell.FocusNode(node);
    expect(f.view.Execute(Commands.deleteRows).status).toBe("executed");
    expect(
      ranges.entries().map(
        /** Reads the original disjoint coordinates. @param change - Actual redline. @returns Leading and trailing offset. */
        (change) => [change.Start().GetContentIndex(), change.End().GetContentIndex()],
      ),
    ).toEqual([
      [0, 2],
      [2, 4],
      [4, 6],
    ]);
    expect(f.shell.Undo()).toBe(true);
    expect(ranges.entries()).toEqual([old]);
    expect(node.GetText()).toBe("abcdef");
  } finally {
    f.session.Close();
  }
});

it("records and reviews a whole cell across two native paragraphs", /** Checks content ownership and style-preserving native paragraph joins in table review. @returns Nothing. */ () => {
  const f = fixture(2, 1);
  try {
    const text = f.cells[0]?.[0],
      following = f.cells[1]?.[0],
      end = text?.GetTableBox()?.GetStartNode().EndOfSectionNode();
    assert(text && following && end);
    const second = f.doc.GetNodes().MakeTextNode(end, f.doc.GetDfltTextFormatColl());
    text.SetText("first paragraph");
    second.SetText("second paragraph");
    following.SetText("survivor");
    f.shell.FocusNode(text);
    expect(f.view.Execute(Commands.deleteRows).status).toBe("executed");
    const ranges = f.access.GetRedlineTable(),
      recorded = ranges.entries()[0];
    assert(recorded);
    expect(ranges.entries()).toHaveLength(1);
    expect(recorded.Start().GetNode()).toBe(text);
    expect(recorded.End().GetNode()).toBe(second);
    review(f.view, Commands.acceptTrackedChange, recorded);
    expect(f.table.GetTabLines()).toHaveLength(1);
    expect(following.GetText()).toBe("survivor");
    expect(f.shell.Undo()).toBe(true);
    expect(f.table.GetTabLines()).toHaveLength(2);
    expect(text.GetText()).toBe("first paragraph");
    expect(second.GetText()).toBe("second paragraph");
    expect(ranges.entries()).toEqual([recorded]);
    expect(f.shell.Undo()).toBe(true);
    expect(ranges.entries()).toHaveLength(0);
  } finally {
    f.session.Close();
  }
});

it.each([Commands.insertRowsBefore, Commands.insertColumnsBefore])(
  "retains the structural ranges for %s when recording is turned off before redo",
  /** Exercises native review and the original insertion history. @param command - Table insertion slot. @returns Nothing. */ (
    command,
  ) => {
    const f = fixture(2, 2);
    try {
      const original = f.cells[0]?.[0];
      assert(original);
      original.SetText("Keep");
      f.shell.FocusNode(original);
      expect(f.view.Execute(command).status).toBe("executed");
      const columns = command === Commands.insertColumnsBefore;
      const changes = [...f.access.GetRedlineTable().entries()];
      expect(changes).toHaveLength(columns ? 2 : 1);
      for (const [i, change] of changes.entries()) {
        expect(change.GetRedlineData().GetType()).toBe(RedlineType.Insert);
        const row = f.table.GetTabLines()[i],
          box = row?.GetTabBoxes()[0];
        assert(row && box);
        expect(change.Start().GetNode()).toBe(box.GetParagraphs()[0]);
        expect(box.GetParagraphs()[0]?.GetText()).toBe(CH_TXT_TRACKED_DUMMY_CHAR);
        expect(GetTextChangesOnly((columns ? box : row).GetFrameFormat())).toBe(false);
      }
      expect(f.shell.Undo()).toBe(true);
      expect(f.access.GetRedlineTable().entries()).toHaveLength(0);
      expect(f.table.GetTabSortBoxes().size()).toBe(4);
      f.access.SetRedlineFlags(RedlineFlags.ShowMask);
      expect(f.shell.Redo()).toBe(true);
      for (const [i, change] of changes.entries())
        expect(f.access.GetRedlineTable().entries()[i]).toBe(change);
      expect(f.view.Execute(Commands.rejectAllTrackedChanges).status).toBe("executed");
      expect(f.table.GetTabSortBoxes().size()).toBe(4);
      expect(original.GetText()).toBe("Keep");
      expect(f.access.GetRedlineTable().entries()).toHaveLength(0);
      expect(f.shell.Undo()).toBe(true);
      expect(f.table.GetTabSortBoxes().size()).toBe(6);
      expect(f.access.GetRedlineTable().entries()).toHaveLength(changes.length);
      expect(f.shell.Undo()).toBe(true);
      expect(f.table.GetTabSortBoxes().size()).toBe(4);
      expect(f.access.GetRedlineTable().entries()).toHaveLength(0);
    } finally {
      f.session.Close();
    }
  },
);

it("keeps unrecorded insertions unrecorded on replay and honors dummy suppression", /** Covers non-recording history and source-owned text. @returns Nothing. */ () => {
  const f = fixture(1, 2);
  try {
    const box = f.cells[0]?.[0]?.GetTableBox();
    assert(box);
    f.access.SetRedlineFlags(RedlineFlags.ShowMask);
    expect(f.doc.InsertRow([box])).toBe(true);
    expect(f.shell.Undo()).toBe(true);
    record(f.doc);
    expect(f.shell.Redo()).toBe(true);
    expect(f.access.GetRedlineTable().entries()).toHaveLength(0);
    expect(f.doc.InsertRow([box], 1, false, false)).toBe(true);
    const row = f.table.GetTabLines()[0];
    assert(row);
    expect(GetTextChangesOnly(row.GetFrameFormat())).toBe(false);
    expect(row.GetTabBoxes()[0]?.GetParagraphs()[0]?.GetText()).toBe("");
    expect(f.access.GetRedlineTable().entries()).toHaveLength(0);
  } finally {
    f.session.Close();
  }
});

it.each([Commands.insertRowsAfter, Commands.insertColumnsAfter])(
  "accepts %s and restores the inserted range on undo",
  /** Checks review after multiple history passes. @param command - Table slot. @returns Nothing. */ (
    command,
  ) => {
    const f = fixture(2, 2);
    try {
      const start = f.cells[0]?.[0];
      assert(start);
      f.shell.FocusNode(start);
      expect(f.view.Execute(command).status).toBe("executed");
      const columns = command === Commands.insertColumnsAfter;
      const ids = f.access
        .GetRedlineTable()
        .entries()
        .map((entry) => entry.GetId());
      expect(ids).toHaveLength(columns ? 2 : 1);
      for (let cycle = 0; cycle < 2; cycle++) {
        expect(f.view.Execute(Commands.acceptAllTrackedChanges).status).toBe("executed");
        expect(f.access.GetRedlineTable().entries()).toHaveLength(0);
        expect(f.table.GetTabSortBoxes().size()).toBe(6);
        const row = f.table.GetTabLines()[columns ? 0 : 1],
          cell = row?.GetTabBoxes()[1];
        assert(row && cell);
        expect(GetTextChangesOnly((columns ? cell : row).GetFrameFormat())).not.toBe(false);
        expect(f.shell.Undo()).toBe(true);
        expect(
          f.access
            .GetRedlineTable()
            .entries()
            .map((entry) => entry.GetId()),
        ).toEqual(ids);
        expect(f.shell.Undo()).toBe(true);
        expect(f.table.GetTabSortBoxes().size()).toBe(4);
        expect(f.shell.Redo()).toBe(true);
      }
    } finally {
      f.session.Close();
    }
  },
);

it.each([false, true])(
  "records deletion of an author's own inserted row with typed text=%s",
  /** Covers tdf#150666 and reattachment to recreated row nodes. @param typed - Enter additional tracked text. @returns Nothing. */ (
    typed,
  ) => {
    const f = fixture(2, 2);
    try {
      const original = f.cells[0]?.[0];
      assert(original);
      original.SetText("Keep");
      f.shell.FocusNode(original);
      expect(f.view.Execute(Commands.insertRowsAfter).status).toBe("executed");
      const inserted = f.table.GetTabLines()[1]?.GetTabBoxes()[0]?.GetParagraphs()[0];
      assert(inserted);
      f.shell.FocusNode(inserted);
      if (typed) expect(f.shell.Insert("Draft")).toBe(true);
      const table = f.access.GetRedlineTable(),
        initial = [...table.entries()];
      expect(f.view.QueryState(Commands.deleteRows).enabled).toBe(true);
      expect(f.view.Execute(Commands.deleteRows).status).toBe("executed");
      const deletion = table.entries()[0];
      assert(deletion);
      expect(deletion.GetRedlineData().GetType()).toBe(RedlineType.Delete);
      expect(table.entries()).toHaveLength(1);
      expect(inserted.GetText()).toBe(CH_TXT_TRACKED_DUMMY_CHAR);
      expect(f.shell.Undo()).toBe(true);
      for (const [i, change] of initial.entries()) expect(table.entries()[i]).toBe(change);
      if (typed) expect(inserted.GetText()).toContain("Draft");
      else {
        expect(f.shell.Undo()).toBe(true);
        expect(f.table.GetTabLines()).toHaveLength(2);
        expect(f.shell.Redo()).toBe(true);
      }
      expect(f.shell.Redo()).toBe(true);
      expect(table.entries()[0]).toBe(deletion);
      expect(f.view.Execute(Commands.acceptAllTrackedChanges).status).toBe("executed");
      expect(f.table.GetTabLines()).toHaveLength(2);
      expect(original.GetText()).toBe("Keep");
      expect(f.shell.Undo()).toBe(true);
      expect(f.table.GetTabLines()).toHaveLength(3);
      expect(f.shell.Undo()).toBe(true);
      expect(table.entries()).toHaveLength(initial.length);
    } finally {
      f.session.Close();
    }
  },
);

it("cancels pending column cell text without creating a second insertion range", /** DeleteCol only creates a deletion dummy for a previously empty box. @returns Nothing. */ () => {
  const f = fixture(2, 2);
  try {
    const original = f.cells[0]?.[0];
    assert(original);
    f.shell.FocusNode(original);
    expect(f.view.Execute(Commands.insertColumnsAfter).status).toBe("executed");
    const inserted = f.table.GetTabLines()[0]?.GetTabBoxes()[1]?.GetParagraphs()[0];
    assert(inserted);
    f.shell.FocusNode(inserted);
    const table = f.access.GetRedlineTable();
    expect(table.entries()).toHaveLength(2);
    expect(f.view.Execute(Commands.deleteColumns).status).toBe("executed");
    expect(inserted.GetText()).toBe("");
    expect(table.entries()).toHaveLength(0);
    expect(f.shell.Undo()).toBe(true);
    expect(inserted.GetText()).toBe(CH_TXT_TRACKED_DUMMY_CHAR);
    expect(table.entries()).toHaveLength(2);
    expect(f.shell.Redo()).toBe(true);
    expect(table.entries()).toHaveLength(0);
  } finally {
    f.session.Close();
  }
});

it("preserves original text on each side of the author's cancelled cell insertion", /** Tests live bounds in a mixed cell across table deletion, undo and redo. @returns Nothing. */ () => {
  const f = fixture(2, 2);
  try {
    const text = f.cells[0]?.[0];
    assert(text);
    text.SetText("AB");
    const caret = new SwPosition(text, 1);
    try {
      f.shell.UpdateCursor(caret);
    } finally {
      caret.Dispose();
    }
    expect(f.shell.Insert("new")).toBe(true);
    expect(text.GetText()).toBe("AnewB");
    const table = f.access.GetRedlineTable(),
      change = table.entries()[0];
    assert(change);
    expect(f.view.Execute(Commands.deleteRows).status).toBe("executed");
    expect(text.GetText()).toBe("AB");
    for (const range of table.entries())
      expect(range.GetRedlineData().GetType()).toBe(RedlineType.Delete);
    expect(f.shell.Undo()).toBe(true);
    expect(text.GetText()).toBe("AnewB");
    expect(table.entries()[0]).toBe(change);
    expect(f.shell.Redo()).toBe(true);
    expect(f.view.Execute(Commands.acceptAllTrackedChanges).status).toBe("executed");
    expect(f.table.GetTabLines()).toHaveLength(1);
  } finally {
    f.session.Close();
  }
});

it.each([false, true])(
  "keeps a foreign insertion under the new table deletion, columns=%s",
  /** Checks stacked review, original authorship, command history and physical acceptance. @param columns - Exercise the per-cell column markers. @returns Nothing. */ (
    columns,
  ) => {
    const f = fixture(2, 2);
    try {
      const keep = f.cells[0]?.[0];
      assert(keep);
      keep.SetText("Keep");
      f.shell.FocusNode(keep);
      const author = InsertRedlineAuthor("Earlier table reviewer");
      const previous = vi.spyOn(f.access, "GetRedlineAuthor").mockReturnValue(author);
      try {
        expect(
          f.view.Execute(columns ? Commands.insertColumnsAfter : Commands.insertRowsAfter).status,
        ).toBe("executed");
      } finally {
        previous.mockRestore();
      }
      const entries = f.access.GetRedlineTable();
      const changes = [...entries.entries()];
      expect(changes).toHaveLength(columns ? 2 : 1);
      const first = changes[0];
      assert(first);
      const original = first.GetRedlineData();
      original.SetComment("Inserted in review");
      const text = first.Start().GetNode().GetTextNode();
      assert(text);
      f.shell.FocusNode(text);
      const command = columns ? Commands.deleteColumns : Commands.deleteRows;
      expect(f.view.QueryState(command).enabled).toBe(true);
      expect(f.view.Execute(command).status).toBe("executed");
      for (let cycle = 0; cycle < 2; cycle++) {
        expect(entries.entries()).toHaveLength(changes.length);
        for (const [i, change] of changes.entries()) {
          expect(entries.entries()[i]).toBe(change);
          const data = change.GetRedlineData();
          expect(data.GetType()).toBe(RedlineType.Delete);
          expect(data.GetAuthor()).toBe(f.access.GetRedlineAuthor());
          expect(data.GetNext()?.GetAuthor()).toBe(author);
          expect(data.GetNext()?.GetType()).toBe(RedlineType.Insert);
        }
        expect(f.shell.Undo()).toBe(true);
        expect(first.GetRedlineData()).toBe(original);
        expect(first.GetRedlineData().GetComment()).toBe("Inserted in review");
        if (!cycle) {
          expect(f.shell.Undo()).toBe(true);
          expect(entries.entries()).toHaveLength(0);
          expect(f.shell.Redo()).toBe(true);
        }
        expect(f.shell.Redo()).toBe(true);
      }
      review(f.view, Commands.rejectTrackedChange, first);
      expect(entries.entries()[0]).toBe(first);
      const box = first.Start().GetNode().GetTableBox();
      const owner = columns ? box : box?.GetUpper();
      assert(owner);
      expect(GetTextChangesOnly(owner.GetFrameFormat())).toBe(true);
      const restored = entries.entries()[0]?.GetRedlineData();
      expect(restored?.GetType()).toBe(RedlineType.Insert);
      expect(restored?.GetAuthor()).toBe(author);
      expect(restored?.GetComment()).toBe("Inserted in review");
      expect(f.shell.Undo()).toBe(true);
      expect(GetTextChangesOnly(owner.GetFrameFormat())).toBe(false);
      expect(f.shell.Redo()).toBe(true);
      expect(first.GetRedlineData()).toBe(original);
      expect(f.shell.Undo()).toBe(true);
      expect(f.view.Execute(Commands.acceptAllTrackedChanges).status).toBe("executed");
      expect(entries.entries()).toHaveLength(0);
      expect(f.table.GetTabSortBoxes().size()).toBe(4);
      expect(keep.GetText()).toBe("Keep");
      expect(f.shell.Undo()).toBe(true);
      expect(f.table.GetTabSortBoxes().size()).toBe(6);
      expect(f.shell.Undo()).toBe(true);
      expect(first.GetRedlineData()).toBe(original);
    } finally {
      f.session.Close();
    }
  },
);
