/** @fileoverview Original document shell print-scale adjustment for marked or dragged page areas. */
import type { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import type { ScRange } from "../../../inc/address";
import { ATTR_PAGE_HEADERS } from "../../../inc/scitems";
import type { ScTable } from "../../../inc/table";
import { GetScaleData, PRINT_HEADER_HEIGHT, PRINT_HEADER_WIDTH, ZOOM_MIN } from "../view/printfun";
import type { ScDocShell } from "./docsh";
import { GetPrintZoom } from "./docsh4";

/** Sums source column widths over the specified area using native hidden-as-zero geometry. @param table - Native sheet. @param first - First column. @param last - Last column. @returns Total width in twips. */
function columnWidth(table: ScTable, first: number, last: number): number {
  let result = 0;
  for (let column = first; column <= last; column++) result += table.GetColWidth(column);
  return result;
}

/** Lowers the original percentage as needed to fit the requested print block and clears a total-page scaling setting. @param this - Actual workbook shell. @param range - Requested print range. @returns Whether the source page style changed. */
export function AdjustPrintZoom(this: ScDocShell, range: Readonly<ScRange>): boolean {
  const tab = range.aStart.Tab();
  const document = this.GetDocument();
  const table = document.FetchTable(tab);
  const items = document
    .GetStyleSheetPool()
    ?.GetPageStyle(document.GetPageStyle(tab))
    ?.GetItemSet();
  const previous = GetPrintZoom(this, tab);
  if (!table || !items || !previous) return false;

  const labels = (items.Get(ATTR_PAGE_HEADERS) as SfxBoolItem).GetValue();
  let width = labels ? PRINT_HEADER_WIDTH : 0;
  let height = labels ? PRINT_HEADER_HEIGHT : 0;
  let firstCol = range.aStart.Col();
  let firstRow = range.aStart.Row();
  const repeatCol = table.GetRepeatColRange();
  if (repeatCol && firstCol >= repeatCol.aStart.Col()) {
    width += columnWidth(table, repeatCol.aStart.Col(), repeatCol.aEnd.Col());
    firstCol = Math.max(firstCol, repeatCol.aEnd.Col() + 1);
  }
  const repeatRow = table.GetRepeatRowRange();
  if (repeatRow && firstRow >= repeatRow.aStart.Row()) {
    height += table.GetRowHeight(repeatRow.aStart.Row(), repeatRow.aEnd.Row());
    firstRow = Math.max(firstRow, repeatRow.aEnd.Row() + 1);
  }
  width += columnWidth(table, firstCol, range.aEnd.Col());
  if (firstRow <= range.aEnd.Row()) height += table.GetRowHeight(firstRow, range.aEnd.Row());

  const { size, header, footer } = GetScaleData(items);
  height += header + footer;
  const needed = Math.max(
    ZOOM_MIN,
    Math.min(
      Math.trunc((size.Width() * 100) / (width || 1)),
      Math.trunc((size.Height() * 100) / (height || 1)),
    ),
  );
  const scale = Math.min(needed, previous[0]);
  return (scale !== previous[0] || previous[1] !== 0) && this.SetPrintZoom(tab, scale, 0);
}
