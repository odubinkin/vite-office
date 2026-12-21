/** @fileoverview Native tabview2.cxx and tabview3.cxx cursor endpoints for the represented cell view. */
import { SheetSplitMode } from "../../core/data/document.sheet-visibility";
import type { ScTabView } from "./tabview3";

/** Reads the moving end of a block or the cursor when no block is active. @param this - View. @returns Column and row. */
export function GetBlockEnd(this: ScTabView): [number, number] {
  const data = this.GetViewData();
  return this.IsBlockMode()
    ? [this["nBlockEndX"], this["nBlockEndY"]]
    : [data.GetCurX(), data.GetCurY()];
}

/** Resolves row and document endpoint motion from the current selection or cursor. @param this - View. @param dx - Horizontal direction. @param dy - Vertical direction. @param extend - Whether to extend the active block. @returns Cursor or block motion. */
export function MoveCursorEnd(
  this: ScTabView,
  dx: number,
  dy: number,
  extend: boolean,
): [number, number] {
  const view = this.GetViewData();
  const layout = view.GetPaneLayout();
  const usedCol: [number] = [0],
    usedRow: [number] = [0];
  if (dx > 0 || dy > 0) view.GetDocument().GetPrintArea(view.CurrentTabForData(), usedCol, usedRow);
  const cursor = view.IsRefMode()
    ? ([view.GetRefEndX(), view.GetRefEndY()] as const)
    : ([view.GetCurX(), view.GetCurY()] as const);
  const [col, row] = extend && !view.IsRefMode() ? GetBlockEnd.call(this) : cursor;
  const x = dx < 0 && layout?.horizontalMode === SheetSplitMode.FIX ? layout.horizontalPosition : 0;
  const y = dy < 0 && layout?.verticalMode === SheetSplitMode.FIX ? layout.verticalPosition : 0;
  view.ResetOldCursor();
  return [
    (dx ? (dx > 0 ? usedCol[0] : x) : cursor[0]) - col,
    (dy ? (dy > 0 ? usedRow[0] : y) : cursor[1]) - row,
  ];
}

/** Resolves data movement using the live block end and the native configured orthogonal coordinate. @param this - View. @param dx - Horizontal jump count. @param dy - Vertical jump count. @param legacy - Position data jumps with the selection. @returns Cursor or block motion. */
export function GetAreaMoveEndPosition(
  this: ScTabView,
  dx: number,
  dy: number,
  legacy = false,
): [number, number] {
  const view = this.GetViewData();
  const doc = view.GetDocument();
  const tab = view.CurrentTabForData();
  const ref = view.IsRefMode();
  const [col, row] = ref ? [view.GetRefEndX(), view.GetRefEndY()] : GetBlockEnd.call(this);
  const virtualCol = legacy ? col : ref ? view.GetRefStartX() : view.GetCurX();
  const virtualRow = legacy ? row : ref ? view.GetRefStartY() : view.GetCurY();
  const horizontal = dx !== 0;
  const count = horizontal ? dx : dy;
  const step = count < 0 ? -1 : 1;
  let endpoint = horizontal ? col : row;
  for (let i = 0; i < Math.abs(count); ++i) {
    const next = horizontal
      ? doc.FindAreaPos(endpoint, virtualRow, tab, true, step)
      : doc.FindAreaPos(virtualCol, endpoint, tab, false, step);
    if (next === endpoint) break;
    endpoint = next;
  }
  return horizontal ? [endpoint - col, 0] : [0, endpoint - row];
}
