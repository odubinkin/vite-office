/** @fileoverview Numeric samplers used by the original Calc Random Number Generator. */

/** Original distribution identifiers used by the UI resource. */
export enum RandomDistribution {
  Uniform,
  Normal,
  Cauchy,
  Bernoulli,
  Binomial,
  ChiSquared,
  Geometric,
  NegativeBinomial,
  UniformInteger,
  Poisson,
}

/** Native 32-bit Mersenne Twister engine used by the dialog's custom seed. */
export class Mt19937 {
  private readonly state = new Uint32Array(624);
  private index = this.state.length;

  /** Binds the same unsigned seed as the original engine. @param seed - Initial seed. @returns Seeded engine. */
  constructor(seed: number) {
    this.state[0] = seed >>> 0;
    for (let offset = 1; offset < this.state.length; offset++) {
      const prior = this.state[offset - 1] as number;
      this.state[offset] = Math.imul(1812433253, prior ^ (prior >>> 30)) + offset;
    }
  }

  /** Advances the original MT19937 recurrence, then tempers one output word. @returns Unsigned random word. */
  NextUint32(): number {
    const { state } = this;
    if (this.index === state.length) {
      for (let index = 0; index < state.length; index++) {
        const next = (state[(index + 1) % state.length] as number) & 0x7fffffff;
        const word = ((state[index] as number) & 0x80000000) | next;
        state[index] =
          (state[(index + 397) % state.length] as number) ^
          (word >>> 1) ^
          ((word & 1) * 0x9908b0df);
      }
      this.index = 0;
    }
    let word = state[this.index++] as number;
    word ^= word >>> 11;
    word ^= (word << 7) & 0x9d2c5680;
    word ^= (word << 15) & 0xefc60000;
    word ^= word >>> 18;
    return word >>> 0;
  }

  /** Generates a double in the native half-open unit interval. @returns Uniform probability. */
  NextUnit(): number {
    const lower = this.NextUint32();
    const upper = this.NextUint32();
    return Math.min(1 - Number.EPSILON / 2, (upper + lower / 0x100000000) / 0x100000000);
  }
}

/** Shares one cached standard-normal value with the generator that owns it. */
class NormalSampler {
  private spare: number | undefined;
  /** Borrows the active native seed stream. @param rng - Active engine. @returns Normal sampler. */
  constructor(private readonly rng: Mt19937) {}

  /** Returns a standard-normal value using the polar form of the Box-Muller transform. @returns Normal sample. */
  Next(): number {
    if (this.spare !== undefined) {
      const sample = this.spare;
      this.spare = undefined;
      return sample;
    }
    let x: number, y: number, radius: number;
    do {
      x = 2 * this.rng.NextUnit() - 1;
      y = 2 * this.rng.NextUnit() - 1;
      radius = x * x + y * y;
    } while (radius >= 1 || radius === 0);
    const scale = Math.sqrt((-2 * Math.log(radius)) / radius);
    this.spare = x * scale;
    return y * scale;
  }
}

/** Samples a unit-scale gamma, including the fractional shape used by Chi Squared. @param shape - Distribution shape. @param rng - Active engine. @param normal - Standard-normal sampler. @returns Gamma value. */
function SampleGamma(shape: number, rng: Mt19937, normal: NormalSampler): number {
  if (shape < 1) return SampleGamma(shape + 1, rng, normal) * rng.NextUnit() ** (1 / shape);
  const offset = shape - 1 / 3;
  const factor = 1 / Math.sqrt(9 * offset);
  while (true) {
    const normalValue = normal.Next();
    const root = 1 + factor * normalValue;
    if (root <= 0) continue;
    const v = root * root * root;
    const u = rng.NextUnit();
    const squared = normalValue * normalValue;
    if (u < 1 - 0.0331 * squared * squared) return offset * v;
    if (Math.log(u) < squared / 2 + offset * (1 - v + Math.log(v))) return offset * v;
  }
}

/** Splits the trials around a uniform order statistic, then samples the final small batch directly. @param n - Trial count. @param probability - Probability of success. @param rng - Active engine. @param normal - Standard-normal sampler. @returns Number of successes. */
function SampleBinomial(
  n: number,
  probability: number,
  rng: Mt19937,
  normal: NormalSampler,
): number {
  if (probability === 0 || n === 0) return 0;
  if (probability === 1) return n;
  let count = 0;
  while (n > 32) {
    const pivot = Math.floor(n / 2) + 1;
    const left = SampleGamma(pivot, rng, normal);
    const right = SampleGamma(n - pivot + 1, rng, normal);
    const orderStatistic = left / (left + right);
    if (probability < orderStatistic) {
      n = pivot - 1;
      probability /= orderStatistic;
    } else {
      n -= pivot;
      count += pivot;
      probability = (probability - orderStatistic) / (1 - orderStatistic);
    }
  }
  for (let index = 0; index < n; index++) if (rng.NextUnit() < probability) count++;
  return count;
}

