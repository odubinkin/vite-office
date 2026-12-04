/** @fileoverview Original right-tailed chi-square probabilities, inverse and independence test. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { OpCode } from "../../../../formula/inc/opcode";
import { approxFloor } from "../../../../sal/inc/rtl/math";
import { KahanSum } from "../../../inc/kahan";
import { div } from "../../../inc/math";
import { IterateInverse } from "./interpr3.inverse-distribution";
import type { ScInterpreter } from "./interpr4";
import { ConvertMatrixParameters } from "./interpr4.matrix-parameters";
import { GetMatrix } from "./interpr5.matrix";
import { GetUpRegIGamma } from "./interpr6.gamma-distribution";

/** Computes the original right-tail probability from the upper regularized gamma function. @param statistic - Chi-square statistic. @param degrees - Degrees of freedom. @returns Tail probability or nonconvergence. */
function GetChiDist(statistic: number, degrees: number): number | undefined {
  return statistic <= 0 ? 1 : GetUpRegIGamma(degrees / 2, statistic / 2);
}

/** Runs the original chi-square worksheet contingency comparison. @param this - Formula interpreter. @returns Nothing. */
function ScChiTest(this: ScInterpreter): void {
  const expected = GetMatrix.call(this);
  const actual = GetMatrix.call(this);
  if (!actual || !expected) {
    this.SetError(FormulaError.IllegalParameter);
    this["PushDouble"](0);
    return;
  }
  const size = { column: 0, row: 0 },
    expectedSize = { column: 0, row: 0 };
  actual.GetDimensions(size);
  expected.GetDimensions(expectedSize);
  if (size.column !== expectedSize.column || size.row !== expectedSize.row) {
    this.SetError(FormulaError.IllegalArgument);
    this["PushDouble"](0);
    return;
  }
  const sum = new KahanSum(0);
  let empty = true;
  for (let column = 0; column < size.column && this.GetError() === FormulaError.NONE; column++)
    for (let row = 0; row < size.row && this.GetError() === FormulaError.NONE; row++) {
      if (actual.IsEmpty(column, row) || expected.IsEmpty(column, row)) continue;
      empty = false;
      if (!actual.IsValue(column, row) || !expected.IsValue(column, row)) {
        this.SetError(FormulaError.IllegalArgument);
        break;
      }
      const value = actual.Get(column, row);
      const mean = expected.Get(column, row);
      try {
        this.SetError(value.GetError() || mean.GetError());
        if (this.GetError() !== FormulaError.NONE) break;
        if (mean.fVal === 0) this.SetError(FormulaError.DivisionByZero);
        else {
          const difference = value.fVal - mean.fVal;
          const square = difference * difference;
          if (!Number.isFinite(square)) this.SetError(FormulaError.NoConvergence);
          else sum.add(div(square, mean.fVal));
        }
      } finally {
        value.dispose();
        mean.dispose();
      }
    }
  if (empty) this.SetError(FormulaError.IllegalArgument);
  const degrees =
    size.column === 1 || size.row === 1
      ? size.column * size.row - 1
      : (size.column - 1) * (size.row - 1);
  if (degrees === 0) this.SetError(FormulaError.NoValue);
  const result = this.GetError() === FormulaError.NONE ? GetChiDist(sum.get(), degrees) : 0;
  if (result === undefined) this.SetError(FormulaError.NoConvergence);
  this["PushDouble"](result ?? 0);
}

/** Dispatches original legacy and Excel-compatible right-tail chi-square opcodes. @param this - Interpreter. @param opcode - Native function identifier. @param count - Native arity. @returns Whether dispatched. */
export function InterpretChiSquare(this: ScInterpreter, opcode: OpCode, count: number): boolean {
  const test = opcode === OpCode.ocChiTest || opcode === OpCode.ocChiTest_MS;
  const inverse = opcode === OpCode.ocChiInv || opcode === OpCode.ocChiInv_MS;
  const modern = opcode === OpCode.ocChiDist_MS;
  if (!test && !inverse && !modern && opcode !== OpCode.ocChiDist) return false;
  if (count !== 2) {
    this.SetError(count < 2 ? FormulaError.ParameterExpected : FormulaError.IllegalParameter);
    this["PushDouble"](0);
  } else if (test) ScChiTest.call(this);
  else if (
    !ConvertMatrixParameters.call(
      this,
      count,
      /** Runs the original scalar distribution on the current array position. @returns Nothing. */
      () => InterpretChiSquare.call(this, opcode, count),
    )
  ) {
    const degrees = approxFloor(this["GetDouble"]());
    const value = this["GetDouble"]();
    if (degrees < 1 || (inverse ? value <= 0 || value > 1 : modern && value < 0)) {
      this.SetError(FormulaError.IllegalArgument);
      this["PushDouble"](0);
    } else {
      const result = inverse
        ? IterateInverse(
            /** Computes the native bracketing residual. @param statistic - Trial chi-square statistic. @returns Original inverse residual. */
            (statistic) => value - (GetChiDist(statistic, degrees) ?? NaN),
            degrees * 0.5,
            degrees,
          )
        : GetChiDist(value, degrees);
      if (result === undefined) this.SetError(FormulaError.NoConvergence);
      this["PushDouble"](result ?? 0);
    }
  }
  return true;
}
