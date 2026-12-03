/** @fileoverview Detects fragmented Calc arrays on block and marked selection boundaries. */
import type { ScTable } from "../../../inc/table";
import type { ScMarkData } from "../../../inc/markdata";
import { MatrixEdge } from "../../../inc/types";

/** Applies the source side, open edge and one-row rules before granting edits. @param this - Worksheet. @param col1 - First column. @param row1 - First row. @param col2 - Last column. @param row2 - Last row. @param noMatrix - Whether only a single-cell matrix is allowed. @returns Whether an incomplete matrix was found. */
export function HasBlockMatrixFragment(
  this: ScTable,
  col1: number,
  row1: number,
  col2: number,
  row2: number,
  noMatrix = false,
): boolean {
  if (!this.IsColValid(col1)) return false;
  const last = this.ClampToAllocatedColumns(col2);
  if (col1 > last) return false;
  const sides = MatrixEdge.Left | MatrixEdge.Right;
  if (col1 === last) {
    if (HasOpenEdge(this, col1, row1, row2, sides, noMatrix)) return true;
  } else if (
    HasOpenEdge(this, col1, row1, row2, MatrixEdge.Left, noMatrix) ||
    HasOpenEdge(this, last, row1, row2, MatrixEdge.Right, noMatrix)
  )
    return true;

  const horizontal = MatrixEdge.Top | MatrixEdge.Bottom;
  if (noMatrix) {
    for (let col = col1; col <= last; col++) {
      const edges = this.FetchColumn(col)?.GetBlockMatrixEdges(
        row1,
        row2,
        MatrixEdge.Nothing,
        true,
      );
      if (edges && edges !== (sides | horizontal)) return true;
    }
    return false;
  }
  if (row1 === row2) return HasOpenRow(this, col1, last, row1, horizontal);
  return (
    HasOpenRow(this, col1, last, row1, MatrixEdge.Top) ||
    HasOpenRow(this, col1, last, row2, MatrixEdge.Bottom)
  );
}

/** Tests one outer column for missing or open matrix edges. @param sheet - Worksheet. @param column - Outer column. @param first - Top row. @param last - Bottom row. @param mask - Expected side flags. @param noMatrix - Whether only a single-cell matrix is allowed. @returns Whether the edge is broken. */
function HasOpenEdge(
  sheet: ScTable,
  column: number,
  first: number,
  last: number,
  mask: MatrixEdge,
  noMatrix: boolean,
): boolean {
  const edges = sheet.FetchColumn(column)?.GetBlockMatrixEdges(first, last, mask, noMatrix);
  return !!edges && ((edges & mask) !== mask || !!(edges & (MatrixEdge.Inside | MatrixEdge.Open)));
}

/** Scans one horizontal boundary in native left-to-right order. @param sheet - Worksheet. @param first - First column. @param last - Last column. @param row - Outer row. @param mask - Expected vertical flags. @returns Whether the edge is broken. */
function HasOpenRow(
  sheet: ScTable,
  first: number,
  last: number,
  row: number,
  mask: MatrixEdge,
): boolean {
  let open = false;
  for (let col = first; col <= last; col++) {
    const edges = sheet.FetchColumn(col)?.GetBlockMatrixEdges(row, row, mask, false);
    if (!edges) continue;
    if ((edges & mask) !== mask) return true;
    if (edges & MatrixEdge.Left) open = true;
    else if (!open) return true;
    if (edges & MatrixEdge.Right) open = false;
  }
  return open;
}

/** Traverses native marked column spans and tests each against all marks. @param sheet - Source worksheet. @param marks - Native selection. @returns Whether an incomplete matrix was found. */
export function HasSelectionMatrixFragment(sheet: ScTable, marks: ScMarkData): boolean {
  const ranges = marks.GetMarkedRanges();
  for (const span of marks.GetMarkedColSpans())
    for (let col = span.mnStart; col <= sheet.ClampToAllocatedColumns(span.mnEnd); col++)
      if (sheet.FetchColumn(col)?.HasSelectionMatrixFragment(marks, ranges)) return true;
  return false;
}
