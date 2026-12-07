/** @fileoverview Native Calc automatic page boundary calculation over sheet twip geometry. */
import type { ScRange } from "../../../inc/address";
import type { ScPageScaleToItem } from "../../../inc/attrib";
import { ATTR_PAGE_SCALETO, ATTR_PAGE_SCALETOPAGES } from "../../../inc/scitems";
import type { SfxUInt16Item } from "../../../../svl/source/items/intitem";
import { Size, type ReadonlySize } from "../../../../tools/inc/gen";
import type { ScTable } from "../../../inc/table";

/** Initializes the original paper size, repeat ranges and computed/manual page-break sets. @param this - Fresh native sheet. @returns Nothing. */
export function InitPageBreaks(this: ScTable): void {
  this["aPageSizeTwips"] = new Size();
  this["bPageSizeValid"] = false;
  this["repeatArea"] = [-1, -1, -1, -1];
  this["mbForceBreaks"] = false;
  this["maRowPageBreaks"] = new Set();
  this["maColPageBreaks"] = new Set();
  this["maRowManualBreaks"] = new Set();
  this["maColManualBreaks"] = new Set();
}

/** Records the document-space paper geometry used by the original sheet pagination. @param this - Native sheet. @param size - Dimensions in twips. @returns Nothing. */
export function SetPageSize(this: ScTable, size: ReadonlySize): void {
  const valid = size.Width() > 0 && size.Height() > 0;
  this["bPageSizeValid"] = valid;
  if (!valid) return;
  const previous = this["aPageSizeTwips"];
  if (previous.Width() === size.Width() && previous.Height() === size.Height()) return;
  this["aPageSizeTwips"] = new Size(size);
  this.InvalidatePageBreaks();
}

/** Installs the repeated area read from native print options. @param this - Native sheet. @param firstCol - First repeated column or -1. @param lastCol - Last repeated column or -1. @param firstRow - First repeated row or -1. @param lastRow - Last repeated row or -1. @returns Nothing. */
export function SetRepeatArea(
  this: ScTable,
  firstCol: number,
  lastCol: number,
  firstRow: number,
  lastRow: number,
): void {
  const [oldFirstCol, oldLastCol, oldFirstRow, oldLastRow] = this["repeatArea"];
  if (
    oldFirstCol === firstCol &&
    oldLastCol === lastCol &&
    oldFirstRow === firstRow &&
    oldLastRow === lastRow
  )
    return;
  this["repeatArea"] = [firstCol, lastCol, firstRow, lastRow];
  this.InvalidatePageBreaks();
}

/** Removes calculated boundaries over the original inclusive position range. @param breaks - Computed break set. @param first - First affected index. @param last - Last affected index. @returns Nothing. */
function removeBreaks(breaks: Set<number>, first: number, last: number): void {
  for (const index of breaks) if (index >= first && index <= last) breaks.delete(index);
}

/** Fills column boundaries, reserving the original repeated columns at the first later page. @param table - Native sheet. @param breaks - Calculated boundaries. @param first - Start of print area. @param last - End of print area. @param capacity - Page width in document twips. @param useManual - Whether to honor manual breaks. @returns Nothing. */
function distributeColumns(
  table: ScTable,
  breaks: Set<number>,
  first: number,
  last: number,
  capacity: number,
  useManual: boolean,
): void {
  const [repeatStart, repeatEnd] = table["repeatArea"];
  let repeated = false;
  let used = 0;
  for (let col = first; col <= last; col++) {
    const width = table.GetColWidth(col);
    const breakBefore = used + width > capacity || (useManual && table.HasColManualBreak(col));
    if (breakBefore) {
      breaks.add(col);
      used = 0;
    } else if (col !== first) {
      breaks.delete(col);
    }
    if ((breakBefore || col === first) && repeatStart >= 0 && col > repeatStart && !repeated) {
      for (let repeatedCol = repeatStart; repeatedCol <= repeatEnd; repeatedCol++)
        capacity -= table.GetColWidth(repeatedCol);
      while (col <= repeatEnd) breaks.delete(++col);
      repeated = true;
    }
    used += width;
  }
}

