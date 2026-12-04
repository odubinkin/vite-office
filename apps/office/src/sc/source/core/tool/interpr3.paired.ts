/** @fileoverview Original Pearson correlation and population/sample covariance from interpr3.cxx. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { OpCode } from "../../../../formula/inc/opcode";
import { KahanSum } from "../../../inc/kahan";
import type { ScInterpreter } from "./interpr4";
import { GetMatrix } from "./interpr5.matrix";
import type { ScMatrix } from "./scmatrix";

const minimumNormalDouble = 2 ** -1022;

/** Yields the live numeric pairs at matching native coordinates, preserving the order and error payloads. @param this - Active interpreter. @param first - First popped matrix. @param second - Second popped matrix. @param columns - Shared column count. @param rows - Shared row count. @returns Column-major pairs. */
function* NumericPairs(
  this: ScInterpreter,
  first: ScMatrix,
  second: ScMatrix,
  columns: number,
  rows: number,
): Iterable<readonly [number, number]> {
  for (let col = 0; col < columns; col++)
    for (let row = 0; row < rows; row++) {
      if (first.IsStringOrEmpty(col, row) || second.IsStringOrEmpty(col, row)) continue;
      const x = first.Get(col, row);
      const y = second.Get(col, row);
      const pair = [x.fVal, y.fVal] as const;
      this.SetError(x.GetError());
      this.SetError(y.GetError());
      x.dispose();
      y.dispose();
      yield pair;
    }
}

/** Computes the original centered and compensated sums in two passes over the paired matrices. @param this - Active interpreter. @param pearson - Correlation instead of covariance. @param sample - Sample covariance. @returns Numeric result or zero with the original error set. */
function CalculatePearsonCovar(this: ScInterpreter, pearson: boolean, sample: boolean): number {
  const x = GetMatrix.call(this);
  const y = GetMatrix.call(this);
  if (!x || !y) {
    this.SetError(FormulaError.IllegalParameter);
    return 0;
  }
  const a = { column: 0, row: 0 },
    b = { column: 0, row: 0 };
  x.GetDimensions(a);
  y.GetDimensions(b);
  if (a.column !== b.column || a.row !== b.row) {
    this.SetError(FormulaError.IllegalArgument);
    return 0;
  }
  const sumX = new KahanSum(),
    sumY = new KahanSum();
  let count = 0;
  for (const [first, second] of NumericPairs.call(this, x, y, a.column, a.row)) {
    if (this.GetError() !== FormulaError.NONE) return 0;
    sumX.add(first);
    sumY.add(second);
    count++;
  }
  if (count < (sample ? 2 : 1)) {
    this.SetError(FormulaError.NoValue);
    return 0;
  }
  const meanX = sumX.get() / count,
    meanY = sumY.get() / count;
  const squaredX = new KahanSum(),
    squaredY = new KahanSum(),
    product = new KahanSum();
  for (const [first, second] of NumericPairs.call(this, x, y, a.column, a.row)) {
    const deltaX = first - meanX,
      deltaY = second - meanY;
    product.add(deltaX * deltaY);
    if (pearson) {
      squaredX.add(deltaX * deltaX);
      squaredY.add(deltaY * deltaY);
    }
  }
  if (!pearson) return product.get() / (sample ? count - 1 : count);
  const varianceX = squaredX.get(),
    varianceY = squaredY.get();
  if (varianceX < minimumNormalDouble || varianceY < minimumNormalDouble) {
    this.SetError(FormulaError.DivisionByZero);
    return 0;
  }
  return product.get() / Math.sqrt(varianceX * varianceY);
}

/** Dispatches the source paired-matrix aggregate by opcode and native argument count. @param this - Active interpreter. @param opcode - Formula function. @param count - Native opcode byte. @returns Whether this family handles the opcode. */
export function InterpretPairedStatistic(
  this: ScInterpreter,
  opcode: OpCode,
  count: number,
): boolean {
  const pearson = opcode === OpCode.ocCorrel || opcode === OpCode.ocPearson;
  const sample = opcode === OpCode.ocCovarianceS;
  if (!pearson && !sample && opcode !== OpCode.ocCovar && opcode !== OpCode.ocCovarianceP)
    return false;
  if (count !== 2) {
    this.SetError(count < 2 ? FormulaError.ParameterExpected : FormulaError.IllegalParameter);
    this["PushDouble"](0);
  } else this["PushDouble"](CalculatePearsonCovar.call(this, pearson, sample));
  return true;
}
