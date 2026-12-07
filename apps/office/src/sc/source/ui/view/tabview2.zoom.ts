/** @fileoverview Original Calc sheet zoom fit computation over view and page geometry. */
import { SvxZoomType, zoomPercentFromFraction } from "../../../../sfx2/inc/zoomitem";
import { ScRange } from "../../../inc/address";
import { SheetSplitMode } from "../../core/data/document.sheet-visibility";
import { ScHFPage } from "../pagedlg/tphf";
import { GetPageStyleGeometry } from "../styleui/styledlg";
import { ScHSplitPos, ScMarkType, ScVSplitPos, type ScViewData } from "./viewdata";
import type { ScGridWindowSize } from "./viewdata.page";

export const MINZOOM = 20;
export const MAXZOOM = 400;

/** Calculates the source percentage, updating origins when the marked fit changes. @param data - Worksheet view. @param type - Native zoom mode. @param size - Measured grid bounds appropriate for the mode. @returns Native percentage. */
export function CalcZoom(data: ScViewData, type: SvxZoomType, size: ScGridWindowSize): number {
  const previous = zoomPercentFromFraction(data.GetZoomPercent());
  if (type === SvxZoomType.PERCENT) return previous;
  const [width, height] = size;
  if (!width || !height) return 100;

  const doc = data.GetDocument();
  const tab = data.CurrentTabForData();
  const layout = data.GetPaneLayout();
  const fixCol = layout?.horizontalMode === SheetSplitMode.FIX ? layout.horizontalPosition : 0;
  const fixRow = layout?.verticalMode === SheetSplitMode.FIX ? layout.verticalPosition : 0;

  if (type === SvxZoomType.OPTIMAL) {
    const mark = data.GetMarkData();
    if (!mark.IsMarked() && !mark.IsMultiMarked()) return 100;
    const range = new ScRange();
    if (data.GetSimpleArea(range) !== ScMarkType.SC_MARK_SIMPLE)
      range.assign(mark.GetMultiMarkArea());
    const table = doc.FetchTable(tab);
    if (!table) return 100;
    const startCol = Math.max(fixCol, range.aStart.Col());
    const startRow = Math.max(fixRow, range.aStart.Row());
    const endCol = range.aEnd.Col();
    const endRow = range.aEnd.Row();

    /** Counts visible cell pixels using native fit's per-cell truncation before summing. @param first - First index. @param last - Last index. @param horizontal - Column or row axis. @param factor - Candidate pixels per twip. @returns Pixel extent. */
    function extent(first: number, last: number, horizontal: boolean, factor: number): number {
      if (!table) return 0;
      let result = 0;
      for (let index = first; index <= last;) {
        const hiddenEnd: [number] = [0];
        const hidden = horizontal
          ? table.ColHidden(index, undefined, hiddenEnd)
          : table.RowHidden(index, undefined, hiddenEnd);
        const cell = horizontal ? table.GetColWidthRange(index) : table.GetRowHeightRange(index);
        const stop = Math.min(last, cell.mnRow2, hiddenEnd[0]);
        const twips = "maValue" in cell ? cell.maValue : cell.mnValue;
        if (!hidden) result += (stop - index + 1) * Math.trunc(twips * factor);
        index = stop + 1;
      }
      return result;
    }
    let lower = MINZOOM;
    let upper = MAXZOOM;
    while (upper > lower) {
      const middle = Math.floor((lower + upper + 1) / 2);
      const factor = (1 / 15) * (middle / 100);
      if (
        extent(0, fixCol - 1, true, factor) + extent(startCol, endCol, true, factor) <= width &&
        extent(0, fixRow - 1, false, factor) + extent(startRow, endRow, false, factor) <= height
      )
        lower = middle;
      else upper = middle - 1;
    }
    if (lower !== previous) {
      const pane = data.GetActivePart();
      const column = startCol <= endCol ? startCol : undefined;
      const row = startRow <= endRow ? startRow : undefined;
      if (!layout) {
        data.SetUnsplitOrigin(
          column ?? data.GetPosX(ScHSplitPos.SC_SPLIT_LEFT),
          row ?? data.GetPosY(ScVSplitPos.SC_SPLIT_BOTTOM),
        );
      } else {
        const right = fixCol !== 0 || Boolean(pane & 1);
        const bottom = fixRow !== 0 || Boolean(pane & 2);
        data.SetPaneOrigins(
          right ? undefined : column,
          bottom ? undefined : row,
          right ? column : undefined,
          bottom ? row : undefined,
        );
      }
    }
    return lower;
  }

  if (type !== SvxZoomType.WHOLEPAGE && type !== SvxZoomType.PAGEWIDTH) return 100;
  const style = doc.GetStyleSheetPool()?.GetPageStyle(doc.GetPageStyle(tab));
  if (!style) return 100;
  const items = style.GetItemSet();
  const page = GetPageStyleGeometry(items);
  let pageWidth = page.width - page.leftMargin - page.rightMargin;
  let pageHeight = page.height - page.topMargin - page.bottomMargin;
  for (const header of [true, false]) {
    const part = new ScHFPage(items, header).initial;
    if (part.enabled) pageHeight -= part.height + part.spacing;
  }
  for (let col = data.GetPosX(ScHSplitPos.SC_SPLIT_LEFT); col < fixCol; ++col)
    pageWidth += doc.GetColWidth(col, tab);
  if (fixRow) {
    const table = doc.FetchTable(tab);
    const first = data.GetPosY(ScVSplitPos.SC_SPLIT_TOP);
    if (first < fixRow && table) pageHeight += table.GetRowHeight(first, fixRow - 1);
  }
  const zoomX = pageWidth > 0 ? Math.trunc((width * 100) / (pageWidth * (1 / 15))) : 0;
  const zoomY = pageHeight > 0 ? Math.trunc((height * 100) / (pageHeight * (1 / 15))) : 0;
  const value = zoomX > 0 ? zoomX : 100;
  return type === SvxZoomType.WHOLEPAGE && zoomY > 0 ? Math.min(value, zoomY) : value;
}
