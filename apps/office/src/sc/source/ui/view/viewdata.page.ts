/** @fileoverview Native CellsAtX and CellsAtY over compressed sheet geometry. */
import { ScViewData } from "./viewdata";

/** Width and height of the active grid window in display pixels. */
export type ScGridWindowSize = readonly [width: number, height: number];

/** Counts worksheet indices starting at the source coordinate, excluding the first clipped cell. @param view - Native view. @param position - Starting index. @param direction - Traversal direction. @param size - Available display pixels. @param horizontal - Count columns. @returns Number of represented indices that fit. */
export function CellsAt(
  view: ScViewData,
  position: number,
  direction: 1 | -1,
  size: number,
  horizontal: boolean,
): number {
  const doc = view.GetDocument();
  const sheet = doc.FetchTable(view.CurrentTabForData());
  if (!sheet) return 0;
  const maximum = horizontal ? doc.MaxCol() : doc.MaxRow();
  const first = direction > 0 ? position : position - 1;
  let pixels = size;

  for (let index = first; index >= 0 && index <= maximum;) {
    const from: [number] = [0],
      to: [number] = [maximum];
    const hidden = horizontal ? sheet.ColHidden(index, from, to) : sheet.RowHidden(index, from, to);
    if (hidden) {
      index = (direction > 0 ? to[0] : from[0]) + direction;
      continue;
    }
    const range = horizontal ? sheet.GetColWidthRange(index) : sheet.GetRowHeightRange(index);
    const boundary =
      direction > 0 ? Math.min(maximum, to[0], range.mnRow2) : Math.max(0, from[0], range.mnRow1);
    const length = Math.abs(boundary - index) + 1;
    const twips = "maValue" in range ? range.maValue : range.mnValue;
    const cell = ScViewData.ToPixel(twips, view.GetZoomedPixelsPerTwip());
    const fits = cell ? Math.floor(pixels / cell) : length;
    if (fits < length) {
      const clipped = index + direction * fits;
      // CellsAtY includes the final evaluated document-boundary row.
      const terminal = !horizontal && clipped === (direction > 0 ? maximum : 0);
      return Math.abs(clipped - first) + Number(terminal);
    }
    pixels -= length * cell;
    index = boundary + direction;
  }
  return direction > 0 ? Math.max(0, maximum - first + 1) : Math.max(0, first + 1);
}
