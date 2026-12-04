/** @fileoverview Original right-tailed Fisher F distribution and inverse used by ANOVA. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { OpCode } from "../../../../formula/inc/opcode";
import { approxFloor } from "../../../../sal/inc/rtl/math";
import { GetBetaDist } from "./interpr3.beta-distribution";
import { IterateInverse } from "./interpr3.inverse-distribution";
import type { ScInterpreter } from "./interpr4";

/** Calculates the original right-tail probability through the normalized beta distribution. @param value - F statistic. @param first - Numerator degrees of freedom. @param second - Denominator degrees of freedom. @returns Right-tail probability. */
function GetFDist(value: number, first: number, second: number): number {
  return GetBetaDist(second / (second + first * value), second / 2, first / 2);
}

/** Dispatches original legacy and current right-tailed F formula opcodes. @param this - Active interpreter. @param opcode - Function opcode. @param count - Native arity. @returns Whether handled. */
export function InterpretRightTailF(this: ScInterpreter, opcode: OpCode, count: number): boolean {
  const inverse = opcode === OpCode.ocFInv || opcode === OpCode.ocFInv_RT;
  if (!inverse && opcode !== OpCode.ocFDist && opcode !== OpCode.ocFDist_RT) return false;
  if (count !== 3) {
    this.SetError(count < 3 ? FormulaError.ParameterExpected : FormulaError.IllegalParameter);
    this["PushDouble"](0);
    return true;
  }
  const second = approxFloor(this["GetDouble"]());
  const first = approxFloor(this["GetDouble"]());
  const value = this["GetDouble"]();
  if (
    first < 1 ||
    second < 1 ||
    first >= 1e10 ||
    second >= 1e10 ||
    (inverse ? value <= 0 || value > 1 : value < 0)
  ) {
    this.SetError(FormulaError.IllegalArgument);
    this["PushDouble"](0);
  } else if (inverse) {
    const root = IterateInverse(
      /** Supplies the original inverse distribution residual. @param point - Candidate F value. @returns Target minus right-tail probability. */
      (point) => value - GetFDist(point, first, second),
      first * 0.5,
      first,
    );
    if (root === undefined) this.SetError(FormulaError.NoConvergence);
    this["PushDouble"](root ?? 0);
  } else this["PushDouble"](GetFDist(value, first, second));
  return true;
}
