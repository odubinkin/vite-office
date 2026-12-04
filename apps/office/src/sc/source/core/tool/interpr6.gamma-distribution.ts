/** @fileoverview Native continued fraction and power series for the upper regularized gamma function. */
import { GetLogGamma } from "./interpr3.beta-distribution";

const halfMachineEpsilon = Number.EPSILON / 2;
const scaleDown = Number.EPSILON;
const scaleLimit = 1 / scaleDown;
const iterationLimit = 10000;

/** Evaluates the original upper-tail continued fraction above shape plus one. @param shape - Positive gamma shape. @param value - Positive evaluation point. @returns Converged fraction. */
function GetGammaContFraction(shape: number, value: number): number | undefined {
  let y = 1 - shape;
  let denominator = value + 2 - shape;
  let previousNumerator = value + 1;
  let olderNumerator = 1;
  let previousDenominator = denominator * value;
  let olderDenominator = value;
  let estimate = previousNumerator / previousDenominator;
  for (let count = 1; count <= iterationLimit; count++) {
    y++;
    const term = y * count;
    denominator += 2;
    const numerator = previousNumerator * denominator - olderNumerator * term;
    const divisor = previousDenominator * denominator - olderDenominator * term;
    if (divisor !== 0) {
      const next = numerator / divisor;
      if (Math.abs((estimate - next) / next) <= halfMachineEpsilon) return next;
      estimate = next;
    }
    const scale = Math.abs(numerator) > scaleLimit ? scaleDown : 1;
    olderNumerator = previousNumerator * scale;
    previousNumerator = numerator * scale;
    olderDenominator = previousDenominator * scale;
    previousDenominator = divisor * scale;
  }
  return undefined;
}

/** Evaluates the original lower-tail power series at or below shape plus one. @param shape - Positive gamma shape. @param value - Positive evaluation point. @returns Converged series. */
function GetGammaSeries(shape: number, value: number): number | undefined {
  let denominator = shape;
  let summand = 1 / shape;
  let sum = summand;
  for (let count = 1; count <= iterationLimit; count++) {
    denominator++;
    summand = (summand * value) / denominator;
    sum += summand;
    if (summand / sum <= halfMachineEpsilon) return sum;
  }
  return undefined;
}

/** Evaluates the original upper regularized incomplete gamma function. @param shape - Positive gamma shape. @param value - Nonnegative evaluation point. @returns Upper-tail probability, or undefined on nonconvergence. */
export function GetUpRegIGamma(shape: number, value: number): number | undefined {
  if (value === 0) return 1;
  if (value === Infinity) return 0;
  const factor = Math.exp(shape * Math.log(value) - value - GetLogGamma(shape));
  if (factor === 0 && value > shape + 1) return 0;
  if (value > shape + 1) {
    const fraction = GetGammaContFraction(shape, value);
    return fraction === undefined ? undefined : factor * fraction;
  }
  const series = GetGammaSeries(shape, value);
  return series === undefined ? undefined : 1 - factor * series;
}
