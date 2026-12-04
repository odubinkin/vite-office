/** @fileoverview Pinned Moving Average and Exponential Smoothing commands, formula ownership and history. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { FormulaError } from "../../../formula/inc/errorcodes";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { ScExponentialSmoothingDialog } from "../../source/ui/StatisticsDialogs/ExponentialSmoothingDialog";
import { ScMovingAverageDialog } from "../../source/ui/StatisticsDialogs/MovingAverageDialog";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Releases the active workbook and browser resources. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Mounts the real Calc workbench with the original input selection. @param range - Marked input. @returns Native workbook. */
function mount(range: ScRange): ScDocument {
  session = createCalcSession();
  session.controller.GetViewShell().MarkRange(range, false);
  session.controller.SyncSheetView();
  render(<CalcWorkbench {...session} />);
  return session.controller.shell.GetDocument();
}

/** Reads the actual cell display string. @param doc - Owner. @param col - Column. @param row - Row. @returns Display string. */
function display(doc: ScDocument, col: number, row: number): string {
  const value = doc.GetString(new ScAddress(col, row));
  try {
    return text(value);
  } finally {
    value.dispose();
  }
}

/** Adopts a live worksheet formula. @param doc - Owner. @param position - Destination. @param value - Formula. @returns Nothing. */
function setFormula(doc: ScDocument, position: ScAddress, value: string): void {
  const source = unicode(value);
  try {
    doc.SetFormula(position, source, doc.GetGrammar());
  } finally {
    source.dispose();
  }
}

/** Dispatches original native commands and waits for the browser state. @param command - UNO command. @returns Completion. */
async function dispatch(command: string): Promise<void> {
  await act(
    /** Flushes the native model and child requests. @returns Completion. */ async () => {
      session?.frame.GetDispatcher().Execute(command);
    },
  );
}

