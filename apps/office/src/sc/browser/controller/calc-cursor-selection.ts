/** @fileoverview Routes Calc's browser cursor requests to the native selection and motion owners. */
import { KEY_MOD1, KEY_SHIFT } from "../../../vcl/keycodes";
import { GetBlockEnd } from "../../source/ui/view/tabview.cursor";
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

/** Moves by a resolved native page and preserves the cursor's position inside its pane. @param this - Input controller. @param dx - Horizontal cells. @param dy - Vertical cells. @param extend - Explicit block extension. @param lock - Whether to apply the selection lock. @returns Whether the cursor operation was accepted. */
export function NavigatePage(
  this: CalcViewController,
  dx: number,
  dy: number,
  extend: boolean,
  lock: boolean,
): boolean {
  const old: [number, number] = [this.viewData.GetCurX(), this.viewData.GetCurY()];
  if (!this.Navigate(dx, dy, extend, lock)) return false;
  const target: [number, number] = extend
    ? GetBlockEnd.call(this.GetViewShell())
    : [this.viewData.GetCurX(), this.viewData.GetCurY()];
  if (this["gridViewport"].FollowPageCursor(this.viewData, old, target)) this["PublishView"](true);
  return true;
}
