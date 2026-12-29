/** @fileoverview Pinned Descriptive Statistics dialog and live native worksheet results. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import type { EECharAttrib } from "../../../editeng/inc/editdata";
import { EE_CHAR_WEIGHT } from "../../../editeng/inc/eeitem";
import { FormulaError } from "../../../formula/inc/errorcodes";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Releases the original mounted Calc session. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Mounts a native Calc sheet and marks the initial input. @param area - Original selection. @returns Workbook. */
function mount(area: ScRange): ScDocument {
  session = createCalcSession();
  session.controller.GetViewShell().MarkRange(area, false);
  session.controller.SyncSheetView();
  render(<CalcWorkbench {...session} />);
  return session.controller.shell.GetDocument();
}

/** Dispatches the source Calc command and flushes the modeless view. @param command - Native slot URL. @returns Completion. */
async function dispatch(command: string): Promise<void> {
  await act(
    /** Renders updates to the workbook and active dialog. @returns Completion. */ async () => {
      session?.frame.GetDispatcher().Execute(command);
    },
  );
}

/** Reads a native formatted cell string. @param doc - Worksheet document. @param position - Address. @returns Cell display. */
function readString(doc: ScDocument, position: ScAddress): string {
  const value = doc.GetString(position);
  try {
    return text(value);
  } finally {
    value.dispose();
  }
}

/** Supplies a literal text cell. @param doc - Native workbook. @param position - Destination. @param value - Test text. @returns Nothing. */
function setText(doc: ScDocument, position: ScAddress, value: string): void {
  const string = unicode(value);
  try {
    doc.SetTextCell(position, string);
  } finally {
    string.dispose();
  }
}

const input = [
  ["Math", [47, 36, 40, 39, undefined, 47, 29, 27, 57, 56, 57, 26]],
  ["Physics", [67, 68, 65, 64, 38, 84, 80, 49, 49, 33]],
  ["Biology", [33, 42, 44, 60, 43, 62, 51, 40, 12, 60]],
] as const;

const expected = [
  [
    41.909090909091, 3.5610380137731, 47, 40, 32.5, 51.5, 139.49090909091, 11.810626955878,
    -1.4621677980825, 0.0152409532904, 31, 26, 57, 461, 11,
  ],
  [
    59.7, 5.35837869343164, 49, 64.5, 49, 67.75, 287.12222222222, 16.944681236961,
    -0.94159887458526, -0.2226426904338, 51, 33, 84, 597, 10,
  ],
  [
    44.7, 4.7680650629416, 60, 43.5, 40.5, 57.75, 227.34444444444, 15.07794563077, 1.418052718986,
    -0.97668033725691, 50, 12, 62, 447, 10,
  ],
];
const labels = [
  "Mean",
  "Standard Error",
  "Mode",
  "Median",
  "First Quartile",
  "Third Quartile",
  "Variance",
  "Standard Deviation",
  "Kurtosis",
  "Skewness",
  "Range",
  "Minimum",
  "Maximum",
  "Sum",
  "Count",
];

