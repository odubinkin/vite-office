/** @fileoverview Cursor data boundaries and printable endpoints from Calc table1.cxx. */
import { element_type_empty } from "../../../inc/mtvelements";
import { GetLastVisibleAttr, IsVisibleAttrEqual } from "./attarray.visible";
import type { ScColumn } from "./column";
import type { ScTable } from "./table";

/** Native printable endpoint for represented cell contents, notes and visible formatting. @param this - Sheet. @param col - Last printable column output. @param row - Last printable row output. @param includeNotes - Print notes. @returns Whether anything is printable. */
export function GetPrintArea(
  this: ScTable,
  col: [number],
  row: [number],
  includeNotes = true,
): boolean {
  const doc = this.GetDoc();
  const columns = this["aCol"];
  const visibleEnds = new Map<number, number>();
  let dataEnd = 0;
  let endRow = 0;
  let found = false;
  for (const [index, column] of columns.entries()) {
    if (this.ColHidden(index)) continue;
    const contentEnd = column.GetLastDataPos();
    const noteEnd = includeNotes ? column.GetCellNotesMaxRow() : -1;
    if (!column.IsEmptyData() || noteEnd >= 0) {
      dataEnd = index;
      found = true;
    }
    endRow = Math.max(endRow, contentEnd, noteEnd);
    const attrEnd = GetLastVisibleAttr(column["pAttrArray"], contentEnd, doc.MaxRow());
    if (attrEnd !== undefined) {
      visibleEnds.set(index, attrEnd);
      endRow = Math.max(endRow, attrEnd);
    }
  }
  let endCol = dataEnd;
  for (const index of visibleEnds.keys()) endCol = index;
  const last = columns.length - 1;
  if (endCol === doc.MaxCol()) {
    --endCol;
    while (endCol > 0 && equalColumns(columns, endCol, endCol + 1, doc.MaxRow())) --endCol;
  }
  endCol = Math.max(dataEnd, endCol);
  for (let start = dataEnd + 1; endCol > dataEnd && start < last;) {
    let end = start;
    while (end < last && equalColumns(columns, start, end + 1, doc.MaxRow())) ++end;
    if (end + 1 - start >= 30) {
      endCol = start - 1;
      while (endCol > dataEnd && !visibleEnds.has(endCol)) --endCol;
      break;
    }
    start = end + 1;
  }
  col[0] = endCol;
  row[0] = endRow;
  return found || visibleEnds.size > 0;
}

/** Compares visible format runs in two allocated columns. @param columns - Native allocated columns. @param first - First column. @param second - Second column. @param maxRow - Sheet end. @returns Whether visually equal. */
function equalColumns(
  columns: readonly ScColumn[],
  first: number,
  second: number,
  maxRow: number,
): boolean {
  return IsVisibleAttrEqual(
    (columns[first] as ScColumn)["pAttrArray"],
    (columns[second] as ScColumn)["pAttrArray"],
    maxRow,
  );
}

/** Native FindAreaPos dispatch. @param this - Sheet. @param col - Column to scan from. @param row - Row to scan from. @param horizontal - Scan columns. @param step - Direction. @returns Endpoint on the moving axis. */
export function FindAreaPos(
  this: ScTable,
  col: number,
  row: number,
  horizontal: boolean,
  step: 1 | -1,
): number {
  return horizontal ? findColumn(this, col, row, step) : findRow(this, col, row, step);
}

/** Finds the adjoining visible run endpoint or the next nonempty visible column. @param table - Sheet. @param col - Start column. @param row - Occupancy row. @param step - Direction. @returns Endpoint. */
function findColumn(table: ScTable, col: number, row: number, step: 1 | -1): number {
  const max = table.GetDoc().MaxCol();
  const limit = step > 0 ? max : 0;
  if (col === limit) return limit;
  const allocated = table.GetAllocatedColumnsCount();
  const first: [number] = [0],
    last: [number] = [0];
  let next = col + step;
  if (step < 0) next = Math.min(next, allocated - 1);
  let contiguous = table.FetchColumn(col)?.HasDataAt(row) ?? false;
  let end = col;
  while (next >= 0 && next < allocated && next <= max) {
    if (table.ColHidden(next, first, last)) next = (step > 0 ? last[0] : first[0]) + step;
    if (next < 0 || next >= allocated || next > max) break;
    const occupied = table.FetchColumn(next)?.HasDataAt(row);
    if (occupied) {
      if (!contiguous) return next;
      end = next;
    } else {
      if (end !== col) return end;
      contiguous = false;
    }
    next += step;
  }
  return end === col ? limit : end;
}

/** Native column2.cxx area scan using typed storage spans and row visibility segments. @param table - Sheet. @param col - Occupancy column. @param row - Start row. @param step - Direction. @returns Endpoint. */
function findRow(table: ScTable, col: number, row: number, step: 1 | -1): number {
  const max = table.GetDoc().MaxRow();
  const limit = step > 0 ? max : 0;
  const column = table.FetchColumn(col);
  if (!column || row === limit) return limit;
  const store = column.GetCellStore();
  const first: [number] = [0],
    last: [number] = [max];
  let contiguous = column.HasDataAt(row);
  let end = row;
  for (let next = row + step; next >= 0 && next <= max;) {
    if (table.RowHidden(next, first, last)) {
      next = (step > 0 ? last[0] : first[0]) + step;
      continue;
    }
    const position = store.cposition(next);
    const block = position.first.get();
    const blockStart = next - position.second;
    const blockEnd = blockStart + block.size - 1;
    if (block.type !== element_type_empty) {
      if (!contiguous) return next;
      end = step > 0 ? Math.min(blockEnd, last[0]) : Math.max(blockStart, first[0]);
      next = end + step;
    } else {
      if (end !== row) return end;
      contiguous = false;
      next = (step > 0 ? blockEnd : blockStart) + step;
    }
  }
  return end === row ? limit : end;
}
