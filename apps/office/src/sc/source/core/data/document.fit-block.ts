/** @fileoverview Original range geometry and admission for ScDocument cell insertion and block fitting. */
import { ScRange } from "../../../inc/address";
import { HasAttrFlags } from "../../../inc/global";
import { ATTR_MERGE_FLAG } from "../../../inc/scitems";
import type { ScMergeFlagAttr } from "../../../inc/attrib";
import type { ScDocument } from "../../../inc/document";
import type { ScOutlineArray } from "./olinetab";

/** Geometry of the original axis operations in native application order. */
export interface ScFitBlockIntervals {
  readonly insertColumns?: ScRange;
  readonly insertRows?: ScRange;
  readonly deleteRows?: ScRange;
  readonly deleteColumns?: ScRange;
}

/** Computes the two original insertion or deletion rectangles for a common anchor. @param oldRange - Current rectangle. @param newRange - Requested rectangle. @returns Operations in native FitBlock order. */
export function GetInsDelRanges(oldRange: ScRange, newRange: ScRange): ScFitBlockIntervals {
  const [left, top, tab, oldRight, oldBottom] = oldRange.GetVars();
  const [, , , right, bottom] = newRange.GetVars();
  const growsDown = bottom > oldBottom;
  const colBottom = growsDown ? oldBottom : bottom;
  const rowRight = growsDown ? right : oldRight;
  return {
    ...(right > oldRight && {
      insertColumns: new ScRange(oldRight + 1, top, tab, right, colBottom, tab),
    }),
    ...(growsDown && {
      insertRows: new ScRange(left, oldBottom + 1, tab, rowRight, bottom, tab),
    }),
    ...(bottom < oldBottom && {
      deleteRows: new ScRange(left, bottom + 1, tab, rowRight, oldBottom, tab),
    }),
    ...(right < oldRight && {
      deleteColumns: new ScRange(right + 1, top, tab, oldRight, colBottom, tab),
    }),
  };
}

/** Tests the final outermost group as the native outline admission does. @param outline - Outline axis if allocated. @param count - Inserted dimension. @param max - Maximum index. @returns Whether groups fit. */
function TestInsertSpace(outline: ScOutlineArray | undefined, count: number, max: number): boolean {
  const last = outline?.GetEntries(0).at(-1);
  return !last || last.end + count <= max;
}

/** Tests the column tail and vertical overlap in the first row pushed off the sheet. @param doc - Workbook. @param range - Selected positions to insert. @returns Whether the affected tabs fit. */
export function CanInsertRow(doc: ScDocument, range: ScRange): boolean {
  const ordered = new ScRange(range);
  ordered.PutInOrder();
  const [left, top, first, right, bottom, last] = ordered.GetVars();
  const size = bottom - top + 1;
  const firstLost = doc.MaxRow() + 1 - size;
  for (let tab = first; tab <= last && tab < doc.GetTableCount(); tab++) {
    const table = doc.FetchTable(tab);
    if (!table) continue;
    if (
      left === 0 &&
      right === doc.MaxCol() &&
      !TestInsertSpace(table.GetOutlineTable()?.GetRowArray(), size, doc.MaxRow())
    )
      return false;
    const allocated = table.GetAllocatedColumnsCount();
    for (let col = left; col < Math.min(right + 1, allocated); col++) {
      const column = table.FetchColumn(col);
      if (column && !column.IsEmptyData(Math.max(top, firstLost), doc.MaxRow())) return false;
      const flags = table.GetColumnData(col).GetPattern(firstLost)?.GetItem(ATTR_MERGE_FLAG) as
        ScMergeFlagAttr | undefined;
      if (flags?.IsVerOverlapped()) return false;
    }
    if (right >= allocated) {
      const flags = table.GetColumnData(right).GetPattern(firstLost)?.GetItem(ATTR_MERGE_FLAG) as
        ScMergeFlagAttr | undefined;
      if (flags?.IsVerOverlapped()) return false;
    }
  }
  return true;
}

/** Tests the original right edge for contents and horizontal overlaps before insertion. @param doc - Workbook. @param range - Selected positions to insert. @returns Whether the affected tabs fit. */
export function CanInsertCol(doc: ScDocument, range: ScRange): boolean {
  const ordered = new ScRange(range);
  ordered.PutInOrder();
  const [left, top, first, right, bottom, last] = ordered.GetVars();
  const size = right - left + 1;
  if (size > doc.MaxCol()) return false;
  for (let tab = first; tab <= last && tab < doc.GetTableCount(); tab++) {
    const table = doc.FetchTable(tab);
    if (!table) continue;
    if (
      top === 0 &&
      bottom === doc.MaxRow() &&
      !TestInsertSpace(table.GetOutlineTable()?.GetColArray(), size, doc.MaxCol())
    )
      return false;
    for (let col = doc.MaxCol() - size + 1; col < table.GetAllocatedColumnsCount(); col++) {
      const column = table.FetchColumn(col);
      if (!column) continue;
      if (!column.IsEmptyData(top, bottom)) return false;
      for (let row = top; row <= bottom;) {
        const start: [number] = [row];
        const end: [number] = [bottom];
        const pattern = column.GetPatternRange(start, end, row);
        const flags = pattern?.GetItem(ATTR_MERGE_FLAG) as ScMergeFlagAttr | undefined;
        if (flags?.IsHorOverlapped()) return false;
        row = end[0] + 1;
      }
    }
  }
  return true;
}

/** Finds whether exactly part of a merge crosses the native checked block. @param doc - Workbook. @param range - Checked range on one sheet. @returns Whether a merge crosses its edges. */
export function HasPartOfMerged(doc: ScDocument, range: ScRange): boolean {
  if (!doc.HasAttrib(range, HasAttrFlags.Merged | HasAttrFlags.Overlapped)) return false;
  const test = new ScRange(range);
  doc.ExtendMergeRange(test);
  doc.ExtendOverlapped(test);
  return !test.equals(range);
}

/** Checks whether a linked range can be resized without overflowing or cutting a merge. @param this - Workbook. @param oldRange - Existing bounds. @param newRange - Desired bounds. @returns Whether the original FitBlock may proceed. */
export function CanFitBlock(this: ScDocument, oldRange: ScRange, newRange: ScRange): boolean {
  if (oldRange.equals(newRange)) return true;
  const { insertColumns, insertRows, deleteColumns, deleteRows } = GetInsDelRanges(
    oldRange,
    newRange,
  );
  if (insertColumns && !CanInsertCol(this, insertColumns)) return false;
  if (insertRows && !CanInsertRow(this, insertRows)) return false;
  const columns = insertColumns ?? deleteColumns;
  if (columns) {
    columns.aEnd.SetCol(this.MaxCol());
    if (HasPartOfMerged(this, columns)) return false;
  }
  const rows = insertRows ?? deleteRows;
  if (rows) {
    rows.aEnd.SetRow(this.MaxRow());
    if (HasPartOfMerged(this, rows)) return false;
  }
  return true;
}