it("ports test_descriptive_statistics through the original Data Statistics submenu", /** Drives every source result and the history and Cancel actions. @returns Completion. */ async () => {
  const doc = mount(new ScRange(0, 0, 0, 2, 12, 0));
  for (const [column, [header, values]] of input.entries()) {
    setText(doc, new ScAddress(column, 0), header);
    for (const [row, value] of values.entries())
      if (value !== undefined) doc.SetValue(new ScAddress(column, row + 1), value);
  }
  fireEvent.click(screen.getByRole("menuitem", { name: "Data" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Statistics" }));
  expect(screen.getByRole("menuitem", { name: /^Sampling/u })).toBeEnabled();
  expect(screen.queryByRole("menuitem", { name: /^Regression/u })).toBeNull();
  fireEvent.click(screen.getByRole("menuitem", { name: /^Descriptive Statistics/u }));
  const dialog = within(screen.getByRole("dialog", { name: "Descriptive Statistics" }));
  const inputEdit = dialog.getByRole("textbox", { name: "Input range:" });
  const outputEdit = dialog.getByRole("textbox", { name: "Results to:" });
  const okay = dialog.getByRole("button", { name: "OK" });
  expect(inputEdit).toHaveValue("$Sheet1.$A$1:$C$13");
  expect(outputEdit).toHaveFocus();
  expect(okay).toBeDisabled();
  fireEvent.change(inputEdit, { target: { value: "$Sheet1.$A$1:$C$13" } });
  fireEvent.change(outputEdit, { target: { value: "$Sheet1.$F$1" } });
  fireEvent.click(dialog.getByRole("radio", { name: "Rows" }));
  fireEvent.click(dialog.getByRole("radio", { name: "Columns" }));
  fireEvent.click(okay);

  expect(readString(doc, new ScAddress(5, 0))).toBe("");
  for (const [row, label] of labels.entries())
    expect(readString(doc, new ScAddress(5, row + 1))).toBe(label);
  for (const [column, [header]] of input.entries()) {
    const position = new ScAddress(column + 6, 0);
    expect(readString(doc, position)).toBe(header);
    const edit = doc.GetRefCellValue(position).getEditText();
    assert(edit);
    const attributes: EECharAttrib[] = [];
    edit.GetCharAttribs(0, attributes);
    expect(
      attributes.map(
        /** Reads the native edit attribute identity. @param attribute - Rich text run. @returns Item identifier. */
        ({ pAttr }) => pAttr?.Which(),
      ),
    ).toContain(EE_CHAR_WEIGHT);
    for (const [row, value] of (expected[column] ?? []).entries()) {
      const cell = doc.GetFormulaCell(new ScAddress(column + 6, row + 1));
      assert(cell, labels[row]);
      expect(cell.GetErrCode(), labels[row]).toBe(FormulaError.NONE);
      expect(cell.GetValue(), labels[row]).toBeCloseTo(value, 10);
    }
  }
  expect(session?.controller.shell.GetUndoManager().GetUndoAction()?.GetComment()).toBe(
    "Descriptive Statistics",
  );
  await dispatch(".uno:Undo");
  expect(readString(doc, new ScAddress(5, 1))).toBe("");
  expect(readString(doc, new ScAddress(6, 0))).toBe("");
  expect(doc.GetFormulaCell(new ScAddress(6, 1))).toBeNull();
  await dispatch(".uno:Redo");
  expect(doc.GetValue(new ScAddress(6, 1))).toBeCloseTo(41.909090909091, 10);
  await dispatch(".uno:DescriptiveStatisticsDialog");
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  expect(screen.queryByRole("dialog", { name: "Descriptive Statistics" })).toBeNull();
});

it("groups rows, crops a destination reference and recalculates across worksheets", /** Checks default labels, numeric headers, cross-sheet references and recalculation. @returns Completion. */ async () => {
  const doc = mount(new ScRange(0, 0, 0, 3, 1, 0));
  const name = unicode("Report");
  try {
    doc.InsertTab(1, name);
  } finally {
    name.dispose();
  }
  doc.SetValue(new ScAddress(1, 0), 4);
  doc.SetValue(new ScAddress(2, 0), 8);
  doc.SetValue(new ScAddress(3, 0), 12);
  doc.SetValue(new ScAddress(0, 1), 7);
  doc.SetValue(new ScAddress(1, 1), 10);
  await dispatch(".uno:DescriptiveStatisticsDialog");
  const dialog = within(screen.getByRole("dialog", { name: "Descriptive Statistics" }));
  fireEvent.change(dialog.getByRole("textbox", { name: "Input range:" }), {
    target: { value: "A1:B1;C1:D2" },
  });
  fireEvent.change(dialog.getByRole("textbox", { name: "Results to:" }), {
    target: { value: "$Report.$B$2:$C$3" },
  });
  expect(dialog.getByRole("textbox", { name: "Results to:" })).toHaveValue("$Report.$B$2");
  expect(dialog.getByRole("button", { name: "OK" })).toBeDisabled();
  fireEvent.change(dialog.getByRole("textbox", { name: "Input range:" }), {
    target: { value: "$Sheet1.$A$1:$D$2" },
  });
  fireEvent.click(dialog.getByRole("radio", { name: "Rows" }));
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));

  expect(readString(doc, new ScAddress(2, 1, 1))).toBe("Row 1");
  expect(readString(doc, new ScAddress(3, 1, 1))).toBe("7");
  expect(doc.GetValue(new ScAddress(2, 2, 1))).toBe(8);
  expect(doc.GetValue(new ScAddress(3, 2, 1))).toBe(8.5);
  const mean = doc.GetFormulaCell(new ScAddress(2, 2, 1));
  const formula = mean?.GetFormula(doc.GetGrammar());
  try {
    expect(formula && text(formula)).toContain("$Sheet1.$A$1:$D$1");
  } finally {
    formula?.dispose();
  }
  doc.SetValue(new ScAddress(1, 0), 10);
  expect(doc.GetValue(new ScAddress(2, 2, 1))).toBe(10);
});

it("retains the original write order when picking a destination inside the input", /** Covers the native overlapping label writes and worksheet range picker. @returns Completion. */ async () => {
  const doc = mount(new ScRange(0, 0, 0, 0, 3, 0));
  for (let row = 0; row < 4; row++) doc.SetValue(new ScAddress(0, row), row + 1);
  await dispatch(".uno:DescriptiveStatisticsDialog");
  const dialog = within(screen.getByRole("dialog", { name: "Descriptive Statistics" }));
  fireEvent.click(dialog.getByRole("button", { name: "Select output range" }));
  const target = screen.getByRole("gridcell", { name: /^A1(?: |$)/u });
  fireEvent.pointerDown(target, { pointerId: 1, button: 0 });
  fireEvent.pointerUp(target, { pointerId: 1, button: 0 });
  fireEvent.click(dialog.getByRole("button", { name: "Expand dialog" }));
  expect(dialog.getByRole("textbox", { name: "Results to:" })).toHaveValue("$A$1");
  expect(dialog.getByRole("textbox", { name: "Results to:" })).toHaveFocus();
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  expect(readString(doc, new ScAddress(0, 1))).toBe("Mean");
  expect(readString(doc, new ScAddress(1, 0))).toBe("1");
  expect(doc.GetValue(new ScAddress(1, 1))).toBe(1);
  await dispatch(".uno:Undo");
  expect(doc.GetValue(new ScAddress(0, 1))).toBe(2);
  expect(readString(doc, new ScAddress(1, 0))).toBe("");
});
