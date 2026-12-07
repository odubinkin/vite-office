/** @fileoverview Original typed calculation parameters for Calc Goal Seek. */
import { ScAddress } from "./address";

/** Source solve request owns the two references and the raw locale-formatted target value. */
export class ScSolveParam {
  readonly aRefFormulaCell: ScAddress;
  readonly aRefVariableCell: ScAddress;
  readonly pStrTargetVal: string | undefined;

  /** Copies the original addresses and optional target. @param formula - Formula cell. @param variable - Trial input cell. @param target - Target text. @returns Owned parameters. */
  constructor(formula = new ScAddress(), variable = new ScAddress(), target?: string) {
    this.aRefFormulaCell = new ScAddress(formula);
    this.aRefVariableCell = new ScAddress(variable);
    this.pStrTargetVal = target;
  }

  /** Compares the original owned input values. @param other - Compared parameters. @returns Whether equivalent. */
  equals(other: ScSolveParam): boolean {
    return (
      this.aRefFormulaCell.equals(other.aRefFormulaCell) &&
      this.aRefVariableCell.equals(other.aRefVariableCell) &&
      this.pStrTargetVal === other.pStrTargetVal
    );
  }
}
