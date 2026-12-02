/** @fileoverview Routes Calc's browser cursor requests to the native selection and motion owners. */
import { KEY_MOD1, KEY_SHIFT } from "../../../vcl/keycodes";
import type { CalcViewController } from "./calc-view-controller";

/** Handles the represented cursor commands. @param this - Controller. @param columns - Relative horizontal move. @param rows - Relative vertical move. @param extend - Physical Shift extension request. @param applyLock - Original cursor request omitted its selection argument. @returns Whether handled. */
export function Navigate(
  this: CalcViewController,
  columns: number,
  rows: number,
  extend: boolean,
  applyLock: boolean,
): boolean {
  const view = this.GetViewShell();
  const locked = applyLock ? view.GetLockedModifiers() : 0;
  if (extend || locked & KEY_SHIFT) {
    if (!this.Commit() || !view.ExpandBlock(columns, rows)) return false;
    this["Changed"]();
    return true;
  }
  const [column, row] = view.GetRelativeCursor(
    this.viewData.GetCurX(),
    this.viewData.GetCurY(),
    columns,
    rows,
  );
  if (!(locked & KEY_MOD1)) return this.Select(column, row, false, true);
  if (!this.Commit() || !view.CanSelectCell(column, row)) return false;
  view.MoveCursorKeepingSelection(column, row);
  this.error = "";
  this.SyncSheetView();
  return true;
}
