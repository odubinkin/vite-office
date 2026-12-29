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
    CellsAt(data, column, dx < 0 ? -1 : 1, size[0], true) * dx || Math.sign(dx),
    CellsAt(data, row, dy < 0 ? -1 : 1, size[1], false) * dy || Math.sign(dy),
  ];
}

/** Calculates the first or last fully visible row. @param view - Native view. @param bottom - Move to the last fully visible row. @param height - Active grid window height. @returns Absolute cell at the merge origin. */
export function MoveCursorScreen(
  view: ScViewData,
  bottom: boolean,
  height: number,
): [number, number] {
  const part = view.GetActivePart() & 2 ? ScVSplitPos.SC_SPLIT_BOTTOM : ScVSplitPos.SC_SPLIT_TOP;
  const first = view.GetPosY(part);
  const count = bottom ? CellsAt(view, first, 1, height, false) : 0;
  const row = first + Math.max(0, count - 1);
  const column = view.IsRefMode() ? view.GetRefEndX() : view.GetCurX();
  // MoveCursorScreen preserves the physical endpoint for the next arrow.
  // Relative motion would skip the rest of a merge instead of entering it.
  view.SetOldCursor(column, row);
  return view.GetDocument().SkipOverlapped(column, row, view.CurrentTabForData());
}

/** Follow policies used by the native cell shell. */
export type ScFollowMode = "line" | "fix" | "jump" | "jump-end";

/** Resolves one axis of ScTabView::AlignToCursor. @param mode - Command follow policy. @param cellSize - Full destination cell size. @param bottomCorner - Place the file end at the trailing corner. @param view - Native view. @param origin - Previous first index. @param displacement - Pixels clipped from the leading cell before movement. @param old - Active cell before movement. @param target - Cursor or selected block endpoint. @param size - Grid window size. @param horizontal - Align columns. @returns Requested new first index. */
export function GetFollowOrigin(
  view: ScViewData,
  origin: number,
  old: number,
  target: number,
  size: number,
  horizontal: boolean,
  mode: ScFollowMode,
  cellSize: number,
  bottomCorner: boolean,
  displacement: number,
): number {
  // Only the current pane starts partway through a cell. New origins align to cell edges.
  const count = CellsAt(view, origin, 1, size + displacement, horizontal);
  if (target >= origin && target < origin + count) return origin;
  let first = origin,
    visible = count;
  if (mode === "fix") {
    first = Math.max(0, origin + target - old);
    visible = CellsAt(view, first, 1, size, horizontal);
    if (target < first || target >= first + visible) {
      first = Math.max(0, target - Math.floor(visible / 2));
      visible = CellsAt(view, first, 1, size, horizontal);
    }
  } else if (mode === "jump" || mode === "jump-end") {
    const space = Math.max(0, Math.floor((size - cellSize) / (bottomCorner ? 1 : 2)));
    first = Math.max(0, target - CellsAt(view, target, -1, space, horizontal));
    visible = CellsAt(view, first, 1, size, horizontal);
  }
  while (first < target && target >= first + visible) {
    first = target - Math.max(0, visible - 1);
    // AlignToCursor skips hidden indices before measuring the new pane.
    // CellsAt includes them in its count even though they consume no pixels.
    const doc = view.GetDocument();
    const tab = view.CurrentTabForData();
    const last: [number] = [first];
    if (
      horizontal
        ? doc.ColHidden(first, tab, undefined, last)
        : doc.RowHidden(first, tab, undefined, last)
    ) {
      first = Math.min(target, last[0] + 1);
    }
    visible = CellsAt(view, first, 1, size, horizontal);
  }
  return Math.min(first, target);
}
