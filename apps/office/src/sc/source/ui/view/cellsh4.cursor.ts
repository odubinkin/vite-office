/** @fileoverview Consumed ExecutePage and ExecuteCursor boundary cases from cellsh4.cxx. */
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SfxInt16Item } from "../../../../svl/source/items/intitem";
import type { SfxRequest } from "../../../../sfx2/source/control/request";
import { KEY_SHIFT } from "../../../../vcl/keycodes";
import type { ScTabViewShell } from "./tabvwsh4";
import { GetAreaMoveEndPosition, MoveCursorEnd } from "./tabview.cursor";

/** Input and view operations used by the native cell shell. */
export interface CalcCursorCommandTarget {
  Commit(): boolean;
  GetViewShell(): ScTabViewShell;
  Navigate(columns: number, rows: number, extend?: boolean, applyLock?: boolean): boolean;
}

/** Direction and operation shared by a cursor command and its selected variant. */
export type CalcCursorMotion = Readonly<{ dx: number; dy: number; area?: boolean }>;

/** Executes a source cursor command, respecting explicit typed arguments and locked selection. @param target - Input and view owner. @param motion - Native command direction. @param selected - Selected slot variant. @param request - Current Sfx request. @returns Whether the cursor operation was accepted. */
export function ExecuteCursorBoundary(
  target: CalcCursorCommandTarget,
  motion: CalcCursorMotion,
  selected: boolean,
  request: SfxRequest,
): boolean {
  const args = request.GetArgs();
  const selection = args.find(
    /** Finds FN_PARAM_2. @param item - Native argument. @returns Match. */ (item) =>
      item.Which() === 21161,
  );
  const repeat = args.find(
    /** Finds FN_PARAM_1. @param item - Native argument. @returns Match. */ (item) =>
      item.Which() === 21160,
  );
  const lock = !selected && args.length === 0;
  if (!target.Commit()) return false;
  const view = target.GetViewShell();
  const data = view.GetViewData();
  const extend =
    selected ||
    (selection instanceof SfxBoolItem && selection.GetValue()) ||
    (lock && !!(view.GetLockedModifiers() & KEY_SHIFT));
  const count = repeat instanceof SfxInt16Item ? repeat.GetValue() : 1;
  const rtl = data.GetDocument().IsLayoutRTL(data.CurrentTabForData());
  const delta = motion.area
    ? GetAreaMoveEndPosition.call(view, motion.dx * count * (rtl ? -1 : 1), motion.dy * count)
    : MoveCursorEnd.call(view, motion.dx, motion.dy, extend);
  const accepted = target.Navigate(...delta, extend, lock);
  if (!motion.area) request.AppendItem(new SfxBoolItem(21161, extend));
  request.Done();
  return accepted;
}
