/** @fileoverview Cursor data boundaries and printable endpoints from Calc table1.cxx. */
import { element_type_empty } from "../../../inc/mtvelements";
import { GetLastVisibleAttr, HasVisibleAttrIn, IsVisibleAttrEqual } from "./attarray.visible";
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

/** Reads the source printable column bound for a fixed row span. @param table - Actual sheet. @param first - First printed row. @param last - Last printed row. @returns Last printable column when data or format exists. */
export function GetPrintAreaHor(table: ScTable, first: number, last: number): number | undefined {
  const columns = table["aCol"];
  let end: number | undefined;
  for (const [col, column] of columns.entries())
    if (HasVisibleAttrIn(column["pAttrArray"], first, last)) end = col;
  if (end === table.GetDoc().MaxCol()) {
    --end;
    while (
      end > 0 &&
      IsVisibleAttrEqual(
        (columns[end] as ScColumn)["pAttrArray"],
        (columns[end + 1] as ScColumn)["pAttrArray"],
        last,
        first,
      )
    )
      --end;
  }
  for (const [col, column] of columns.entries())
    if (!column.IsEmptyData(first, last)) end = Math.max(end ?? 0, col);
  return end;
}

/** Reads the source printable row bound for a fixed column span. @param table - Actual sheet. @param first - First printed column. @param last - Last printed column. @param notes - Whether notes count as print contents. @returns Last printable row when data or format exists. */
export function GetPrintAreaVer(
  table: ScTable,
  first: number,
  last: number,
  notes: boolean,
): number | undefined {
  const columns = table["aCol"];
  const maxRow = table.GetDoc().MaxRow();
  let end: number | undefined;
  for (let col = first; col <= last && col < columns.length; col++) {
    const column = columns[col] as ScColumn;
    const data = column.IsEmptyData() ? undefined : column.GetLastDataPos();
    const format = GetLastVisibleAttr(column["pAttrArray"], data ?? 0, maxRow);
    if (data !== undefined) end = Math.max(end ?? 0, data);
    if (format !== undefined) end = Math.max(end ?? 0, format);
    if (notes) {
      const note = column.GetCellNotesMaxRow();
      if (note > (end ?? 0)) end = note;
    }
  }
  return end;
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
    // FindNextVisibleCol clamps a run at the sheet boundary before testing occupancy.
    if (table.ColHidden(next, first, last))
      next = step > 0 ? Math.min(max, last[0] + 1) : Math.max(0, first[0] - 1);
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
      const boundary = step > 0 ? last[0] : first[0];
      if (boundary === limit) {
        // FindNextVisibleRow returns the edge itself. Test it once, without
        // entering the same hidden interval again on the following step.
        if (column.HasDataAt(limit)) return limit;
        break;
      }
      next = boundary + step;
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
