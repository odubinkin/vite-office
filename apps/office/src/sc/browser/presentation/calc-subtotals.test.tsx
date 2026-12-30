/** @fileoverview Original Calc Subtotals dialog, worksheet output, removal and history scenarios. */
import { readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { readOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Closes the active subtotal test document. @returns Nothing. */
  () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Mounts an original ODS input or a new native Calc document. @param fixture - Original LibreOffice UI fixture. @returns Workbook. */
async function mount(fixture?: string): Promise<ScDocument> {
  session = createCalcSession();
  if (fixture) {
    const workbook = await readOdsDocument(
      new Uint8Array(
        readFileSync("../../vendor/libreoffice-reference/sc/qa/uitest/data/" + fixture),
      ),
    );
    session.controller.shell.ReplaceDocument(
      workbook,
      createDocument({ id: "subtotal", suiteId: "calc", title: "Subtotals" }),
      { kind: "input", name: fixture, source: { kind: "external", reference: {} } },
    );
  }
  render(<CalcWorkbench {...session} />);
  return session.controller.shell.GetDocument();
}

/** Types representative original Calc data. @param doc - Workbook. @param cells - Source rows. @returns Nothing. */
function enter(doc: ScDocument, cells: readonly (readonly string[])[]): void {
  for (const [row, fields] of cells.entries())
    for (const [column, field] of fields.entries()) {
      const value = unicode(field);
      try {
        doc.SetString(column, row, 0, value);
      } finally {
        value.dispose();
      }
    }
}

/** Selects a native sheet range or cursor. @param col - Cursor column. @param row - Cursor row. @param range - Native marked area. @returns Nothing. */
function select(col: number, row: number, range?: ScRange): void {
  act(
    /** Publishes the original Calc selection. @returns Nothing. */ () => {
      const controller = session?.controller;
      controller?.Select(col, row);
      if (range) controller?.GetViewShell().MarkRange(range, false);
      controller?.SyncSheetView();
    },
  );
}

/** Dispatches an original Calc command. @param command - UNO slot URL. @returns Completion. */
async function dispatch(command: string): Promise<void> {
  await act(
    /** Flushes the native view update. @returns Completion. */ async () => {
      session?.frame.GetDispatcher().Execute(command);
    },
  );
}

/** Opens the native Subtotals dialog from the original menu or the dispatcher. @param menu - Whether to use Data menu. @returns Scoped dialog. */
async function open(menu = false) {
  if (menu) {
    fireEvent.click(screen.getByRole("menuitem", { name: "Data" }));
    fireEvent.click(screen.getByRole("menuitem", { name: /^Subtotals/u }));
  } else await dispatch(".uno:DataSubTotals");
  return within(screen.getByRole("dialog", { name: "Subtotals" }));
}

/** Selects one original grouping column by its current display name. @param dialog - Subtotals dialog. @param label - Column name. @returns Nothing. */
function group(dialog: Awaited<ReturnType<typeof open>>, label: string): void {
  chooseOption(dialog.getByRole<HTMLSelectElement>("combobox", { name: "Group by:" }), label);
}

/** Selects an original field by the label Calc shows. @param select - Native choice. @param label - Display name. @returns Nothing. */
function chooseOption(select: HTMLSelectElement, label: string): void {
  const option = Array.from(select.options).find(
    /** Matches the source header label. @param option - Worksheet field. @returns Whether it matches. */
    (option) => option.text === label,
  );
  if (!option) throw new Error("Missing worksheet field " + label);
  fireEvent.change(select, { target: { value: option.value } });
}

/** Completes the original dialog action. @param dialog - Scoped modal. @param button - Action label. @returns Completion. */
async function answer(dialog: ReturnType<typeof within>, button: string): Promise<void> {
  await act(
    /** Applies the original input or cancel. @returns Completion. */ async () => {
      fireEvent.click(dialog.getByRole("button", { name: button }));
    },
  );
}

/** Reads a native worksheet display value. @param doc - Workbook. @param col - Column. @param row - Row. @returns Display string. */
function display(doc: ScDocument, col: number, row: number): string {
  const value = doc.GetString(col, row, 0);
  try {
    return text(value);
  } finally {
    value.dispose();
  }
}

it("ports tdf118638 with the original subtotal values and currency formats", /** Replays the pinned source grouping and checkbox selection. @returns Completion. */ async () => {
  const doc = await mount("tdf118638.ods");
  select(0, 0, new ScRange(0, 0, 0, 1, 14, 0));
  const dialog = await open(true);
  group(dialog, "Store Name");
  const columns = within(dialog.getByRole("group", { name: "Calculate subtotals for:" }));
  const field = columns.getAllByRole("checkbox")[1];
  if (!field) throw new Error("Expected the native amount checkbox");
  fireEvent.click(field);
  await answer(dialog, "OK");
  expect(display(doc, 0, 15)).toBe("5408 Sum");
  expect(display(doc, 0, 16)).toBe("Grand Sum");
  expect(doc.GetValue(new ScAddress(1, 15, 0))).toBeCloseTo(238.89, 12);
  expect(doc.GetValue(new ScAddress(1, 16, 0))).toBeCloseTo(238.89, 12);
  expect(display(doc, 1, 15)).toBe("$238.89");
  expect(display(doc, 1, 16)).toBe("$238.89");
});

it("ports three original calculation groups and results in tdf107267", /** Uses the pinned loaded descriptor and exact source assertions. @returns Completion. */ async () => {
  const doc = await mount("tdf107267.ods");
  select(0, 0, new ScRange(0, 0, 0, 5, 122, 0));
  const dialog = await open();
  for (const tab of ["1st Group", "2nd Group", "3rd Group"]) {
    fireEvent.click(dialog.getByRole("tab", { name: tab }));
    expect(dialog.getByRole("combobox", { name: "Group by:" })).toHaveDisplayValue("Person Number");
    expect(dialog.getByRole("button", { name: "shipping time" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  }
  await answer(dialog, "OK");
  expect(display(doc, 0, 141)).toBe("Grand Average");
  expect(display(doc, 0, 142)).toBe("Grand Min");
  expect(display(doc, 0, 143)).toBe("Grand Max");
  expect(doc.GetValue(new ScAddress(5, 141, 0))).toBeCloseTo(3.3852459016393, 13);
  expect(doc.GetValue(new ScAddress(5, 142, 0))).toBe(0);
  expect(doc.GetValue(new ScAddress(5, 143, 0))).toBe(26);
});

it("ports the original tdf88792 include-formats result", /** Repeats the source Category and native Options action. @returns Completion. */ async () => {
  const doc = await mount("tdf88792.ods");
  select(0, 0);
  const dialog = await open();
  group(dialog, "Category");
  fireEvent.click(dialog.getByRole("tab", { name: "Options" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Include formats" }));
  await answer(dialog, "OK");
  expect(doc.GetValue(new ScAddress(3, 5, 0))).toBe(28000);
});

it("sorts groups, restores worksheet references through Undo and Redo, and asks before removing outside-range data", /** Checks the native history and destructive-row confirmation. @returns Completion. */ async () => {
  const doc = await mount();
  enter(doc, [
    ["Name", "Amount"],
    ["B", "3"],
    ["A", "1"],
    ["B", "2"],
    ["A", "4"],
    ["", "", "", "=B5"],
  ]);
  select(0, 0, new ScRange(0, 0, 0, 1, 4, 0));
  const dialog = await open();
  group(dialog, "Name");
  fireEvent.click(dialog.getByRole("checkbox", { name: "Amount" }));
  await answer(dialog, "OK");
  expect(display(doc, 0, 3)).toBe("A Sum");
  expect(display(doc, 0, 7)).toBe("Grand Sum");
  expect(doc.GetValue(new ScAddress(1, 7, 0))).toBe(10);

  await dispatch(".uno:Undo");
  expect(display(doc, 0, 1)).toBe("B");
  expect(doc.GetValue(new ScAddress(3, 5, 0))).toBe(4);
  await dispatch(".uno:Redo");
  expect(display(doc, 0, 7)).toBe("Grand Sum");
  doc.SetValue(new ScAddress(3, 3, 0), 42);
  await answer(await open(), "Remove");
  const question = screen.getByRole("alertdialog", { name: "Delete data?" });
  expect(question).toHaveTextContent("Vite Office Calc");
  const no = within(question).getByRole("button", { name: "No" });
  expect(no).toHaveFocus();
  expect(no).toHaveClass("office-dialog-primary");
  fireEvent.keyDown(no, { key: "Enter" });
  expect(question).toBeVisible();
  await act(
    /** Release the native default response. @returns Completion. */ async () => {
      fireEvent.keyUp(no, { key: "Enter" });
    },
  );
  expect(question).not.toBeInTheDocument();
  expect(display(doc, 0, 3)).toBe("A Sum");
  expect(doc.GetValue(new ScAddress(3, 3, 0))).toBe(42);

  await answer(await open(), "Remove");
  await answer(within(screen.getByRole("alertdialog", { name: "Delete data?" })), "Yes");
  expect(display(doc, 0, 3)).toBe("B");
  expect(doc.GetValue(new ScAddress(3, 3, 0))).toBe(0);
  await dispatch(".uno:Undo");
  expect(display(doc, 0, 3)).toBe("A Sum");
  expect(doc.GetValue(new ScAddress(3, 3, 0))).toBe(42);
});

it("ports tdf114720 accepting and cancelling Subtotals at the end of a column", /** Replays the upstream no-group boundary. @returns Completion. */ async () => {
  const doc = await mount();
  enter(
    doc,
    Array.from({ length: 8 }, /** Creates one source row. @returns Row. */ () => ["1"]),
  );
  select(0, 8);
  await answer(await open(), "OK");
  expect(doc.GetValue(new ScAddress(0, 7, 0))).toBe(1);
  expect(display(doc, 0, 8)).toBe("");
  await answer(await open(), "Cancel");
  expect(screen.queryByRole("dialog", { name: "Subtotals" })).toBeNull();
});

it("ports tdf55734 clearing grouping outside the stored database area", /** Replays the original outside range input with no active group. @returns Completion. */ async () => {
  const doc = await mount("tdf55734.ods");
  select(1, 6);
  const dialog = await open();
  group(dialog, "- none -");
  await answer(dialog, "OK");
  expect(doc.GetValue(new ScAddress(0, 1, 0))).toBe(1);
  expect(doc.GetValue(new ScAddress(1, 1, 0))).toBe(2);
});

it("regenerates existing subtotals for a new sort and redoes them with the restored database order", /** Checks the source UISort and ScUndoSubTotals asymmetry. @returns Completion. */ async () => {
  const doc = await mount();
  enter(doc, [
    ["Name", "Amount"],
    ["A", "1"],
    ["B", "2"],
    ["A", "4"],
    ["B", "3"],
  ]);
  select(0, 0, new ScRange(0, 0, 0, 1, 4, 0));
  const dialog = await open();
  group(dialog, "Name");
  fireEvent.click(dialog.getByRole("checkbox", { name: "Amount" }));
  await answer(dialog, "OK");

  select(1, 1, new ScRange(0, 0, 0, 1, 7, 0));
  await dispatch(".uno:SortDescending");
  expect(doc.GetValue(new ScAddress(1, 1, 0))).toBe(4);
  expect(display(doc, 0, 3)).toBe("A Sum");
  expect(doc.GetValue(new ScAddress(1, 3, 0))).toBe(5);
  expect(doc.GetValue(new ScAddress(1, 7, 0))).toBe(10);

  await dispatch(".uno:Undo");
  expect(doc.GetValue(new ScAddress(1, 1, 0))).toBe(1);
  await dispatch(".uno:Redo");
  expect(doc.GetValue(new ScAddress(1, 1, 0))).toBe(1);
  expect(doc.GetValue(new ScAddress(1, 7, 0))).toBe(10);
});

it("ports tdf88735 clearing all grouping and reopening the Sort dialog", /** Retains the source worksheet values after Select All and Cancel. @returns Completion. */ async () => {
  const doc = await mount("tdf88735.ods");
  await dispatch(".uno:SelectAll");
  const options = await open();
  group(options, "- none -");
  await answer(options, "OK");
  await dispatch(".uno:DataSort");
  await answer(within(screen.getByRole("dialog", { name: "Sort" })), "Cancel");
  expect(display(doc, 0, 8)).toBe("z");
  expect(doc.GetValue(new ScAddress(1, 8, 0))).toBe(8);
});

it("ports tdf56958 removing subtotals before sorting by Post Date", /** Applies the original Amount subtotal, clears it and sorts by the source date field. @returns Completion. */ async () => {
  const doc = await mount("tdf56958.ods");
  const subtotal = await open();
  group(subtotal, "Trans Date");
  fireEvent.click(subtotal.getByRole("checkbox", { name: "Amount" }));
  await answer(subtotal, "OK");

  const clear = await open();
  group(clear, "- none -");
  fireEvent.click(clear.getByRole("checkbox", { name: "Amount" }));
  await answer(clear, "OK");

  await dispatch(".uno:DataSort");
  const sort = within(screen.getByRole("dialog", { name: "Sort" }));
  const first = within(sort.getByRole("group", { name: "Sort Key 1" }));
  chooseOption(first.getByRole<HTMLSelectElement>("combobox"), "Post Date");
  const second = within(sort.getByRole("group", { name: "Sort Key 2" }));
  chooseOption(second.getByRole<HTMLSelectElement>("combobox"), "- undefined -");
  await answer(sort, "OK");
  expect(doc.GetValue(new ScAddress(2, 1, 0))).toBe(-0.25);
});
