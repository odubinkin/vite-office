/** @fileoverview Reconciliation of worksheet matrix outputs after cell changes. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { SfxHintId } from "../../../../svl/inc/hint";
import type { ScDocument } from "../../../inc/document";
import {
  DeleteMatrixReferences,
  HasMatrixBlocker,
  MatrixRange,
} from "../../core/data/documen4.spill";

/** Retries blocked masters then collapses expanded matrices whose members were overwritten. @param doc - Workbook after the edit. @returns Nothing. */
export function ResolveSpilledOutputs(doc: ScDocument): void {
  const state = doc.matrixSpills;
  for (const cell of [...state.spilled]) {
    if (doc.GetFormulaCell(cell.aPos) !== cell) {
      state.Forget(cell);
      continue;
    }
    if (cell.GetErrCode() === FormulaError.Spill) {
      cell.SetDirty();
      cell.Interpret();
    }
    state.ProcessPendingMatrixResizes(doc);
  }

  for (const cell of [...state.expanded]) {
    if (doc.GetFormulaCell(cell.aPos) !== cell) {
      state.Forget(cell);
      continue;
    }
    const size = cell.GetMatColsRows();
    if (!size || (size[0] <= 1 && size[1] <= 1)) {
      state.expanded.delete(cell);
      continue;
    }
    const range = MatrixRange(cell.aPos, size);
    if (!HasMatrixBlocker(doc, range)) continue;
    DeleteMatrixReferences(doc, range);
    cell.MarkAsSpilled();
    cell.SetDirty();
    cell.Interpret();
    doc.BroadcastCells(range, SfxHintId.ScDataChanged);
  }
  state.ProcessPendingMatrixResizes(doc);
}
