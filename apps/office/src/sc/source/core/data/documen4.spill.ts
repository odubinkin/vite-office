/** @fileoverview Calc matrix spill registration and deferred reference-cell resizing. */
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScMatrixMode, type ScFormulaCell } from "../../../inc/formulacell";
import { InsertDeleteFlags } from "../../../inc/global";
import { ScHorizontalCellIterator } from "./dociter";
import { CreateMatrixReferenceCell } from "./documen4.matrix";

/** Dimensions of a matrix result or its declared range. */
type MatrixSize = readonly [columns: number, rows: number];

/** Tracks live masters by cell identity so moved cells keep their current sheet address. */
export class ScMatrixSpillState {
  readonly spilled = new Set<ScFormulaCell>();
  readonly expanded = new Set<ScFormulaCell>();
  private pending = new Map<ScFormulaCell, MatrixSize>();
  private processing = false;

  /** Registers an adopted master with its current, materialized geometry. @param cell - Live cell. @returns Nothing. */
  Track(cell: ScFormulaCell): void {
    if (cell.IsSpilled()) this.spilled.add(cell);
    else {
      const [cols, rows] = cell.GetMatColsRows() ?? [0, 0];
      if (cols > 1 || rows > 1) this.expanded.add(cell);
    }
  }

  /** Removes a replaced or disposed cell from every registration. @param cell - Departing cell. @returns Nothing. */
  Forget(cell: ScFormulaCell): void {
    this.spilled.delete(cell);
    this.expanded.delete(cell);
    this.pending.delete(cell);
  }

  /** Records the last result geometry without touching a live cell-store iterator. @param cell - Calculated master. @param size - Desired dimensions. @returns Nothing. */
  MarkPendingMatrixResize(cell: ScFormulaCell, size: MatrixSize): void {
    this.pending.set(cell, size);
  }

  /** Applies scheduled changes once formula traversal has completed. @param doc - Workbook. @returns Nothing. */
  ProcessPendingMatrixResizes(doc: ScDocument): void {
    if (this.processing || doc.IsInInterpreter() || this.pending.size === 0) return;
    this.processing = true;
    const pending = this.pending;
    this.pending = new Map();
    try {
      for (const [cell, size] of pending)
        if (doc.GetFormulaCell(cell.aPos) === cell) ResizeMatrixFormula(doc, cell, size);
    } finally {
      this.processing = false;
    }
  }
}

/** Builds the matrix area at its actual sheet position. @param origin - Matrix master address. @param size - Matrix dimensions. @returns Area covered by the matrix. */
export function MatrixRange(origin: ScAddress, [cols, rows]: MatrixSize): ScRange {
  const range = new ScRange(origin);
  range.aEnd.IncCol(cols - 1);
  range.aEnd.IncRow(rows - 1);
  return range;
}

/** Finds stored cells inside the declared area that do not belong to its matrix. @param doc - Workbook. @param range - Declared area. @returns Whether a foreign cell occupies the area. */
export function HasMatrixBlocker(doc: ScDocument, range: ScRange): boolean {
  const [left, top, tab, right, bottom] = range.GetVars();
  const iterator = new ScHorizontalCellIterator(doc, tab, left, top, right, bottom);
  const col: [number] = [left];
  const row: [number] = [top];
  let value;
  while ((value = iterator.GetNext(col, row))) {
    if (col[0] === left && row[0] === top) continue;
    const formula = value.getFormula();
    if (
      formula?.GetMatrixFlag() !== ScMatrixMode.Reference ||
      !formula.GetMatrixOrigin()?.equals(range.aStart)
    )
      return true;
  }
  return false;
}

/** Collapses a declared matrix after a write, retaining non-reference blockers. @param doc - Workbook. @param range - Area declared before the write. @returns Nothing. */
export function DeleteMatrixReferences(doc: ScDocument, range: ScRange): void {
  const [left, top, tab, right, bottom] = range.GetVars();
  const table = doc.FetchTable(tab);
  if (!table) return;
  const iterator = new ScHorizontalCellIterator(doc, tab, left, top, right, bottom);
  const col: [number] = [left];
  const row: [number] = [top];
  const references: ScAddress[] = [];
  let value;
  while ((value = iterator.GetNext(col, row)))
    if (value.getFormula()?.GetMatrixFlag() === ScMatrixMode.Reference)
      references.push(new ScAddress(col[0], row[0], tab));
  for (const pos of references)
    table.DeleteArea(pos.Col(), pos.Row(), pos.Col(), pos.Row(), InsertDeleteFlags.ALL);
}

/** Replaces the trailing area and builds reference tokens for newly covered positions. @param doc - Workbook. @param master - Live formula. @param size - Desired geometry. @returns Nothing. */
function ResizeMatrixFormula(
  doc: ScDocument,
  master: ScFormulaCell,
  [cols, rows]: MatrixSize,
): void {
  const old = master.GetMatColsRows();
  if (!old || cols <= 0 || rows <= 0) return;
  const [oldCols, oldRows] = old;
  if (cols === oldCols && rows === oldRows) return;
  const origin = new ScAddress(master.aPos);
  const left = origin.Col();
  const top = origin.Row();
  const tab = origin.Tab();
  const table = doc.FetchTable(tab);
  if (!table || !doc.ValidColRow(left + cols - 1, top + rows - 1)) return;
  master.SetMatColsRows(cols, rows);
  for (let col = 0; col < oldCols; ++col)
    for (let row = 0; row < oldRows; ++row)
      if (col >= cols || row >= rows)
        table.DeleteArea(left + col, top + row, left + col, top + row, InsertDeleteFlags.ALL);
  for (let col = 0; col < cols; ++col)
    for (let row = 0; row < rows; ++row)
      if (col >= oldCols || row >= oldRows) {
        const pos = new ScAddress(left + col, top + row, tab);
        doc.SetFormulaCell(pos, CreateMatrixReferenceCell(doc, origin, pos, doc.GetGrammar()));
      }
  doc.BroadcastCells(
    MatrixRange(origin, [Math.max(oldCols, cols), Math.max(oldRows, rows)]),
    SfxHintId.ScDataChanged,
  );
  if (cols > 1 || rows > 1) doc.matrixSpills.expanded.add(master);
  else doc.matrixSpills.expanded.delete(master);
}
