/** @fileoverview Native descriptive formula values, argument arity and source error policies. */
import { assert, expect, it } from "vitest";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress } from "../../../inc/address";
import { ScDocument } from "../../../inc/document";

it("evaluates original MODE, MEDIAN, QUARTILE, KURT and SKEW arguments and errors", /** Checks ranges, multiple operands, rank interpolation and moment policies. @returns Nothing. */ () => {
  const doc = new ScDocument();
  const sheet = unicode("Sheet1");
  const label = unicode("heading");
  const division = unicode("=1/0");
  const output = new ScAddress(3, 0);
  try {
    doc.InsertTab(0, sheet);
    doc.SetTextCell(new ScAddress(0, 0), label);
    for (const [row, value] of [1, 9, 4, 9, 1, 2].entries())
      doc.SetValue(new ScAddress(0, row + 1), value);
    doc.SetFormula(new ScAddress(1, 1), division, doc.GetGrammar());
    const cases = [
      ["MODE(A1:A7)", 1],
      ["MODE(9;1;9;1;1)", 1],
      ["MODE(1;2;3)", FormulaError.NoValue, true],
      ["MEDIAN(A1:A7)", 3],
      ["MEDIAN(A1;A2:A4;8)", 6],
      ["MEDIAN(A1)", FormulaError.NoValue, true],
      ["MEDIAN(B1:B2;5)", FormulaError.DivisionByZero, true],
      ['MEDIAN("2";3)', FormulaError.IllegalParameter, true],
      ["QUARTILE(A1:A7;0)", 1],
      ["QUARTILE(A1:A7;1.75)", 1.25],
      ["QUARTILE(A1:A7;2)", 3],
      ["QUARTILE(A1:A7;3)", 7.75],
      ["QUARTILE(A1:A7;4)", 9],
      ["QUARTILE(A1:A7;5)", FormulaError.IllegalArgument, true],
      ["QUARTILE(A1:A7)", FormulaError.ParameterExpected, true],
      ["QUARTILE(A1:A7;3;4)", FormulaError.IllegalParameter, true],
      ["KURT(1;1;1;1)", FormulaError.DivisionByZero, true],
      ["KURT(1;2;3)", FormulaError.DivisionByZero, true],
      ["KURT(1;2;3;4)", -1.2],
      ["SKEW(3;3;3)", FormulaError.IllegalArgument, true],
      ["SKEW(1;2)", FormulaError.DivisionByZero, true],
      ["SKEW(1;2;3)", 0],
    ] as const;
    for (const [formula, expected, error] of cases) {
      const source = unicode("=" + formula);
      try {
        doc.SetFormula(output, source, doc.GetGrammar());
        const cell = doc.GetFormulaCell(output);
        assert(cell, formula);
        expect(cell.GetErrCode(), formula).toBe(error ? expected : FormulaError.NONE);
        if (!error) expect(cell.GetValue(), formula).toBeCloseTo(expected, 13);
      } finally {
        source.dispose();
      }
    }
  } finally {
    division.dispose();
    label.dispose();
    sheet.dispose();
  }
});
