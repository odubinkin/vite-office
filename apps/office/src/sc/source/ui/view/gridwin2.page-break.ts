/** @fileoverview Native worksheet page boundary hit, drag and release behavior from gridwin2.cxx. */
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange, ScRefFlags } from "../../../inc/address";
import type { ScDocShell } from "../docshell/docsh";
import type { ScPageBreakData } from "../docshell/pagedata";
import type { ScViewFunc } from "./viewfunc";

/** Original SC_PD edge flags and internal break directions. */
export enum ScPageBreakDragMode {
  None = 0,
  Left = 1,
  Right = 2,
  Top = 4,
  Bottom = 8,
  TopLeft = 5,
  TopRight = 6,
  BottomLeft = 9,
  BottomRight = 10,
  ColumnBreak = 16,
  RowBreak = 32,
}

/** Native pointed cell and its physical inline and block extents. */
export interface ScPageBreakPoint {
  readonly column: number;
  readonly row: number;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly rtl?: boolean;
}

/** Original source range and boundary positions recorded on mouse down. */
export interface ScPageBreakHit {
  readonly mode: ScPageBreakDragMode;
  readonly source: Readonly<ScRange>;
  readonly index: number;
  readonly previous: number;
}

/** Original snapped drag rectangle, with a reversed axis for a boundary line. */
export interface ScPageBreakDrag {
  readonly range: ScRange;
  readonly hidden: boolean;
  readonly toEnd: boolean;
  readonly column: number;
  readonly row: number;
}

/** Finds the print-range edge, corner or interior page break under a native grid pointer. @param data - Active preview ranges. @param point - Measured native cell at the pointer. @returns Original drag source when a boundary is hit. */
export function HitPageBreak(
  data: ScPageBreakData,
  point: ScPageBreakPoint,
): ScPageBreakHit | undefined {
  const { column, row, x, y, width, height, rtl } = point;
  // HitPageBreak compares the desktop's mirrored device positions without changing the signs.
  const deviceX = rtl ? -x : x;
  const deviceWidth = rtl ? -width : width;
  const hitColumn = deviceX <= 4 ? column : deviceX >= deviceWidth - 6 ? column + 1 : undefined;
  const hitRow = y <= 2 ? row : y >= height - 4 ? row + 1 : undefined;
  if (hitColumn === undefined && hitRow === undefined) return undefined;
  const mode = ScPageBreakDragMode;
  for (const { range, columns, rows } of data.GetRanges()) {
    const left = range.aStart.Col();
    const right = range.aEnd.Col();
    const top = range.aStart.Row();
    const bottom = range.aEnd.Row();
    const insideX = column >= left && column <= right;
    const insideY = row >= top && row <= bottom;
    const vertical = hitRow === top ? mode.Top : hitRow === bottom + 1 ? mode.Bottom : mode.None;
    const horizontal =
      hitColumn === left ? mode.Left : hitColumn === right + 1 ? mode.Right : mode.None;
    if (horizontal && (vertical || insideY))
      return { mode: horizontal | vertical, source: range, index: 0, previous: 0 };
    if (!horizontal && vertical && insideX)
      return { mode: vertical, source: range, index: 0, previous: 0 };
    if (hitRow !== undefined && insideX) {
      const index = rows.indexOf(hitRow - 1);
      if (index >= 0 && index + 1 < rows.length)
        return {
          mode: mode.RowBreak,
          source: range,
          index: hitRow,
          previous: index ? (rows[index - 1] as number) + 1 : top,
        };
    }
    if (hitColumn !== undefined && insideY) {
      const index = columns.indexOf(hitColumn - 1);
      if (index >= 0 && index + 1 < columns.length)
        return {
          mode: mode.ColumnBreak,
          source: range,
          index: hitColumn,
          previous: index ? (columns[index - 1] as number) + 1 : left,
        };
    }
  }
  return undefined;
}

/** Snaps the source drag position between cells and computes the original hidden and last-boundary states. @param hit - Frozen native mouse-down data. @param point - Current pointer relative to the active cell. @returns Drag rectangle and snapped document indices. */
export function PagebreakMove(hit: ScPageBreakHit, point: ScPageBreakPoint): ScPageBreakDrag {
  const column = point.column + Number(point.x > Math.trunc(point.width / 2));
  const row = point.row + Number(point.y > Math.trunc(point.height / 2));
  const range = new ScRange(hit.source);
  const mode = ScPageBreakDragMode;
  if (hit.mode === mode.ColumnBreak || hit.mode === mode.RowBreak) {
    const columns = hit.mode === mode.ColumnBreak;
    const position = columns ? column : row;
    const first = columns ? range.aStart.Col() : range.aStart.Row();
    const last = (columns ? range.aEnd.Col() : range.aEnd.Row()) + 1;
    const hidden = position <= first || position > last;
    if (!hidden) {
      if (columns) {
        range.aStart.SetCol(position);
        range.aEnd.SetCol(position - 1);
      } else {
        range.aStart.SetRow(position);
        range.aEnd.SetRow(position - 1);
      }
    }
    return { range, hidden, toEnd: position === last, column, row };
  }
  if (hit.mode & mode.Left) range.aStart.SetCol(column);
  if (hit.mode & mode.Top) range.aStart.SetRow(row);
  if (hit.mode & mode.Right) range.aEnd.SetCol(column - 1);
  if (hit.mode & mode.Bottom) range.aEnd.SetRow(row - 1);
  const hidden = range.aStart.Col() > range.aEnd.Col() || range.aStart.Row() > range.aEnd.Row();
  return { range, hidden, toEnd: false, column, row };
}

