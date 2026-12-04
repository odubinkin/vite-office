/** @fileoverview Native positive-domain Lanczos and incomplete beta helpers from interpr3.cxx. */
import { approxFloor, round } from "../../../../sal/inc/rtl/math";

const lanczosShift = 6.024680040776729583740234375 - 0.5;
const maxGammaArgument = 171.624376956302;
const logMinimumNormal = Math.log(2 ** -1022);
const logMaximum = Math.log(Number.MAX_VALUE);

const lanczosNumerator = [
  23531376880.41076, 42919803642.6491, 35711959237.35567, 17921034426.03721, 6039542586.352028,
  1439720407.3117216, 248874557.86205417, 31426415.585400194, 2876370.6289353725,
  186056.26539522348, 8071.672002365816, 210.82427775157936, 2.5066282746310002,
] as const;
const lanczosDenominator = [
  0, 39916800, 120543840, 150917976, 105258076, 45995730, 13339535, 2637558, 357423, 32670, 1925,
  66, 1,
] as const;

/** Evaluates the source rational Lanczos polynomial using Horner order. @param value - Positive gamma argument. @returns Lanczos sum. */
function GetLanczosSum(value: number): number {
  const inverse = value > 1;
  const weight = inverse ? 1 / value : value;
  let numerator = 0,
    denominator = 0;
  for (let index = 0; index < lanczosNumerator.length; index++) {
    const coefficient = inverse ? index : lanczosNumerator.length - 1 - index;
    numerator = numerator * weight + (lanczosNumerator[coefficient] as number);
    denominator = denominator * weight + (lanczosDenominator[coefficient] as number);
  }
  return numerator / denominator;
}

/** Evaluates the original gamma helper over the positive interior used by beta density. @param argument - Positive parameter. @returns Gamma value. */
function GetGamma(argument: number): number {
  const value = argument < 1 ? argument + 1 : argument;
  const shifted = value + lanczosShift;
  const halfPower = shifted ** (value / 2 - 0.25);
  let gamma = ((GetLanczosSum(value) * halfPower) / Math.exp(shifted)) * halfPower;
  if (value <= 20 && value === approxFloor(value)) gamma = round(gamma);
  return argument < 1 ? gamma / argument : gamma;
}

/** Evaluates the native positive-argument log gamma function from the shared Lanczos helper. @param value - Positive argument. @returns Log gamma. */
export function GetLogGamma(value: number): number {
  if (value >= maxGammaArgument) {
    const shifted = value + lanczosShift;
    return Math.log(GetLanczosSum(value)) + (value - 0.5) * Math.log(shifted) - shifted;
  }
  if (value >= 0.5) return Math.log(GetGamma(value));
  const raised = value + 2;
  const shifted = raised + lanczosShift;
  return (
    Math.log(GetLanczosSum(raised)) +
    (raised - 0.5) * Math.log(shifted) -
    shifted -
    Math.log1p(value) -
    Math.log(value)
  );
}

/** Calculates the original beta function or its logarithm from shared Lanczos factors. @param alpha - First shape. @param beta - Second shape. @param logarithm - Whether to retain logarithmic form. @returns Beta normalizer. */
function GetBeta(alpha: number, beta: number, logarithm: boolean): number {
  const a = Math.max(alpha, beta),
    b = Math.min(alpha, beta);
  const total = a + b;
  if (!logarithm && total < maxGammaArgument) return (GetGamma(a) / GetGamma(total)) * GetGamma(b);
  const lanczos = (GetLanczosSum(a) / GetLanczosSum(total)) * GetLanczosSum(b);
  const shiftedA = a + lanczosShift;
  const shiftedB = b + lanczosShift;
  const shiftedTotal = total + lanczosShift;
  const power = -a * Math.log1p(b / shiftedA) - b * Math.log1p(a / shiftedB) - lanczosShift;
  if (logarithm)
    return (
      power +
      (Math.log(lanczos) + 0.5 * (Math.log(shiftedTotal) - Math.log(shiftedA) - Math.log(shiftedB)))
    );
  return Math.exp(power) * (lanczos * Math.sqrt(shiftedTotal / shiftedA / shiftedB));
}

