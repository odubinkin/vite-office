/** @fileoverview Original column.cxx scans for open matrix edges in selected rows. */
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScColumn } from "../../../inc/column";
import type { ScFormulaCell } from "../../../inc/formulacell";
import type { ScMarkData } from "../../../inc/markdata";
import { formula_block, element_type_formula } from "../../../inc/mtvelements";
import type { ScRangeList } from "../../../inc/rangelst";
import { MatrixEdge } from "../../../inc/types";
import type { base_element_block } from "../../../../external/mdds/include/mdds/multi_type_vector/types";
import { CreateMatrixEdgeCache } from "./formulacell.matrix";
import { ScMatrixMode } from "./formulacell";

const allEdges = MatrixEdge.Top | MatrixEdge.Left | MatrixEdge.Bottom | MatrixEdge.Right;

/** Visits actual matrix formula cells using the native typed block cursor. @param column - Original store owner. @param first - First row. @param last - Last row. @param marked - Uses the source marked scan's row advancement. @returns Borrowed matrix cells. */
function* MatrixCells(
  column: ScColumn,
  first: number,
  last: number,
  marked = false,
): Iterable<ScFormulaCell> {
  const cells = column.GetCellStore();
  const position = cells.position(first);
  const iterator = position.first;
  let offset = position.second;
  let row = first;
  for (; !iterator.equals(cells.end()) && row <= last; iterator.increment(), offset = 0) {
    const node = iterator.get();
    if (node.type !== element_type_formula) {
      row += node.size - offset;
      continue;
    }
    const end = Math.min(node.size, offset + last - row + 1);
    for (let index = offset; index < end; index++) {
      const cell = formula_block.at(node.data as base_element_block, index) as ScFormulaCell;
      if (cell.GetMatrixFlag() !== ScMatrixMode.NONE) yield cell;
    }
    row += marked ? end : end - offset;
  }
}

/** Gets the original column mask using the boundary and open-edge rules. @param this - Actual column. @param first - First row. @param last - Last row. @param mask - Required side. @param noMatrix - Whether only a single-cell matrix is admitted. @returns Boundary flags. */
export function GetBlockMatrixEdges(
  this: ScColumn,
  first: number,
  last: number,
  mask: MatrixEdge,
  noMatrix: boolean,
): MatrixEdge {
  const doc = this.GetDoc();
  if (!doc.ValidRow(first) || !doc.ValidRow(last) || first > last) return MatrixEdge.Nothing;
  const cache = CreateMatrixEdgeCache();
  let open = false;
  let edges = MatrixEdge.Nothing;
  for (const cell of MatrixCells(this, first, last)) {
    edges = cell.GetMatrixEdge(cache);
    if (first === last) return edges;
    if (edges === MatrixEdge.Nothing) continue;
    if (noMatrix && edges !== allEdges) return MatrixEdge.Inside;
    if (edges & MatrixEdge.Top) open = true;
    else if (!open) return edges | MatrixEdge.Open;
    else if (edges & MatrixEdge.Inside) return edges;
    if (
      (mask & MatrixEdge.Right && edges & MatrixEdge.Left && !(edges & MatrixEdge.Right)) ||
      (mask & MatrixEdge.Left && edges & MatrixEdge.Right && !(edges & MatrixEdge.Left))
    )
      return edges;
    if (edges & MatrixEdge.Bottom) open = false;
  }
  return open ? edges | MatrixEdge.Open : edges;
}

/** Checks every source mark interval in this column for an incomplete array. @param this - Actual column. @param marks - Native marks. @param ranges - Mark rectangles. @returns Whether a partial array was found. */
export function HasSelectionMatrixFragment(
  this: ScColumn,
  marks: ScMarkData,
  ranges: ScRangeList,
): boolean {
  if (!marks.IsMultiMarked()) return false;
  const cache = CreateMatrixEdgeCache();
  const checked = new ScAddress(ScAddress.INITIALIZE_INVALID);
  const matrix = new ScRange();
  const tab = this.GetTab();
  const col = this.GetCol();
  let open = false;
  for (const { aStart, aEnd } of ranges) {
    if (tab < aStart.Tab() || tab > aEnd.Tab() || col < aStart.Col() || col > aEnd.Col()) continue;
    for (const cell of MatrixCells(this, aStart.Row(), aEnd.Row(), true)) {
      const edges = cell.GetMatrixEdge(cache);
      if (edges === MatrixEdge.Nothing) continue;
      let found = false;
      if (edges & MatrixEdge.Top) open = true;
      else if (!open) return true;
      else if (edges & MatrixEdge.Inside) found = true;
      if (
        ((edges & MatrixEdge.Left) | MatrixEdge.Right) ^
        ((edges & MatrixEdge.Right) | MatrixEdge.Left)
      )
        found = true;
      if (edges & MatrixEdge.Bottom) open = false;
      if (found && !checked.equals(cache.origin)) {
        checked.assign(cache.origin);
        matrix.aStart.assign(cache.origin);
        matrix.aEnd.Set(
          cache.origin.Col() + cache.columns - 1,
          cache.origin.Row() + cache.rows - 1,
          tab,
        );
        if (!marks.IsAllMarked(matrix)) return true;
      }
    }
  }
  return open;
}
