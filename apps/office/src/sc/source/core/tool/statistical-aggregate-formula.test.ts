/** @fileoverview Pinned COUNT/MIN and filtered statistical SUBTOTAL formula regressions. */
import { expect, it } from "vitest";
import { OpCode } from "../../../../formula/inc/opcode";
import { FormulaByteToken, FormulaDoubleToken } from "../../../../formula/inc/token";
import { ScTokenArray } from "../../../inc/tokenarray";
import { ScMatrixToken } from "../../../inc/token";
import { ScMatrix } from "./scmatrix";
import { ScInterpreter } from "../inc/interpre";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress } from "../../../inc/address";
import { ScDocument } from "../../../inc/document";

/** Creates an actual Calc formula document and evaluates through native cells. @returns Test context. */
function fixture() {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Formula"));
  const output = new ScAddress(4, 0, 0);
  /** Stores a formula and reads its native error and numeric result. @param source - Native formula spelling. @returns Error and value. */
  function evaluate(source: string): readonly [FormulaError, number] {
    doc.SetFormula(output, unicode(source), doc.GetGrammar());
    return [doc.GetErrCode(output), doc.GetValue(output)];
  }
  return { doc, evaluate };
}

it("ports TestFormula::testFuncCOUNT scalar and range inputs", /** Uses native ranges, scalar parameters and array input. @returns Nothing. */ () => {
  const { doc, evaluate } = fixture();
  doc.SetValue(new ScAddress(0, 0, 0), 2);
  doc.SetValue(new ScAddress(0, 1, 0), 4);
  doc.SetValue(new ScAddress(0, 2, 0), 6);
  for (const [source, expected] of [
    ["=COUNT(A1:A3)", 3],
    ["=COUNT(A1:A3;2)", 4],
    ["=COUNT(A1:A3;2;4)", 5],
    ["=COUNT(A1:A3;2;4;6)", 6],
    ["=COUNT(1/0;1)", 1],
    ['=COUNTA(1/0;1;"";"abc")', 4],
    ['=COUNT({2;"b";6})', 2],
    ['=COUNTA({2;"b";6})', 3],
  ] as const)
    expect(evaluate(source), source).toEqual([FormulaError.NONE, expected]);
  doc.SetFormula(new ScAddress(0, 3, 0), unicode("=1/0"), doc.GetGrammar());
  doc.SetTextCell(new ScAddress(0, 4, 0), unicode("5"));
  doc.SetFormula(new ScAddress(0, 5, 0), unicode('=""'), doc.GetGrammar());
  expect(evaluate("=COUNT(A1:A7)")).toEqual([FormulaError.NONE, 3]);
  expect(evaluate("=COUNTA(A1:A7)")).toEqual([FormulaError.NONE, 6]);
});

it("reads encoded errors in actual matrix parameters with the source aggregate rules", /** Exercises matrix COUNT and native extrema operand order. @returns Nothing. */ () => {
  const { doc } = fixture();
  const matrix = new ScMatrix(3, 1);
  matrix.PutDouble(1, 0, 0);
  matrix.PutError(FormulaError.NoValue, 1, 0);
  matrix.PutDouble(1, 2, 0);
  const matrixOperand = new ScMatrixToken(matrix);
  const scalarOperand = new FormulaDoubleToken(2);
  for (const [opcode, args, expected, error] of [
    [OpCode.ocCount, [matrixOperand], 2, FormulaError.NONE],
    [OpCode.ocCount2, [matrixOperand], 3, FormulaError.NONE],
    [OpCode.ocMin, [matrixOperand, scalarOperand], 0, FormulaError.NoValue],
    [OpCode.ocMin, [scalarOperand, matrixOperand], 2, FormulaError.NONE],
  ] as const) {
    const code = [...args, new FormulaByteToken(opcode, args.length)];
    const array = new ScTokenArray(doc);
    array.CreateNewRPNArrayFromData(code, code.length);
    const interpreter = new ScInterpreter(
      null,
      doc,
      doc.GetNonThreadedContext(),
      new ScAddress(),
      array,
    );
    try {
      interpreter.Interpret();
      expect(interpreter.GetError()).toBe(error);
      if (error === FormulaError.NONE) expect(interpreter.GetNumResult()).toBe(expected);
    } finally {
      interpreter.Dispose();
    }
  }
});

it("ports native MIN range and inline array behavior and preserves sample and population boundaries", /** Applies statistical formulas through the document and real error results. @returns Nothing. */ () => {
  const { doc, evaluate } = fixture();
  doc.SetValue(new ScAddress(1, 0, 0), 1);
  doc.SetValue(new ScAddress(1, 1, 0), 2);
  doc.SetValue(new ScAddress(1, 2, 0), 20);
  doc.SetValue(new ScAddress(1, 3, 0), -20);
  for (const [source, expected] of [
    ["=MIN({-2;4;3})", -2],
    ["=MIN(B1:B4)", -20],
    ["=MAX(B1:B4)", 20],
    ['=MIN(A1:A2;{"a";"b"})', 0],
    ["=VAR(2;6)", 8],
    ["=VARP(2;6)", 4],
    ["=STDEV(2;6)", Math.sqrt(8)],
    ["=STDEVP(2;6)", 2],
    ["=VARP(2)", 0],
  ] as const)
    expect(evaluate(source), source).toEqual([FormulaError.NONE, expected]);
  expect(evaluate("=VAR(2)")[0]).toBe(FormulaError.DivisionByZero);
  expect(evaluate("=STDEVP(A1:A4)")[0]).toBe(FormulaError.DivisionByZero);
  expect(evaluate('=MIN("2")')[0]).toBe(FormulaError.IllegalParameter);
  expect(evaluate("=VAR(1/0;2)")[0]).toBe(FormulaError.DivisionByZero);
});

it("dispatches all native filtered and hidden-row SUBTOTAL selectors", /** Source row visibility and nesting affect all selector variants. @returns Nothing. */ () => {
  const { doc, evaluate } = fixture();
  doc.SetValue(new ScAddress(0, 0, 0), 2);
  doc.SetValue(new ScAddress(0, 1, 0), 6);
  doc.SetValue(new ScAddress(0, 2, 0), 100);
  doc.SetValue(new ScAddress(0, 3, 0), 9);
  doc.SetTextCell(new ScAddress(0, 4, 0), unicode("text"));
  doc.SetFormula(new ScAddress(0, 5, 0), unicode("=SUBTOTAL(9;A1:A2)"), doc.GetGrammar());
  doc.SetRowFiltered(2, 2, 0, true);
  doc.SetRowHidden(3, 3, 0, true);
  const expected = [4, 2, 3, 6, 2, 12, Math.sqrt(8), 2, 8, 8, 4];
  for (const [index, value] of expected.entries())
    expect(evaluate(`=SUBTOTAL(${101 + index};A1:A6)`), String(index + 1)).toEqual([
      FormulaError.NONE,
      value,
    ]);
  expect(evaluate("=SUBTOTAL(105;A4)")).toEqual([FormulaError.NONE, 9]);
  expect(evaluate("=SUBTOTAL(105;A4:A4)")).toEqual([FormulaError.NONE, 0]);
  expect(evaluate("=SUBTOTAL(9;A1:A6)")).toEqual([FormulaError.NONE, 17]);
  expect(evaluate("=SUBTOTAL(12;A1:A6)")[0]).toBe(FormulaError.IllegalArgument);
});
