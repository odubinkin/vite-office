/** @fileoverview Native ScTable row mutation and the original row-insertion admission. */
import type { ScAddress } from "../../../inc/address";
import type { ScMergeFlagAttr } from "../../../inc/attrib";
import type { ColumnSet } from "../../../inc/columnset";
import { CRFlags } from "../../../inc/global";
import { ATTR_MERGE_FLAG } from "../../../inc/scitems";
import type { ScTable } from "../../../inc/table";
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScBulkBroadcast } from "./bcaslot";

/** Tests cell storage and vertical overlap at the bottom edge of the affected columns. @param this - Actual table. @param left - First column. @param right - Last column. @param first - First inserted row. @param count - Number inserted. @returns Whether row storage can fit. */
export function TestInsertRow(
  this: ScTable,
  left: number,
  right: number,
  first: number,
  count: number,
): boolean {
  const doc = this.GetDoc();
  const firstLost = doc.GetMaxRowCount() - count;
  if (left === 0 && right === doc.MaxCol()) {
    const last = this.GetOutlineTable()?.GetRowArray().GetEntries(0).at(-1);
    if (last && last.end + count > doc.MaxRow()) return false;
  }
  const allocated = this.GetAllocatedColumnsCount();
  for (let col = left; col < Math.min(right + 1, allocated); ++col) {
    const column = this.FetchColumn(col);
    if (column && !column.IsEmptyData(Math.max(first, firstLost), doc.MaxRow())) return false;
    const flags = this.GetColumnData(col).GetPattern(firstLost)?.GetItem(ATTR_MERGE_FLAG) as
      ScMergeFlagAttr | undefined;
    if (flags?.IsVerOverlapped()) return false;
  }
  const flags =
    right >= allocated
      ? (this.GetDefaultColumnData().GetPattern(firstLost)?.GetItem(ATTR_MERGE_FLAG) as
          ScMergeFlagAttr | undefined)
      : undefined;
  return !flags?.IsVerOverlapped();
}

/** Inserts real rows in the owned column stores and updates whole-row metadata where applicable. @param this - Actual table. @param left - First column. @param right - Last column. @param first - First inserted row. @param count - Number inserted. @returns Nothing. */
export function InsertRow(
  this: ScTable,
  left: number,
  right: number,
  first: number,
  count: number,
): void {
  if (left === 0 && right === this.GetDoc().MaxCol()) {
    const heights = this["mpRowHeights"],
      flags = this["pRowFlags"];
    if (heights && flags) {
      heights.insertSegment(first, count);
      const inherited = flags.Insert(first, count);
      if (inherited !== CRFlags.NONE && inherited !== CRFlags.ManualSize)
        flags.SetValue(first, first + count - 1, inherited & CRFlags.ManualSize);
    }
    this.GetOutlineTable()?.GetRowArray().InsertSpace(first, count);
    const filter = this.getFilterData();
    filter.mpFilteredRows.insertSegment(first, count);
    filter.mpHiddenRows.insertSegment(first, count);
    const breaks = new Set<number>();
    for (const row of this["maRowManualBreaks"]) breaks.add(row < first ? row : row + count);
    this["maRowManualBreaks"] = breaks;
  }
  for (let col = left; col < Math.min(right + 1, this.GetAllocatedColumnsCount()); ++col)
    this.FetchColumn(col)?.InsertRow(first, count);
  this.GetDefaultColumnData().InsertRow(first, count);
  this["mpCondFormatList"]?.InsertRow(this["nTab"], left, right, first, count);
  this.InvalidatePageBreaks();
  this.SetStreamValid(false);
}

/** Deletes real row slots, then regroups affected formula columns and records their listening positions. @param this - Actual table. @param regroup - Reference update's regroup columns. @param left - First column. @param right - Last column. @param first - First deleted row. @param count - Number deleted. @param undoOutline - Optional outline history flag. @param groups - Optional joined group positions. @returns Nothing. */
export function DeleteRow(
  this: ScTable,
  regroup: ColumnSet,
  left: number,
  right: number,
  first: number,
  count: number,
  undoOutline: [boolean] | null = null,
  groups: ScAddress[] | null = null,
): void {
  const doc = this.GetDoc();
  const next = first + count;
  if (left === 0 && right === doc.MaxCol()) {
    this["pRowFlags"]?.Remove(first, count);
    this["mpRowHeights"]?.removeSegment(first, next);
    if (this.GetOutlineTable()?.GetRowArray().DeleteSpace(first, count) && undoOutline)
      undoOutline[0] = true;
    const filter = this.getFilterData();
    filter.mpFilteredRows.removeSegment(first, next);
    filter.mpHiddenRows.removeSegment(first, next);
    const breaks = new Set<number>();
    for (const row of this["maRowManualBreaks"]) {
      if (row < first) breaks.add(row);
      else if (row >= next) breaks.add(row - count);
    }
    this["maRowManualBreaks"] = breaks;
  }
  const bulk = new ScBulkBroadcast(doc.GetBASM(), SfxHintId.ScDataChanged);
  try {
    for (let col = left; col < Math.min(right + 1, this.GetAllocatedColumnsCount()); ++col)
      this.FetchColumn(col)?.DeleteRow(first, count, groups);
  } finally {
    bulk.Dispose();
  }
  const columns: number[] = [];
  regroup.getColumns(this["nTab"], columns);
  for (const col of columns) this.FetchColumn(col)?.RegroupFormulaCells(groups);
  this.InvalidatePageBreaks();
  this.SetStreamValid(false);
}
