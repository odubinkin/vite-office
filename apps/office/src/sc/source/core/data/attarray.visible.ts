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
