/** @fileoverview Finds the native array formula range containing a Calc cell. */
import type { ScAddress, ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { CreateMatrixEdgeCache } from "./formulacell.matrix";

/** Resolves the complete matrix range without interpreting its formula. @param this - Source document. @param position - Any cell in the matrix. @param result - Caller-owned range written on success. @returns Whether a matrix range exists. */
export function GetMatrixFormulaRange(
  this: ScDocument,
  position: ScAddress,
  result: ScRange,
): boolean {
  const origin = this.GetFormulaCell(position)?.GetMatrixOrigin();
  if (!origin) return false;
  const master = this.GetFormulaCell(origin);
  if (!master) return false;
  let [cols, rows] = master.GetMatColsRows() ?? [0, 0];
  if (cols <= 0 || rows <= 0) {
    master.GetMatrixEdge(CreateMatrixEdgeCache());
    [cols, rows] = master.GetMatColsRows() ?? [0, 0];
  }
  if (cols <= 0 || rows <= 0) return false;
  result.aStart.assign(origin);
  result.aEnd.Set(origin.Col() + cols - 1, origin.Row() + rows - 1, origin.Tab());
  return true;
}
