/** @fileoverview Original F-Test and Z-Test UI regression reports with live references and history. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { FormulaError } from "../../../formula/inc/errorcodes";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { ScMatrixMode } from "../../inc/formulacell";
import {
  chiSquareTitle,
  ScChiSquareTestDialog,
} from "../../source/ui/StatisticsDialogs/ChiSquareTestDialog";
import { fTestTitle, ScFTestDialog } from "../../source/ui/StatisticsDialogs/FTestDialog";
import { tTestTitle } from "../../source/ui/StatisticsDialogs/TTestDialog";
import { zTestTitle } from "../../source/ui/StatisticsDialogs/ZTestDialog";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Closes the live worksheet and dialog requests. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Mounts the original two-column data and selected worksheet block. @returns Active Calc document. */
function mount(): ScDocument {
  session = createCalcSession();
  const doc = session.controller.shell.GetDocument();
  for (const [col, values] of [
    [28, 26, 31, 23, 20, 27, 28, 14, 4, 0, 2, 8, 9],
    [19, 13, 12, 5, 34, 31, 31, 12, 24, 23, 19, 10, 33],
  ].entries())
    for (const [row, value] of values.entries()) doc.SetValue(new ScAddress(col, row), value);
  session.controller.GetViewShell().MarkRange(new ScRange(0, 0, 0, 1, 12, 0), false);
  session.controller.SyncSheetView();
  render(<CalcWorkbench {...session} />);
  return doc;
}

