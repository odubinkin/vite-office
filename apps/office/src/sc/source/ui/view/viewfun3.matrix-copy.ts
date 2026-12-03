/** @fileoverview Source matrix overlap classification for clipboard transfers. */
import { ScRange } from "../../../inc/address";
import { ScClipParam } from "../../../inc/clipparam";
import { ScHorizontalCellIterator } from "../../../inc/dociter";
import type { ScDocument } from "../../../inc/document";
import type { ScMarkData } from "../../../inc/markdata";
import { ScRangeList } from "../../../inc/rangelst";

/** Finds actual matrix ranges touched by stored cells in the given rectangle. @param doc - Workbook. @param range - Single-sheet rectangle. @returns Unique complete matrix ranges. */
export function FindOverlappingMatrices(doc: ScDocument, range: ScRange): ScRangeList {
  const [left, top, tab, right, bottom] = range.GetVars();
  const iterator = new ScHorizontalCellIterator(doc, tab, left, top, right, bottom);
  const col: [number] = [left];
  const row: [number] = [top];
  const matrices = new ScRangeList();
  let cell;
  while ((cell = iterator.GetNext(col, row))) {
    const formula = cell.getFormula();
    if (!formula || matrices.Find(formula.aPos)) continue;
    const matrix = new ScRange();
    if (doc.GetMatrixFormulaRange(formula.aPos, matrix)) matrices.push_back(matrix);
  }
  return matrices;
}

/** Prepares the copy range and records the selection and every partial matrix. @param doc - Source workbook. @param range - Original active-sheet rectangle. @param marks - Selected sheets. @param cut - Cut mode. @returns Native clipboard parameters. */
export function CreateMatrixCopyParam(
  doc: ScDocument,
  range: ScRange,
  marks: ScMarkData,
  cut: boolean,
): ScClipParam {
  const [left, top, , right, bottom] = range.GetVars();
  const parameter = new ScClipParam(range, cut);
  for (const tab of marks) {
    if (tab >= doc.GetTableCount()) break;
    if (!doc.FetchTable(tab)?.HasBlockMatrixFragment(left, top, right, bottom)) continue;
    parameter.maOriginalRange.assign(range);
    for (const matrix of FindOverlappingMatrices(doc, range)) {
      if (range.Contains(matrix)) continue;
      if (range.Contains(matrix.aStart)) {
        parameter.maOriginMatrixRanges.push_back(matrix);
        parameter.maRanges.front().ExtendTo(matrix);
      } else parameter.maMatrixRanges.push_back(matrix);
    }
    break;
  }
  return parameter;
}

/** Restores the user range and narrows a single non-origin overlap when the difference is one rectangle. @param parameter - Captured clipboard parameters. @returns Nothing. */
export function RestoreMatrixCopyRange(parameter: ScClipParam): void {
  if (parameter.maMatrixRanges.empty() && parameter.maOriginMatrixRanges.empty()) return;
  const original = parameter.maOriginalRange;
  parameter.maRanges.assign(new ScRangeList(original));
  if (parameter.maMatrixRanges.size() !== 1) return;
  const overlap = original.Intersection(parameter.maMatrixRanges.front());
  if (!overlap.IsValid()) return;
  const [left, top, tab, right, bottom] = original.GetVars();
  const [innerLeft, innerTop, , innerRight, innerBottom] = overlap.GetVars();
  const ranges = new ScRangeList();
  if (top < innerTop) ranges.push_back(new ScRange(left, top, tab, right, innerTop - 1, tab));
  if (innerBottom < bottom)
    ranges.push_back(new ScRange(left, innerBottom + 1, tab, right, bottom, tab));
  if (left < innerLeft)
    ranges.push_back(new ScRange(left, innerTop, tab, innerLeft - 1, innerBottom, tab));
  if (innerRight < right)
    ranges.push_back(new ScRange(innerRight + 1, innerTop, tab, right, innerBottom, tab));
  if (ranges.size() === 1) parameter.maRanges.assign(ranges);
}
