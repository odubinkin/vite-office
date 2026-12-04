/** @fileoverview Original range geometry, admission and execution for ScDocument cell insertion and block fitting. */
import { ScRange } from "../../../inc/address";
import { HasAttrFlags, InsertDeleteFlags } from "../../../inc/global";
import type { ScDocument } from "../../../inc/document";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import { TestInsertCol } from "./table2.columns";
import { TestInsertRow } from "./table2.rows";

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

/** Tests the column tail and vertical overlap in the first row pushed off the sheet. @param doc - Workbook. @param range - Selected positions to insert. @returns Whether the affected tabs fit. */
export function CanInsertRow(doc: ScDocument, range: ScRange): boolean {
  const ordered = new ScRange(range);
  ordered.PutInOrder();
  const [left, top, first, right, bottom, last] = ordered.GetVars();
  const size = bottom - top + 1;
  for (let tab = first; tab <= last && tab < doc.GetTableCount(); tab++) {
    const table = doc.FetchTable(tab);
    if (table && !TestInsertRow.call(table, left, right, top, size)) return false;
  }
  return true;
}

/** Tests the original right edge for contents and horizontal overlaps before insertion. @param doc - Workbook. @param range - Selected positions to insert. @returns Whether the affected tabs fit. */
export function CanInsertCol(doc: ScDocument, range: ScRange): boolean {
  const ordered = new ScRange(range);
  ordered.PutInOrder();
  const [left, top, first, right, bottom, last] = ordered.GetVars();
  const size = right - left + 1;
  for (let tab = first; tab <= last && tab < doc.GetTableCount(); tab++) {
    const table = doc.FetchTable(tab);
    if (table && !TestInsertCol.call(table, top, bottom, size)) return false;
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

/** Applies native area growth to global names and allocated formula stores. @param doc - Workbook. @param area - Original reference rectangle. @param x - Added columns. @param y - Added rows. @returns Nothing. */
function UpdateGrow(doc: ScDocument, area: ScRange, x: number, y: number): void {
  doc.GetRangeName()?.UpdateGrow(area, x, y);
  for (let tab = 0; tab < doc.GetTableCount(); ++tab) {
    const table = doc.FetchTable(tab);
    if (!table) break;
    for (let col = 0; col < table.GetAllocatedColumnsCount(); ++col)
      table.FetchColumn(col)?.UpdateGrow(area, x, y);
  }
}

/** Resizes an admitted linked block using the original column and row operation order. @param this - Workbook. @param oldRange - Current bounds. @param newRange - New bounds anchored at the same cell. @param clear - Original default that clears the former data before moving neighbors. @returns Nothing. */
export function FitBlock(
  this: ScDocument,
  oldRange: ScRange,
  newRange: ScRange,
  clear = true,
): void {
  if (clear) {
    const [left, top, first, right, bottom, last] = oldRange.GetVars();
    for (let tab = first; tab <= last; ++tab) {
      const table = this.FetchTable(tab);
      if (!table) continue;
      const autoCalc = new AutoCalcSwitch(this, false);
      try {
        table.DeleteArea(left, top, right, bottom, InsertDeleteFlags.ALL);
      } finally {
        autoCalc.Dispose();
      }
    }
  }
  const { insertColumns, insertRows, deleteRows, deleteColumns } = GetInsDelRanges(
    oldRange,
    newRange,
  );
  if (insertColumns) this.InsertCol(insertColumns);
  if (insertRows) this.InsertRow(insertRows);
  if (deleteRows) this.DeleteRow(deleteRows);
  if (deleteColumns) this.DeleteCol(deleteColumns);
  if (insertColumns || insertRows) {
    const source = new ScRange(oldRange);
    source.aEnd.SetCol(Math.min(oldRange.aEnd.Col(), newRange.aEnd.Col()));
    source.aEnd.SetRow(Math.min(oldRange.aEnd.Row(), newRange.aEnd.Row()));
    UpdateGrow(
      this,
      source,
      insertColumns ? newRange.aEnd.Col() - oldRange.aEnd.Col() : 0,
      insertRows ? newRange.aEnd.Row() - oldRange.aEnd.Row() : 0,
    );
  }
}
