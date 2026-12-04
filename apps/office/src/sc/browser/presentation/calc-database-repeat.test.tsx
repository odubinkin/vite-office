/** @fileoverview Original worksheet Shuffle and Refresh Range dispatch and history. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { ScQueryConnect, ScQueryOp, ScSubTotalFunc } from "../../inc/global";
import { SortOrderType } from "../../source/core/data/sortparam";
import { ScDBData } from "../../source/core/tool/dbdata";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Releases the active native workbook and any seeded random source. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
    vi.restoreAllMocks();
  },
);

/** Creates a native worksheet and types database input. @param renderUI - Whether a warning or menu needs the browser. @returns Document. */
function mount(renderUI = false): ScDocument {
  session = createCalcSession();
  if (renderUI) render(<CalcWorkbench {...session} />);
  const document = session.controller.shell.GetDocument();
  enter(document, 0, 0, [
    ["Name", "Amount"],
    ["B", "3"],
    ["A", "4"],
    ["B", "2"],
    ["A", "1"],
  ]);
  return document;
}

/** Enters typed rows at the given origin. @param doc - Active workbook. @param col - First column. @param row - First row. @param data - Entered rows. @returns Nothing. */
function enter(
  doc: ScDocument,
  col: number,
  row: number,
  data: readonly (readonly string[])[],
): void {
  for (const [y, fields] of data.entries())
    for (const [x, field] of fields.entries()) {
      const value = unicode(field);
      try {
        doc.SetString(col + x, row + y, 0, value);
      } finally {
        value.dispose();
      }
    }
}

/** Reads formatted worksheet data from one column. @param doc - Workbook. @param col - Field index. @param rows - Count of rows. @param first - First result row. @returns Original worksheet display values. */
function values(doc: ScDocument, col: number, rows = 5, first = 0): string[] {
  const result = [];
  for (let row = first; row < first + rows; row++) {
    const value = doc.GetString(col, row, 0);
    try {
      result.push(text(value));
    } finally {
      value.dispose();
    }
  }
  return result;
}

/** Moves the native cursor and optional mark. @param column - Active column. @param row - Active row. @param range - Current marked rectangle. @returns Nothing. */
function select(column: number, row: number, range?: ScRange): void {
  act(
    /** Synchronizes the native mark. @returns Nothing. */ () => {
      const controller = session?.controller;
      controller?.Select(column, row);
      if (range) controller?.GetViewShell().MarkRange(range, false);
      controller?.SyncSheetView();
    },
  );
}

/** Dispatches the original Sfx slot through the Calc frame. @param command - Source UNO name. @returns Completion. */
async function dispatch(command: string): Promise<void> {
  await act(
    /** Flushes Sfx dispatch. @returns Completion. */ async () => {
      session?.frame.GetDispatcher().Execute(".uno:" + command);
    },
  );
}

/** Reads the live native Refresh Range state. @returns Whether refresh is available. */
function canRefresh(): boolean {
  return session?.frame.GetDispatcher().QueryState(".uno:DataAreaRefresh").enabled ?? false;
}

/** Creates the original named database descriptor used by Refresh Range. @param doc - Workbook. @returns Live database. */
function define(doc: ScDocument): ScDBData {
  const source = new ScDBData("Source", new ScRange(0, 0, 0, 1, 4, 0), true, true);
  doc.GetDBCollection().getNamedDBs().insert(source);
  return source;
}

/** Reads the latest native worksheet history label. @returns History caption. */
function comment(): string | undefined {
  return session?.controller.shell.GetUndoManager().GetUndoAction()?.GetComment();
}