/** Compares the original source and current print range cell bounds. @param left - First range. @param right - Second range. @returns Whether the ranges point to identical endpoints. */
function sameRange(left: Readonly<ScRange>, right: Readonly<ScRange>): boolean {
  return left.aStart.equals(right.aStart) && left.aEnd.equals(right.aEnd);
}

/** Applies the original print area drag through the worksheet's existing print range transaction. @param view - Native view. @param hit - Original source print range. @param drag - Snapped target rectangle. @returns Whether a real release was processed. */
function resizePrintRange(view: ScViewFunc, hit: ScPageBreakHit, drag: ScPageBreakDrag): boolean {
  if (!drag.hidden && sameRange(drag.range, hit.source)) return false;
  const data = view.GetViewData();
  const document = data.GetDocument();
  const table = document.FetchTable(data.CurrentTabForData());
  if (!table) return false;
  const ranges: string[] = [];
  /** Formats one actual original print range using the native unqualified A1 flags. @param range - Original or replacement range. @returns Nothing. */
  function append(range: Readonly<ScRange>): void {
    const formatted = range.Format(document, ScRefFlags.VALID);
    try {
      const value = text(formatted);
      if (value) ranges.push(value);
    } finally {
      formatted.dispose();
    }
  }
  if (table.GetPrintRangeCount()) {
    for (let index = 0; index < table.GetPrintRangeCount(); index++) {
      const current = table.GetPrintRange(index);
      if (!current) continue;
      if (!sameRange(current, hit.source)) append(current);
      else if (!drag.hidden) append(drag.range);
    }
  } else if (!drag.hidden) append(drag.range);
  view.SetPrintRanges(table.IsPrintEntireSheet(), ranges.join(";"), undefined, undefined, false);
  return true;
}

/** Commits the original release action including one compound history for a moving boundary. @param view - Active source view. @param shell - Workbook shell and undo owner. @param hit - Original pressed edge or internal break. @param drag - Last snapped target. @returns Whether a drop was processed. */
export function CommitPageBreakDrag(
  view: ScViewFunc,
  shell: ScDocShell,
  hit: ScPageBreakHit,
  drag: ScPageBreakDrag,
): boolean {
  const mode = ScPageBreakDragMode;
  const columns = hit.mode === mode.ColumnBreak;
  if (!columns && hit.mode !== mode.RowBreak) return resizePrintRange(view, hit, drag);
  const position = columns ? drag.column : drag.row;
  if (position === hit.index) return false;

  const tab = view.GetViewData().CurrentTabForData();
  const table = shell.GetDocument().FetchTable(tab);
  if (!table) return false;
  const history = shell.GetUndoManager();
  const growing = !drag.hidden && position > hit.index;
  let scaled = false;
  /** Builds a source break command address on the moving axis. @param index - Original or new break position. @returns Source action address. */
  function address(index: number): ScAddress {
    return new ScAddress(columns ? index : drag.column, columns ? drag.row : index, tab);
  }
  /** Checks whether a previous source boundary has an actual manual flag. @param index - Boundary index. @returns Whether manual. */
  function manual(index: number): boolean {
    return columns
      ? table?.HasColManualBreak(index) === true
      : table?.HasRowManualBreak(index) === true;
  }

  const record = history.GetMaxUndoActionCount() > 0;
  if (record) history.EnterListAction("Move Page Break", "Move Page Break");
  try {
    if (manual(hit.index)) view.DeletePageBreak(columns, true, address(hit.index), false);
    if (!drag.hidden && !drag.toEnd) view.InsertPageBreak(columns, true, address(position), false);
    if (growing) {
      const first = columns ? hit.source.aStart.Col() : hit.source.aStart.Row();
      if (hit.previous > first && !manual(hit.previous))
        view.InsertPageBreak(columns, true, address(hit.previous), false);
      const area = columns
        ? new ScRange(hit.previous, 0, tab, position - 1, 0, tab)
        : new ScRange(0, hit.previous, tab, 0, position - 1, tab);
      scaled = shell.AdjustPrintZoom(area);
    }
  } finally {
    if (record) history.LeaveListAction();
  }
  if (!scaled) shell.SetDocumentModified();
  return true;
}
