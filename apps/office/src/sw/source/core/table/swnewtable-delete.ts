/** @fileoverview Selects and prepares rows and columns for new-model Writer table deletion. */
import type { SwTable, SwTableBox } from "./swtable";

/** Native deletion coordinates in logical table units. */
export interface SwTableDeleteSelection {
  readonly boxes: Set<SwTableBox>;
  readonly columns?: { readonly min: number; readonly max: number };
}

/** Collects native logical column limits and expands the selection into each row. @param table - Actual table. @param selected - Original box selection. @returns Expanded selection and its logical interval. */
export function ExpandColumnSelection(
  table: SwTable,
  selected: ReadonlySet<SwTableBox>,
): SwTableDeleteSelection {
  let min = Infinity,
    max = -Infinity;
  for (const line of table.GetTabLines()) {
    let right = 0;
    for (const box of line.GetTabBoxes()) {
      const left = right;
      right += box.GetFrameFormat().GetFrameSize().GetWidth();
      if (selected.has(box)) {
        min = Math.min(min, left);
        max = Math.max(max, right);
      }
    }
  }
  const boxes = new Set(selected);
  for (const line of table.GetTabLines()) {
    let right = 0;
    for (const box of line.GetTabBoxes()) {
      const left = right;
      right += box.GetFrameFormat().GetFrameSize().GetWidth();
      if (left >= min && right <= max) boxes.add(box);
    }
  }
  return { boxes, columns: { min, max } };
}

/** Adds covered cells from rows with no surviving master cells between the selected edges. @param table - Actual table. @param boxes - Selected boxes, expanded in place. @returns Nothing. */
export function FindSuperfluousRows(table: SwTable, boxes: Set<SwTableBox>): void {
  const lines = table.GetTabLines();
  let first = lines.length,
    last = -1;
  for (const box of boxes) {
    const line = box.GetUpper();
    if (!line) continue;
    const row = lines.indexOf(line);
    if (row < 0) continue;
    first = Math.min(first, row);
    last = Math.max(last, row);
  }
  for (const line of lines.slice(first, last + 1)) {
    const cells = line.GetTabBoxes();
    if (
      cells.every(
        /** Tests native masters only. @param box - Physical cell. @returns Whether this cell survives only as a cover. */
        (box) => box.getRowSpan() < 1 || boxes.has(box),
      )
    )
      for (const box of cells) boxes.add(box);
  }
}

/** Reclaims the deleted column width on the original neighbouring box formats. @param table - Actual table. @param min - Left edge in twips. @param max - Right edge in twips. @returns Nothing. */
export function PrepareDeleteCol(table: SwTable, min: number, max: number): void {
  const midpoint =
    table.GetFrameFormat().GetFrameSize().GetWidth() === max
      ? max
      : min
        ? Math.trunc((min + max) / 2)
        : 0;
  for (const line of table.GetTabLines()) {
    let right = 0;
    for (const box of line.GetTabBoxes()) {
      const left = right;
      right += box.GetFrameFormat().GetFrameSize().GetWidth();
      if (right < min) continue;
      if (left > max) break;
      let width = -1;
      if (left < min) {
        if (right <= max) width = midpoint - left;
      } else {
        width = right > max ? right - midpoint : 0;
      }
      if (width >= 0) {
        const size = box.GetFrameSize();
        size.SetWidth(width);
        box.SetFrameSize(size);
      }
    }
  }
}
