/** @fileoverview Pinned Fisher right-tail and inverse values and ANOVA aggregate worksheet edges. */
import { assert, expect, it } from "vitest";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress } from "../../../inc/address";
import { ScDocument } from "../../../inc/document";

/** Builds an actual source Calc workbook. @returns Workbook. */
function makeDocument(): ScDocument {
  const doc = new ScDocument();
  const name = unicode("Sheet1");
  try {
    doc.InsertTab(0, name);
    return doc;
  } finally {
    name.dispose();
  }
}

/** Evaluates a native formula through the real compiler and workbook. @param doc - Workbook. @param expression - Source formula. @returns Error and numeric value. */
function evaluate(doc: ScDocument, expression: string): readonly [FormulaError, number] {
  const value = unicode("=" + expression);
  const output = new ScAddress(5, 0);
  try {
    doc.SetFormula(output, value, doc.GetGrammar());
    const cell = doc.GetFormulaCell(output);
    assert(cell, expression);
    return [cell.GetErrCode(), cell.GetValue()];
  } finally {
    value.dispose();
  }
}

it("calculates original legacy and current right-tailed Fisher probabilities and inverse values", /** Uses worksheet output, original arity, bounds, integer floor and numerical edges. @returns Nothing. */ () => {
  const doc = makeDocument();
  try {
    for (const [formula, result] of [
      ["FDIST(0;8;12)", 1],
      ["FDIST(1;6;6)", 0.5],
      ["F.DIST.RT(1;6;6)", 0.5],
      ["FINV(0.05;2;28)", 3.3403855582378],
      ["F.INV.RT(0.05;2;12)", 3.88529383465239],
      ["FINV(1;5;10)", 0],
      ["FDIST(4.3604117704492;2.99;28.99)", 0.02246149518798],
    ] as const) {
      const [error, value] = evaluate(doc, formula);
      expect(error, formula).toBe(FormulaError.NONE);
      expect(value, formula).toBeCloseTo(result, 12);
    }
    for (const [formula, error] of [
      ["FDIST(-0.8;8;12)", FormulaError.IllegalArgument],
      ["FDIST(0.8;8;0)", FormulaError.IllegalArgument],
      ["FDIST(0.8;10000000000;12)", FormulaError.IllegalArgument],
      ["FINV(0;5;10)", FormulaError.IllegalArgument],
      ["FINV(1.1;5;10)", FormulaError.IllegalArgument],
      ["FINV(0.05;5)", FormulaError.ParameterExpected],
      ["F.INV.RT(0.8;8;12;1)", FormulaError.IllegalParameter],
    ] as const)
      expect(evaluate(doc, formula)[0], formula).toBe(error);
    const upper = evaluate(doc, "F.INV.RT(1E-20;2;8)");
    expect(upper[0]).toBe(FormulaError.NONE);
    const [error, roundTrip] = evaluate(doc, `FDIST(${upper[1]};2;8)`);
    expect(error).toBe(FormulaError.NONE);
    expect(roundTrip / 1e-20).toBeCloseTo(1, 12);
  } finally {
    doc.Dispose();
  }
});

it("retains the source SUMPRODUCT error masks and DEVSQ numeric ranges", /** Exercises live typed worksheet cells, mixed matrices, blanks and argument errors. @returns Nothing. */ () => {
  const doc = makeDocument();
  const string = unicode("text");
  const error = unicode("=1/0");
  try {
    doc.SetValue(new ScAddress(0, 0), 2);
    doc.SetValue(new ScAddress(0, 1), 4);
    doc.SetValue(new ScAddress(0, 2), 6);
    doc.SetValue(new ScAddress(1, 0), 9);
    doc.SetTextCell(new ScAddress(1, 1), string);
    doc.SetValue(new ScAddress(1, 2), 2);
    doc.SetFormula(new ScAddress(2, 1), error, doc.GetGrammar());
    expect(evaluate(doc, "SUMPRODUCT(A1:A3;B1:B3)")).toEqual([FormulaError.NONE, 30]);
    expect(evaluate(doc, "SUMPRODUCT(A1:A3;B1:B3;C1:C3)")).toEqual([FormulaError.NONE, 0]);
    expect(evaluate(doc, "SUMPRODUCT(A1:A3;C1:C3;B1:B3)")).toEqual([FormulaError.NONE, 0]);
    expect(evaluate(doc, "SUMPRODUCT(A1:A3;C1:C3)")[0]).toBe(FormulaError.DivisionByZero);
    expect(evaluate(doc, "SUMPRODUCT(A1:A3;B1:B2)")[0]).toBe(FormulaError.NoValue);
    expect(evaluate(doc, "SUMPRODUCT({1;2|3;4};{5;6|7;8})")).toEqual([FormulaError.NONE, 70]);
    expect(evaluate(doc, "DEVSQ(A1:A3;12)")).toEqual([FormulaError.NONE, 56]);
    expect(evaluate(doc, "DEVSQ(B2)")[0]).toBe(FormulaError.DivisionByZero);
    expect(evaluate(doc, "DEVSQ(2)")).toEqual([FormulaError.NONE, 0]);
  } finally {
    error.dispose();
    string.dispose();
    doc.Dispose();
  }
});
