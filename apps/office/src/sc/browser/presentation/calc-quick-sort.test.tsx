/** @fileoverview Pinned Calc quick-sort scenarios for the native commands and warning. */
import { readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { ScProtectionAttr } from "../../inc/attrib";
import { ScMarkData } from "../../inc/markdata";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { ScUserList } from "../../inc/userlist";
import { ScDBData } from "../../source/core/tool/dbdata";
import { readOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

/** Active native Calc document and dispatcher. */
type Session = ReturnType<typeof createCalcSession>;

let session: Session | undefined;

afterEach(
  /** Closes the active workbook and releases the modal. @returns Nothing. */
  () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Creates a test worksheet and optionally mounts the browser workbench. @param workbook - Optional pinned workbook. @param ui - Whether to render the UI. @returns Workbook. */
function open(workbook?: ScDocument, ui = true): ScDocument {
  session = createCalcSession();
  if (workbook)
    session.controller.shell.ReplaceDocument(
      workbook,
      createDocument({ id: "quick-sort", suiteId: "calc", title: "Quick sort" }),
      { kind: "input", name: "stableSorting.ods", source: { kind: "external", reference: {} } },
    );
  if (ui) render(<CalcWorkbench {...session} />);
  return session.controller.shell.GetDocument();
}

/** Dispatches an original quick-sort or history command. @param command - UNO command name. @returns Completion. */
async function dispatch(command: string): Promise<void> {
  await act(
    /** Waits for slot and view updates. @returns Completion. */ async () => {
      session?.frame.GetDispatcher().Execute(".uno:" + command);
    },
  );
}

/** Selects the active cell, with optional native range marks. @param col - Cursor column. @param row - Cursor row. @param range - Optional marked rectangle. @returns Nothing. */
function select(col: number, row: number, range?: ScRange): void {
  act(
    /** Sets the original cursor and publishes its selection. @returns Nothing. */
    () => {
      const controller = session?.controller;
      controller?.Select(col, row);
      if (range) controller?.GetViewShell().MarkRange(range, false);
      controller?.SyncSheetView();
    },
  );
}

/** Writes fixture strings through original worksheet input. @param doc - Document. @param cells - Table rows. @returns Nothing. */
function enter(doc: ScDocument, cells: readonly (readonly string[])[]): void {
  for (const [row, values] of cells.entries())
    for (const [col, value] of values.entries()) {
      if (!value) continue;
      const string = unicode(value);
      try {
        doc.SetString(col, row, 0, string);
      } finally {
        string.dispose();
      }
    }
}

/** Reads formatted worksheet strings. @param doc - Document. @param col - Field. @param count - Number of records. @returns Original display values. */
function column(doc: ScDocument, col: number, count: number): string[] {
  const values = [];
  for (let row = 0; row < count; row++) {
    const value = doc.GetString(col, row, 0);
    try {
      values.push(text(value));
    } finally {
      value.dispose();
    }
  }
  return values;
}

it.each(["Ascending", "Descending"])(
  "ports both 500-row stableSorting.ods scenarios through Sort%s",
  /** Replays the original E1, D1, C1 and B1 stable UI command sequence. @param direction - Original toolbar direction. @returns Completion. */
  async (direction) => {
    const ods = readFileSync(
      "../../vendor/libreoffice-reference/sc/qa/uitest/data/stableSorting.ods",
    );
    const doc = open(await readOdsDocument(new Uint8Array(ods)), false);
    for (const col of [4, 3, 2, 1]) {
      select(col, 0);
      await dispatch("Sort" + direction);
    }
    for (let row = 1; row <= 500; row++)
      expect(doc.GetValue(new ScAddress(5, row, 0)), "row " + row).toBe(
        direction === "Ascending" ? row : 501 - row,
      );
  },
);

const source = [
  ["Number", "Misc"],
  ["3", "s"],
  ["4", "d"],
  ["6", "f"],
  ["2", "g"],
];

it("ports header detection and the original active-column ordering with Undo", /** Sorts the original data by each cursor column. @returns Completion. */ async () => {
  const doc = open(undefined, false);
  enter(doc, source);
  select(0, 2);
  await dispatch("SortDescending");
  expect(column(doc, 0, 5)).toEqual(["Number", "6", "4", "3", "2"]);
  expect(column(doc, 1, 5)).toEqual(["Misc", "f", "d", "s", "g"]);
  await dispatch("Undo");
  expect(column(doc, 0, 5)).toEqual(["Number", "3", "4", "6", "2"]);
  select(1, 2);
  await dispatch("SortAscending");
  expect(column(doc, 0, 5)).toEqual(["Number", "4", "6", "2", "3"]);
  expect(column(doc, 1, 5)).toEqual(["Misc", "d", "f", "g", "s"]);
});

it("ports the native no-header and explicitly marked active-column cases", /** Checks the original contents without a header and with a different active key. @returns Completion. */ async () => {
  const doc = open(undefined, false);
  enter(doc, [["5", "e"], ...source.slice(1)]);
  select(0, 2);
  await dispatch("SortDescending");
  expect(column(doc, 0, 5)).toEqual(["6", "5", "4", "3", "2"]);
  await dispatch("Undo");
  enter(doc, source);
  select(1, 0, new ScRange(0, 0, 0, 1, 4, 0));
  await dispatch("SortAscending");
  expect(column(doc, 1, 5)).toEqual(["Misc", "d", "f", "g", "s"]);
});

it.each(["Extend selection", "Current selection", "Cancel"])(
  "handles the original Sort Range response %s through Data",
  /** Checks the expanded preview and resulting cell alignment. @param response - Native response label. @returns Completion. */
  async (response) => {
    const doc = open();
    enter(doc, source);
    select(0, 0, new ScRange(0, 0, 0, 0, 4, 0));
    fireEvent.click(screen.getByRole("menuitem", { name: "Data" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Sort Ascending" }));
    const warning = within(screen.getByRole("alertdialog", { name: "Sort Range" }));
    expect(warning.getByText(/A1:B5.*A1:A5/u)).toBeVisible();
    expect(warning.getByText(/sort range can be detected automatically/u)).toBeVisible();
    expect(screen.getByRole("button", { name: "Extend selection" })).toHaveFocus();
    expect(document.querySelectorAll("[data-calc-sort-highlight]")).not.toHaveLength(0);
    await act(
      /** Completes the asynchronous warning. @returns Completion. */ async () => {
        fireEvent.click(warning.getByRole("button", { name: response }));
      },
    );
    expect(screen.queryByRole("alertdialog", { name: "Sort Range" })).toBeNull();
    expect(document.querySelectorAll("[data-calc-sort-highlight]")).toHaveLength(0);
    expect(column(doc, 0, 5)).toEqual(
      response === "Cancel" ? ["Number", "3", "4", "6", "2"] : ["Number", "2", "3", "4", "6"],
    );
    expect(column(doc, 1, 5)).toEqual(
      response === "Extend selection" ? ["Misc", "g", "s", "d", "f"] : ["Misc", "s", "d", "f", "g"],
    );
  },
);

it("honors a named database range containing the cursor and preserves neighboring data", /** Sorts the original named bounds and retains the key descriptor. @returns Completion. */ async () => {
  const doc = open(undefined, false);
  enter(doc, [
    ["Column", "Key", "Outside"],
    ["t", "4", "1"],
    ["z", "2", "9"],
    ["v", "3", "7"],
  ]);
  const range = new ScRange(0, 0, 0, 1, 3, 0);
  const named = new ScDBData("Records", range, true, true);
  doc.GetDBCollection().getNamedDBs().insert(named);
  select(1, 1);
  await dispatch("SortAscending");
  expect(column(doc, 0, 4)).toEqual(["Column", "z", "v", "t"]);
  expect(column(doc, 2, 4)).toEqual(["Outside", "1", "9", "7"]);
  const param = named.GetSortParam();
  expect(param.maKeyState[0]?.nField).toBe(1);
  expect(param.bHasHeader).toBe(true);
  param.Dispose();
});

it("ports tdf91305 with an empty selection and adjacent data immediately below", /** Keeps the explicitly selected rectangle and the value outside it. @returns Completion. */ async () => {
  const doc = open(undefined, false);
  enter(doc, [[], [], [], [], ["ff"]]);
  const area = new ScRange(0, 0, 0, 0, 3, 0);
  select(0, 0, area);
  await dispatch("SortAscending");
  await dispatch("SortDescending");
  const selected = new ScRange();
  session?.controller.viewData.GetSimpleArea(selected);
  expect(selected).toEqual(area);
  expect(column(doc, 0, 5)).toEqual(["", "", "", "", "ff"]);
});

it("ports tdf91305 with a numeric first row in an all-text column", /** Replays both commands and Undo with the original mixed-key fixture. @returns Completion. */ async () => {
  const doc = open(undefined, false);
  enter(doc, [["1"], ["ff"], ["aa"], ["cc"]]);
  select(0, 0, new ScRange(0, 0, 0, 0, 3, 0));
  await dispatch("SortAscending");
  expect(column(doc, 0, 4)).toEqual(["1", "aa", "cc", "ff"]);
  await dispatch("SortDescending");
  expect(column(doc, 0, 4)).toEqual(["ff", "cc", "aa", "1"]);
  await dispatch("Undo");
  expect(column(doc, 0, 4)).toEqual(["1", "aa", "cc", "ff"]);
  await dispatch("Redo");
  expect(column(doc, 0, 4)).toEqual(["ff", "cc", "aa", "1"]);
});

it("sorts only the editable data rows of a protected sheet with a locked header", /** Admits an unlocked record range and rejects a subsequent protected record. @returns Completion. */ async () => {
  const doc = open(undefined, false);
  enter(doc, source);
  const edit = new ScProtectionAttr(false);
  try {
    for (let col = 0; col < 2; col++)
      for (let row = 1; row < source.length; row++) doc.ApplyAttr(col, row, 0, edit);
  } finally {
    edit.Dispose();
  }
  const protection = new ScTableProtection();
  protection.setProtected(true);
  doc.SetTabProtection(0, protection);
  select(0, 0, new ScRange(0, 0, 0, 1, 4, 0));
  await dispatch("SortAscending");
  expect(column(doc, 0, 5)).toEqual(["Number", "2", "3", "4", "6"]);

  const locked = new ScProtectionAttr(true);
  try {
    doc.ApplyAttr(0, 2, 0, locked);
  } finally {
    locked.Dispose();
  }
  const errors: string[] = [];
  session?.controller.shell.SetErrorMessageHandler(
    /** Records the original admission warning. @param message - Worksheet error. @returns Nothing. */
    (message) => {
      errors.push(message);
    },
  );
  await dispatch("SortDescending");
  expect(errors).toHaveLength(1);
  expect(column(doc, 0, 5)).toEqual(["Number", "2", "3", "4", "6"]);
});

it.each(["matrix", "merge"])(
  "rejects a range containing a %s without reordering",
  /** Checks original admission for a whole matrix and for merged cells. @param feature - Protected cell structure. @returns Completion. */
  async (feature) => {
    const doc = open(undefined, false);
    enter(doc, source);
    if (feature === "matrix") {
      const marks = new ScMarkData(doc.GetSheetLimits());
      marks.SelectOneTable(0);
      const formula = unicode("=A2:A3");
      try {
        expect(
          doc.InsertMatrixFormula(new ScRange(1, 1, 0, 1, 2, 0), marks, formula, doc.GetGrammar()),
        ).toBe(true);
      } finally {
        formula.dispose();
      }
    } else doc.DoMerge(1, 1, 1, 2, 0);

    const errors: string[] = [];
    session?.controller.shell.SetErrorMessageHandler(
      /** Records the source admission warning. @param message - Worksheet error. @returns Nothing. */
      (message) => {
        errors.push(message);
      },
    );
    select(0, 0, new ScRange(0, 0, 0, 1, 4, 0));
    await dispatch("SortAscending");
    expect(errors).toHaveLength(1);
    expect(column(doc, 0, 5)).toEqual(["Number", "3", "4", "6", "2"]);
  },
);

it("preserves the native quick-sort header detection override on named ranges", /** Keeps the database header while quick sort uses the actual numeric first row. @returns Completion. */ async () => {
  const doc = open(undefined, false);
  enter(doc, [["3"], ["2"], ["1"]]);
  const named = new ScDBData("Records", new ScRange(0, 0, 0, 0, 2, 0), true, true);
  doc.GetDBCollection().getNamedDBs().insert(named);
  select(0, 1);
  await dispatch("SortAscending");
  expect(column(doc, 0, 3)).toEqual(["1", "2", "3"]);
  expect(named.HasHeader()).toBe(true);
});

it("extends a whole-column selection from the first occupied row", /** Verifies that leading blanks stay outside the accepted extended range. @returns Completion. */ async () => {
  const doc = open();
  enter(doc, [[], ...source]);
  select(0, 0, new ScRange(0, 0, 0, 0, doc.MaxRow(), 0));
  await dispatch("SortAscending");
  const warning = within(screen.getByRole("alertdialog", { name: "Sort Range" }));
  expect(warning.getByText(/A2:B6/u)).toBeVisible();
  await act(
    /** Accepts the source expanded range. @returns Completion. */ async () => {
      const extend = warning.getByRole("button", { name: "Extend selection" });
      fireEvent.keyDown(extend, { key: "ArrowRight" });
      const current = warning.getByRole("button", { name: "Current selection" });
      expect(current).toHaveFocus();
      fireEvent.keyDown(current, { key: "e", altKey: true });
    },
  );
  expect(column(doc, 0, 6)).toEqual(["", "Number", "2", "3", "4", "6"]);
  expect(column(doc, 1, 6)).toEqual(["", "Misc", "g", "s", "d", "f"]);
});

/** Opens the original general sort dialog. @returns Scoped dialog controls. */
async function openSort() {
  await dispatch("DataSort");
  return within(screen.getByRole("dialog", { name: "Sort" }));
}

/** Completes the source modal response. @param dialog - Scoped sort dialog. @param label - Original button. @returns Completion. */
async function sortButton(dialog: ReturnType<typeof within>, label: string): Promise<void> {
  await act(
    /** Flushes dialog and sorting operations. @returns Completion. */ async () => {
      fireEvent.click(dialog.getByRole("button", { name: label }));
    },
  );
}

it("ports the pinned naturalSort.py row and column scenarios through the Sort dialog", /** Exercises decimal token groups and unsigned embedded hyphens in both source directions. @returns Completion. */ async () => {
  const doc = open();
  enter(doc, [
    ["MW100SSMOU456.996JIL4"],
    ["MW180SSMOU456.996JIL4"],
    ["MW110SSMOU456.993JIL4"],
    ["MW180SSMOU456.994JIL4"],
    ["MW101SSMOU456.996JIL4"],
  ]);
  select(0, 0);
  const rows = await openSort();
  fireEvent.click(rows.getByRole("tab", { name: "Options" }));
  fireEvent.click(rows.getByRole("checkbox", { name: "Enable natural sort" }));
  fireEvent.click(rows.getByRole("radio", { name: "Recognize decimal separator" }));
  await sortButton(rows, "OK");
  expect(column(doc, 0, 5)).toEqual([
    "MW100SSMOU456.996JIL4",
    "MW101SSMOU456.996JIL4",
    "MW110SSMOU456.993JIL4",
    "MW180SSMOU456.994JIL4",
    "MW180SSMOU456.996JIL4",
  ]);
  await dispatch("Undo");
  expect(column(doc, 0, 5)[1]).toBe("MW180SSMOU456.996JIL4");

  enter(doc, [["", "", "", "MW-2", "MW-20", "MW-1", "MW-18"]]);
  select(3, 0, new ScRange(3, 0, 0, 6, 0, 0));
  const columns = await openSort();
  fireEvent.click(columns.getByRole("tab", { name: "Options" }));
  fireEvent.click(columns.getByRole("checkbox", { name: "Enable natural sort" }));
  fireEvent.click(columns.getByRole("tab", { name: "Sort Criteria" }));
  fireEvent.click(columns.getByRole("radio", { name: "Left to right (sort columns)" }));
  await sortButton(columns, "OK");
  expect(
    [3, 4, 5, 6].map(
      /** Reads the sorted first row. @param field - Native column. @returns Cell contents. */
      (field) => column(doc, field, 1)[0],
    ),
  ).toEqual(["MW-1", "MW-2", "MW-18", "MW-20"]);
  await dispatch("Undo");
  expect(column(doc, 3, 1)[0]).toBe("MW-2");
  await dispatch("Redo");
  expect(column(doc, 3, 1)[0]).toBe("MW-1");
});

it("ports the original tdf91305 text row sorting in both column directions", /** Uses the saved left-to-right criteria on reopening the dialog. @returns Completion. */ async () => {
  const doc = open();
  enter(doc, [["cc", "ff", "aa"]]);
  select(0, 0, new ScRange(0, 0, 0, 2, 0, 0));
  let dialog = await openSort();
  fireEvent.click(dialog.getByRole("radio", { name: "Left to right (sort columns)" }));
  await sortButton(dialog, "OK");
  expect(column(doc, 0, 1)).toEqual(["aa"]);
  expect(column(doc, 1, 1)).toEqual(["cc"]);
  expect(column(doc, 2, 1)).toEqual(["ff"]);

  dialog = await openSort();
  expect(dialog.getByRole("radio", { name: "Left to right (sort columns)" })).toBeChecked();
  const first = within(dialog.getByRole("group", { name: "Sort Key 1" }));
  fireEvent.click(first.getByRole("radio", { name: "Descending" }));
  await sortButton(dialog, "OK");
  expect(column(doc, 0, 1)).toEqual(["ff"]);
  expect(column(doc, 1, 1)).toEqual(["cc"]);
  expect(column(doc, 2, 1)).toEqual(["aa"]);
});

it("ports original Sort Criteria headers, cursor field and trailing key growth", /** Tests source criterion controls and native multi-key sorting. @returns Completion. */ async () => {
  const doc = open();
  enter(doc, [
    ["Number", "Misc", "Key"],
    ["3", "s", "a"],
    ["2", "d", "a"],
    ["7", "s", "a"],
    ["1", "d", "b"],
  ]);
  select(1, 2);
  const dialog = await openSort();
  expect(dialog.getByRole("checkbox", { name: "Range contains column labels" })).toBeChecked();
  const first = within(dialog.getByRole("group", { name: "Sort Key 1" }));
  expect(first.getByRole("combobox")).toHaveDisplayValue("Misc");
  const second = within(dialog.getByRole("group", { name: "Sort Key 2" }));
  const third = within(dialog.getByRole("group", { name: "Sort Key 3" }));
  expect(second.getByRole("combobox")).toBeEnabled();
  expect(third.getByRole("combobox")).toBeDisabled();
  fireEvent.change(second.getByRole("combobox"), { target: { value: "2" } });
  fireEvent.change(third.getByRole("combobox"), { target: { value: "0" } });
  fireEvent.click(third.getByRole("radio", { name: "Descending" }));
  expect(dialog.getByRole("group", { name: "Sort Key 4" })).toBeVisible();
  await sortButton(dialog, "OK");
  expect(column(doc, 0, 5)).toEqual(["Number", "2", "1", "7", "3"]);
});

it("copies accepted sort results to the parsed destination and retains both original history actions", /** Checks destination correction, copied formulas and stable original source data. @returns Completion. */ async () => {
  const doc = open();
  enter(doc, [
    ["Number", "Result"],
    ["2", "=A2*2"],
    ["1", "=A3*2"],
  ]);
  select(0, 0, new ScRange(0, 0, 0, 1, 2, 0));
  const dialog = await openSort();
  fireEvent.click(dialog.getByRole("tab", { name: "Options" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Copy sort results to:" }));
  const to = dialog.getByRole("textbox", { name: "Destination" });
  fireEvent.change(to, { target: { value: "no address" } });
  await sortButton(dialog, "OK");
  expect(dialog.getByRole("alert")).toHaveTextContent("Invalid sheet reference.");
  fireEvent.change(to, { target: { value: "E2:F4" } });
  await sortButton(dialog, "OK");
  expect(screen.queryByRole("dialog", { name: "Sort" })).toBeNull();
  expect(column(doc, 0, 3)).toEqual(["Number", "2", "1"]);
  expect(column(doc, 4, 4)).toEqual(["", "Number", "1", "2"]);
  expect(column(doc, 5, 4)).toEqual(["", "Result", "2", "4"]);
  await dispatch("Undo");
  expect(column(doc, 4, 4)).toEqual(["", "Number", "2", "1"]);
  await dispatch("Undo");
  expect(column(doc, 4, 4)).toEqual(["", "", "", ""]);
  await dispatch("Redo");
  await dispatch("Redo");
  expect(column(doc, 4, 4)).toEqual(["", "Number", "1", "2"]);
});

it("honors typed DataSort arguments including the NumberBehavior override", /** Exercises original UNO fields without opening the dialog. @returns Completion. */ async () => {
  const doc = open(undefined, false);
  enter(doc, [["a1.7"], ["a1.12"], ["a1.1"]]);
  select(0, 0, new ScRange(0, 0, 0, 0, 2, 0));
  await act(
    /** Dispatches the original Basic-compatible sort fields. @returns Completion. */ async () => {
      session?.frame.GetDispatcher().Execute(".uno:DataSort", {
        ByRows: true,
        HasHeader: false,
        NaturalSort: true,
        NumberBehavior: 2,
        Col1: 1,
        Ascending1: true,
      });
    },
  );
  expect(column(doc, 0, 3)).toEqual(["a1.1", "a1.7", "a1.12"]);
});

it("uses original custom-order and format checkbox settings while retaining the selected criterion", /** Links the Options controls to native list and cell format behavior. @returns Completion. */ async () => {
  const doc = open();
  const lists = new ScUserList(false);
  lists.Append("High,Medium,Low");
  session?.controller.shell.GetAppOptions().SetUserList(lists);
  enter(doc, [
    ["Low", "1"],
    ["High", "2"],
    ["Medium", "3"],
  ]);
  const styled = new ScAddress(1, 0, 0);
  doc.SetNumberFormat(styled, 2);
  select(0, 0, new ScRange(0, 0, 0, 1, 2, 0));
  let dialog = await openSort();
  fireEvent.click(dialog.getByRole("tab", { name: "Options" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Custom sort order" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Include formats" }));
  await sortButton(dialog, "OK");
  expect(column(doc, 0, 3)).toEqual(["High", "Medium", "Low"]);
  expect(column(doc, 1, 3)).toEqual(["2.00", "3", "1"]);

  dialog = await openSort();
  fireEvent.click(dialog.getByRole("tab", { name: "Options" }));
  expect(dialog.getByRole("checkbox", { name: "Custom sort order" })).toBeChecked();
  expect(dialog.getByRole("checkbox", { name: "Include formats" })).not.toBeChecked();
  fireEvent.click(dialog.getByRole("checkbox", { name: "Include formats" }));
  await sortButton(dialog, "Cancel");
  dialog = await openSort();
  fireEvent.click(dialog.getByRole("tab", { name: "Options" }));
  expect(dialog.getByRole("checkbox", { name: "Include formats" })).not.toBeChecked();
  await sortButton(dialog, "Cancel");
});

it("moves boundary comments only when the source Options page includes them", /** Checks original comment-only boundary expansion and inverse history. @returns Completion. */ async () => {
  const doc = open();
  enter(doc, [
    ["3", "a"],
    ["1", "b"],
    ["2", "c"],
  ]);
  const original = new ScAddress(2, 0, 0);
  const note = doc.GetOrCreateNote(original);
  note?.SetText(original, "Boundary note");
  const area = new ScRange(0, 0, 0, 2, 2, 0);
  select(0, 0, area);
  await sortButton(await openSort(), "OK");
  expect(doc.GetNote(original)).toBe(note);
  await dispatch("Undo");

  select(0, 0, area);
  const dialog = await openSort();
  fireEvent.click(dialog.getByRole("tab", { name: "Options" }));
  fireEvent.click(
    dialog.getByRole("checkbox", { name: "Include boundary column(s) containing only comments" }),
  );
  await sortButton(dialog, "OK");
  expect(doc.GetNote(new ScAddress(2, 2, 0))).toBe(note);
  expect(doc.GetNote(original)).toBeNull();
  await dispatch("Undo");
  expect(doc.GetNote(original)).toBe(note);
});

it("keeps the original copy operation when the subsequent sort rejects merged cells", /** Preserves the source copy before sort validation and the separate Copy history. @returns Completion. */ async () => {
  const doc = open();
  enter(doc, [
    ["Number", "Label"],
    ["3", "a"],
    ["1", ""],
  ]);
  doc.DoMerge(1, 1, 1, 2, 0);
  select(0, 0, new ScRange(0, 0, 0, 1, 2, 0));
  const dialog = await openSort();
  fireEvent.click(dialog.getByRole("tab", { name: "Options" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Copy sort results to:" }));
  fireEvent.change(dialog.getByRole("textbox", { name: "Destination" }), {
    target: { value: "E1" },
  });
  await sortButton(dialog, "OK");
  expect(column(doc, 4, 3)).toEqual(["Number", "3", "1"]);
  expect(session?.controller.shell.GetUndoManager().GetUndoAction()?.GetComment()).toBe("Copy");
});

it("applies the selected Calc locale to decimal natural sort", /** Uses the original locale choice for comma-decimal string keys. @returns Completion. */ async () => {
  const doc = open();
  enter(doc, [["A1,9"], ["A1,12"], ["A1,5"]]);
  select(0, 0, new ScRange(0, 0, 0, 0, 2, 0));
  const dialog = await openSort();
  fireEvent.click(dialog.getByRole("tab", { name: "Options" }));
  fireEvent.change(dialog.getByRole("combobox", { name: "Locale" }), { target: { value: "1031" } });
  fireEvent.click(dialog.getByRole("checkbox", { name: "Enable natural sort" }));
  await sortButton(dialog, "OK");
  expect(column(doc, 0, 3)).toEqual(["A1,12", "A1,5", "A1,9"]);
});

it("copies a named source to a different sheet with its own worksheet history", /** Verifies sheet-qualified destination parsing, native sorting and Undo on the target sheet. @returns Completion. */ async () => {
  const doc = open();
  const name = unicode("Output");
  try {
    expect(doc.InsertTab(1, name)).toBe(true);
  } finally {
    name.dispose();
  }
  enter(doc, [
    ["Number", "Result"],
    ["2", "=A2*2"],
    ["1", "=A3*2"],
  ]);
  const source = new ScRange(0, 0, 0, 1, 2, 0);
  doc
    .GetDBCollection()
    .getNamedDBs()
    .insert(new ScDBData("Records", source, true, true));
  select(0, 1);
  const dialog = await openSort();
  fireEvent.click(dialog.getByRole("tab", { name: "Options" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Copy sort results to:" }));
  fireEvent.change(dialog.getByRole("textbox", { name: "Destination" }), {
    target: { value: "$Output.$C$1" },
  });
  await sortButton(dialog, "OK");
  expect(session?.controller.viewData.GetTabNumber()).toBe(1);
  expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(2);
  expect(doc.GetValue(new ScAddress(2, 1, 1))).toBe(1);
  expect(doc.GetValue(new ScAddress(3, 1, 1))).toBe(2);
  await dispatch("Undo");
  expect(doc.GetValue(new ScAddress(2, 1, 1))).toBe(2);
});