/** Determines whether one native density term can be evaluated in ordinary binary64. @param logarithm - Natural logarithm of term. @returns Whether representable without overflow or underflow. */
function IsOrdinaryExponent(logarithm: number): boolean {
  return logarithm < logMaximum && logarithm > logMinimumNormal;
}

/** Evaluates the original normal interior of the beta probability density. @param x - Point strictly inside the interval. @param a - First shape greater than one. @param b - Second shape greater than one. @returns Beta density. */
function GetInteriorBetaDensity(x: number, a: number, b: number): number {
  const y = 0.5 - x + 0.5;
  const logY = x < 0.1 ? Math.log1p(-x) : Math.log(y);
  const powerX = (a - 1) * Math.log(x);
  const powerY = (b - 1) * logY;
  const logBeta = GetBeta(a, b, true);
  if (
    IsOrdinaryExponent(powerX) &&
    IsOrdinaryExponent(powerY) &&
    IsOrdinaryExponent(logBeta) &&
    IsOrdinaryExponent(powerX + powerY)
  )
    return (x ** (a - 1) * y ** (b - 1)) / GetBeta(a, b, false);
  return Math.exp(powerX + powerY - logBeta);
}

/** Evaluates the source beta continued fraction and its original convergence cap. @param x - Distribution point. @param a - First shape. @param b - Second shape. @returns Continued fraction. */
function GetBetaHelperContFrac(x: number, a: number, b: number): number {
  let a1 = 1,
    b1 = 1;
  let b2 = 1 - ((a + b) / (a + 1)) * x;
  let a2 = b2 === 0 ? 0 : 1;
  let norm = b2 === 0 ? 1 : 1 / b2;
  let fraction = b2 === 0 ? 1 : a2 * norm;
  let next = 1;
  for (let index = 1; index < 50000; index++) {
    const twice = a + 2 * index;
    const even = (index * (b - index) * x) / ((twice - 1) * twice);
    const odd = (-(a + index) * (a + b + index) * x) / (twice * (twice + 1));
    a1 = (a2 + even * a1) * norm;
    b1 = (b2 + even * b1) * norm;
    a2 = a1 + odd * a2 * norm;
    b2 = b1 + odd * b2 * norm;
    let converged = false;
    if (b2 !== 0) {
      norm = 1 / b2;
      next = a2 * norm;
      converged = Math.abs(fraction - next) < Math.abs(fraction) * Number.EPSILON;
    }
    fraction = next;
    if (converged) break;
  }
  return fraction;
}

/** Evaluates the original normalized cumulative beta distribution. @param point - Input point. @param alpha - First positive shape. @param beta - Second positive shape. @returns Cumulative probability. */
export function GetBetaDist(point: number, alpha: number, beta: number): number {
  if (point <= 0) return 0;
  if (point >= 1) return 1;
  if (beta === 1) return point ** alpha;
  if (alpha === 1) return -Math.expm1(beta * Math.log1p(-point));
  const reflected = point > alpha / (alpha + beta);
  const complement = 0.5 - point + 0.5;
  const a = reflected ? beta : alpha,
    b = reflected ? alpha : beta;
  const x = reflected ? complement : point,
    y = reflected ? point : complement;
  const logX = reflected ? Math.log1p(-point) : Math.log(point);
  const logY = reflected ? Math.log(point) : Math.log1p(-point);
  const interior = a > 1 && b > 1 && a / (a + b) < 0.97 && b / (a + b) < 0.97;
  const scale = interior
    ? GetInteriorBetaDensity(x, a, b) * x * y
    : Math.exp(a * logX + b * logY - GetBeta(a, b, true));
  const result = (GetBetaHelperContFrac(x, a, b) / a) * scale;
  return Math.min(1, Math.max(0, reflected ? 0.5 - result + 0.5 : result));
}
