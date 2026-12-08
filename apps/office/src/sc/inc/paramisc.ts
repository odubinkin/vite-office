/** @fileoverview Original typed calculation parameters for Calc Goal Seek. */
import { ScAddress, ScRefAddress } from "./address";

/** Source solve request owns the two references and the raw locale-formatted target value. */
export class ScSolveParam {
  aRefFormulaCell: ScAddress;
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

/** Original ScTabOpParam mode ordering and default. */
export enum ScTabOpMode {
  Column,
  Row,
  Both,
}

/** Original row, column and two-input operation references. */
export class ScTabOpParam {
  aRefFormulaCell: ScRefAddress;
  aRefFormulaEnd: ScRefAddress;
  aRefRowCell: ScRefAddress;
  aRefColCell: ScRefAddress;
  meMode: ScTabOpMode;

  /** Copies the original default or fully specified parameters. @param source - Optional native parameter. @returns Independent value. */
  constructor(source?: Readonly<ScTabOpParam>) {
    this.aRefFormulaCell = source ? new ScRefAddress(source.aRefFormulaCell) : new ScRefAddress();
    this.aRefFormulaEnd = source ? new ScRefAddress(source.aRefFormulaEnd) : new ScRefAddress();
    this.aRefRowCell = source ? new ScRefAddress(source.aRefRowCell) : new ScRefAddress();
    this.aRefColCell = source ? new ScRefAddress(source.aRefColCell) : new ScRefAddress();
    this.meMode = source?.meMode ?? ScTabOpMode.Column;
  }

  /** Compares the original reference values and mode. @param other - Compared parameters. @returns Whether equal. */
  equals(other: ScTabOpParam): boolean {
    return (
      this.meMode === other.meMode &&
      this.aRefFormulaCell.equals(other.aRefFormulaCell) &&
      this.aRefFormulaEnd.equals(other.aRefFormulaEnd) &&
      this.aRefRowCell.equals(other.aRefRowCell) &&
      this.aRefColCell.equals(other.aRefColCell)
    );
  }
}
