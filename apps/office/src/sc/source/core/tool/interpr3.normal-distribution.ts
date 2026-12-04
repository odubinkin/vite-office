/** @fileoverview Original standard normal distribution and inverse worksheet functions. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { OpCode } from "../../../../formula/inc/opcode";
import type { ScInterpreter } from "./interpr4";
import { GetUpRegIGamma } from "./interpr6.gamma-distribution";

const centralNumerator = [
  2509.0809287301227, 33430.57558358813, 67265.7709270087, 45921.95393154987, 13731.69376550946,
  1971.5909503065513, 133.14166789178438, 3.3871328727963665,
];
const centralDenominator = [
  5226.495278852854, 28729.085735721943, 39307.89580009271, 21213.794301586597, 5394.196021424751,
  687.1870074920579, 42.31333070160091, 1.0,
];
const tailNumerator = [
  0.0007745450142783414, 0.022723844989269184, 0.2417807251774506, 1.2704582524523684,
  3.6478483247632045, 5.769497221460691, 4.630337846156546, 1.4234371107496835,
];
const tailDenominator = [
  1.0507500716444169e-9, 0.0005475938084995345, 0.015198666563616457, 0.14810397642748008,
  0.6897673349851, 1.6763848301838038, 2.053191626637759, 1.0,
];
const extremeNumerator = [
  2.0103343992922881e-7, 2.7115555687434876e-5, 0.0012426609473880784, 0.026532189526576124,
  0.29656057182850487, 1.7848265399172913, 5.463784911164114, 6.657904643501103,
];
const extremeDenominator = [
  2.0442631033899397e-15, 1.421511758316446e-7, 1.8463183175100548e-5, 0.0007868691311456133,
  0.014875361290850615, 0.1369298809227358, 0.599832206555888, 1.0,
];

/** Uses the source Horner order for a normal inverse polynomial. @param coefficients - Coefficients from highest to lowest degree. @param point - Evaluation point. @returns Polynomial value. */
function Polynomial(coefficients: readonly number[], point: number): number {
  const [leading = 0, ...rest] = coefficients;
  return rest.reduce(
    /** Performs one original multiply-add pair. @param total - Prior terms. @param coefficient - Next term. @returns Updated polynomial. */
    (total, coefficient) => total * point + coefficient,
    leading,
  );
}

/** Evaluates the original central, tail and extreme-tail inverse approximation. @param probability - Probability strictly between zero and one. @returns Normal quantile. */
function gaussinv(probability: number): number {
  const centered = probability - 0.5;
  if (Math.abs(centered) <= 0.425) {
    const point = 0.180625 - centered * centered;
    return (centered * Polynomial(centralNumerator, point)) / Polynomial(centralDenominator, point);
  }
  const radius = Math.sqrt(-Math.log(centered > 0 ? 1 - probability : probability));
  const tail = radius <= 5;
  const point = radius - (tail ? 1.6 : 5);
  const numerator = Polynomial(tail ? tailNumerator : extremeNumerator, point);
  const denominator = Polynomial(tail ? tailDenominator : extremeDenominator, point);
  return centered < 0 ? -(numerator / denominator) : numerator / denominator;
}

/** Evaluates the original erfc-based CDF through the corresponding half-shape gamma integral. @param value - Standard normal variate. @returns Cumulative probability, or undefined on nonconvergence. */
function integralPhi(value: number): number | undefined {
  const scaled = value * Math.SQRT1_2;
  const upper = GetUpRegIGamma(0.5, scaled * scaled);
  if (upper === undefined) return undefined;
  return value > 0 ? 1 - upper / 2 : upper / 2;
}

/** Dispatches the native standard normal legacy and modern aliases. @param this - Formula interpreter. @param opcode - Native opcode. @param count - Formula argument count. @returns Whether the opcode was handled. */
export function InterpretStandardNormal(
  this: ScInterpreter,
  opcode: OpCode,
  count: number,
): boolean {
  const inverse = opcode === OpCode.ocSNormInv || opcode === OpCode.ocSNormInv_MS;
  const modernDistribution = opcode === OpCode.ocStdNormDist_MS;
  if (!inverse && !modernDistribution && opcode !== OpCode.ocStdNormDist) return false;
  const required = modernDistribution ? 2 : 1;
  if (count !== required) {
    this.SetError(
      count < required ? FormulaError.ParameterExpected : FormulaError.IllegalParameter,
    );
    this["PushDouble"](0);
    return true;
  }
  const cumulative = !modernDistribution || this["GetDouble"]() !== 0;
  const value = this["GetDouble"]();
  if (inverse) {
    if (value < 0 || value > 1) this.SetError(FormulaError.IllegalArgument);
    else if (value === 0 || value === 1) this.SetError(FormulaError.NoValue);
    else {
      this["PushDouble"](gaussinv(value));
      return true;
    }
    this["PushDouble"](0);
  } else if (cumulative) {
    const result = integralPhi(value);
    if (result === undefined) this.SetError(FormulaError.NoConvergence);
    this["PushDouble"](result ?? 0);
  } else this["PushDouble"](Math.exp((-value * value) / 2) / Math.sqrt(2 * Math.PI));
  return true;
}
