/** @fileoverview Pinned Calc GoalSeekTest unit regressions through the document and XGoalSeek. */
import { readFileSync } from "node:fs";
import { assert, expect, it } from "vitest";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { CellAddress } from "../../../../offapi/com/sun/star/table/CellAddress";
import { XGoalSeek } from "../../../../offapi/com/sun/star/sheet/XGoalSeek";
import { ScAddress } from "../../../inc/address";
import { CellType } from "../../../inc/global";
import { ScDocShell } from "../../ui/docshell/docsh";
import { ScModelObj } from "../../ui/unoobj/docuno";
import { readOdsDocument } from "../../filter/xml/xmlwrap";
import type { ScDocument } from "../../../inc/document";

/** Supplies the original goal seek call through a registered Calc model. @param shell - Active document shell. @param formula - Source formula location. @param variable - Tested input location. @param target - Locale-formatted goal. @returns Native UNO result. */
function seek(shell: ScDocShell, formula: ScAddress, variable: ScAddress, target: string) {
  const model = new ScModelObj(shell);
  const targetString = unicode(target);
  try {
    const query = model.queryInterface(XGoalSeek.static_type());
    try {
      expect(query.hasValue()).toBe(true);
    } finally {
      query.dispose();
    }
    return model.seekGoal(
      new CellAddress(formula.Tab(), formula.Col(), formula.Row()),
      new CellAddress(variable.Tab(), variable.Col(), variable.Row()),
      targetString,
    );
  } finally {
    targetString.dispose();
    model.Dispose();
  }
}

/** Inserts reference text into the original document. @param doc - Workbook. @param col - Column. @param row - Row. @param source - Formula or number. @returns Nothing. */
function setText(doc: ScDocument, col: number, row: number, source: string): void {
  const value = unicode(source);
  try {
    doc.SetString(col, row, 0, value);
  } finally {
    value.dispose();
  }
}

it("returns the original zero result and maximum divergence on a blank or invalid formula input", /** Ports tdf161511 and the native numeric recognition error. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    const formula = new ScAddress(4, 0, 0);
    const variable = new ScAddress(3, 0, 0);
    const blank = seek(shell, formula, variable, "100");
    expect([blank.Result, blank.Divergence]).toEqual([0, Number.MAX_VALUE]);
    setText(doc, 4, 0, "=D1");
    const malformed = seek(shell, formula, variable, "not a number");
    expect([malformed.Result, malformed.Divergence]).toEqual([0, Number.MAX_VALUE]);
    expect(doc.GetCellType(variable)).toBe(CellType.CELLTYPE_NONE);
  } finally {
    shell.Close();
  }
});

it("finds the correct value with an empty variable and leaves the live cell and formula intact", /** Ports tdf68034 through the original SQRT formula and dependency path. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    const formula = new ScAddress(0, 0, 0);
    const variable = new ScAddress(1, 0, 0);
    setText(doc, 0, 0, "=SQRT(B1)");
    const seekResult = seek(shell, formula, variable, "2");
    expect([seekResult.Result, seekResult.Divergence]).toEqual([4, 0]);
    expect(doc.GetCellType(variable)).toBe(CellType.CELLTYPE_NONE);
    expect(doc.GetValue(formula)).toBe(0);
    expect(shell.GetUndoManager().GetUndoActionCount()).toBe(0);
  } finally {
    shell.Close();
  }
});

it("preserves the original formula value after the native failed goal seek", /** Ports tdf161616 without overwriting the trial cell. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    setText(doc, 0, 0, "250");
    setText(doc, 1, 0, "0.25");
    setText(doc, 2, 0, "200");
    setText(doc, 3, 0, "=A1*B1/C1");
    const formula = new ScAddress(4, 0, 0);
    const variable = new ScAddress(3, 0, 0);
    const result = seek(shell, formula, variable, "100");
    expect([result.Result, result.Divergence]).toEqual([0, Number.MAX_VALUE]);
    expect(text(doc.GetString(variable))).toBe("0.3125");
  } finally {
    shell.Close();
  }
});

it("terminates on the original long formula chain and returns its best trial without mutation", /** Ports tdf37341 using the pinned workbook. @returns Completion. */ async () => {
  const document = await readOdsDocument(
    new Uint8Array(
      readFileSync("../../vendor/libreoffice-reference/sc/qa/unit/data/ods/tdf37341.ods"),
    ),
  );
  const shell = new ScDocShell(document);
  try {
    const formula = new ScAddress(5, 110, 0);
    const variable = new ScAddress(4, 6, 0);
    const original = document.GetValue(variable);
    assert(document.GetFormulaCell(formula));
    const value = seek(shell, formula, variable, "0");
    expect(value.Result).toBeCloseTo(11778.08775, 4);
    expect(value.Divergence).toBe(Number.MAX_VALUE);
    expect(document.GetValue(variable)).toBe(original);
  } finally {
    shell.Close();
  }
});

it("restores a trial formula, its dependents and the original numeric input format", /** Checks original ScCellValue restoration and live formula listeners after numeric trials. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    setText(doc, 0, 0, "3");
    setText(doc, 1, 0, "=A1+2");
    setText(doc, 2, 0, "=2*B1");
    const variable = new ScAddress(1, 0, 0);
    const formula = new ScAddress(2, 0, 0);
    const before = doc.GetNumberFormat(1, 0, 0);
    const result = seek(shell, formula, variable, "20");
    expect([result.Result, result.Divergence]).toEqual([10, 0]);
    expect(doc.GetFormulaCell(variable)).toBeTruthy();
    expect(doc.GetValue(formula)).toBe(10);
    expect(doc.GetNumberFormat(1, 0, 0)).toBe(before);
    doc.SetValue(new ScAddress(0, 0, 0), 4);
    expect(doc.GetValue(formula)).toBe(12);
    expect(shell.GetUndoManager().GetUndoActionCount()).toBe(0);
  } finally {
    shell.Close();
  }
});

it("retains the source zero target success when the original formula already has an error", /** Exercises native GetValue error fallback before the first convergence check. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    const formula = new ScAddress(0, 0, 0);
    const variable = new ScAddress(1, 0, 0);
    setText(doc, 0, 0, "=1/0");
    doc.SetValue(variable, 5);
    const error = doc.GetFormulaCell(formula)?.GetErrCode();
    expect(error).not.toBe(FormulaError.NONE);
    const result = seek(shell, formula, variable, "0");
    expect([result.Result, result.Divergence]).toEqual([5, 0]);
    expect(doc.GetFormulaCell(formula)?.GetErrCode()).toBe(error);
  } finally {
    shell.Close();
  }
});
