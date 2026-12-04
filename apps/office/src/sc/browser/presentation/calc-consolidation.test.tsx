/** @fileoverview Ported Calc Consolidate UI scenarios and original linked worksheet history. */
import { readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { ScAddress } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

/** Mounted Calc session with its document and frame. */
type Session = ReturnType<typeof createCalcSession>;
let active: Session | undefined;

afterEach(
  /** Releases the active test workbook and its native dialog owner. @returns Nothing. */
  () => {
    cleanup();
    active?.Close();
    active = undefined;
  },
);

/** Mounts a new Calc session with the requested original worksheet. @param workbook - Optional pinned workbook. @returns Active Calc session. */
function mount(workbook?: ScDocument): Session {
  active = createCalcSession();
  if (workbook)
    active.controller.shell.ReplaceDocument(
      workbook,
      createDocument({ id: "consolidation", suiteId: "calc", title: "Consolidation" }),
      { kind: "input", name: "consolidate.ods", source: { kind: "external", reference: {} } },
    );
  render(<CalcWorkbench {...active} />);
  return active;
}

/** Types a worksheet input through the actual native document string path. @param doc - Workbook. @param col - Column. @param row - Row. @param tab - Sheet. @param value - String or formula. @returns Nothing. */
function enter(doc: ScDocument, col: number, row: number, tab: number, value: string): void {
  const input = unicode(value);
  try {
    doc.SetString(new ScAddress(col, row, tab), input);
  } finally {
    input.dispose();
  }
}

/** Shows the original Consolidate child window from Data or through the native dispatcher. @param session - Active Calc session. @param menu - Whether to use Data menu. @returns Scoped dialog. */
function open(session: Session, menu = false) {
  if (menu) {
    fireEvent.click(screen.getByRole("menuitem", { name: "Data" }));
    fireEvent.click(screen.getByRole("menuitem", { name: /^Consolidate/u }));
  } else {
    act(
      /** Opens the original modeless request. @returns Nothing. */ () => {
        session.frame.GetDispatcher().Execute(".uno:DataConsolidate");
      },
    );
  }
  return within(screen.getByRole("dialog", { name: "Consolidate" }));
}

/** Finishes the native modeless request. @param dialog - Scoped query. @param button - Response label. @returns Completion. */
async function answer(dialog: ReturnType<typeof open>, button: string): Promise<void> {
  await act(
    /** Completes the modeless command. @returns Completion. */ async () => {
      fireEvent.click(dialog.getByRole("button", { name: button }));
    },
  );
}

/** Uses the original source range field and Add. @param dialog - Active Consolidate query. @param value - Native reference. @returns Nothing. */
function add(dialog: ReturnType<typeof open>, value: string): void {
  fireEvent.change(dialog.getByRole("textbox", { name: "Source data ranges" }), {
    target: { value },
  });
  fireEvent.click(dialog.getByRole("button", { name: "Add" }));
}

/** Opens the source Options controls and sets the requested checkboxes. @param dialog - Active consolidation dialog. @param flags - Original labels. @returns Nothing. */
function options(dialog: ReturnType<typeof open>, ...flags: string[]): void {
  fireEvent.click(dialog.getByText("Options", { selector: "summary" }));
  for (const name of flags) fireEvent.click(dialog.getByRole("checkbox", { name }));
}

it("ports the original named-range consolidation, reopening, removing a range and cancellation", /** Runs the pinned Calc UITest against the original ODS. @returns Completion. */ async () => {
  const doc = await readOdsDocument(
    new Uint8Array(
      readFileSync("../../vendor/libreoffice-reference/sc/qa/uitest/data/consolidate.ods"),
    ),
  );
  const session = mount(doc);
  const dialog = open(session, true);
  for (const value of ["range1", "range2", "range3"]) {
    fireEvent.change(dialog.getByRole("combobox", { name: "Named source ranges" }), {
      target: { value },
    });
    fireEvent.click(dialog.getByRole("button", { name: "Add" }));
  }
  options(dialog, "Row labels", "Column labels");
  fireEvent.change(dialog.getByRole("textbox", { name: "Copy results to" }), {
    target: { value: "$Total.$A$2" },
  });
  await answer(dialog, "OK");
  expect(session.controller.viewData.GetTabNumber()).toBe(0);
  /** Checks all 16 summary values asserted by the original test. @param base - Expected first result. @param step - Expected step between headings. @returns Nothing. */
  function verify(base: number, step: number): void {
    for (let col = 1; col <= 4; ++col)
      for (let row = 2; row <= 5; ++row)
        expect(doc.GetValue(new ScAddress(col, row, 0))).toBe(base + (col + row - 3) * step);
  }
  verify(300, 3);
  const again = open(session);
  expect(again.getByRole("textbox", { name: "Copy results to" })).toHaveValue("$Total.$A$2");
  expect(again.getByRole("combobox", { name: "Function" })).toHaveDisplayValue("Sum");
  options(again);
  expect(again.getByRole("checkbox", { name: "Row labels" })).toBeChecked();
  expect(again.getByRole("checkbox", { name: "Column labels" })).toBeChecked();
  const list = again.getByRole<HTMLSelectElement>("listbox", { name: "Consolidation ranges" });
  expect(list.options).toHaveLength(3);
  const first = list.options.item(0);
  if (first) first.selected = true;
  fireEvent.change(list);
  fireEvent.click(again.getByRole("button", { name: "Delete" }));
  expect(list.options).toHaveLength(2);
  await answer(again, "OK");
  verify(200, 2);
  await answer(open(session), "Cancel");
  verify(200, 2);
  const saved = doc.GetConsolidateDlgData()?.pDataAreas;
  expect(saved).toHaveLength(2);
  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    // CALC-1035: the native ODS importer counts the apostrophes as separators.
    const areas = reopened.GetConsolidateDlgData()?.pDataAreas;
    expect(areas).toHaveLength(5);
    expect(areas?.slice(0, 2)).toEqual(saved);
    expect(areas?.slice(2)).toEqual(
      Array.from(
        { length: 3 },
        /** Creates the native default appended source area. @returns Empty source coordinates. */
        () => ({ nTab: 0, nColStart: 0, nRowStart: 0, nColEnd: 0, nRowEnd: 0 }),
      ),
    );
  } finally {
    reopened.Dispose();
  }
});

