/** @fileoverview Native first-visible-attribute scan for a Calc column. */
import type { ScAttrArray, ScAttrEntry } from "./attarray";

/** Reports whether a visible attribute begins after the native leading-run rule. @param array - Actual column attribute runs. @returns Whether a visible run contributes to sheet data. */
export function GetFirstVisibleAttr(array: ScAttrArray): boolean {
  const entries = array["mvData"];
  if (!entries.length) return false;
  let afterFirst = 1;
  while (afterFirst < entries.length) {
    const next = (entries[afterFirst] as ScAttrEntry).getScPatternAttr();
    const previous = (entries[afterFirst - 1] as ScAttrEntry).getScPatternAttr();
    if (next !== previous && !(next && previous && next.IsVisibleEqual(previous))) break;
    afterFirst++;
  }
  const start =
    afterFirst >= entries.length || (entries[afterFirst - 1] as ScAttrEntry).nEndRow > 0
      ? afterFirst
      : 0;
  for (let index = start; index < entries.length; index++)
    if ((entries[index] as ScAttrEntry).getScPatternAttr()?.IsVisible()) return true;
  return false;
}

/** Original GetLastVisibleAttr using the default print option to suppress empty pages. @param array - Actual column attributes. @param lastData - Last occupied row. @param maxRow - Sheet end. @returns Visible attribute endpoint when present. */
export function GetLastVisibleAttr(
  array: ScAttrArray,
  lastData: number,
  maxRow: number,
): number | undefined {
  const entries = array["mvData"];
  if (!entries.length) return undefined;
  if (lastData === maxRow) return maxRow;
  if ((entries.at(-2)?.nEndRow ?? -1) + 1 <= lastData + 1) return undefined;
  const position: [number] = [0];
  array["Search"](lastData, position);
  let result: number | undefined;
  for (let index = position[0]; index < entries.length;) {
    let end = index;
    while (end + 1 < entries.length) {
      const left = entries[end]?.getScPatternAttr(),
        right = entries[end + 1]?.getScPatternAttr();
      if (left !== right && !(left && right && left.IsVisibleEqual(right))) break;
      ++end;
    }
    const startRow = Math.max(lastData + 1, (entries[index - 1]?.nEndRow ?? -1) + 1);
    const entry = entries[end] as ScAttrEntry;
    if (entry.nEndRow + 1 - startRow >= 84) break;
    if (entry.getScPatternAttr()?.IsVisible()) result = entry.nEndRow;
    index = end + 1;
  }
  return result;
}

/** Compares visual attributes across native row runs. @param left - First attributes. @param right - Second attributes. @param maxRow - Inclusive end row. @param firstRow - First row to compare. @returns Whether every selected row has visually equal attributes. */
export function IsVisibleAttrEqual(
  left: ScAttrArray,
  right: ScAttrArray,
  maxRow: number,
  firstRow = 0,
): boolean {
  const start: [number] = [0],
    leftEnd: [number] = [maxRow],
    rightEnd: [number] = [maxRow];
  for (let row = firstRow; row <= maxRow; row = Math.min(leftEnd[0], rightEnd[0]) + 1) {
    const a = left.GetPatternRange(start, leftEnd, row);
    const b = right.GetPatternRange(start, rightEnd, row);
    if (a !== b && !(a && b && a.IsVisibleEqual(b))) return false;
  }
  return true;
}

/** Reads visible print attributes only within the supplied original row interval. @param array - Column attributes. @param first - First printable row. @param last - Last printable row. @returns Whether any visible format is present. */
export function HasVisibleAttrIn(array: ScAttrArray, first: number, last: number): boolean {
  const start: [number] = [first];
  const end: [number] = [first];
  for (let row = first; row <= last; row = end[0] + 1) {
    if (array.GetPatternRange(start, end, row)?.IsVisible()) return true;
  }
  return false;
}
