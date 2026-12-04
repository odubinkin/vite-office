/** @fileoverview Merge areas affected by whole-row and whole-column structural shifts. */
import { ScRange } from "../../../inc/address";
import type { ScMergeFlagAttr } from "../../../inc/attrib";
import type { ScDocument } from "../../../inc/document";
import type { ScMarkData } from "../../../inc/markdata";
import { ATTR_MERGE_FLAG } from "../../../inc/scitems";
import { GetMergeFlags } from "../../core/data/document10";
import { GetShiftExtent, SetShiftExtent } from "./StructuralEdit";

/** Before and after spans for a merge intersecting a structural edit boundary. */
export interface CellMergeChange {
  before: ScRange;
  after?: ScRange;
}

/** Resolves one merged area at a covered coordinate. @param doc - Workbook. @param col - Covered column. @param row - Covered row. @param tab - Sheet. @returns Actual anchored area. */
function GetAnchoredMerge(
  doc: ScDocument,
  col: number,
  row: number,
  tab: number,
): ScRange | undefined {
  const [anchorCol, anchorRow] = doc.SkipOverlapped(col, row, tab);
  const range = new ScRange(anchorCol, anchorRow, tab);
  return doc.ExtendMergeRange(range) ? range : undefined;
}

/** Resolves spans crossing an edit boundary on the selected sheets. @param doc - Workbook. @param marks - Affected sheets. @param columns - Whether the boundary is between columns. @param position - First index after the boundary. @returns Unique crossed spans. */
export function FindCrossingMerges(
  doc: ScDocument,
  marks: ScMarkData,
  columns: boolean,
  position: number,
): ScRange[] {
  if (position === 0 || !(columns ? doc.ValidCol(position) : doc.ValidRow(position))) return [];
  const ranges: ScRange[] = [];
  for (const tab of marks.GetSelectedTabs()) {
    const table = doc.FetchTable(tab);
    if (!table) continue;
    if (columns) {
      const column = table.FetchColumn(position);
      if (!column) continue;
      for (let row = 0; row <= doc.MaxRow();) {
        const start: [number] = [row],
          end: [number] = [doc.MaxRow()];
        const pattern = column.GetPatternRange(start, end, row);
        const flag = pattern?.GetItem(ATTR_MERGE_FLAG) as ScMergeFlagAttr | undefined;
        const range = flag?.IsHorOverlapped()
          ? GetAnchoredMerge(doc, position, row, tab)
          : undefined;
        if (range) ranges.push(range);
        row = (range?.aEnd.Row() ?? end[0]) + 1;
      }
    } else {
      for (let col = 0; col < table.GetAllocatedColumnsCount(); ++col) {
        if (!GetMergeFlags.call(doc, col, position, tab)?.IsVerOverlapped()) continue;
        const range = GetAnchoredMerge(doc, col, position, tab);
        if (!range) continue;
        ranges.push(range);
        col = range.aEnd.Col();
      }
    }
  }
  return ranges;
}

/** Plans the native unmerge and remerge around the shifted row or column interval. @param doc - Workbook. @param marks - Affected sheets. @param columns - Whether columns move. @param first - First moved position. @param count - Length of the shift. @param insert - Whether inserting. @returns Original and resulting spans. */
export function GetCellMergeChanges(
  doc: ScDocument,
  marks: ScMarkData,
  columns: boolean,
  first: number,
  count: number,
  insert: boolean,
): CellMergeChange[] {
  const changes: CellMergeChange[] = [];
  for (const before of FindCrossingMerges(doc, marks, columns, first)) {
    const after = new ScRange(before);
    const [start, end] = GetShiftExtent(before, columns);
    SetShiftExtent(
      after,
      columns,
      start,
      insert ? end + count : end - Math.min(count, end - first + 1),
    );
    changes.push(after.aStart.equals(after.aEnd) ? { before } : { before, after });
  }
  if (!insert)
    for (const before of FindCrossingMerges(doc, marks, columns, first + count))
      if (GetShiftExtent(before, columns)[0] >= first) changes.push({ before });
  return changes;
}

/** Removes recorded merge anchors before moving their cells. @param doc - Workbook. @param changes - Affected spans. @param original - Remove the pre-edit spans. @returns Nothing. */
export function RemoveShiftMerges(
  doc: ScDocument,
  changes: CellMergeChange[],
  original: boolean,
): void {
  for (const change of changes) {
    const range = original ? change.before : change.after;
    if (range) doc.RemoveMerge(...range.aStart.GetVars());
  }
}

/** Applies recorded merge spans after moving their cells. @param doc - Workbook. @param changes - Affected spans. @param original - Apply the pre-edit spans. @returns Nothing. */
export function ApplyShiftMerges(
  doc: ScDocument,
  changes: CellMergeChange[],
  original: boolean,
): void {
  for (const change of changes) {
    const range = original ? change.before : change.after;
    if (range)
      doc.DoMerge(
        range.aStart.Col(),
        range.aStart.Row(),
        range.aEnd.Col(),
        range.aEnd.Row(),
        range.aStart.Tab(),
      );
  }
}
