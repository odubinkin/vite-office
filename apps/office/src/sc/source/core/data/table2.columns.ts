/** @fileoverview Native horizontal strip and whole-column mutations on the actual ScTable owners. */
import { ScMF } from "../../../inc/attrib";
import type { ColumnSet } from "../../../inc/columnset";
import { CRFlags, InsertDeleteFlags, STD_COL_WIDTH } from "../../../inc/global";
import { ATTR_MERGE } from "../../../inc/scitems";
import type { ScTable } from "../../../inc/table";

/** Checks the original column tail and outline capacity before modifying any stores. @param this - Actual worksheet. @param top - First row. @param bottom - Last row. @param count - Number inserted. @returns Whether the sheet can fit the columns. */
export function TestInsertCol(this: ScTable, top: number, bottom: number, count: number): boolean {
  const doc = this.GetDoc(),
    max = doc.MaxCol();
  if (count > max) return false;
  if (top === 0 && bottom === doc.MaxRow()) {
    const last = this.GetOutlineTable()?.GetColArray().GetEntries(0).at(-1);
    if (last && last.end + count > max) return false;
  }
  for (let col = this.GetAllocatedColumnsCount() - 1; col > max - count; --col)
    if (!this.FetchColumn(col)?.TestInsertCol(top, bottom)) return false;
  return true;
}

/** Inserts real column data, applying the original full-height geometry and predecessor formats. @param this - Actual sheet. @param groups - Formula columns requested for regrouping. @param first - First inserted column. @param top - First row. @param bottom - Last row. @param count - Inserted column count. @returns Nothing. */
export function InsertCol(
  this: ScTable,
  groups: ColumnSet,
  first: number,
  top: number,
  bottom: number,
  count: number,
): void {
  const doc = this.GetDoc(),
    whole = top === 0 && bottom === doc.MaxRow();
  const max = doc.MaxCol();
  if (whole) {
    const widths = this["mpColWidth"],
      flags = this["mpColFlags"];
    if (widths && flags) {
      widths.InsertPreservingSize(first, count, STD_COL_WIDTH);
      for (let i = 0; i < Math.min(max - count - first, count); ++i)
        widths.SetValue(first + i, widths.GetValue(first + count + i));
      flags.InsertPreservingSize(first, count, CRFlags.NONE);
    }
    this.GetOutlineTable()?.GetColArray().InsertSpace(first, count);
    const filter = this.getFilterData();
    filter.mpHiddenCols.insertSegment(first, count);
    filter.mpFilteredCols.insertSegment(first, count);
    const breaks = new Set<number>();
    for (const col of this["maColManualBreaks"]) breaks.add(col < first ? col : col + count);
    this["maColManualBreaks"] = breaks;
  }

  this.CreateColumnIfNotExists(
    Math.min(max, Math.max(first, this.GetAllocatedColumnsCount()) + count - 1),
  );
  for (let col = this.GetAllocatedColumnsCount() - count - 1; col >= first; --col) {
    const from = this.FetchColumn(col),
      to = this.FetchColumn(col + count);
    if (from && to) {
      if (whole) from.SwapCol(to);
      else from.MoveTo(top, bottom, to);
    }
  }
  RegroupColumns(this, groups);
  if (first > 0) {
    const previous = this.GetColumnData(first - 1)["pAttrArray"];
    for (let col = first; col < first + count; ++col) {
      const attrs = this.GetColumnData(col)["pAttrArray"];
      previous.CopyArea(top, bottom, 0, attrs);
      attrs.RemoveFlags(top, bottom, ScMF.Hor | ScMF.Ver | ScMF.Auto);
      attrs.ClearItems(top, bottom, [ATTR_MERGE, 0]);
    }
  }
  this["mpCondFormatList"]?.InsertCol(this["nTab"], top, bottom, first, count);
  this.InvalidatePageBreaks();
  this.SetStreamValid(false);
}

/** Deletes the native horizontal strip and shifts the surviving column stores to the left. @param this - Actual sheet. @param groups - Formula regroup requests. @param first - First removed column. @param top - First row. @param bottom - Last row. @param count - Removed column count. @param outline - Optional outline history output. @returns Nothing. */
export function DeleteCol(
  this: ScTable,
  groups: ColumnSet,
  first: number,
  top: number,
  bottom: number,
  count: number,
  outline: [boolean] | null,
): void {
  const whole = top === 0 && bottom === this.GetDoc().MaxRow(),
    next = first + count;
  if (whole) {
    const widths = this["mpColWidth"],
      flags = this["mpColFlags"];
    if (widths && flags) {
      widths.RemovePreservingSize(first, count, STD_COL_WIDTH);
      flags.RemovePreservingSize(first, count, CRFlags.NONE);
    }
    if (this.GetOutlineTable()?.GetColArray().DeleteSpace(first, count) && outline)
      outline[0] = true;
    const filter = this.getFilterData();
    filter.mpHiddenCols.removeSegment(first, next);
    filter.mpFilteredCols.removeSegment(first, next);
    const breaks = new Set<number>();
    for (const col of this["maColManualBreaks"]) {
      if (col < first) breaks.add(col);
      else if (col >= next) breaks.add(col - count);
    }
    this["maColManualBreaks"] = breaks;
  }

  const end = Math.min(next, this.GetAllocatedColumnsCount());
  for (let col = first; col < end; ++col)
    this.FetchColumn(col)?.DeleteArea(top, bottom, InsertDeleteFlags.ALL, false);
  for (let col = next; col < this.GetAllocatedColumnsCount(); ++col) {
    const from = this.FetchColumn(col),
      to = this.FetchColumn(col - count);
    if (from && to) {
      if (whole) from.SwapCol(to);
      else from.MoveTo(top, bottom, to);
    }
  }
  RegroupColumns(this, groups);
  this.InvalidatePageBreaks();
  this.SetStreamValid(false);
}

/** Regroups real columns requested during the document reference phase. @param table - Affected sheet. @param groups - Requested columns. @returns Nothing. */
function RegroupColumns(table: ScTable, groups: ColumnSet): void {
  const columns: number[] = [];
  groups.getColumns(table["nTab"], columns);
  for (const col of columns) table.FetchColumn(col)?.RegroupFormulaCells();
}
