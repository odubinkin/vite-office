/** @fileoverview Seed engine, portable random distributions and original parameter wiring. */
import { expect, it } from "vitest";
import { CreateRandomSampler, Mt19937, RandomDistribution as D } from "./random-distributions";

it("matches the standard MT19937 engine words and wraps the original unsigned seed", /** Checks known canonical outputs for the original engine. @returns Nothing. */ () => {
  const engine = new Mt19937(5489);
  const wrapped = new Mt19937(5489 + 0x100000000);
  for (const word of [3499211612, 581869302, 3890346734, 3586334585, 545404204]) {
    expect(engine.NextUint32()).toBe(word);
    expect(wrapped.NextUint32()).toBe(word);
  }
});

it("keeps integer results within the native distribution domains", /** Exercises both ordinary and large trial counts and means. @returns Nothing. */ () => {
  const cases = [
    [D.UniformInteger, -5, 8, -5, 8],
    [D.UniformInteger, -2147483648, 2147483647, -2147483648, 2147483647],
    [D.Bernoulli, 0.3, 0, 0, 1],
    [D.Binomial, 0.3, 5, 0, 5],
    [D.Binomial, 0.25, 2000, 0, 2000],
    [D.Geometric, 0.25, 0, 0, 50],
    [D.NegativeBinomial, 0.2, 30, 0, 250],
    [D.Poisson, 3, 0, 0, 100],
    [D.Poisson, 1000, 0, 0, 1500],
  ] as const;
  for (const [mode, first, second, min, max] of cases) {
    const sampler = CreateRandomSampler(mode, first, second, 193055);
    for (let index = 0; index < 128; index++) {
      const value = sampler();
      expect(Number.isInteger(value), D[mode]).toBe(true);
      expect(value, D[mode]).toBeGreaterThanOrEqual(min);
      expect(value, D[mode]).toBeLessThanOrEqual(max);
    }
  }
});

it("retains the original unused Cauchy Sigma and valid real values", /** Exercises the source one-parameter Cauchy branch and both continuous transforms. @returns Nothing. */ () => {
  const first = CreateRandomSampler(D.Cauchy, 4, 1, 24);
  const withSigma = CreateRandomSampler(D.Cauchy, 4, 90, 24);
  const normal = CreateRandomSampler(D.Normal, -2, 0.5, 17);
  const chi = CreateRandomSampler(D.ChiSquared, 0.1, 0, 17);
  for (let index = 0; index < 128; index++) {
    expect(withSigma()).toBe(first());
    expect(Number.isFinite(normal())).toBe(true);
    expect(chi()).toBeGreaterThanOrEqual(0);
  }
});
