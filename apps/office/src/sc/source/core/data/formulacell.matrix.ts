/** @fileoverview Calc matrix origin, recovery and boundary geometry. */
import { ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScFormulaCell } from "../../../inc/formulacell";
import { MatrixEdge } from "../../../inc/types";
import { ScMatrixMode } from "./formulacell";

/** Geometry shared while one column scan visits consecutive members of the same matrix. */
export interface MatrixEdgeCache {
  origin: ScAddress;
  columns: number;
  rows: number;
}

/** Creates an independent origin cache for one synchronous worksheet query. @returns Empty cache. */
export function CreateMatrixEdgeCache(): MatrixEdgeCache {
  return { origin: new ScAddress(ScAddress.INITIALIZE_INVALID), columns: 0, rows: 0 };
}

/** Computes original missing dimensions by walking the exposed top and left edges. @param doc - Source document. @param origin - Matrix origin. @param master - Actual array master. @returns Recovered extents. */
function RecoverMatrixSize(
  doc: ScDocument,
  origin: ScAddress,
  master: ScFormulaCell,
): readonly [number, number] {
  let columns = 1;
  let rows = 1;
  const position = new ScAddress(origin);
  position.IncCol();
  while (IsMatrixReferenceTo(doc, position, origin)) {
    columns++;
    position.IncCol();
  }
  position.assign(origin);
  position.IncRow();
  while (IsMatrixReferenceTo(doc, position, origin)) {
    rows++;
    position.IncRow();
  }
  master.SetMatColsRows(columns, rows);
  return [columns, rows];
}

/** Tests a genuine relative matrix reference against the original master. @param doc - Source document. @param candidate - Adjacent cell. @param origin - Expected master. @returns Whether the edge continues. */
function IsMatrixReferenceTo(doc: ScDocument, candidate: ScAddress, origin: ScAddress): boolean {
  if (!doc.ValidColRow(candidate.Col(), candidate.Row())) return false;
  const reference = doc.GetFormulaCell(candidate);
  return (
    reference?.GetMatrixFlag() === ScMatrixMode.Reference &&
    reference.GetMatrixOrigin()?.equals(origin) === true
  );
}

/** Returns the original cell's boundary bitmask and updates the scan's matrix origin. @param doc - Source document. @param position - Cell address. @param cell - Actual formula. @param cache - Current scan origin and extents. @returns Matrix edge flags. */
export function GetMatrixEdge(
  doc: ScDocument,
  position: ScAddress,
  cell: ScFormulaCell,
  cache: MatrixEdgeCache,
): MatrixEdge {
  const origin = cell.GetMatrixOrigin();
  if (!origin) return MatrixEdge.Nothing;
  if (!cache.origin.equals(origin)) {
    cache.origin.assign(origin);
    const master =
      cell.GetMatrixFlag() === ScMatrixMode.Formula ? cell : doc.GetFormulaCell(origin);
    if (master?.GetMatrixFlag() !== ScMatrixMode.Formula) return MatrixEdge.Nothing;
    const size = master.GetMatColsRows();
    const [columns, rows] =
      size && size[0] && size[1] ? size : RecoverMatrixSize(doc, origin, master);
    cache.columns = columns;
    cache.rows = rows;
  }
  const col = position.Col() - origin.Col();
  const row = position.Row() - origin.Row();
  if (col < 0 || row < 0 || col >= cache.columns || row >= cache.rows) return MatrixEdge.Nothing;
  let edges = MatrixEdge.Nothing;
  if (col === 0) edges |= MatrixEdge.Left;
  if (col + 1 === cache.columns) edges |= MatrixEdge.Right;
  if (row === 0) edges |= MatrixEdge.Top;
  if (row + 1 === cache.rows) edges |= MatrixEdge.Bottom;
  return edges || MatrixEdge.Inside;
}
