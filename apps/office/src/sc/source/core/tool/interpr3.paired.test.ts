/** @fileoverview Worksheet tests for original paired matrix formulas and display precision calculation. */
import { assert, expect, it } from "vitest";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { NfIndexTableOffset as F } from "../../../../svl/inc/zforlist";
import { ScAddress } from "../../../inc/address";
import { ScDocument } from "../../../inc/document";
import { ScDocOptions } from "./docoptio";

/** Creates an actual statistics worksheet. @returns Live document. */
function workbook(): ScDocument {
  const doc = new ScDocument();
  const title = unicode("Data");
  try {
    doc.InsertTab(0, title);
    return doc;
  } finally {
    title.dispose();
  }
}

/** Stores a formula and returns its native error and numeric result. @param doc - Workbook. @param expression - Formula expression. @returns Result pair. */
function calculate(doc: ScDocument, expression: string): readonly [FormulaError, number] {
  const formula = unicode("=" + expression);
  const position = new ScAddress(5, 0);
  try {
    doc.SetFormula(position, formula, doc.GetGrammar());
    const cell = doc.GetFormulaCell(position);
    assert(cell, expression);
    return [cell.GetErrCode(), cell.GetValue()];
  } finally {
    formula.dispose();
  }
}

it("pairs values by coordinate, including blanks, text, and numeric errors", /** Verifies paired masks, positional matrix shapes and source error propagation. @returns Nothing. */ () => {
  const doc = workbook();
  const heading = unicode("ignored");
  const division = unicode("=1/0");
  try {
    for (const [row, value] of [10, 20, 30, 40].entries())
      doc.SetValue(new ScAddress(0, row), value);
    doc.SetValue(new ScAddress(1, 0), 1);
    doc.SetTextCell(new ScAddress(1, 1), heading);
    doc.SetValue(new ScAddress(1, 2), 9);
    doc.SetFormula(new ScAddress(2, 1), division, doc.GetGrammar());
    doc.SetValue(new ScAddress(2, 2), 6);
    expect(calculate(doc, "CORREL(A1:A4;B1:B4)")).toEqual([FormulaError.NONE, 1]);
    expect(calculate(doc, "COVAR(A1:A4;B1:B4)")).toEqual([FormulaError.NONE, 40]);
    expect(calculate(doc, "COVARIANCE.P(A1:A4;B1:B4)")).toEqual([FormulaError.NONE, 40]);
    expect(calculate(doc, "COVARIANCE.S(A1:A4;B1:B4)")).toEqual([FormulaError.NONE, 80]);
    expect(calculate(doc, "COVAR(B1:B4;C1:C4)")).toEqual([FormulaError.NONE, 0]);
    expect(calculate(doc, "COVAR(A1:A4;C1:C4)")[0]).toBe(FormulaError.DivisionByZero);
    expect(calculate(doc, "COVAR(A1:A4;C1:C3)")[0]).toBe(FormulaError.IllegalArgument);
    expect(calculate(doc, "COVARIANCE.S(B1;B1)")[0]).toBe(FormulaError.NoValue);
    expect(calculate(doc, "PEARSON(A1;B1)")[0]).toBe(FormulaError.DivisionByZero);
    expect(calculate(doc, "CORREL(A1;B1;C1)")[0]).toBe(FormulaError.IllegalParameter);
    expect(calculate(doc, "COVAR(A1)")[0]).toBe(FormulaError.ParameterExpected);
    expect(calculate(doc, "COVAR(7;8)")).toEqual([FormulaError.NONE, 0]);
    expect(calculate(doc, 'PEARSON("a";1)')[0]).toBe(FormulaError.NoValue);
  } finally {
    division.dispose();
    heading.dispose();
    doc.Dispose();
  }
});

it("uses the original two-pass sums on large offsets and supports Calc As Shown", /** Exercises centered statistics and original number format rounding. @returns Nothing. */ () => {
  const doc = workbook();
  try {
    expect(
      calculate(
        doc,
        "COVAR({1000000001;1000000002;1000000003};{1000000002;1000000004;1000000006})",
      )[1],
    ).toBeCloseTo(4 / 3, 14);
    expect(calculate(doc, "PEARSON({1;2;3};{2;4;6})")).toEqual([FormulaError.NONE, 1]);
    expect(calculate(doc, "CORREL({1E-100;2E-100;3E-100};{1E-100;2E-100;3E-100})")[0]).toBe(
      FormulaError.IllegalFPOperation,
    );
    for (const [row, value] of [1.4, 2.6, 4.4].entries())
      doc.SetValue(new ScAddress(0, row), value);
    for (const [row, value] of [2.2, 3.9, 5.5].entries())
      doc.SetValue(new ScAddress(1, row), value);
    const options = new ScDocOptions(doc.GetDocOptions());
    options.SetCalcAsShown(true);
    options.SetStdPrecision(0);
    doc.SetDocOptions(options);
    expect(calculate(doc, "COVAR(A1:A3;B1:B3)")).toEqual([FormulaError.NONE, 2]);

    const formats = doc.GetFormatTable();
    expect(doc.RoundValueAsShown(0.123456, formats.GetFormatIndex(F.NF_PERCENT_DEC2))).toBeCloseTo(
      0.1235,
      15,
    );
    expect(doc.RoundValueAsShown(-0.334, formats.GetFormatIndex(F.NF_FRACTION_1D))).toBeCloseTo(
      -1 / 3,
      15,
    );
    expect(doc.RoundValueAsShown(44487.456, formats.GetFormatIndex(F.NF_DATE_SYSTEM_SHORT))).toBe(
      44487.456,
    );
  } finally {
    doc.Dispose();
  }
});
