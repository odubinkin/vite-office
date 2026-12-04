/** @fileoverview Original ScAttrArray row insertion and deletion on canonical endpoint runs. */
import { ScMF, type ScMergeAttr } from "../../../inc/attrib";
import { CellAttributeHolder, ScPatternAttr } from "../../../inc/patattr";
import { ATTR_MERGE } from "../../../inc/scitems";
import type { ScDocumentPool } from "./docpool";
import type { ScAttrArray, ScAttrEntry } from "./attarray";

/** ScAttrArray::InsertRow expands the predecessor and removes duplicated merge state. @param this - Actual column attribute owner. @param first - First inserted row. @param count - Inserted row count. @returns Nothing. */
export function InsertRow(this: ScAttrArray, first: number, count: number): void {
  this["SetDefaultIfNotInit"]();
  const entries = this["mvData"],
    doc = this["rDocument"],
    index: [number] = [0];
  this["Search"](Math.max(0, first - 1), index);
  const predecessor = entries[index[0]] as ScAttrEntry;
  const merged = (
    (predecessor.getScPatternAttr() as ScPatternAttr).GetItem(ATTR_MERGE) as ScMergeAttr
  ).IsMerged();
  const maxRow = doc.MaxRow();
  for (let i = index[0]; i < entries.length - 1; ++i) {
    const entry = entries[i] as ScAttrEntry;
    entry.nEndRow = Math.min(entry.nEndRow + count, maxRow);
    if (entry.nEndRow === maxRow) {
      for (const removed of entries.splice(i + 1)) removed.Dispose();
      break;
    }
  }
  const last = first + count - 1;
  if (merged) {
    const col = this["nCol"];
    if (col === -1) throw new Error("An inserted merged pattern requires a real column");
    const attr = (doc.GetPool() as ScDocumentPool).GetUserOrPoolDefaultItem(ATTR_MERGE);
    for (let row = first; row <= last; ++row) doc.ApplyAttr(col, row, this["nTab"], attr);
  }
  this.RemoveFlags(first, last, ScMF.All & ~ScMF.Scenario);
  if (first === 0) {
    const holder = new CellAttributeHolder(doc.getCellAttributeHelper().getDefaultCellAttribute());
    try {
      this.SetPatternArea(first, last, holder);
    } finally {
      holder.Dispose();
    }
  }
}

/** ScAttrArray::DeleteRow removes affected run endpoints and strips overlap/filter flags at the bottom. @param this - Actual column attribute owner. @param first - First removed row. @param count - Removed row count. @returns Nothing. */
export function DeleteRow(this: ScAttrArray, first: number, count: number): void {
  this["SetDefaultIfNotInit"]();
  const entries = this["mvData"],
    maxRow = this["rDocument"].MaxRow();
  const index: [number] = [0];
  this["Search"](first, index);
  let begin = index[0];
  let end = begin;
  const last = first + count - 1;
  while (end < entries.length - 1 && (entries[end] as ScAttrEntry).nEndRow <= last) ++end;
  if (begin < end) {
    const start = begin > 0 ? (entries[begin - 1] as ScAttrEntry).nEndRow + 1 : 0;
    if (start < first) (entries[begin++] as ScAttrEntry).nEndRow = first - 1;
    if (begin < end) {
      for (const removed of entries.splice(begin, end - begin)) removed.Dispose();
      if (
        begin > 0 &&
        ScPatternAttr.areSame(
          (entries[begin - 1] as ScAttrEntry).getScPatternAttr(),
          (entries[begin] as ScAttrEntry).getScPatternAttr(),
        )
      )
        (entries.splice(begin - 1, 1)[0] as ScAttrEntry).Dispose();
    }
  }
  for (let i = 0; i < entries.length - 1; ++i) {
    const entry = entries[i] as ScAttrEntry;
    if (entry.nEndRow >= first) entry.nEndRow -= count;
  }
  this.RemoveFlags(maxRow - count + 1, maxRow, ScMF.Hor | ScMF.Ver | ScMF.Auto);
}

/** Rebinds the attribute owner after a whole-column swap. @param this - Actual array. @param col - New owning column. @returns Nothing. */
export function SetCol(this: ScAttrArray, col: number): void {
  this["nCol"] = col;
}

/** Clears the directly set attributes from the native canonical runs. @param this - Actual array. @param first - First row. @param last - Last row. @param which - Original item IDs. @returns Nothing. */
export function ClearItems(
  this: ScAttrArray,
  first: number,
  last: number,
  which: readonly number[],
): void {
  for (let row = first; row <= last;) {
    const start: [number] = [row],
      end: [number] = [last];
    const original = this.GetPatternRange(start, end, row);
    const stop = Math.min(end[0], last);
    if (original?.HasItemsSet(which)) {
      const pattern = new ScPatternAttr(original);
      pattern.ClearItems(which);
      const holder = new CellAttributeHolder(pattern, true);
      try {
        this.SetPatternArea(row, stop, holder);
      } finally {
        holder.Dispose();
      }
    }
    row = stop + 1;
  }
}
