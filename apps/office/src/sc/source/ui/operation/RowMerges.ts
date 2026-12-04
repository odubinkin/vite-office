/** @fileoverview Merge geometry affected by native whole-row insertion and deletion. */
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScMarkData } from "../../../inc/markdata";
import { GetMergeFlags } from "../../core/data/document10";

/** Before and after spans for a merge intersecting a structural row boundary. */
export interface RowMergeChange {
  before: ScRange;
  after?: ScRange;
}

/** Resolves spans that continue across a row boundary using the actual vertical coverage. @param doc - Workbook. @param marks - Affected sheets. @param row - First row below the boundary. @returns Unique crossed spans. */
export function FindRowCrossingMerges(doc: ScDocument, marks: ScMarkData, row: number): ScRange[] {
  if (!doc.ValidRow(row) || row === 0) return [];
  const ranges: ScRange[] = [];
  for (const tab of marks.GetSelectedTabs()) {
    const columns = doc.FetchTable(tab)?.GetAllocatedColumnsCount() ?? 0;
    for (let col = 0; col < columns; col++) {
      if (!GetMergeFlags.call(doc, col, row, tab)?.IsVerOverlapped()) continue;
      const [anchorCol, anchorRow] = doc.SkipOverlapped(col, row, tab);
      const range = new ScRange(anchorCol, anchorRow, tab);
      if (!doc.ExtendMergeRange(range)) continue;
      ranges.push(range);
      col = range.aEnd.Col();
    }
  }
  return ranges;
}

/** Plans the native unmerge and remerge operations around moving the rows. @param doc - Workbook. @param marks - Affected sheets. @param first - First moved row. @param count - Row count. @param insert - Whether inserting. @returns Original and resulting spans. */
export function GetRowMergeChanges(
  doc: ScDocument,
  marks: ScMarkData,
  first: number,
  count: number,
  insert: boolean,
): RowMergeChange[] {
  const changes: RowMergeChange[] = [];
  for (const before of FindRowCrossingMerges(doc, marks, first)) {
    const after = new ScRange(before);
    const bottom = before.aEnd.Row();
    after.aEnd.SetRow(insert ? bottom + count : bottom - Math.min(count, bottom - first + 1));
    changes.push(after.aStart.equals(after.aEnd) ? { before } : { before, after });
  }
  if (!insert)
    for (const before of FindRowCrossingMerges(doc, marks, first + count))
      if (before.aStart.Row() >= first) changes.push({ before });
  return changes;
}

/** Removes recorded merge anchors before moving their cells. @param doc - Workbook. @param changes - Affected spans. @param original - Remove the pre-edit spans. @returns Nothing. */
export function RemoveRowMerges(
  doc: ScDocument,
  changes: RowMergeChange[],
  original: boolean,
): void {
  for (const change of changes) {
    const range = original ? change.before : change.after;
    if (range) doc.RemoveMerge(...range.aStart.GetVars());
  }
}

/** Applies recorded merge spans after moving their cells. @param doc - Workbook. @param changes - Affected spans. @param original - Apply the pre-edit spans. @returns Nothing. */
export function ApplyRowMerges(
  doc: ScDocument,
  changes: RowMergeChange[],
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