/** Fills native row boundaries, skipping uniform spans to avoid expanding the sheet's row tree. @param table - Native sheet. @param breaks - Calculated boundaries. @param first - Start of print area. @param last - End of print area. @param capacity - Page height in document twips. @param manual - Native manual row boundaries. @param useManual - Whether to honor manual breaks. @returns Nothing. */
function distributeRows(
  table: ScTable,
  breaks: Set<number>,
  first: number,
  last: number,
  capacity: number,
  manual: ReadonlySet<number>,
  useManual: boolean,
): void {
  const [, , repeatStart, repeatEnd] = table["repeatArea"];
  const remainingManual = [...manual]
    .filter(
      /** Starts with the first manual break at or after the original print start. @param row - Manual break index. @returns Whether it can affect these pages. */
      (row) => row >= first && row <= last,
    )
    .sort(
      /** Orders manual boundaries for native forward scanning. @param left - Left boundary. @param right - Right boundary. @returns Comparison. */
      (left, right) => left - right,
    );
  const hiddenEnd: [number] = [0];
  let manualIndex = 0;
  let repeated = false;
  let used = 0;
  removeBreaks(breaks, first + 1, last);
  for (let row = first; row <= last; row++) {
    const hidden = table.RowHidden(row, undefined, hiddenEnd);
    const size = hidden ? undefined : table.GetRowHeightRange(row);
    const height = size?.mnValue ?? 0;
    const manualBreak = remainingManual[manualIndex] === row;
    if (manualBreak) manualIndex++;
    const breakBefore = used + height > capacity || (useManual && manualBreak);
    if (breakBefore) {
      breaks.add(row);
      used = 0;
    }
    if ((breakBefore || row === first) && repeatStart >= 0 && row > repeatStart && !repeated) {
      capacity -= table.GetRowHeight(repeatStart, repeatEnd);
      if (row <= repeatEnd) removeBreaks(breaks, row, repeatEnd);
      repeated = true;
    }
    const to = Math.min(last, hiddenEnd[0], (remainingManual[manualIndex] ?? Infinity) - 1);
    if (hidden) {
      row = to;
    } else if (size) {
      const end = Math.min(to, size.mnRow2);
      const multiple = Math.min(end - row, Math.trunc((capacity - used) / height));
      if (multiple > 1) {
        used += height * (multiple - 1);
        row += multiple - 1;
      }
    }
    used += height;
  }
}

/** Updates automatic breaks and print-area edges as in the native table, independent of manual flags. @param this - Native sheet. @param userArea - Explicit print range overrides the normal view cache. @param forceBreaks - Configured force-manual-breaks print option. @returns Nothing. */
export function UpdatePageBreaks(
  this: ScTable,
  userArea?: Readonly<ScRange>,
  forceBreaks = false,
): void {
  const doc = this["rDocument"];
  if (doc.IsImportingXML()) return;
  if (
    !userArea &&
    (!this["bPageSizeValid"] || (this.mbPageBreaksValid && this["mbForceBreaks"] === forceBreaks))
  )
    return;
  const style = doc.GetStyleSheetPool()?.GetPageStyle(this.GetPageStyle());
  if (!style) return;

  const rows = this["maRowPageBreaks"];
  const columns = this["maColPageBreaks"];
  if (!userArea && this.GetPrintRangeCount() > 1) {
    columns.clear();
    removeBreaks(rows, 0, doc.MaxRow() - 1);
    return;
  }
  const area = userArea ?? this.GetPrintRange(0);
  const firstCol = area?.aStart.Col() ?? 0;
  const firstRow = area?.aStart.Row() ?? 0;
  const lastCol = area?.aEnd.Col() ?? doc.MaxCol();
  const lastRow = area?.aEnd.Row() ?? doc.MaxRow();

  const items = style.GetItemSet();
  const pages = items.GetItemIfSet(ATTR_PAGE_SCALETOPAGES, false) as SfxUInt16Item | undefined;
  const fit = items.GetItemIfSet(ATTR_PAGE_SCALETO, false) as ScPageScaleToItem | undefined;
  const allPages = (pages?.GetValue() ?? 0) > 0;
  this["mbForceBreaks"] = forceBreaks;

  removeBreaks(columns, 0, firstCol - 1);
  removeBreaks(rows, 0, firstRow - 1);
  if (firstCol > 0) columns.add(firstCol);
  if (firstRow > 0) rows.add(firstRow);
  const size = this["aPageSizeTwips"];
  distributeColumns(
    this,
    columns,
    firstCol,
    lastCol,
    size.Width(),
    forceBreaks || (!allPages && !(fit?.GetWidth() ?? 0)),
  );
  distributeRows(
    this,
    rows,
    firstRow,
    lastRow,
    size.Height(),
    this["maRowManualBreaks"],
    forceBreaks || (!allPages && !(fit?.GetHeight() ?? 0)),
  );
  if (lastCol < doc.MaxCol()) {
    columns.add(lastCol + 1);
    removeBreaks(columns, lastCol + 2, doc.MaxCol());
  }
  if (lastRow < doc.MaxRow()) {
    rows.add(lastRow + 1);
    removeBreaks(rows, lastRow + 2, doc.MaxRow());
  }
  this.mbPageBreaksValid = !userArea;
}
