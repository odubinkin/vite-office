/** @fileoverview Native explicit matrix branch selection, typed errors and vector replication. */
import { assert, expect, it } from "vitest";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress } from "../../../inc/address";
import { ScDocument } from "../../../inc/document";
import { ScFormulaCell, ScMatrixMode } from "../../../inc/formulacell";

/** Creates an actual Calc worksheet. @returns Workbook. */
function makeDocument(): ScDocument {
  const doc = new ScDocument();
  const name = unicode("Sheet1");
  try {
    doc.InsertTab(0, name);
  } finally {
    name.dispose();
  }
  return doc;
}

/** Compiles and inserts one explicit array formula through the Calc cell owner. @param doc - Workbook. @param expression - Native formula. @param matrix - Whether to enter an array. @returns Actual cell. */
function formula(doc: ScDocument, expression: string, matrix = true): ScFormulaCell {
  const string = unicode(expression);
  const position = new ScAddress(10, 0);
  try {
    const cell = new ScFormulaCell(
      doc,
      position,
      string,
      doc.GetGrammar(),
      matrix ? ScMatrixMode.Formula : ScMatrixMode.NONE,
    );
    assert(doc.SetFormulaCell(position, cell));
    return cell;
  } finally {
    string.dispose();
  }
}

/** Reads native matrix numbers and encoded errors by row. @param cell - Formula cell. @returns Original row vectors. */
function contents(cell: ScFormulaCell): readonly (readonly (number | string)[])[] {
  const matrix = cell.GetMatrix();
  assert(matrix);
  const size = { column: 0, row: 0 };
  matrix.GetDimensions(size);
  const results: (number | string)[][] = [];
  for (let row = 0; row < size.row; row++) {
    const values: (number | string)[] = [];
    for (let col = 0; col < size.column; col++) {
      const value = matrix.Get(col, row);
      try {
        values.push(value.GetError() ? `error:${value.GetError()}` : value.fVal);
      } finally {
        value.dispose();
      }
    }
    results.push(values);
  }
  return results;
}

it("evaluates only the selected matrix IF branch for each position", /** Exercises independent branch paths and encoded element errors. @returns Nothing. */ () => {
  const doc = makeDocument();
  try {
    expect(contents(formula(doc, "=IF({1|0|1};7;1/0)"))).toEqual([
      [7],
      [`error:${FormulaError.DivisionByZero}`],
      [7],
    ]);
    expect(contents(formula(doc, '=IF({1|0|"text"};7;8)'))).toEqual([
      [7],
      [8],
      [`error:${FormulaError.NoValue}`],
    ]);
    expect(contents(formula(doc, "=IF({1|0|1};IF({1|1|0};1;2);IF(1;3;4))"))).toEqual([
      [1],
      [3],
      [2],
    ]);
  } finally {
    doc.Dispose();
  }
});

it("replicates source vectors and grows a one-row jump result", /** Exercises native matrix shape and direct branch array results. @returns Nothing. */ () => {
  const doc = makeDocument();
  try {
    expect(contents(formula(doc, "={1;2|3;4}+{10|20}"))).toEqual([
      [11, 12],
      [23, 24],
    ]);
    expect(contents(formula(doc, "={1|2|3}+{10|20}"))).toEqual([[11], [22]]);
    expect(contents(formula(doc, "=IF({1;0};{10|20|30};{40|50|60})"))).toEqual([
      [10, 40],
      [20, 50],
      [30, 60],
    ]);
  } finally {
    doc.Dispose();
  }
});

it("keeps original number recognition and absolute truncated parity", /** Covers errors and text without coercing predicate operands. @returns Nothing. */ () => {
  const doc = makeDocument();
  try {
    const error = unicode("=1/0");
    try {
      doc.SetFormula(new ScAddress(0, 0), error, doc.GetGrammar());
      doc.SetValue(new ScAddress(0, 1), 2);
    } finally {
      error.dispose();
    }
    expect(formula(doc, "=ISNUMBER(A1)", false).GetValue()).toBe(0);
    expect(formula(doc, '=ISNUMBER("2")', false).GetValue()).toBe(0);
    expect(formula(doc, "=ISNUMBER(1/0)", false).GetValue()).toBe(0);
    expect(formula(doc, "=ISODD(-3.75)", false).GetValue()).toBe(1);
    expect(formula(doc, '=ISODD("3")', false).GetErrCode()).toBe(FormulaError.IllegalParameter);
    expect(contents(formula(doc, "=IF(ISNUMBER(A1:A2);ISODD(A1:A2);3)"))).toEqual([[3], [0]]);
  } finally {
    doc.Dispose();
  }
});

it("calculates the original Student tail aliases and inverse endpoints", /** Checks signed one-tail calls, integer truncation and convergent inverse results. @returns Nothing. */ () => {
  const doc = makeDocument();
  try {
    for (const [expression, value] of [
      ["=TDIST(1;10;1)", 0.17044656615103],
      ["=T.DIST.RT(-1;10)", 0.82955343384897],
      ["=T.DIST.2T(1;10.2)", 0.34089313230206],
      ["=TINV(0.05;12)", 2.178812829667],
      ["=T.INV.2T(0.1;12)", 1.782287555649],
      ["=TINV(1;12)", 0],
    ] as const) {
      const cell = formula(doc, expression, false);
      expect(cell.GetErrCode(), expression).toBe(FormulaError.NONE);
      expect(cell.GetValue(), expression).toBeCloseTo(value, 11);
    }
    for (const expression of [
      "=TDIST(-1;10;1)",
      "=T.DIST.2T(-1;10)",
      "=TDIST(1;10;3)",
      "=TINV(0;12)",
    ])
      expect(formula(doc, expression, false).GetErrCode(), expression).toBe(
        FormulaError.IllegalArgument,
      );
  } finally {
    doc.Dispose();
  }
});
