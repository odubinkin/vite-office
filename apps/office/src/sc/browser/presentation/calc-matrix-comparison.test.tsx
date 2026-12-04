/** @fileoverview Pinned Calc Correlation and Covariance reports through the original modeless commands. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { FormulaError } from "../../../formula/inc/errorcodes";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Releases the original mounted workbook. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Mounts the real worksheet and selects the source range. @param area - Initial selection. @returns Workbook. */
function mount(area: ScRange): ScDocument {
  session = createCalcSession();
  session.controller.GetViewShell().MarkRange(area, false);
  session.controller.SyncSheetView();
  render(<CalcWorkbench {...session} />);
  return session.controller.shell.GetDocument();
}

/** Reads a source label with the document number and text format. @param doc - Workbook. @param position - Cell position. @returns Display text. */
function readString(doc: ScDocument, position: ScAddress): string {
  const value = doc.GetString(position);
  try {
    return text(value);
  } finally {
    value.dispose();
  }
}

/** Runs a native slot and flushes the original dialog or history. @param command - UNO name. @returns Completion. */
async function dispatch(command: string): Promise<void> {
  await act(
    /** Flushes the original worksheet changes. @returns Completion. */ async () => {
      session?.frame.GetDispatcher().Execute(command);
    },
  );
}