it("ports tdf77509 exact XLS cell inputs, row label matching and Undo", /** Uses the seven BIFF8 values and their original expected worksheet outputs. @returns Completion. */ async () => {
  const session = mount();
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  const labels = ["A 1", "AB 1", "AB 1", "AB 12", "AB 12", "AB 123", "ABC 1"];
  for (const [row, value] of labels.entries()) {
    enter(doc, 0, row, 0, value);
    doc.SetValue(new ScAddress(1, row, 0), 1);
  }
  act(
    /** Puts the original destination cursor at D1. @returns Nothing. */ () => {
      controller.GetViewShell().SetCursor(3, 0);
      controller.SyncSheetView();
    },
  );
  const dialog = open(session);
  expect(dialog.getByRole("textbox", { name: "Copy results to" })).toHaveValue("$Sheet1.$D$1");
  add(dialog, "$Sheet1.$A$1:$B$7");
  expect(dialog.getByRole("option", { name: "$Sheet1.$A$1:$B$7" })).toBeInTheDocument();
  options(dialog, "Row labels");
  await answer(dialog, "OK");
  const expected = [...new Set(labels)];
  for (const [row, label] of expected.entries())
    expect(text(doc.GetSharedString(new ScAddress(3, row, 0)).getString())).toBe(label);
  expect(
    [0, 1, 2, 3, 4].map(
      /** Reads the original summary column. @param row - Result row. @returns Value. */
      (row) => doc.GetValue(new ScAddress(4, row, 0)),
    ),
  ).toEqual([1, 2, 2, 1, 1]);
  act(
    /** Uses the original Undo command. @returns Nothing. */ () => {
      session.frame.GetDispatcher().Execute(".uno:Undo");
    },
  );
  for (const row of expected.keys()) {
    expect(doc.GetRefCellValue(new ScAddress(3, row, 0)).isEmpty()).toBe(true);
    expect(doc.GetValue(new ScAddress(4, row, 0))).toBe(0);
  }
});

it("keeps linked source detail formulas and collapsed row outlines through Undo and Redo", /** Verifies dynamic source data and the original whole-row history. @returns Completion. */ async () => {
  const session = mount();
  const { controller } = session;
  const doc = controller.shell.GetDocument();
  act(
    /** Creates an independent sheet as the linked output destination. @returns Nothing. */ () => {
      controller.InsertSheet();
      controller.SelectTab(1);
    },
  );
  const sheet = doc.FetchTable(1);
  assert(sheet);
  const destination = text(sheet.GetName());
  enter(doc, 0, 0, 0, "Alpha");
  doc.SetValue(new ScAddress(1, 0, 0), 4);
  enter(doc, 0, 1, 0, "Alpha");
  doc.SetValue(new ScAddress(1, 1, 0), 5);
  doc.SetValue(new ScAddress(7, 0, 1), 20);
  const dialog = open(session);
  add(dialog, "$Sheet1.$A$1:$B$2");
  options(dialog, "Row labels", "Link to source data");
  fireEvent.change(dialog.getByRole("textbox", { name: "Copy results to" }), {
    target: { value: "$" + destination + ".$D$1" },
  });
  await answer(dialog, "OK");
  const detail = new ScAddress(4, 0, 1);
  const total = new ScAddress(4, 2, 1);
  expect(doc.GetValue(detail)).toBe(4);
  expect(doc.GetValue(total)).toBe(9);
  expect(sheet.GetOutlineTable()?.GetRowArray().GetEntries(0)[0]).toMatchObject({
    start: 0,
    end: 1,
    hidden: true,
  });
  expect(sheet.RowHidden(0)).toBe(true);
  expect(doc.GetValue(new ScAddress(7, 2, 1))).toBe(20);
  doc.SetValue(new ScAddress(1, 0, 0), 8);
  expect(doc.GetValue(total)).toBe(13);
  act(
    /** Restores the original destination rows. @returns Nothing. */ () => {
      controller.SelectTab(0);
      expect(controller.Undo()).toBe(true);
      expect(controller.viewData.GetTabNumber()).toBe(1);
    },
  );
  expect(sheet.GetOutlineTable()).toBeUndefined();
  expect(sheet.RowHidden(0)).toBe(false);
  expect(doc.GetValue(new ScAddress(7, 0, 1))).toBe(20);
  expect(doc.GetRefCellValue(detail).isEmpty()).toBe(true);
  act(
    /** Replays the Consolidate command against the updated source. @returns Nothing. */ () => {
      controller.SelectTab(0);
      expect(controller.Redo()).toBe(true);
      expect(controller.viewData.GetTabNumber()).toBe(1);
    },
  );
  expect(doc.GetValue(total)).toBe(13);
  expect(sheet.RowHidden(0)).toBe(true);
});

