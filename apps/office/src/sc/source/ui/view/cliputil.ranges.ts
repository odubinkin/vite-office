/** @fileoverview Original clipboard target range admission and overwrite checks. */
import { InsertDeleteFlags as F } from "../../../inc/global";
import type { ScDocument } from "../../../inc/document";
import type { ScMarkData } from "../../../inc/markdata";
import { ScRangeList } from "../../../inc/rangelst";
import { ScRange } from "../../../inc/address";
import { ScViewUtil } from "./viewutil";

/** Checks filtered rows and the native tiling condition of a multi-range paste. @param doc - Destination workbook. @param source - Single clipboard range. @param marks - Selected sheets. @param ranges - Destination ranges. @returns Whether the sizes and rows are admitted. */
export function CheckDestRanges(
  doc: ScDocument,
  source: ScRange,
  marks: ScMarkData,
  ranges: ScRangeList,
): boolean {
  const width = source.aEnd.Col() - source.aStart.Col() + 1;
  const height = source.aEnd.Row() - source.aStart.Row() + 1;
  for (const range of ranges) {
    const [left, top, , right, bottom] = range.GetVars();
    for (const tab of marks)
      if (ScViewUtil.HasFiltered(new ScRange(left, top, tab, right, bottom, tab), doc))
        return false;
    if (ranges.size() > 1 && ((right - left + 1) % width || (bottom - top + 1) % height))
      return false;
  }
  return true;
}

/** Checks every represented destination block for native overwrite confirmation. @param doc - Destination workbook. @param marks - Selected sheets. @param ranges - Destination ranges. @param flags - Native paste flags. @returns Whether a target contains data. */
export function HasOccupiedDestination(
  doc: ScDocument,
  marks: ScMarkData,
  ranges: ScRangeList,
  flags = F.CONTENTS,
): boolean {
  const noteOnly = flags & F.ADDNOTES && !(flags & (F.CONTENTS & ~F.NOTE));
  for (const tab of marks)
    for (const range of ranges) {
      const [left, top, , right, bottom] = range.GetVars();
      const empty = noteOnly
        ? doc.IsNotesBlockEmpty(left, top, right, bottom, tab)
        : doc.IsBlockEmpty(left, top, right, bottom, tab);
      if (!empty) return true;
    }
  return false;
}