/** Mounts a statistical child using its original nested menu. @param label - Native command caption. @returns Current dialog controls. */
function openMenu(label: string) {
  fireEvent.click(screen.getByRole("menuitem", { name: "Data" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Statistics" }));
  fireEvent.click(screen.getByRole("menuitem", { name: label + "…" }));
  return within(screen.getByRole("dialog", { name: label }));
}

const subjects = [
  ["Maths", [47, 36, 40, 39, undefined, 47, 29, 27, 57, 56, 57, 26]],
  ["Physics", [67, 68, 65, 64, 38, 84, 80, 49, 49, 33]],
  ["Biology", [33, 42, 44, 60, 43, 62, 51, 40, 12, 60]],
] as const;

/** Enters the pinned statistical studies with the original selected orientation. @param doc - Workbook. @param rows - Whether studies are arranged in rows. @returns Nothing. */
function populate(doc: ScDocument, rows: boolean): void {
  for (const [index, [subject, numbers]] of subjects.entries()) {
    const header = unicode(subject);
    try {
      doc.SetTextCell(rows ? new ScAddress(0, index) : new ScAddress(index, 0), header);
    } finally {
      header.dispose();
    }
    for (const [offset, value] of numbers.entries()) {
      if (value !== undefined)
        doc.SetValue(
          rows ? new ScAddress(offset + 1, index) : new ScAddress(index, offset + 1),
          value,
        );
    }
  }
}

for (const [title, cases] of [
  [
    "Correlation",
    [
      [1, 0],
      [-0.40292549168204, 13],
      [-0.21076428363645, 13],
      [1, 0],
      [0.23097140475091, 13],
      [1, 0],
    ],
  ],
  [
    "Covariance",
    [
      [126.80991735537, 10],
      [-61.444444444444, 11],
      [-32, 0],
      [258.41, 2],
      [53.11, 2],
      [204.61, 2],
    ],
  ],
] as const) {
  for (const rows of [false, true]) {
    const axis = rows ? "Row" : "Column";
    it(`ports the pinned ${title} ${axis.toLowerCase()} report`, /** Checks original labels, populated triangle, edit preservation and native history. @returns Completion. */ async () => {
      const doc = mount(rows ? new ScRange(0, 0, 0, 12, 2, 0) : new ScRange(0, 0, 0, 2, 12, 0));
      populate(doc, rows);
      const [startCol, startRow] = rows ? [0, 6] : [5, 0];
      const untouched = new ScAddress(startCol + 2, startRow + 1);
      doc.SetValue(untouched, 987);
      const dialog = openMenu(title);
      const expectedInput = rows ? "$Sheet1.$A$1:$M$3" : "$Sheet1.$A$1:$C$13";
      const input = dialog.getByRole("textbox", { name: "Input range:" });
      const output = dialog.getByRole("textbox", { name: "Results to:" });
      const okay = dialog.getByRole("button", { name: "OK" });
      expect(input).toHaveValue(expectedInput);
      expect(output).toHaveFocus();
      expect(okay).toBeDisabled();
      fireEvent.change(input, { target: { value: expectedInput } });
      fireEvent.change(output, { target: { value: rows ? "$A$7" : "$F$1" } });
      if (title === "Correlation" && !rows)
        fireEvent.click(dialog.getByRole("radio", { name: "Rows" }));
      fireEvent.click(dialog.getByRole("radio", { name: axis + "s" }));
      fireEvent.click(okay);
      expect(readString(doc, new ScAddress(startCol, startRow))).toBe(
        title === "Covariance" ? "Covariances" : "Correlations",
      );
      let checked = 0;
      for (let group = 1; group <= 3; group++) {
        expect(readString(doc, new ScAddress(startCol + group, startRow))).toBe(`${axis} ${group}`);
        expect(readString(doc, new ScAddress(startCol, startRow + group))).toBe(`${axis} ${group}`);
        for (let index = group; index <= 3; index++) {
          const cell = doc.GetFormulaCell(new ScAddress(startCol + group, startRow + index));
          assert(cell);
          const [value, digits] = cases[checked++] as readonly [number, number];
          expect(cell.GetErrCode()).toBe(FormulaError.NONE);
          expect(cell.GetValue()).toBeCloseTo(value, digits);
        }
      }
      expect(doc.GetValue(untouched)).toBe(987);
      expect(doc.GetFormulaCell(new ScAddress(startCol + 3, startRow + 2))).toBeNull();
      expect(session?.controller.shell.GetUndoManager().GetUndoAction()?.GetComment()).toBe(title);
      await dispatch(".uno:Undo");
      expect(readString(doc, new ScAddress(startCol, startRow))).toBe("");
      expect(doc.GetFormulaCell(new ScAddress(startCol + 1, startRow + 2))).toBeNull();
      await dispatch(".uno:Redo");
      const destination = new ScAddress(startCol + 1, startRow + 2);
      const before = doc.GetValue(destination);
      doc.SetValue(rows ? new ScAddress(1, 0) : new ScAddress(0, 1), 100);
      expect(doc.GetValue(destination)).not.toBeCloseTo(before, 8);
      await dispatch(`.uno:${title}Dialog`);
      fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
      expect(screen.queryByRole("dialog", { name: title })).toBeNull();
    });
  }
}

it("retains the original comparison formulas' implicit output-sheet references", /** Records the source cross-sheet behavior using different worksheet data. @returns Completion. */ async () => {
  const doc = mount(new ScRange(0, 0, 0, 1, 2, 0));
  const sheet = unicode("Report");
  try {
    doc.InsertTab(1, sheet);
  } finally {
    sheet.dispose();
  }
  for (const [row, value] of [1, 2, 3].entries()) {
    doc.SetValue(new ScAddress(0, row, 0), value);
    doc.SetValue(new ScAddress(1, row, 0), value);
    doc.SetValue(new ScAddress(0, row, 1), value);
    doc.SetValue(new ScAddress(1, row, 1), -value);
  }
  const dialog = openMenu("Correlation");
  fireEvent.change(dialog.getByRole("textbox", { name: "Results to:" }), {
    target: { value: "$Report.$F$1" },
  });
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  const result = doc.GetFormulaCell(new ScAddress(6, 2, 1));
  assert(result);
  expect(result.GetValue()).toBeCloseTo(-1, 15);
  const formula = result.GetFormula(doc.GetGrammar());
  try {
    expect(text(formula)).toBe("=CORREL($A$1:$A$3; $B$1:$B$3)");
  } finally {
    formula.dispose();
  }
});