/** Opens the pinned statistics command from its original menu. @param title - Original child title. @returns Dialog controls. */
function open(title: string) {
  fireEvent.click(screen.getByRole("menuitem", { name: "Data" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Statistics" }));
  fireEvent.click(screen.getByRole("menuitem", { name: new RegExp(title, "i") }));
  return within(screen.getByRole("dialog", { name: title }));
}

/** Dispatches a native history command and flushes the view. @param command - Calc command URL. @returns Nothing. */
async function dispatch(command: string): Promise<void> {
  await act(
    /** Applies the original history slot. @returns Nothing. */ async () => {
      session?.frame.GetDispatcher().Execute(command);
    },
  );
}

/** Reads an original worksheet label. @param doc - Calc document. @param col - Output column. @param row - Output row. @returns Worksheet string. */
function label(doc: ScDocument, col: number, row: number): string {
  const value = doc.GetString(new ScAddress(col, row));
  try {
    return text(value);
  } finally {
    value.dispose();
  }
}

/** Verifies the original title and label geometry. @param doc - Calc document. @param labels - Expected column F labels. @returns Nothing. */
function checkLabels(doc: ScDocument, labels: readonly string[]): void {
  for (const [row, value] of labels.entries()) expect(label(doc, 5, row)).toBe(value);
}

/** Verifies an actual live worksheet formula result. @param doc - Workbook. @param col - Result column. @param row - Result row. @param value - Expected numeric value. @returns Original formula cell. */
function checkFormula(doc: ScDocument, col: number, row: number, value: number) {
  const cell = doc.GetFormulaCell(new ScAddress(col, row));
  assert(cell, `column ${col + 1}, row ${row + 1}`);
  expect(cell.GetErrCode()).toBe(FormulaError.NONE);
  expect(cell.GetValue()).toBeCloseTo(value, 11);
  return cell;
}

it("ports the pinned F-Test column report and grouped undo", /** Checks source defaults, range controls, live output and native history. @returns Completion. */ async () => {
  const doc = mount();
  const dialog = open(fTestTitle);
  expect(dialog.getByRole("textbox", { name: "Variable 1 range:" })).toHaveValue(
    "$Sheet1.$A$1:$A$13",
  );
  expect(dialog.getByRole("textbox", { name: "Variable 2 range:" })).toHaveValue(
    "$Sheet1.$B$1:$B$13",
  );
  expect(dialog.getByRole("radio", { name: "Columns" })).toBeChecked();
  const output = dialog.getByRole("textbox", { name: "Results to:" });
  expect(output).toHaveFocus();
  const ok = dialog.getByRole("button", { name: "OK" });
  expect(ok).toBeDisabled();
  fireEvent.change(output, { target: { value: "F1:G2" } });
  expect(output).toHaveValue("$F$1");
  fireEvent.click(ok);
  checkLabels(doc, [
    "F-test",
    "Alpha",
    "",
    "Mean",
    "Variance",
    "Observations",
    "df",
    "F",
    "P (F<=f) right-tail",
    "F Critical right-tail",
    "P (F<=f) left-tail",
    "F Critical left-tail",
    "P two-tail",
    "F Critical two-tail",
  ]);
  expect(doc.GetValue(new ScAddress(6, 1))).toBe(0.05);
  expect(label(doc, 6, 2)).toBe("Variable 1");
  expect(label(doc, 7, 2)).toBe("Variable 2");
  for (const [row, col, value] of [
    [3, 6, 16.923076923077],
    [4, 6, 125.076923076923],
    [5, 6, 13],
    [6, 6, 12],
    [7, 6, 1.324463752376],
    [8, 6, 0.317061414639],
    [9, 6, 2.686637112496],
    [10, 6, 0.682938585361],
    [12, 6, 0.634122829279],
    [13, 6, 0.305131354874],
    [3, 7, 20.461538461538],
    [4, 7, 94.435897435897],
    [5, 7, 13],
    [6, 7, 12],
    [13, 7, 3.277277094033],
  ] as const)
    checkFormula(doc, col, row, value);
  expect(session?.controller.shell.GetUndoManager().GetUndoAction()?.GetComment()).toBe(fTestTitle);
  await dispatch(".uno:Undo");
  expect(label(doc, 5, 0)).toBe("");
  expect(doc.GetFormulaCell(new ScAddress(6, 8))).toBeFalsy();
  await dispatch(".uno:Redo");
  checkFormula(doc, 6, 8, 0.317061414639);
});

it("ports the pinned Z-Test column report and recalculates its worksheet assumptions", /** Checks original labels, significance, single-cell array and grouped history. @returns Completion. */ async () => {
  const doc = mount();
  const dialog = open(zTestTitle);
  fireEvent.change(dialog.getByRole("textbox", { name: "Variable 1 range:" }), {
    target: { value: "$Sheet1.$A$1:$A$13" },
  });
  fireEvent.change(dialog.getByRole("textbox", { name: "Variable 2 range:" }), {
    target: { value: "$Sheet1.$B$1:$B$13" },
  });
  fireEvent.change(dialog.getByRole("textbox", { name: "Results to:" }), {
    target: { value: "F1" },
  });
  fireEvent.click(dialog.getByRole("radio", { name: "Columns" }));
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  checkLabels(doc, [
    "z-test",
    "Alpha",
    "Hypothesized Mean Difference",
    "",
    "Known Variance",
    "Mean",
    "Observations",
    "Observed Mean Difference",
    "z",
    "P (Z<=z) one-tail",
    "z Critical one-tail",
    "P (Z<=z) two-tail",
    "z Critical two-tail",
  ]);
  expect(doc.GetValue(new ScAddress(6, 1))).toBe(0.05);
  expect(doc.GetValue(new ScAddress(6, 2))).toBe(0);
  expect(doc.GetValue(new ScAddress(6, 4))).toBe(0);
  expect(doc.GetValue(new ScAddress(7, 4))).toBe(0);
  expect(label(doc, 6, 3)).toBe("Variable 1");
  expect(label(doc, 7, 3)).toBe("Variable 2");
  checkFormula(doc, 6, 5, 16.923076923077);
  checkFormula(doc, 7, 5, 20.461538461538);
  checkFormula(doc, 7, 6, 13);
  const difference = checkFormula(doc, 6, 7, -46 / 13);
  expect(difference.GetMatrixFlag()).toBe(ScMatrixMode.Formula);
  expect(doc.GetFormulaCell(new ScAddress(6, 8))?.GetErrCode()).toBe(FormulaError.DivisionByZero);
  checkFormula(doc, 6, 10, 1.644853626951);
  checkFormula(doc, 6, 12, 1.95996398454);
  await dispatch(".uno:Undo");
  expect(label(doc, 5, 0)).toBe("");
  expect(doc.GetFormulaCell(new ScAddress(6, 7))).toBeFalsy();
  await dispatch(".uno:Redo");
  expect(doc.GetFormulaCell(new ScAddress(6, 7))?.GetMatrixFlag()).toBe(ScMatrixMode.Formula);
  doc.SetValue(new ScAddress(6, 1), 0.1);
  doc.SetValue(new ScAddress(6, 2), -46 / 13);
  doc.SetValue(new ScAddress(6, 4), 16);
  doc.SetValue(new ScAddress(7, 4), 25);
  checkFormula(doc, 6, 8, 0);
  checkFormula(doc, 6, 9, 0.5);
  checkFormula(doc, 6, 10, 1.2815515655446);
  checkFormula(doc, 6, 11, 1);
});

it("uses only the first source row of each selected range in row grouping", /** Covers original row grouping, invalid inputs and explicit cross-sheet references. @returns Nothing. */ () => {
  const doc = mount();
  assert(session);
  const sheet = unicode("Reports");
  try {
    assert(doc.InsertTab(1, sheet));
  } finally {
    sheet.dispose();
  }
  for (const [col, value] of [12, 16, 20].entries()) doc.SetValue(new ScAddress(col, 0, 1), value);
  for (const [col, value] of [10, 20, 30].entries()) doc.SetValue(new ScAddress(col, 2, 1), value);
  const model = new ScFTestDialog(session.controller.viewData);
  model.SetText("variable1", "$Sheet1.$A$1:$C$2");
  model.SetText("variable2", "$Sheet1.$A$3:$C$4");
  model.SetText("output", "$Reports.$F$1:$G$2");
  model.groupedBy = "rows";
  expect(model.referenceText.output).toBe("$Reports.$F$1");
  model.SetText("variable2", "invalid");
  expect(model.InputRangesValid()).toBe(false);
  model.SetText("variable2", "$Sheet1.$A$3:$C$4");
  expect(model.CalculateInputAndWriteToOutput(session.controller.shell)?.aStart.Tab()).toBe(1);
  expect(doc.GetValue(new ScAddress(6, 3, 1))).toBe(23.5);
  expect(doc.GetValue(new ScAddress(7, 3, 1))).toBe(21.5);
});

it("commits the active second variable from the grid and cancels the original child", /** Covers the source picker, focus restoration and cancellation. @returns Nothing. */ () => {
  const doc = mount();
  const dialog = open(fTestTitle);
  fireEvent.click(dialog.getByRole("button", { name: "Select Variable 2 range" }));
  expect(dialog.queryByRole("textbox", { name: "Variable 1 range:" })).toBeNull();
  const target = screen.getByRole("gridcell", { name: /^B1(?: |$)/u });
  fireEvent.pointerDown(target, { pointerId: 1, button: 0 });
  fireEvent.pointerUp(target, { pointerId: 1, button: 0 });
  fireEvent.click(dialog.getByRole("button", { name: "Expand dialog" }));
  const variable = dialog.getByRole("textbox", { name: "Variable 2 range:" });
  expect(variable).toHaveValue("$Sheet1.$B$1");
  expect(variable).toHaveFocus();
  fireEvent.change(dialog.getByRole("textbox", { name: "Results to:" }), {
    target: { value: "F1" },
  });
  expect(dialog.getByRole("button", { name: "OK" })).toBeEnabled();
  fireEvent.click(dialog.getByRole("button", { name: "Cancel" }));
  expect(screen.queryByRole("dialog", { name: fTestTitle })).toBeNull();
  expect(label(doc, 5, 0)).toBe("");
});

it("ports the pinned paired t-test and retains live matrix pair selection", /** Checks all source report cells, missing and error operands, and compound worksheet history. @returns Completion. */ async () => {
  const doc = mount();
  const dialog = open(tTestTitle);
  expect(dialog.getByRole("textbox", { name: "Variable 1 range:" })).toHaveValue(
    "$Sheet1.$A$1:$A$13",
  );
  expect(dialog.getByRole("textbox", { name: "Variable 2 range:" })).toHaveValue(
    "$Sheet1.$B$1:$B$13",
  );
  fireEvent.change(dialog.getByRole("textbox", { name: "Results to:" }), {
    target: { value: "F1" },
  });
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  checkLabels(doc, [
    "Paired t-test",
    "Alpha",
    "Hypothesized Mean Difference",
    "",
    "Mean",
    "Variance",
    "Observations",
    "Pearson Correlation",
    "Observed Mean Difference",
    "Variance of the Differences",
    "df",
    "t Stat",
    "P (T<=t) one-tail",
    "t Critical one-tail",
    "P (T<=t) two-tail",
    "t Critical two-tail",
  ]);
  expect(doc.GetValue(new ScAddress(6, 1))).toBe(0.05);
  expect(doc.GetValue(new ScAddress(6, 2))).toBe(0);
  expect(label(doc, 6, 3)).toBe("Variable 1");
  expect(label(doc, 7, 3)).toBe("Variable 2");
  for (const [row, col, value] of [
    [4, 6, 16.923076923077],
    [5, 6, 125.076923076923],
    [6, 6, 13],
    [7, 6, -0.061753977175],
    [8, 6, -3.538461538462],
    [9, 6, 232.935897435897],
    [10, 6, 12],
    [11, 6, -0.835926213674],
    [12, 6, 0.209765144211],
    [13, 6, 1.782287555649],
    [14, 6, 0.419530288422],
    [15, 6, 2.178812829667],
    [4, 7, 20.461538461538],
    [5, 7, 94.435897435897],
    [6, 7, 13],
  ] as const)
    checkFormula(doc, col, row, value);
  for (const row of [8, 9, 10])
    expect(doc.GetFormulaCell(new ScAddress(6, row))?.GetMatrixFlag()).toBe(ScMatrixMode.Formula);
  await dispatch(".uno:Undo");
  expect(label(doc, 5, 0)).toBe("");
  await dispatch(".uno:Redo");
  checkFormula(doc, 6, 9, 232.935897435897);
  const string = unicode("text");
  const empty = unicode('=""');
  const error = unicode("=NA()");
  try {
    doc.SetTextCell(new ScAddress(0, 0), string);
    doc.SetFormula(new ScAddress(1, 1), empty, doc.GetGrammar());
    doc.SetFormula(new ScAddress(1, 2), error, doc.GetGrammar());
  } finally {
    string.dispose();
    empty.dispose();
    error.dispose();
  }
  checkFormula(doc, 6, 8, -8.7);
  checkFormula(doc, 6, 10, 9);
  doc.SetValue(new ScAddress(6, 2), -8.7);
  checkFormula(doc, 6, 11, 0);
  checkFormula(doc, 6, 12, 0.5);
  checkFormula(doc, 6, 14, 1);
  const critical = doc.GetValue(new ScAddress(6, 15));
  doc.SetValue(new ScAddress(6, 1), 0.1);
  expect(doc.GetValue(new ScAddress(6, 15))).toBeLessThan(critical);
});

it("ports the pinned Chi-Square Test of Independence report", /** Runs the original non-array report formulas from the worksheet menu and checks live history. @returns Completion. */ async () => {
  const doc = mount();
  fireEvent.click(screen.getByRole("menuitem", { name: "Data" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Statistics" }));
  fireEvent.click(screen.getByRole("menuitem", { name: /chi-square test/i }));
  const dialog = within(screen.getByRole("dialog", { name: chiSquareTitle }));
  expect(dialog.getByRole("textbox", { name: "Input range:" })).toHaveValue("$Sheet1.$A$1:$B$13");
  expect(dialog.getByRole("radio", { name: "Columns" })).toBeChecked();
  expect(dialog.getByRole("button", { name: "OK" })).toBeDisabled();
  fireEvent.click(dialog.getByRole("button", { name: "Select output range" }));
  const target = screen.getByRole("gridcell", { name: /^F1(?: |$)/u });
  fireEvent.pointerDown(target, { pointerId: 1, button: 0 });
  fireEvent.pointerUp(target, { pointerId: 1, button: 0 });
  fireEvent.click(dialog.getByRole("button", { name: "Expand dialog" }));
  expect(dialog.getByRole("textbox", { name: "Results to:" })).toHaveValue("$F$1");
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  checkLabels(doc, [chiSquareTitle, "Alpha", "df", "P-value", "Test Statistic", "Critical Value"]);
  expect(doc.GetValue(new ScAddress(6, 1))).toBe(0.05);
  checkFormula(doc, 6, 2, 12);
  const probability = doc.GetFormulaCell(new ScAddress(6, 3));
  assert(probability);
  expect(probability.GetErrCode()).toBe(FormulaError.NONE);
  const halfChi = 91.687005584173 / 2;
  const expectedProbability =
    Math.exp(-halfChi) *
    (1 + halfChi + halfChi ** 2 / 2 + halfChi ** 3 / 6 + halfChi ** 4 / 24 + halfChi ** 5 / 120);
  expect(probability.GetValue() / expectedProbability).toBeCloseTo(1, 11);
  expect(probability.GetMatrixFlag()).toBe(ScMatrixMode.NONE);
  checkFormula(doc, 6, 4, 91.687005584173);
  checkFormula(doc, 6, 5, 21.026069817483);
  expect(session?.controller.shell.GetUndoManager().GetUndoAction()?.GetComment()).toBe(
    chiSquareTitle,
  );
  await dispatch(".uno:Undo");
  expect(label(doc, 5, 0)).toBe("");
  await dispatch(".uno:Redo");
  checkFormula(doc, 6, 4, 91.687005584173);
  doc.SetValue(new ScAddress(6, 1), 0.1);
  const updated = doc.GetValue(new ScAddress(6, 5));
  expect(updated).toBeLessThan(21.026069817483);
  doc.SetValue(new ScAddress(0, 0), 200);
  expect(doc.GetValue(new ScAddress(6, 4))).toBeGreaterThan(91.687005584173);
  await dispatch(".uno:ChiSquareTestDialog");
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  expect(screen.queryByRole("dialog", { name: chiSquareTitle })).toBeNull();
});

it("uses sheet-qualified contingency data and preserves the original one-column report", /** Checks row radio behavior, native result-sheet references and the source dimension mismatch. @returns Nothing. */ () => {
  const doc = mount();
  assert(session);
  const sheet = unicode("Reports");
  try {
    assert(doc.InsertTab(1, sheet));
  } finally {
    sheet.dispose();
  }
  const model = new ScChiSquareTestDialog(session.controller.viewData);
  model.SetText("output", "$Reports.$F$1:$H$4");
  model.groupedBy = "rows";
  expect(model.outputText).toBe("$Reports.$F$1");
  expect(model.CalculateInputAndWriteToOutput(session.controller.shell)?.aStart.Tab()).toBe(1);
  const full = doc.GetFormulaCell(new ScAddress(6, 4, 1));
  expect(full?.GetErrCode()).toBe(FormulaError.NONE);
  expect(full?.GetValue()).toBeCloseTo(91.687005584173, 11);
  model.SetText("input", "$Sheet1.$A$1:$A$8");
  model.SetText("output", "$Reports.$J$1");
  assert(model.CalculateInputAndWriteToOutput(session.controller.shell));
  expect(doc.GetValue(new ScAddress(10, 2, 1))).toBe(0);
  expect(doc.GetFormulaCell(new ScAddress(10, 3, 1))?.GetErrCode()).toBe(FormulaError.NONE);
  expect(doc.GetValue(new ScAddress(10, 3, 1))).toBeCloseTo(1, 12);
  expect(doc.GetFormulaCell(new ScAddress(10, 4, 1))?.GetErrCode()).toBe(
    FormulaError.IllegalArgument,
  );
});
