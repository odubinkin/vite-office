/** @fileoverview Selects structural row and column redlines from the native Writer table. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import {
  GetStructuralRowRedline,
  GetTableBoxRedline,
  GetTableBoxRedlineType,
} from "../table/swtable-redline";
import type { SwTableBox } from "../table/swtable";
import type { SwRangeRedline } from "./docredln";

/** Groups native row redlines or matching column redlines from a caret outside changed text. @param changes - Ordered live redlines. @param box - Cell under the caret. @returns Row or column change group. */
export function CollectTableRedlines(
  changes: readonly SwRangeRedline[],
  box: SwTableBox,
): readonly SwRangeRedline[] {
  const row = box.GetUpper(),
    anchor = row && GetStructuralRowRedline(row);
  if (anchor) {
    const group: SwRangeRedline[] = [];
    for (const change of changes.slice(changes.indexOf(anchor))) {
      if (change.Start().GetNode().GetTableBox()?.GetUpper() !== row) break;
      group.push(change);
    }
    return group;
  }
  const cell = GetTableBoxRedline(box),
    table = box.GetStartNode().FindTableNode();
  if (!cell || !table || GetTableBoxRedlineType(box) === RedlineType.None) return [];
  const data = cell.GetRedlineData();
  /** Checks the contiguous table range traversed by the source view. @param change - Adjacent redline. @returns Whether rooted in this table. */
  function InSameTable(change: SwRangeRedline): boolean {
    const node = change.Start().GetNode();
    return node.FindTableNode() === table && node.GetTableBox() !== null;
  }
  let index = changes.indexOf(cell);
  while (index > 0 && InSameTable(changes[index - 1] as SwRangeRedline)) --index;
  const result: SwRangeRedline[] = [];
  for (const change of changes.slice(index)) {
    if (!InSameTable(change)) break;
    const current = change.Start().GetNode().GetTableBox() as SwTableBox;
    if (
      GetTableBoxRedlineType(current) !== RedlineType.None &&
      data.CanCombine(change.GetRedlineData())
    )
      result.push(change);
  }
  return result;
}