/** Opens a native Statistics menu series tool. @param title - Original caption. @returns Dialog control queries. */
function open(title: string) {
  fireEvent.click(screen.getByRole("menuitem", { name: "Data" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Statistics" }));
  fireEvent.click(screen.getByRole("menuitem", { name: title + "…" }));
  return within(screen.getByRole("dialog", { name: title }));
}

/** Enters the exact shared sparse input of all four upstream cases. @param doc - Existing Calc workbook. @returns Nothing. */
function populate(doc: ScDocument): void {
  for (let row = 0; row < 13; row++) {
    if (row !== 5) doc.SetValue(new ScAddress(0, row), row === 0 ? 1 : 0);
    doc.SetValue(new ScAddress(1, row), row === 2 ? 1 : 0);
  }
}

/** Checks dialog cancellation after the original group history is undone. @param title - Original window title. @returns Nothing. */
function cancel(title: string): void {
  const dialog = open(title);
  fireEvent.click(dialog.getByRole("button", { name: "Cancel" }));
  expect(screen.queryByRole("dialog", { name: title })).toBeNull();
}

for (const byRows of [false, true]) {
  const axis = byRows ? "Row" : "Column";
  it(`ports the pinned Moving Average ${axis.toLowerCase()} report`, /** Drives the original interval, all output formulas, native Undo and Cancel. @returns Completion. */ async () => {
    const doc = mount(new ScRange(0, 0, 0, 1, 12, 0));
    populate(doc);
    const dialog = open("Moving Average");
    const input = dialog.getByRole("textbox", { name: "Input range:" });
    const output = dialog.getByRole("textbox", { name: "Results to:" });
    const interval = dialog.getByRole("spinbutton", { name: "Interval:" });
    expect(input).toHaveValue("$Sheet1.$A$1:$B$13");
    expect(output).toHaveFocus();
    expect(interval).toHaveValue(2);
    expect(
      dialog.getByRole("checkbox", { name: "Trim input range to actual data content" }),
    ).toBeChecked();
    fireEvent.change(input, { target: { value: "$Sheet1.$A$1:$B$13" } });
    fireEvent.change(output, { target: { value: "$F$1" } });
    fireEvent.change(interval, { target: { value: "3" } });
    if (byRows) fireEvent.click(dialog.getByRole("radio", { name: "Rows" }));
    fireEvent.click(dialog.getByRole("button", { name: "OK" }));
    const groups = byRows ? 13 : 2;
    const rows = byRows ? 2 : 13;
    for (let col = 0; col < groups; col++) {
      expect(display(doc, col + 5, 0)).toBe(`${axis} ${col + 1}`);
      for (let row = 1; row <= rows; row++) {
        const formula = doc.GetFormulaCell(new ScAddress(col + 5, row));
        assert(formula);
        if (row === 1 || row === rows) {
          expect(formula.GetErrCode()).toBe(FormulaError.NotAvailable);
          expect(display(doc, col + 5, row)).toBe("#N/A");
        } else {
          expect(formula.GetErrCode()).toBe(FormulaError.NONE);
          expect(formula.GetValue()).toBeCloseTo(
            col === 0 ? (row === 2 ? 1 / 3 : 0) : row <= 4 ? 1 / 3 : 0,
            8,
          );
        }
      }
    }
    expect(session?.controller.shell.GetUndoManager().GetUndoAction()?.GetComment()).toBe(
      "Moving Average",
    );
    await dispatch(".uno:Undo");
    expect(display(doc, 5, 0)).toBe("");
    expect(doc.GetFormulaCell(new ScAddress(5, 1))).toBeNull();
    await dispatch(".uno:Redo");
    expect(display(doc, 5, 0)).toBe(`${axis} 1`);
    if (!byRows) {
      doc.SetValue(new ScAddress(0, 0), 6);
      expect(doc.GetValue(new ScAddress(5, 2))).toBe(2);
    }
    cancel("Moving Average");
  });

  it(`ports the pinned Exponential Smoothing ${axis.toLowerCase()} report`, /** Checks every output cell, the live Alpha dependency and compound history. @returns Completion. */ async () => {
    const doc = mount(new ScRange(0, 0, 0, 1, 12, 0));
    populate(doc);
    const dialog = open("Exponential Smoothing");
    const coefficient = dialog.getByRole("spinbutton", { name: "Smoothing factor:" });
    expect(coefficient).toHaveValue(0.2);
    fireEvent.change(dialog.getByRole("textbox", { name: "Input range:" }), {
      target: { value: "$Sheet1.$A$1:$B$13" },
    });
    fireEvent.change(dialog.getByRole("textbox", { name: "Results to:" }), {
      target: { value: "$F$1" },
    });
    fireEvent.change(coefficient, { target: { value: "0.5" } });
    if (byRows) fireEvent.click(dialog.getByRole("radio", { name: "Rows" }));
    fireEvent.click(dialog.getByRole("button", { name: "OK" }));
    expect(display(doc, 5, 0)).toBe("Alpha");
    expect(doc.GetValue(new ScAddress(5, 1))).toBe(0.5);
    for (let col = 0; col < (byRows ? 13 : 2); col++) {
      expect(display(doc, col + 5, 2)).toBe(`${axis} ${col + 1}`);
      for (let row = 3; row <= (byRows ? 5 : 16); row++) {
        const expected = byRows
          ? col === 0
            ? row === 5
              ? 0.5
              : 1
            : col === 2 && row === 5
              ? 0.5
              : 0
          : col === 0
            ? 0.5 ** Math.max(0, row - 4)
            : row < 6
              ? 0
              : 0.5 ** (row - 5);
        const formula = doc.GetFormulaCell(new ScAddress(col + 5, row));
        assert(formula);
        expect(formula.GetErrCode()).toBe(FormulaError.NONE);
        expect(formula.GetValue()).toBe(expected);
      }
    }
    await dispatch(".uno:Undo");
    expect(display(doc, 5, 0)).toBe("");
    expect(doc.GetFormulaCell(new ScAddress(5, 4))).toBeNull();
    await dispatch(".uno:Redo");
    doc.SetValue(new ScAddress(5, 1), 0.75);
    expect(doc.GetValue(new ScAddress(5, 5))).toBe(0.25);
    cancel("Exponential Smoothing");
  });
}

it("trims actual data blocks, keeps the original reported extent, and restores prior formula cells", /** Checks default trim, the native part of the column write and Undo listeners. @returns Completion. */ async () => {
  const doc = mount(new ScRange(0, 0, 0, 3, 8, 0));
  const mounted = session;
  assert(mounted);
  doc.SetValue(new ScAddress(1, 2), 2);
  doc.SetValue(new ScAddress(1, 4), 6);
  doc.SetValue(new ScAddress(2, 3), 0);
  setFormula(doc, new ScAddress(5, 2), "=B3*10");
  setFormula(doc, new ScAddress(8, 0), "=F3+1");
  expect(doc.GetValue(new ScAddress(8, 0))).toBe(21);

  const model = new ScMovingAverageDialog(mounted.controller.viewData);
  model.SetText("output", "F1");
  const updated = model.CalculateInputAndWriteToOutput(mounted.controller.shell);
  expect(updated?.GetVars()).toEqual([5, 0, 0, 7, 1, 0]);
  expect(model.input?.GetVars()).toEqual([1, 2, 0, 2, 4, 0]);
  expect(display(doc, 5, 0)).toBe("Column 1");
  expect(doc.GetValue(new ScAddress(5, 2))).toBe(2);
  expect(doc.GetValue(new ScAddress(8, 0))).toBe(3);
  expect(doc.GetFormulaCell(new ScAddress(5, 4))).toBeNull();

  await dispatch(".uno:Undo");
  doc.SetValue(new ScAddress(1, 2), 5);
  expect(doc.GetValue(new ScAddress(5, 2))).toBe(50);
  expect(doc.GetValue(new ScAddress(8, 0))).toBe(51);
  await dispatch(".uno:Redo");
  expect(doc.GetValue(new ScAddress(5, 2))).toBe(5);

  const dialog = open("Moving Average");
  fireEvent.change(dialog.getByRole("textbox", { name: "Input range:" }), {
    target: { value: "$Sheet1.$A$1:$D$9" },
  });

  fireEvent.click(
    dialog.getByRole("checkbox", { name: "Trim input range to actual data content" }),
  );
  fireEvent.change(dialog.getByRole("textbox", { name: "Results to:" }), {
    target: { value: "K1" },
  });
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  expect(display(doc, 13, 0)).toBe("Column 4");
  expect(doc.GetFormulaCell(new ScAddress(13, 9))).not.toBeNull();
});

it("clips original bulk formulas at the final worksheet row", /** Checks the original bounded write without truncating any earlier cells. @returns Nothing. */ () => {
  const doc = mount(new ScRange(0, 0, 0, 0, 2, 0));
  const mounted = session;
  assert(mounted);
  for (let row = 0; row < 3; row++) doc.SetValue(new ScAddress(0, row), 5);
  const last = doc.MaxRow();
  const top = new ScAddress(5, last - 1, 0);
  const model = new ScMovingAverageDialog(mounted.controller.viewData);
  model.SetReference("output", new ScRange(top));
  model.CalculateInputAndWriteToOutput(mounted.controller.shell);
  expect(display(doc, 5, last - 1)).toBe("Column 1");
  expect(doc.GetErrCode(new ScAddress(5, last))).toBe(FormulaError.NotAvailable);
  expect(doc.GetValue(new ScAddress(0, 2))).toBe(5);
});

it("keeps the original Exponential Smoothing references local to the output sheet", /** Compares a different output sheet's data against the selected input. @returns Nothing. */ () => {
  const doc = mount(new ScRange(0, 0, 0, 0, 1, 0));
  const mounted = session;
  assert(mounted);
  const report = unicode("Report");
  try {
    doc.InsertTab(1, report);
  } finally {
    report.dispose();
  }
  doc.SetValue(new ScAddress(0, 0), 2);
  doc.SetValue(new ScAddress(0, 0, 1), 10);
  doc.SetValue(new ScAddress(0, 1, 1), 20);
  const model = new ScExponentialSmoothingDialog(mounted.controller.viewData);
  model.SetText("output", "$Report.$F$1");
  model.CalculateInputAndWriteToOutput(mounted.controller.shell);
  expect(doc.GetValue(new ScAddress(5, 3, 1))).toBe(10);
  expect(doc.GetValue(new ScAddress(5, 5, 1))).toBe(12);
});
