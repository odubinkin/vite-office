/** @fileoverview Original Calc Goal Seek Sfx request item and message pool identity. */
import { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import { ScSolveParam } from "../../../inc/paramisc";

export const SCITEM_SOLVEDATA = 1107;

/** Owns the original native Goal Seek parameter payload. */
export class ScSolveItem extends SfxPoolItem {
  private readonly theSolveData: ScSolveParam;

  /** Copies the source parameter independently. @param data - Native input. @param which - Original slot Which value. @returns Item. */
  constructor(data: ScSolveParam = new ScSolveParam(), which = SCITEM_SOLVEDATA) {
    super(which);
    this.theSolveData = new ScSolveParam(
      data.aRefFormulaCell,
      data.aRefVariableCell,
      data.pStrTargetVal,
    );
  }

  /** Borrows the original typed parameters. @returns Actual command input. */
  GetData(): Readonly<ScSolveParam> {
    return this.theSolveData;
  }

  /** Compares the original owned parameter. @param other - Compared request item. @returns Whether equal. */
  override equals(other: SfxPoolItem): boolean {
    return other instanceof ScSolveItem && this.theSolveData.equals(other.theSolveData);
  }

  /** Creates an independent native request item. @returns Cloned item. */
  override Clone(): ScSolveItem {
    return new ScSolveItem(this.theSolveData, this.Which());
  }
}
