/** @fileoverview Native contingency matrix functions, forced-array operands and Chi-Square errors. */
import { assert, expect, it } from "vitest";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { OpCode } from "../../../../formula/inc/opcode";
import { ParamClass } from "../../../../formula/inc/paramclass";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress } from "../../../inc/address";
import { ScDocument } from "../../../inc/document";
import type { ScFormulaCell } from "../../../inc/formulacell";

/** Evaluates a normal Calc formula in a live workbook. @param doc - Workbook. @param formula - Formula text. @returns Actual calculation cell. */
function evaluate(doc: ScDocument, formula: string): ScFormulaCell {
  const position = new ScAddress(8, 0);
  const input = unicode(formula);
  try {
    doc.SetFormula(position, input, doc.GetGrammar());
    const cell = doc.GetFormulaCell(position);
    assert(cell, formula);
    return cell;
  } finally {
    input.dispose();
  }
}

/** Creates a worksheet with the original numeric shape needed by the matrix operators. @returns Workbook. */
function makeDocument(): ScDocument {
  const doc = new ScDocument();
  const name = unicode("Sheet1");
  try {
    doc.InsertTab(0, name);
  } finally {
    name.dispose();
  }
  doc.SetValue(new ScAddress(0, 0), 1);
  doc.SetValue(new ScAddress(1, 0), 2);
  doc.SetValue(new ScAddress(0, 1), 3);
  doc.SetValue(new ScAddress(1, 1), 4);
  return doc;
}

it("propagates native force-array parameter classes through nested worksheet operations", /** Verifies actual compiled tokens and original array coordinates in a normal formula. @returns Nothing. */ () => {
  const doc = makeDocument();
  try {
    const sum = evaluate(doc, "=SUM(TRANSPOSE(A1:B2+1))");
    expect(sum.GetErrCode()).toBe(FormulaError.NONE);
    expect(sum.GetValue()).toBe(14);
    const add = [...sum.GetCode().RPNTokens()].find(
      /** Identifies the binary operation inside the original transpose parameter. @param token - Compiled token. @returns Whether it is the tested operand. */
      (token) => token.GetOpCode() === OpCode.ocAdd,
    );
    expect(add?.GetInForceArray()).toBe(ParamClass.ForceArray);
    expect(evaluate(doc, "=SUM(MMULT(A1:B2+1;TRANSPOSE(IF(COLUMN(A1:B2)))))").GetValue()).toBe(14);
    expect(evaluate(doc, "=ROWS(ROW(A1:B2))").GetValue()).toBe(2);
    expect(evaluate(doc, "=COLUMNS(COLUMN(A1:B2))").GetValue()).toBe(2);
    expect(evaluate(doc, "=ROW(B2)").GetValue()).toBe(2);
  } finally {
    doc.Dispose();
  }
});

it("transposes typed matrices and keeps native MMULT operand errors", /** Preserves types, exact multiplication geometry and original output on invalid shapes. @returns Nothing. */ () => {
  const doc = makeDocument();
  try {
    const transposed = evaluate(doc, "=TRANSPOSE(IF({1;0};TRUE();FALSE()))");
    const matrix = transposed.GetMatrix();
    assert(matrix);
    const size = { column: 0, row: 0 };
    matrix.GetDimensions(size);
    expect(size).toEqual({ column: 1, row: 2 });
    expect(matrix.IsBoolean(0, 0)).toBe(true);
    expect(matrix.IsBoolean(0, 1)).toBe(true);
    const result = evaluate(doc, "=MMULT({1;2|3;4};{5;6|7;8})").GetMatrix();
    assert(result);
    for (const [column, row, expected] of [
      [0, 0, 19],
      [1, 0, 22],
      [0, 1, 43],
      [1, 1, 50],
    ]) {
      assert(column !== undefined && row !== undefined && expected !== undefined);
      const value = result.Get(column, row);
      try {
        expect(value.fVal).toBe(expected);
      } finally {
        value.dispose();
      }
    }
    expect(evaluate(doc, "=MMULT({1;2};{1;2})").GetErrCode()).toBe(FormulaError.IllegalArgument);
    expect(evaluate(doc, '=MMULT({1;"x"};{1|2})').GetErrCode()).toBe(FormulaError.NoValue);
  } finally {
    doc.Dispose();
  }
});

it("preserves source chi-square validation and right-tail aliases", /** Checks zero expected frequency, empty intersections, and legacy domain behavior. @returns Nothing. */ () => {
  const doc = makeDocument();
  try {
    expect(evaluate(doc, "=CHIDIST(-1;12)").GetValue()).toBe(1);
    expect(evaluate(doc, "=CHISQ.DIST.RT(-1;12)").GetErrCode()).toBe(FormulaError.IllegalArgument);
    expect(evaluate(doc, "=CHITEST(A1:B2;{1;0|3;4})").GetErrCode()).toBe(
      FormulaError.DivisionByZero,
    );
    expect(evaluate(doc, "=CHISQ.TEST(A1:B2;J1:K2)").GetErrCode()).toBe(
      FormulaError.IllegalArgument,
    );
    expect(evaluate(doc, "=CHITEST(A1;A1)").GetErrCode()).toBe(FormulaError.NoValue);
    expect(evaluate(doc, "=CHISQ.TEST(A1:B2;A1:B2)").GetValue()).toBe(1);
    const critical = evaluate(doc, "=CHISQ.INV.RT(0.05;12.4)");
    expect(critical.GetErrCode()).toBe(FormulaError.NONE);
    expect(critical.GetValue()).toBeCloseTo(21.026069817483, 11);
  } finally {
    doc.Dispose();
  }
});
