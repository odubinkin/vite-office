/** @fileoverview Original worksheet AutoFill marking and fill-handle double-click behavior. */
import { ScAddress, ScRange } from "../../../inc/address";
import { CellType, FillDir } from "../../../inc/global";
import type { ScViewFunc } from "./viewfunc";

/** Fills a directional extent outside a source block and marks the actual result. @param this - Active worksheet view. @param source - Original selected cells. @param direction - Original fill direction. @param count - Cells to add. @returns Whether the operation filled. */
export function FillAuto(
  this: ScViewFunc,
  source: ScRange,
  direction: FillDir,
  count: number,
): boolean {
  const view = this.GetViewData();
  const range = new ScRange(source);
  range.aStart.SetTab(view.CurrentTabForData());
  range.aEnd.SetTab(view.CurrentTabForData());
  if (!this["shell"].GetDocFunc().FillAuto(range, view.GetMarkData(), direction, count, false))
    return false;
  this.MarkRange(range, false);
  return true;
}

/** Uses the original overwrite and adjacent-column endpoints for a fill-handle double-click. @param view - Native worksheet view. @returns Whether the native fill ran. */
export function FillCrossDblClick(view: ScViewFunc): boolean {
  const data = view.GetViewData();
  const area = new ScRange();
  data.GetSimpleArea(area);
  const doc = data.GetDocument();
  const [left, top, , right, bottom] = area.GetVars();
  const tab = data.GetTabNumber();
  const maxRow = doc.MaxRow();
  if (bottom >= maxRow || doc.IsBlockEmpty(left, top, right, bottom, tab)) return false;

  /** Checks actual document contents wherever the source searches a neighboring column. @param col - Column. @param row - Row. @returns Whether the cell contains data. */
  function hasData(col: number, row: number): boolean {
    return (
      doc.ValidColRow(col, row) &&
      doc.GetCellType(new ScAddress(col, row, tab)) !== CellType.CELLTYPE_NONE
    );
  }
  const below = bottom + 1;
  let overwrite = maxRow;
  for (let col = left; col <= right; col++) {
    if (!hasData(col, below)) {
      overwrite = 0;
      break;
    }
    overwrite = hasData(col, below + 1)
      ? Math.min(overwrite, doc.FindAreaPos(col, below, tab, false, 1))
      : below;
  }
  if (overwrite > bottom) return view.FillAuto(area, FillDir.FILL_TO_BOTTOM, overwrite - bottom);
  if (!doc.IsBlockEmpty(left, below, right, below, tab)) return false;

  let adjacent = left > 0 ? left - 1 : right + 1;
  if ((!hasData(adjacent, top) || !hasData(adjacent, top + 1)) && left > 0) adjacent = right + 1;
  if (!hasData(adjacent, top) || !hasData(adjacent, top + 1)) return false;

  let end = doc.FindAreaPos(adjacent, top, tab, false, 1);
  for (let col = left; col <= right; col++) {
    let next = doc.FindAreaPos(col, below, tab, false, 1);
    if (end === maxRow && next === maxRow && !hasData(col, next)) next++;
    end = Math.min(end, next - 1);
  }
  return end > bottom && view.FillAuto(area, FillDir.FILL_TO_BOTTOM, end - bottom);
}
