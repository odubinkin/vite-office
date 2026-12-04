/** @fileoverview Native descriptive statistics calculations from interpr3.cxx. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { OpCode } from "../../../../formula/inc/opcode";
import { approxFloor } from "../../../../sal/inc/rtl/math";
import { KahanSum } from "../../../inc/kahan";
import { GetNumberSequenceArray } from "./interpr3";
import type { ScInterpreter } from "./interpr4";

/** Finds the original median in the ordered sequence. @param values - Sorted numeric observations. @returns Center of the distribution. */
function GetMedian(values: readonly number[]): number {
  const mid = Math.floor(values.length / 2);
  const upper = values[mid] as number;
  return values.length % 2 ? upper : (upper + (values[mid - 1] as number)) / 2;
}

/** Interpolates the original inclusive percentile. @param values - Sorted numeric observations. @param fraction - Fraction between zero and one. @returns Interpolated score. */
function GetPercentile(values: readonly number[], fraction: number): number {
  const position = fraction * (values.length - 1);
  const index = approxFloor(position);
  const first = values[index] as number;
  const remainder = position - index;
  return remainder <= 0 ? first : first + remainder * ((values[index + 1] as number) - first);
}

/** Selects the lowest most-frequent value, as the original sorted traversal does. @param values - Sorted numeric observations. @returns Repeated mode, when present. */
function GetModalValue(values: readonly number[]): number | undefined {
  let best: number | undefined;
  let largest = 1;
  let run = 1;
  for (let index = 1; index < values.length; index++) {
    run = values[index] === values[index - 1] ? run + 1 : 1;
    if (run <= largest) continue;
    largest = run;
    best = values[index];
  }
  return best;
}

/** Calculates the source corrected sample moments using compensated sums. @param this - Active interpreter. @param count - Number of arguments. @param kurtosis - Whether to calculate excess kurtosis. @returns Nothing. */
function CalculateSkewOrKurt(this: ScInterpreter, count: number, kurtosis: boolean): void {
  const values = GetNumberSequenceArray.call(this, count, true);
  const n = values.length;
  if (this.GetError() !== FormulaError.NONE) {
    this["PushDouble"](0);
    return;
  }
  if (n < (kurtosis ? 4 : 3)) {
    this.SetError(FormulaError.DivisionByZero);
    this["PushDouble"](0);
    return;
  }
  const sum = new KahanSum();
  for (const value of values) sum.add(value);
  const mean = sum.get() / n;
  const squared = new KahanSum();
  for (const value of values) {
    const delta = value - mean;
    squared.add(delta * delta);
  }
  const deviation = Math.sqrt(squared.get() / (n - 1));
  if (deviation === 0) {
    this.SetError(kurtosis ? FormulaError.DivisionByZero : FormulaError.IllegalArgument);
    this["PushDouble"](0);
    return;
  }
  const power = new KahanSum();
  for (const value of values) {
    const normalized = (value - mean) / deviation;
    const square = normalized * normalized;
    power.add(square * (kurtosis ? square : normalized));
  }
  const accumulated = power.get();
  const denominator = (n - 2) * (n - 3);
  this["PushDouble"](
    kurtosis
      ? accumulated * ((n * (n + 1)) / ((n - 1) * denominator)) -
          (3 * (n - 1) * (n - 1)) / denominator
      : (accumulated * n) / (n - 1) / (n - 2),
  );
}

/** Dispatches the original arity, operands and result for the supported descriptive functions. @param this - Active interpreter. @param opcode - Function to evaluate. @param count - Original opcode byte. @returns Whether handled. */
export function InterpretDescriptiveStatistic(
  this: ScInterpreter,
  opcode: OpCode,
  count: number,
): boolean {
  const quartile = opcode === OpCode.ocQuartile;
  const moments = opcode === OpCode.ocKurt || opcode === OpCode.ocSkew;
  if (!quartile && !moments && opcode !== OpCode.ocMedian && opcode !== OpCode.ocModalValue)
    return false;
  if (quartile ? count !== 2 : count < 1) {
    this.SetError(count > 2 ? FormulaError.IllegalParameter : FormulaError.ParameterExpected);
    this["PushDouble"](0);
    return true;
  }
  if (moments) {
    CalculateSkewOrKurt.call(this, count, opcode === OpCode.ocKurt);
    return true;
  }
  const selector = quartile ? approxFloor(this["GetDouble"]()) : 2;
  if (selector < 0 || selector > 4) {
    this.SetError(FormulaError.IllegalArgument);
    this["PushDouble"](0);
    return true;
  }
  const values = GetNumberSequenceArray.call(this, quartile ? 1 : count, false);
  const mode = opcode === OpCode.ocModalValue;
  if (mode && values.length > this.mrDoc.GetSheetLimits().GetMaxRowCount() * 2)
    this.SetError(FormulaError.MatrixSize);
  let value: number | undefined;
  if (values.length && this.GetError() === FormulaError.NONE) {
    values.sort(
      /** Orders observations numerically. @param left - First observation. @param right - Second observation. @returns Comparison. */
      (left, right) => left - right,
    );
    value = mode
      ? GetModalValue(values)
      : selector === 2
        ? GetMedian(values)
        : GetPercentile(values, selector * 0.25);
  }
  if (value === undefined) this.SetError(FormulaError.NoValue);
  this["PushDouble"](value ?? 0);
  return true;
}
