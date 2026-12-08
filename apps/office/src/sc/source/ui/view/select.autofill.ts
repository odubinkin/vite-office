/** @fileoverview Native selection-engine targeting for the worksheet fill handle. */
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScTable } from "../../../inc/table";
import { IsFillModeCopy } from "../../../inc/global";
import { ScFillMode, ScRefType, type ScViewData } from "./viewdata";

/** Finds the original visible previous cell at the leading half of a pointed cell. @param table - Current worksheet. @param index - Pointed coordinate. @param columns - Whether the index is a column. @returns Previous visible index, allowing a negative coordinate. */
export function PreviousFillCell(table: ScTable, index: number, columns: boolean): number {
  const first: [number] = [0];
  index--;
  while (index >= 0 && (columns ? table.ColHidden(index, first) : table.RowHidden(index, first)))
    index = first[0] - 1;
  return index;
}

/** Sets the original fill reference start and endpoint before painting. @param view - Native worksheet state. @param startColumn - Reference start column. @param startRow - Reference start row. @param endColumn - Reference end column. @param endRow - Reference end row. @returns Current preview range. */
function setReference(
  view: ScViewData,
  startColumn: number,
  startRow: number,
  endColumn: number,
  endRow: number,
): ScRange {
  const tab = view.CurrentTabForData();
  const shell = view.GetViewShell();
  if (shell) {
    if (
      !view.IsRefMode() ||
      view.GetRefStartX() !== startColumn ||
      view.GetRefStartY() !== startRow
    ) {
      shell.DoneRefMode(false);
      shell.InitRefMode(startColumn, startRow, tab, ScRefType.SC_REFTYPE_FILL);
    }
    shell.UpdateRef(endColumn, endRow, tab);
  } else {
    view.SetRefMode(true, ScRefType.SC_REFTYPE_FILL);
    view.SetRefStart(startColumn, startRow, tab);
    view.SetRefEnd(endColumn, endRow, tab);
  }
  return new ScRange(
    new ScAddress(startColumn, startRow, tab),
    new ScAddress(view.GetRefEndX(), view.GetRefEndY(), tab),
  );
}

/** Updates forward, backward, shrink or matrix drag state as the native selection engine. @param view - Actual worksheet view. @param source - Captured source block. @param column - Snapped column, possibly before the sheet start. @param row - Snapped row, possibly before the sheet start. @returns Source reference preview if permitted. */
export function UpdateFillTarget(
  view: ScViewData,
  source: ScRange,
  column: number,
  row: number,
): ScRange | undefined {
  const [left, top, tab, right, bottom] = source.GetVars();
  const document = view.GetDocument();
  const owner = document.FetchTable(tab);
  if (!owner) return undefined;
  const table = owner;
  if (document.IsTabProtected(tab) && !view.GetViewShell()?.CanSelectCell(column, row, tab))
    return undefined;
  const mode = view.GetFillMode();
  if (mode === ScFillMode.MATRIX && !IsFillModeCopy()) {
    view.SetDelMark(undefined);
    return setReference(view, left, top, Math.max(left, column), Math.max(top, row));
  }

  /** Measures native twip width with hidden columns contributing zero. @param first - First column. @param last - Last column. @returns Total width. */
  function width(first: number, last: number): number {
    let sum = 0;
    for (let index = first; index <= last; index++) sum += table.GetColWidth(index);
    return sum;
  }
  if (
    column + 1 >= left &&
    column <= right &&
    row + 1 >= top &&
    row <= bottom &&
    (column !== right || row !== bottom)
  ) {
    const dx = width(column + 1, right);
    const dy = table.GetRowHeight(row + 1, bottom);
    view.SetDelMark(
      new ScRange(
        dx > dy ? Math.max(left, column + 1) : left,
        dx > dy ? top : Math.max(top, row + 1),
        tab,
        right,
        bottom,
        tab,
      ),
    );
    return setReference(view, left, top, right, bottom);
  }

  view.SetDelMark(undefined);
  if (column < left) {
    const last: [number] = [0];
    column++;
    while (column < left && table.ColHidden(column, undefined, last))
      column = Math.min(left, last[0] + 1);
  }
  if (row < top) {
    const last: [number] = [0];
    row++;
    while (row < top && table.RowHidden(row, undefined, last)) row = Math.min(top, last[0] + 1);
  }
  const dx = column < left ? width(column, left - 1) : width(right + 1, column);
  const dy =
    row < top
      ? table.GetRowHeight(row, top - 1)
      : row > bottom
        ? table.GetRowHeight(bottom + 1, row)
        : 0;
  if (dx > dy) row = bottom;
  else column = right;

  return setReference(view, column < left ? right : left, row < top ? bottom : top, column, row);
}