it("validates an invalid reference and keeps rejected link parameters as in LibreOffice", /** Exercises the separate dialog and document validation paths. @returns Completion. */ async () => {
  const session = mount();
  const doc = session.controller.shell.GetDocument();
  const dialog = open(session);
  add(dialog, "$Unknown.$A$1:$A$2");
  const warning = within(dialog.getByRole("alertdialog", { name: "Invalid sheet reference." }));
  fireEvent.click(warning.getByRole("button", { name: "OK" }));
  add(dialog, "$Sheet1.$A$1:$A$2");
  options(dialog, "Link to source data");
  await answer(dialog, "OK");
  expect(doc.GetConsolidateDlgData()?.bReferenceData).toBe(true);
  expect(session.controller.shell.GetUndoManager().GetUndoActionCount()).toBe(0);
  expect(doc.GetRefCellValue(new ScAddress(0, 0, 0)).isEmpty()).toBe(true);
});

it("takes independent source and destination references from the sheet", /** Covers the original modeless reference-picking and input collapse. @returns Completion. */ async () => {
  const session = mount();
  const doc = session.controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0, 0), 42);
  const dialog = open(session);
  const source = dialog.getByRole("textbox", { name: "Source data ranges" });
  fireEvent.pointerDown(screen.getByRole("gridcell", { name: /^A1(?:\s|$)/u }), {
    button: 0,
    pointerId: 1,
  });
  fireEvent.pointerUp(window, { button: 0, pointerId: 1 });
  expect(source).toHaveValue("$Sheet1.$A$1");
  fireEvent.click(dialog.getByRole("button", { name: "Add" }));
  const destination = dialog.getByRole("textbox", { name: "Copy results to" });
  fireEvent.click(dialog.getByRole("button", { name: "Shrink Copy results to" }));
  expect(dialog.queryByRole("textbox", { name: "Source data ranges" })).toBeNull();
  fireEvent.pointerDown(screen.getByRole("gridcell", { name: "D2" }), { button: 0, pointerId: 2 });
  fireEvent.pointerUp(window, { button: 0, pointerId: 2 });
  expect(destination).toHaveValue("$Sheet1.$D$2");
  fireEvent.click(dialog.getByRole("button", { name: "Expand Copy results to" }));
  expect(session.controller.Address()).toBe("A1");
  await answer(dialog, "OK");
  expect(doc.GetValue(new ScAddress(3, 1, 0))).toBe(42);
});

it("preserves the original sample variance and product accumulators", /** Runs non-status subtotal functions on duplicate row labels and numeric data. @returns Completion. */ async () => {
  const session = mount();
  const doc = session.controller.shell.GetDocument();
  for (const [row, value] of [2, 4, 6].entries()) {
    enter(doc, 0, row, 0, "Group");
    doc.SetValue(new ScAddress(1, row, 0), value);
  }
  const dialog = open(session);
  add(dialog, "$Sheet1.$A$1:$B$3");
  options(dialog, "Row labels");
  const functionChoice = dialog.getByRole("combobox", { name: "Function" });
  fireEvent.change(functionChoice, {
    target: {
      value: dialog.getByRole<HTMLOptionElement>("option", { name: "Var (sample)" }).value,
    },
  });
  fireEvent.change(dialog.getByRole("textbox", { name: "Copy results to" }), {
    target: { value: "$Sheet1.$D$1" },
  });
  await answer(dialog, "OK");
  const output = new ScAddress(4, 0, 0);
  expect(doc.GetValue(output)).toBe(4);
  const again = open(session);
  fireEvent.change(again.getByRole("combobox", { name: "Function" }), {
    target: { value: again.getByRole<HTMLOptionElement>("option", { name: "Product" }).value },
  });
  await answer(again, "OK");
  expect(doc.GetValue(output)).toBe(48);
});
