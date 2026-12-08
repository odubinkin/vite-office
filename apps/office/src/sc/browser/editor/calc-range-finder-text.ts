/** @fileoverview Paint-only projections of native RangeFinder character selections. */
import { RangeFinderOffset } from "../../source/ui/app/inputhdl.rangefinder";
import type { ScRangeFindList } from "../../source/ui/app/rfindlst";
import type { ScCellTextRun } from "./cell-text-runs";

/** Resolves native reference spans against the current shared formula draft. @param list - Active input reference list. @param text - Actual editor value. @returns Colored text ranges. */
export function rangeFinderTextRuns(
  list: ScRangeFindList | undefined,
  text: string,
): readonly ScCellTextRun[] {
  return (
    list
      ?.GetEntries()
      .map(
        /** Maps the actual source span to controlled input offsets. @param entry - Native range entry. @returns Transient editor color. */
        (entry) => ({
          start: RangeFinderOffset(text, entry.maSel.start),
          end: RangeFinderOffset(text, entry.maSel.end),
          color: entry.nColor,
        }),
      )
      .filter(
        /** Ignores empty painting spans. @param run - Transient color run. @returns Whether it has text to paint. */
        (run) => run.end > run.start,
      ) ?? []
  );
}

/** Layers source colors over any existing native editor formatting. @param ordinary - Existing editor runs. @param references - Original colored references. @returns Paint runs without changing any document text attributes. */
export function overlayRangeFinderText(
  ordinary: readonly ScCellTextRun[] | undefined,
  references: readonly ScCellTextRun[],
): readonly ScCellTextRun[] | undefined {
  if (!references.length) return ordinary;
  if (!ordinary?.length) return references;
  const boundaries = new Set<number>();
  for (const { start, end } of [...ordinary, ...references]) {
    boundaries.add(start);
    boundaries.add(end);
  }
  const sorted = [...boundaries].sort(
    /** Orders the UTF-16 split positions. @param left - First offset. @param right - Second offset. @returns Order. */
    (left, right) => left - right,
  );
  const merged: ScCellTextRun[] = [];
  let i = 0;
  let j = 0;
  for (let index = 0; index + 1 < sorted.length; index++) {
    const start = sorted[index] as number;
    const end = sorted[index + 1] as number;
    while ((ordinary[i]?.end ?? Infinity) <= start) i++;
    while ((references[j]?.end ?? Infinity) <= start) j++;
    const base = ordinary[i];
    const color = references[j];
    const activeBase = base && base.start <= start ? base : undefined;
    const activeColor = color && color.start <= start ? color : undefined;
    if (activeBase || activeColor) merged.push({ ...activeBase, ...activeColor, start, end });
  }
  return merged;
}
