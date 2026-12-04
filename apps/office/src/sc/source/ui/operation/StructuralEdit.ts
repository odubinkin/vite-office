/** @fileoverview Native whole-row and whole-column commands and their structural axis geometry. */
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { InsCellCmd } from "../../../inc/global";
import type { ScMarkData } from "../../../inc/markdata";

/** Represented source InsertCells and DeleteCells modes. */
export type WholeCellCommand =
  | InsCellCmd.INS_INSROWS_BEFORE
  | InsCellCmd.INS_INSROWS_AFTER
  | InsCellCmd.INS_INSCOLS_BEFORE
  | InsCellCmd.INS_INSCOLS_AFTER
  | "Rows"
  | "Cols";

/** Original bounded insert and delete modes. */
export type ShiftCellCommand =
  InsCellCmd.INS_CELLSDOWN | InsCellCmd.INS_CELLSRIGHT | "CellsUp" | "CellsLeft";

/** Source structural commands shared by the cell view and the undo stack. */
export type StructuralCellCommand = WholeCellCommand | ShiftCellCommand;

/** Identifies a bounded shift in the original structural dialog. @param command - Source cell command. @returns Whether the command shifts a cell strip. */
export function IsShiftCellCommand(command: StructuralCellCommand): command is ShiftCellCommand {
  return (
    command === InsCellCmd.INS_CELLSDOWN ||
    command === InsCellCmd.INS_CELLSRIGHT ||
    command === "CellsUp" ||
    command === "CellsLeft"
  );
}

/** Identifies the horizontal variants of the native command. @param command - Original cell command. @returns Whether columns move. */
export function IsColumnCommand(command: StructuralCellCommand): boolean {
  return (
    command === "Cols" ||
    command === "CellsLeft" ||
    command === InsCellCmd.INS_CELLSRIGHT ||
    command === InsCellCmd.INS_INSCOLS_BEFORE ||
    command === InsCellCmd.INS_INSCOLS_AFTER
  );
}

/** Identifies the original insertion variants. @param command - Source cell command. @returns Whether cells are inserted. */
export function IsInsertCommand(command: StructuralCellCommand): boolean {
  return typeof command === "number";
}

/** Reads the inclusive interval on the structural axis. @param range - Source rectangle. @param columns - Whether columns move. @returns Independent axis bounds. */
export function GetShiftExtent(range: ScRange, columns: boolean): [number, number] {
  return columns ? [range.aStart.Col(), range.aEnd.Col()] : [range.aStart.Row(), range.aEnd.Row()];
}

/** Changes the moved coordinates while retaining the other axis. @param range - Actual range. @param columns - Whether columns move. @param first - First affected position. @param last - Last affected position. @returns Nothing. */
export function SetShiftExtent(
  range: ScRange,
  columns: boolean,
  first: number,
  last: number,
): void {
  if (columns) {
    range.aStart.SetCol(first);
    range.aEnd.SetCol(last);
  } else {
    range.aStart.SetRow(first);
    range.aEnd.SetRow(last);
  }
}

/** Projects an interval to whole rows or columns on one worksheet. @param doc - Actual workbook. @param tab - Sheet. @param columns - Whether columns move. @param first - First affected position. @param last - Last affected position. @returns Whole rows or columns. */
export function WholeCellRange(
  doc: ScDocument,
  tab: number,
  columns: boolean,
  first: number,
  last = first,
): ScRange {
  return columns
    ? new ScRange(first, 0, tab, last, doc.MaxRow(), tab)
    : new ScRange(0, first, tab, doc.MaxCol(), last, tab);
}

/** Applies the document's native axis entry points with the exact sheet selection. @param doc - Workbook. @param range - Structural interval. @param columns - Whether columns move. @param marks - Affected sheets. @param insert - Structural direction. @param refs - Sparse original formula owner. @returns Whether the operation completed. */
export function ShiftWholeCells(
  doc: ScDocument,
  range: ScRange,
  columns: boolean,
  marks: ScMarkData,
  insert: boolean,
  refs?: ScDocument,
): boolean {
  return ShiftCells(doc, range, columns, marks, insert, refs);
}

/** Applies native row or column movement over the exact perpendicular bounds of the shift. @param doc - Actual workbook. @param range - Cell strip. @param columns - Whether columns move. @param marks - Affected sheets. @param insert - Direction. @param refs - Optional native reference snapshot. @returns Whether the operation completed. */
export function ShiftCells(
  doc: ScDocument,
  range: ScRange,
  columns: boolean,
  marks: ScMarkData,
  insert: boolean,
  refs?: ScDocument,
): boolean {
  const [first, last] = GetShiftExtent(range, columns);
  const [crossFirst, crossLast] = GetShiftExtent(range, !columns);
  const count = last - first + 1;
  if (columns) {
    if (insert) return doc.InsertCol(crossFirst, 0, crossLast, 0, first, count, refs, marks);
    doc.DeleteCol(crossFirst, 0, crossLast, 0, first, count, refs, null, marks);
  } else {
    if (insert) return doc.InsertRow(crossFirst, 0, crossLast, 0, first, count, refs, marks);
    doc.DeleteRow(crossFirst, 0, crossLast, 0, first, count, refs, null, marks);
  }
  return true;
}