/** Computes log Poisson probability without subtracting large factorial terms. @param sample - Candidate count. @param mean - Distribution mean. @returns Log probability. */
function LogPoissonMass(sample: number, mean: number): number {
  if (sample < 16) {
    let factorial = 1;
    for (let index = 2; index <= sample; index++) factorial *= index;
    return sample * Math.log(mean) - mean - Math.log(factorial);
  }
  const relative = (sample - mean) / mean;
  const deviance = sample * Math.log1p(relative) - (sample - mean);
  const inverse = 1 / sample;
  const error = inverse * (1 / 12 - (inverse * inverse) / 360);
  return -0.5 * Math.log(2 * Math.PI * sample) - deviance - error;
}

/** Samples Poisson counts through the product method or transformed rejection for large means. @param mean - Distribution mean. @param rng - Active seed engine. @returns Number of events. */
function SamplePoisson(mean: number, rng: Mt19937): number {
  if (mean < 10) {
    const limit = Math.exp(-mean);
    let product = rng.NextUnit();
    let count = 0;
    while (product > limit) {
      count++;
      product *= rng.NextUnit();
    }
    return count;
  }
  const b = 0.931 + 2.53 * Math.sqrt(mean);
  const a = -0.059 + 0.02483 * b;
  const alpha = 1.1239 + 1.1328 / (b - 3.4);
  const threshold = 0.9277 - 3.6224 / (b - 2);
  while (true) {
    const u = rng.NextUnit() - 0.5;
    const v = rng.NextUnit();
    const distance = 0.5 - Math.abs(u);
    if (!distance) continue;
    const sample = Math.floor(((2 * a) / distance + b) * u + mean + 0.43);
    if (distance >= 0.07 && v <= threshold) return sample;
    if (sample < 0 || (distance < 0.013 && v > distance)) continue;
    const correction = Math.log((v * alpha) / (a / (distance * distance) + b));
    if (correction <= LogPoissonMass(sample, mean)) return sample;
  }
}

/** Selects the original distribution using one seed stream per application. @param distribution - Original combo choice. @param first - Original first parameter. @param second - Original second parameter. @param seed - Native seed. @returns Numeric sampler. */
export function CreateRandomSampler(
  distribution: RandomDistribution,
  first: number,
  second: number,
  seed: number,
): () => number {
  const rng = new Mt19937(seed);
  const normal = new NormalSampler(rng);
  switch (distribution) {
    case RandomDistribution.Uniform:
      return /** Scales one uniform probability. @returns Real value. */ () =>
        first + (second - first) * rng.NextUnit();
    case RandomDistribution.UniformInteger: {
      const span = second - first + 1;
      const bucket = Math.floor(0x100000000 / span);
      const limit = bucket * span;
      return /** Uses rejection sampling over the full native unsigned word. @returns Integer value. */ () => {
        let word = rng.NextUint32();
        while (word >= limit) word = rng.NextUint32();
        return first + Math.floor(word / bucket);
      };
    }
    case RandomDistribution.Normal:
      return /** Applies the native mean and standard deviation. @returns Normal value. */ () =>
        first + normal.Next() * second;
    case RandomDistribution.Cauchy:
      return /** Uses the original single-parameter Cauchy constructor. @returns Cauchy value. */ () =>
        first + Math.tan(Math.PI * (rng.NextUnit() - 0.5));
    case RandomDistribution.Bernoulli:
      return /** Compares one draw to the success probability. @returns Zero or one. */ () =>
        Number(rng.NextUnit() < first);
    case RandomDistribution.Binomial:
      return /** Samples successes in the requested number of trials. @returns Count. */ () =>
        SampleBinomial(second, first, rng, normal);
    case RandomDistribution.ChiSquared:
      return /** Samples the gamma form of the requested degrees of freedom. @returns Chi-square value. */ () =>
        2 * SampleGamma(first / 2, rng, normal);
    case RandomDistribution.Geometric:
      return /** Samples failures preceding the first success. @returns Failure count. */ () =>
        Math.floor(Math.log1p(-rng.NextUnit()) / Math.log1p(-first));
    case RandomDistribution.NegativeBinomial:
      return /** Samples the original negative binomial using its gamma mixture. @returns Failure count. */ () =>
        second === 0 || first === 1
          ? 0
          : first === 0
            ? Number.POSITIVE_INFINITY
            : SamplePoisson((SampleGamma(second, rng, normal) * (1 - first)) / first, rng);
    case RandomDistribution.Poisson:
      return /** Samples events per interval. @returns Event count. */ () =>
        SamplePoisson(first, rng);
  }
}
