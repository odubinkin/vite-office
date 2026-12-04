/** @fileoverview Original normal worksheet function aliases, significance boundaries and extreme tails. */
import { assert, expect, it } from "vitest";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress } from "../../../inc/address";
import { ScDocument } from "../../../inc/document";

/** Evaluates the real worksheet formula. @param doc - Workbook. @param expression - Calc formula body. @returns Original error and numeric value. */
function evaluate(doc: ScDocument, expression: string): readonly [FormulaError, number] {
  const formula = unicode("=" + expression);
  const position = new ScAddress(0, 0);
  try {
    doc.SetFormula(position, formula, doc.GetGrammar());
    const cell = doc.GetFormulaCell(position);
    assert(cell, expression);
    return [cell.GetErrCode(), cell.GetValue()];
  } finally {
    formula.dispose();
  }
}

it("calculates legacy and modern normal probabilities with the native inverse domain", /** Exercises numerical tails and source worksheet error types. @returns Nothing. */ () => {
  const doc = new ScDocument();
  const title = unicode("Sheet1");
  try {
    doc.InsertTab(0, title);
    for (const [formula, expected] of [
      ["ABS(-10)", 10],
      ["NORMSDIST(0)", 0.5],
      ["NORM.S.DIST(0;FALSE())", 0.3989422804014327],
      ["NORM.S.DIST(1;TRUE())", 0.841344746068543],
      ["NORMSINV(0.05)", -1.64485362695147],
      ["NORM.S.INV(0.975)", 1.95996398454005],
      ["NORMSDIST(-10)", 7.61985302416047e-24],
      ["NORMSDIST(-30)", 4.90671392714819e-198],
    ] as const) {
      const [error, value] = evaluate(doc, formula);
      expect(error, formula).toBe(FormulaError.NONE);
      expect(value / expected, formula).toBeCloseTo(1, 12);
    }
    const [error, inverse] = evaluate(doc, "NORMSINV(1E-50)");
    expect(error).toBe(FormulaError.NONE);
    const [tailError, probability] = evaluate(doc, `NORMSDIST(${inverse})`);
    expect(tailError).toBe(FormulaError.NONE);
    expect(probability / 1e-50).toBeCloseTo(1, 12);
    for (const [formula, error] of [
      ["NORMSINV(0)", FormulaError.NoValue],
      ["NORM.S.INV(1)", FormulaError.NoValue],
      ["NORMSINV(-0.1)", FormulaError.IllegalArgument],
      ["NORM.S.INV(1.1)", FormulaError.IllegalArgument],
      ["NORM.S.DIST(0)", FormulaError.ParameterExpected],
      ["NORM.S.DIST(0;1;2)", FormulaError.IllegalParameter],
    ] as const)
      expect(evaluate(doc, formula)[0], formula).toBe(error);
  } finally {
    title.dispose();
    doc.Dispose();
  }
});
