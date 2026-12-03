/** @fileoverview Page movement and fixed following from Calc tabview2.cxx and tabview3.cxx. */
import { CellsAt, type ScGridWindowSize } from "./viewdata.page";
import { ScVSplitPos, type ScViewData } from "./viewdata";
import type { ScTabView } from "./tabview3";
import { GetBlockEnd } from "./tabview.cursor";

/** Calculates cursor-relative page steps from the active sheet window. @param view - Native view. @param dx - Horizontal page count. @param dy - Vertical page count. @param size - Active grid window size. @returns Source relative cursor motion. */
export function GetPageMoveEndPosition(
  view: ScTabView,
  dx: number,
  dy: number,
  size: ScGridWindowSize,
): [number, number] {
  const data = view.GetViewData();
  const [column, row] = data.IsRefMode()
    ? [data.GetRefEndX(), data.GetRefEndY()]
    : GetBlockEnd.call(view);
  return [
    Math.max(1, CellsAt(data, column, dx < 0 ? -1 : 1, size[0], true)) * dx,
    Math.max(1, CellsAt(data, row, dy < 0 ? -1 : 1, size[1], false)) * dy,
  ];
}

/** Calculates the first or last fully visible row. @param view - Native view. @param bottom - Move to the last fully visible row. @param height - Active grid window height. @returns Source relative cursor motion. */
export function MoveCursorScreen(
  view: ScViewData,
  bottom: boolean,
  height: number,
): [number, number] {
  const part = view.GetActivePart() & 2 ? ScVSplitPos.SC_SPLIT_BOTTOM : ScVSplitPos.SC_SPLIT_TOP;
  const first = view.GetPosY(part);
  const count = bottom ? CellsAt(view, first, 1, height, false) : 0;
  const row = first + Math.max(0, count - 1);
  view.SetOldCursor(view.GetCurX(), row);
  return [0, row - view.GetCurY()];
}

/** Computes the origin requested by the source SC_FOLLOW_FIX and line adjustment. @param view - Native view. @param origin - Previous first index. @param old - Active cell before movement. @param target - Cursor or selected block endpoint. @param size - Grid window size. @param horizontal - Align columns. @returns Requested new first index. */
export function GetFixedFollowOrigin(
  view: ScViewData,
  origin: number,
  old: number,
  target: number,
  size: number,
  horizontal: boolean,
): number {
  const count = CellsAt(view, origin, 1, size, horizontal);
  if (target >= origin && target < origin + count) return origin;
  let first = Math.max(0, origin + target - old);
  let visible = CellsAt(view, first, 1, size, horizontal);
  if (target < first || target >= first + visible) {
    first = Math.max(0, target - Math.floor(visible / 2));
    visible = CellsAt(view, first, 1, size, horizontal);
  }
  while (first < target && target >= first + visible) {
    first = target - Math.max(0, visible - 1);
    visible = CellsAt(view, first, 1, size, horizontal);
  }
  return Math.min(first, target);
}