it("shuffles the original rows, including formats and visibility, and replays the same permutation", /** Exercises native Shuffle through the Data menu and the source range confirmation. @returns Completion. */ async () => {
  const doc = mount(true);
  doc.SetNumberFormat(new ScAddress(1, 1, 0), 2);
  doc.SetRowHidden(1, 1, 0, true);
  vi.spyOn(Math, "random").mockReturnValue(0);
  select(0, 0, new ScRange(0, 0, 0, 0, 4, 0));
  fireEvent.click(screen.getByRole("menuitem", { name: "Data" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Shuffle" }));
  const warning = within(screen.getByRole("alertdialog", { name: "Sort Range" }));
  await act(
    /** Adopts the original extended range. @returns Completion. */ async () => {
      fireEvent.click(warning.getByRole("button", { name: "Extend selection" }));
    },
  );
  expect(values(doc, 0)).toEqual(["Name", "A", "B", "A", "B"]);
  expect(values(doc, 1)).toEqual(["Amount", "4", "2", "1", "3.00"]);
  expect(doc.RowHidden(4, 0)).toBe(true);
  expect(comment()).toBe("Shuffle");
  const stored =
    doc.GetAnonymousDBData()?.GetSortParam() ?? doc.GetAnonymousDBData(0)?.GetSortParam();
  try {
    expect(stored?.meSortOrderType).toBe(SortOrderType.Random);
  } finally {
    stored?.Dispose();
  }

  await dispatch("Undo");
  expect(values(doc, 1)).toEqual(["Amount", "3.00", "4", "2", "1"]);
  expect(doc.RowHidden(1, 0)).toBe(true);
  vi.spyOn(Math, "random").mockReturnValue(0.9);
  await dispatch("Redo");
  expect(values(doc, 1)).toEqual(["Amount", "4", "2", "1", "3.00"]);
});

it("cancels Shuffle from the shared range warning and keeps the stored random order for the next SortAscending", /** Checks the pinned saved SortOrderType behavior. @returns Completion. */ async () => {
  const doc = mount(true);
  vi.spyOn(Math, "random").mockReturnValue(0);
  select(0, 0, new ScRange(0, 0, 0, 0, 4, 0));
  await dispatch("Shuffle");
  await act(
    /** Declines the original range warning. @returns Completion. */ async () => {
      fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    },
  );
  expect(values(doc, 1)).toEqual(["Amount", "3", "4", "2", "1"]);
  expect(comment()).toBeUndefined();
  select(1, 0, new ScRange(0, 0, 0, 1, 4, 0));
  await dispatch("Shuffle");
  await dispatch("SortAscending");
  expect(values(doc, 1)).toEqual(["Amount", "2", "1", "3", "4"]);
  expect(comment()).toBe("Shuffle");
});

it("refreshes saved sort and filter criteria with one native history action", /** Checks admission, source state, Undo and replay after a data change. @returns Completion. */ async () => {
  const doc = mount();
  expect(canRefresh()).toBe(false);
  const source = define(doc);
  select(1, 1);
  expect(canRefresh()).toBe(false);
  const sort = source.GetSortParam();
  try {
    const key = sort.maKeyState[0];
    if (key) Object.assign(key, { nField: 1, bDoSort: true });
    source.SetSortParam(sort);
  } finally {
    sort.Dispose();
  }
  const query = source.GetQueryParam();
  query.entries.push({
    nField: 1,
    eConnect: ScQueryConnect.SC_AND,
    eOp: ScQueryOp.SC_GREATER,
    items: [{ type: "number", value: 2 }],
  });
  source.SetQueryParam(query);
  expect(canRefresh()).toBe(true);
  await dispatch("DataAreaRefresh");
  expect(values(doc, 1)).toEqual(["Amount", "1", "2", "3", "4"]);
  expect([doc.RowFiltered(1, 0), doc.RowFiltered(2, 0), doc.RowFiltered(3, 0)]).toEqual([
    true,
    true,
    false,
  ]);
  expect(comment()).toBe("Refresh range");
  await dispatch("Undo");
  expect(values(doc, 1)).toEqual(["Amount", "3", "4", "2", "1"]);
  expect(doc.RowFiltered(1, 0)).toBe(false);
  expect(comment()).toBeUndefined();
  await dispatch("Redo");
  expect(values(doc, 1)).toEqual(["Amount", "1", "2", "3", "4"]);
  expect(doc.RowFiltered(2, 0)).toBe(true);

  doc.SetValue(new ScAddress(1, 1, 0), 8);
  await dispatch("Repeat");
  expect(values(doc, 1)).toEqual(["Amount", "2", "3", "4", "8"]);
  expect(doc.RowFiltered(2, 0)).toBe(false);
});

it("refreshes advanced criteria into the saved output range and keeps the original copy on Undo", /** Exercises the pinned RepeatDB filter output limitation. @returns Completion. */ async () => {
  const doc = mount();
  const source = define(doc);
  const query = source.GetQueryParam();
  query.entries.push({
    nField: 1,
    eConnect: ScQueryConnect.SC_AND,
    eOp: ScQueryOp.SC_GREATER,
    items: [{ type: "number", value: 1 }],
  });
  query.bInplace = false;
  query.bDestPers = true;
  query.nDestCol = 4;
  query.nDestRow = 8;
  query.nDestTab = 0;
  source.SetQueryParam(query);
  source.SetAdvancedQuerySource(new ScRange(3, 0, 0, 3, 1, 0));
  enter(doc, 3, 0, [["Amount"], [">2"]]);
  select(1, 1);
  await dispatch("DataAreaRefresh");
  expect(values(doc, 5, 4, 8)).toEqual(["Amount", "3", "4", ""]);
  await dispatch("Undo");
  expect(values(doc, 5, 4, 8)).toEqual(["Amount", "3", "4", ""]);
  expect(comment()).toBeUndefined();
  enter(doc, 3, 1, [[">3"]]);
  select(1, 1);
  await dispatch("DataAreaRefresh");
  expect(values(doc, 5, 4, 8)).toEqual(["Amount", "4", "", ""]);
});

it("removes existing subtotal rows before the repeated sort and reapplies subtotals after filtering", /** Checks source operation order and native result history. @returns Completion. */ async () => {
  const doc = mount();
  const source = define(doc);
  const params = source.GetSubTotalParam();
  const group = params.aGroups[0];
  if (!group) throw new Error("Missing source subtotal group");
  group.bActive = true;
  group.nField = 0;
  group.SetSubtotals([[1, ScSubTotalFunc.SUM]]);
  source.SetSubTotalParam(params);
  select(0, 1);
  await dispatch("DataAreaRefresh");
  expect(values(doc, 0, 8)).toEqual(["Name", "A", "A", "A Sum", "B", "B", "B Sum", "Grand Sum"]);
  const query = source.GetQueryParam();
  query.entries.push({
    nField: 1,
    eConnect: ScQueryConnect.SC_AND,
    eOp: ScQueryOp.SC_GREATER,
    items: [{ type: "number", value: 2 }],
  });
  source.SetQueryParam(query);
  expect(doc.GetValue(new ScAddress(1, 7, 0))).toBe(10);
  await dispatch("DataAreaRefresh");
  expect(values(doc, 0, 8)).toEqual(["Name", "A", "A", "A Sum", "B", "B", "B Sum", "Grand Sum"]);
  expect(doc.GetValue(new ScAddress(1, 7, 0))).toBe(7);
  expect(comment()).toBe("Refresh range");
  await dispatch("Undo");
  expect(doc.GetValue(new ScAddress(1, 7, 0))).toBe(10);
  await dispatch("Redo");
  expect(doc.GetValue(new ScAddress(1, 7, 0))).toBe(7);
});

it("retains the original source row restoration when Refresh Range shrinks grouped data", /** Checks the rejected native wrapped insertion count on Undo. @returns Completion. */ async () => {
  const doc = mount();
  const source = define(doc);
  const params = source.GetSubTotalParam();
  const group = params.aGroups[0];
  if (!group) throw new Error("Missing source subtotal group");
  group.bActive = true;
  group.nField = 0;
  group.SetSubtotals([[1, ScSubTotalFunc.SUM]]);
  source.SetSubTotalParam(params);
  select(0, 1);
  await dispatch("DataAreaRefresh");
  enter(doc, 0, 4, [["A"], ["A"]]);
  enter(doc, 0, 9, [["Below range"]]);
  await dispatch("DataAreaRefresh");
  expect(values(doc, 0, 3, 6)).toEqual(["Grand Sum", "", "Below range"]);
  await dispatch("Undo");
  expect(values(doc, 0, 4, 6)).toEqual(["B Sum", "Grand Sum", "Below range", ""]);
});

it("refreshes a stored sort copy without adding a separate Copy action", /** Exercises the enclosing native Refresh Range recording flag. @returns Completion. */ async () => {
  const doc = mount();
  const source = define(doc);
  const sort = source.GetSortParam();
  try {
    const key = sort.maKeyState[0];
    if (key) Object.assign(key, { nField: 1, bDoSort: true });
    sort.bInplace = false;
    sort.nDestCol = 4;
    sort.nDestRow = 8;
    source.SetSortParam(sort);
  } finally {
    sort.Dispose();
  }
  select(0, 1);
  await dispatch("DataAreaRefresh");
  expect(values(doc, 5, 5, 8)).toEqual(["Amount", "1", "2", "3", "4"]);
  expect(comment()).toBe("Refresh range");
  await dispatch("Undo");
  expect(comment()).toBeUndefined();
  expect(values(doc, 1)).toEqual(["Amount", "3", "4", "2", "1"]);
});
