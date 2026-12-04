/** @fileoverview Native right-tailed Student t probabilities and inverse. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { OpCode } from "../../../../formula/inc/opcode";
import { approxFloor } from "../../../../sal/inc/rtl/math";
import { GetBetaDist } from "./interpr3.beta-distribution";
import { IterateInverse } from "./interpr3.inverse-distribution";
import { ConvertMatrixParameters } from "./interpr4.matrix-parameters";
import type { ScInterpreter } from "./interpr4";

/** Uses the original beta probability for one or two tails. @param statistic - Student t statistic. @param degrees - Degrees of freedom. @param tails - Original tail count. @returns Tail probability. */
function GetTDist(statistic: number, degrees: number, tails: 1 | 2): number {
  const beta = GetBetaDist(degrees / (degrees + statistic * statistic), degrees / 2, 0.5);
  return tails === 1 ? beta * 0.5 : beta;
}

/** Evaluates the native two-tail inverse through its original bracketing. @param probability - Worksheet probability. @param degrees - Degrees of freedom. @returns Student t quantile. */
function GetTInv(probability: number, degrees: number): number | undefined {
  return IterateInverse(
    /** Computes the native inverse solver residual. @param statistic - Trial Student t statistic. @returns Probability difference. */
    (statistic) => probability - GetTDist(statistic, degrees, 2),
    degrees * 0.5,
    degrees,
  );
}

/** Dispatches the original one-/two-tailed Student functions used by the paired test. @param this - Formula interpreter. @param opcode - Native operation. @param count - Source arity. @returns Whether dispatched. */
export function InterpretStudentT(this: ScInterpreter, opcode: OpCode, count: number): boolean {
  const inverse = opcode === OpCode.ocTInv || opcode === OpCode.ocTInv_2T;
  const legacy = opcode === OpCode.ocTDist;
  if (!inverse && !legacy && opcode !== OpCode.ocTDist_RT && opcode !== OpCode.ocTDist_2T)
    return false;
  const expected = legacy ? 3 : 2;
  if (count !== expected) {
    this.SetError(
      count < expected ? FormulaError.ParameterExpected : FormulaError.IllegalParameter,
    );
    this["PushDouble"](0);
    return true;
  }
  if (
    ConvertMatrixParameters.call(
      this,
      count,
      /** Runs the source Student function on the current matrix coordinate. @returns Nothing. */
      () => InterpretStudentT.call(this, opcode, count),
    )
  )
    return true;
  const tails = legacy ? approxFloor(this["GetDouble"]()) : opcode === OpCode.ocTDist_RT ? 1 : 2;
  const degrees = approxFloor(this["GetDouble"]());
  const value = this["GetDouble"]();
  if (
    degrees < 1 ||
    (inverse ? value <= 0 || value > 1 : (legacy || tails === 2) && value < 0) ||
    (tails !== 1 && tails !== 2)
  ) {
    this.SetError(FormulaError.IllegalArgument);
    this["PushDouble"](0);
  } else if (inverse) {
    const result = GetTInv(value, degrees);
    if (result === undefined) this.SetError(FormulaError.NoConvergence);
    this["PushDouble"](result ?? 0);
  } else {
    const result = GetTDist(value, degrees, tails);
    this["PushDouble"](value < 0 ? 1 - result : result);
  }
  return true;
}
