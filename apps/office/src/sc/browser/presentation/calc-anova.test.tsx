/** @fileoverview Pinned Calc ANOVA reports, native formula results and original workbook regression. */
import { readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { FormulaError } from "../../../formula/inc/errorcodes";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { readOdsDocument } from "../../source/filter/xml/xmlwrap";
import {
  anovaTitle,
  ScAnalysisOfVarianceDialog,
} from "../../source/ui/StatisticsDialogs/AnalysisOfVarianceDialog";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Tears down the native workbook and modeless request. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Mounts the live Calc command frame and the native selected worksheet. @param selection - Original input rectangle. @param workbook - Optional pinned workbook. @returns Active document. */
function mount(selection: ScRange, workbook?: ScDocument): ScDocument {
  session = createCalcSession();
  if (workbook)
    session.controller.shell.ReplaceDocument(
      workbook,
      createDocument({ id: "anova", suiteId: "calc", title: "ANOVA" }),
      { kind: "input", name: "tdf76731.ods", source: { kind: "external", reference: {} } },
    );
  session.controller.GetViewShell().MarkRange(selection, false);
  session.controller.SyncSheetView();
  render(<CalcWorkbench {...session} />);
  return session.controller.shell.GetDocument();
}

/** Opens the original Statistics menu ANOVA child. @returns Modeless controls. */
function open() {
  fireEvent.click(screen.getByRole("menuitem", { name: "Data" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Statistics" }));
  fireEvent.click(screen.getByRole("menuitem", { name: anovaTitle + "…" }));
  return within(screen.getByRole("dialog", { name: anovaTitle }));
}

/** Dispatches an original worksheet command and flushes the browser view. @param command - Native command identity. @returns Completion. */
async function dispatch(command: string): Promise<void> {
  await act(
    /** Flushes the corresponding native worksheet mutation. @returns Completion. */ async () => {
      session?.frame.GetDispatcher().Execute(command);
    },
  );
}

/** Reads the actual formatted output cell. @param doc - Workbook. @param col - Column. @param row - Row. @returns Original display string. */
function label(doc: ScDocument, col: number, row: number): string {
  const value = doc.GetString(new ScAddress(col, row));
  try {
    return text(value);
  } finally {
    value.dispose();
  }
}

/** Checks one returned row of live formulas. @param doc - Workbook. @param row - Worksheet row. @param values - Original expected values. @param firstCol - First result column. @returns Nothing. */
function values(doc: ScDocument, row: number, values: readonly number[], firstCol = 6) {
  for (const [index, value] of values.entries()) {
    const cell = doc.GetFormulaCell(new ScAddress(firstCol + index, row));
    const context = `col ${firstCol + index}, row ${row}`;
    assert(cell, context);
    expect(cell.GetErrCode(), context).toBe(FormulaError.NONE);
    expect(cell.GetValue(), context).toBeCloseTo(value, 9);
  }
}

/** Checks original single factor headings, including the intervening blank row. @param doc - Workbook. @returns Nothing. */
function singleHeadings(doc: ScDocument): void {
  const expected = [
    "ANOVA - Single Factor",
    "Alpha",
    "",
    "Groups",
    "Column 1",
    "Column 2",
    "Column 3",
    "",
    "Source of Variation",
    "Between Groups",
    "Within Groups",
    "Total",
  ];
  for (const [row, name] of expected.entries()) expect(label(doc, 5, row)).toBe(name);
  for (const [col, name] of ["Groups", "Count", "Sum", "Mean", "Variance"].entries())
    expect(label(doc, col + 5, 3)).toBe(name);
  for (const [col, name] of [
    "Source of Variation",
    "SS",
    "df",
    "MS",
    "F",
    "P-value",
    "F critical",
  ].entries())
    expect(label(doc, col + 5, 8)).toBe(name);
}

it("ports the pinned test_statistic_anova single factor report", /** Exercises all source labels, statistics, native significance updates, Undo and Cancel. @returns Completion. */ async () => {
  const doc = mount(new ScRange(0, 1, 0, 2, 12, 0));
  for (const [col, [name, series]] of [
    ["Maths", [47, 36, 40, 39, undefined, 47, 29, 27, 57, 56, 57, 26]],
    ["Physics", [67, 68, 65, 64, 38, 84, 80, 49, 49, 33]],
    ["Biology", [33, 42, 44, 60, 43, 62, 51, 40, 12, 60]],
  ].entries()) {
    assert(typeof name === "string" && Array.isArray(series));
    const heading = unicode(name);
    try {
      doc.SetTextCell(new ScAddress(col, 0), heading);
    } finally {
      heading.dispose();
    }
    for (const [row, value] of series.entries())
      if (typeof value === "number") doc.SetValue(new ScAddress(col, row + 1), value);
  }
  const dialog = open();
  const input = dialog.getByRole("textbox", { name: "Input range:" });
  expect(input).toHaveValue("$Sheet1.$A$2:$C$13");
  expect(dialog.getByRole("radio", { name: "Single factor" })).toBeChecked();
  expect(dialog.getByRole("radio", { name: "Columns" })).toBeEnabled();
  expect(dialog.getByRole("spinbutton", { name: "Rows per sample:" })).toBeDisabled();
  fireEvent.change(input, { target: { value: "$Sheet1.$A$2:$C$13" } });
  fireEvent.change(dialog.getByRole("textbox", { name: "Results to:" }), {
    target: { value: "$F$1" },
  });
  fireEvent.click(dialog.getByRole("radio", { name: "Single factor" }));
  fireEvent.change(dialog.getByRole("spinbutton", { name: "Alpha:" }), {
    target: { value: "0.05" },
  });
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  singleHeadings(doc);
  expect(doc.GetValue(new ScAddress(6, 1))).toBe(0.05);
  values(doc, 4, [11, 461, 41.909090909091, 139.49090909091]);
  values(doc, 5, [10, 597, 59.7, 287.122222222222]);
  values(doc, 6, [10, 447, 44.7, 227.344444444444]);
  values(
    doc,
    9,
    [1876.56832844575, 2, 938.28416422287, 4.3604117704492, 0.02246149518798, 3.3403855582378],
  );
  values(doc, 10, [6025.1090909091, 28, 215.18246753247]);
  values(doc, 11, [7901.67741935484, 30]);
  expect(session?.controller.shell.GetUndoManager().GetUndoAction()?.GetComment()).toBe(
    "Analysis of Variance",
  );
  await dispatch(".uno:Undo");
  expect(label(doc, 5, 0)).toBe("");
  await dispatch(".uno:Redo");
  values(doc, 9, [3.3403855582378], 11);
  doc.SetValue(new ScAddress(6, 1), 0.1);
  expect(doc.GetValue(new ScAddress(11, 9))).toBeLessThan(3.3403855582378);
  fireEvent.click(open().getByRole("button", { name: "Cancel" }));
  expect(screen.queryByRole("dialog", { name: anovaTitle })).toBeNull();
});

it("ports the original tdf76731 workbook and F critical result", /** Opens the pinned ODS and checks the full heading and historical regression. @returns Completion. */ async () => {
  const source = await readOdsDocument(
    new Uint8Array(
      readFileSync("../../vendor/libreoffice-reference/sc/qa/uitest/data/tdf76731.ods"),
    ),
  );
  const doc = mount(new ScRange(0, 0, 0, 2, 4, 0), source);
  const dialog = open();
  fireEvent.change(dialog.getByRole("textbox", { name: "Results to:" }), {
    target: { value: "$F$1" },
  });
  fireEvent.click(dialog.getByRole("radio", { name: "Single factor" }));
  fireEvent.change(dialog.getByRole("spinbutton", { name: "Alpha:" }), {
    target: { value: "0.05" },
  });
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  singleHeadings(doc);
  values(doc, 9, [3.885293835], 11);
  await dispatch(".uno:Undo");
  expect(label(doc, 5, 0)).toBe("");
});

it("writes the two-factor report with the original disabled grouping controls and no replication", /** Validates independent row and column effects, error and total, and the live Alpha cell. @returns Nothing. */ () => {
  const doc = mount(new ScRange(0, 0, 0, 2, 2, 0));
  for (const [row, series] of [
    [1, 3, 4],
    [2, 6, 8],
    [5, 7, 9],
  ].entries())
    for (const [col, value] of series.entries()) doc.SetValue(new ScAddress(col, row), value);
  const dialog = open();
  const rows = dialog.getByRole("radio", { name: "Rows" });
  const columns = dialog.getByRole("radio", { name: "Columns" });
  fireEvent.click(rows);
  fireEvent.click(dialog.getByRole("radio", { name: "Two factor" }));
  expect(rows).toBeDisabled();
  expect(rows).toBeChecked();
  expect(columns).toBeDisabled();
  expect(dialog.getByRole("spinbutton", { name: "Rows per sample:" })).toHaveValue(1);
  expect(dialog.getByRole("spinbutton", { name: "Rows per sample:" })).toBeDisabled();
  fireEvent.change(dialog.getByRole("textbox", { name: "Results to:" }), {
    target: { value: "$F$1" },
  });
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  expect(label(doc, 5, 0)).toBe("ANOVA - Two Factor");
  expect(label(doc, 5, 4)).toBe("Column 1");
  expect(label(doc, 5, 8)).toBe("Row 1");
  expect(label(doc, 5, 12)).toBe("Source of Variation");
  expect(label(doc, 5, 13)).toBe("Rows");
  expect(label(doc, 5, 14)).toBe("Columns");
  expect(label(doc, 5, 15)).toBe("Error");
  expect(label(doc, 5, 16)).toBe("Total");
  values(doc, 4, [3, 8, 8 / 3, 13 / 3]);
  values(doc, 8, [3, 8, 8 / 3, 7 / 3]);
  values(doc, 13, [86 / 3, 2, 43 / 3, 43 / 2, (4 / 47) ** 2, 2 * (1 / Math.sqrt(0.05) - 1)]);
  values(doc, 14, [86 / 3, 2, 43 / 3, 43 / 2, (4 / 47) ** 2, 2 * (1 / Math.sqrt(0.05) - 1)]);
  values(doc, 15, [8 / 3, 4, 2 / 3]);
  values(doc, 16, [60, 8]);
});

it("uses the original mixed local and qualified sheet references for cross-sheet ANOVA", /** Verifies that source summary and dispersion formulas keep their original reference behavior. @returns Nothing. */ () => {
  const doc = mount(new ScRange(0, 0, 0, 1, 2, 0));
  const active = session;
  assert(active);
  const report = unicode("Report");
  try {
    doc.InsertTab(1, report);
  } finally {
    report.dispose();
  }
  for (let row = 0; row < 3; row++) {
    doc.SetValue(new ScAddress(0, row), row + 1);
    doc.SetValue(new ScAddress(1, row), row + 4);
    doc.SetValue(new ScAddress(0, row, 1), 10 * (row + 1));
    if (row < 2) doc.SetValue(new ScAddress(1, row, 1), 100 * (row + 1));
  }
  const model = new ScAnalysisOfVarianceDialog(active.controller.viewData);
  model.SetText("output", "$Report.$F$1");
  model.CalculateInputAndWriteToOutput(active.controller.shell);
  expect(doc.GetValue(new ScAddress(6, 4, 1))).toBe(3);
  expect(doc.GetValue(new ScAddress(6, 5, 1))).toBe(2);
  expect(doc.GetValue(new ScAddress(6, 9, 1))).toBe(4);
  expect(doc.GetValue(new ScAddress(6, 10, 1))).toBe(17.5);
});
