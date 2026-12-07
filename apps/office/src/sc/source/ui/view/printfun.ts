/** @fileoverview Native ScPrintFunc page dimensions and page-break preview calculation. */
import { SvxBoxItemLine, type SvxBoxItem } from "../../../../editeng/source/items/frmitems";
import {
  SvxShadowItemSide,
  type SvxShadowItem,
} from "../../../../editeng/source/items/frmitems.shadow";
import type { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import type { SfxUInt16Item } from "../../../../svl/source/items/intitem";
import type { SfxItemSet } from "../../../../svl/source/items/itemset";
import { Size } from "../../../../tools/inc/gen";
import { ScRange } from "../../../inc/address";
import type { ScPageScaleToItem } from "../../../inc/attrib";
import {
  ATTR_BORDER,
  ATTR_PAGE_HEADERS,
  ATTR_PAGE_NOTES,
  ATTR_PAGE_SCALE,
  ATTR_PAGE_SCALETO,
  ATTR_PAGE_SCALETOPAGES,
  ATTR_PAGE_TOPDOWN,
  ATTR_SHADOW,
} from "../../../inc/scitems";
import { GetPrintAreaHor, GetPrintAreaVer } from "../../core/data/table1.cursor";
import type { ScTable } from "../../../inc/table";
import { ScPageBreakData, ScPrintRangeData } from "../docshell/pagedata";
import { ScHFPage } from "../pagedlg/tphf";
import { GetPageStyleGeometry } from "../styleui/styledlg";

export const ZOOM_MIN = 10;
export const PRINT_HEADER_WIDTH = 567;
export const PRINT_HEADER_HEIGHT = 256;

/** Reads the configured outer header or footer dimensions used by print pagination. @param items - Effective page style. @param header - Header rather than footer. @returns Height in twips. */
function headerFooterHeight(items: SfxItemSet, header: boolean): number {
  const part = new ScHFPage(items, header).initial;
  return part.enabled ? part.height + part.spacing : 0;
}

/** Separates the physical print area and native header/footer height for print zoom adjustment. @param items - Effective page style. @returns Physical page data size and header/footer extent. */
export function GetScaleData(items: SfxItemSet) {
  const page = GetPageStyleGeometry(items);
  return {
    size: new Size(
      page.width - page.leftMargin - page.rightMargin,
      page.height - page.topMargin - page.bottomMargin,
    ),
    header: headerFooterHeight(items, true),
    footer: headerFooterHeight(items, false),
  };
}

/** Reads the native page data size at physical scale for worksheet zoom-to-page. @param items - Effective page style. @returns Page data area in twips. */
export function GetDataSize(items: SfxItemSet): Size {
  const { size, header, footer } = GetScaleData(items);
  size.AdjustHeight(-(header + footer));
  return size;
}

/** Computes native document-twip page dimensions from the actual print scale. @param items - Effective page style. @param zoom - Print percentage. @returns Page capacity per axis. */
export function GetDocPageSize(items: SfxItemSet, zoom: number): Size {
  const page = GetPageStyleGeometry(items);
  const left = Math.trunc((page.leftMargin * 100) / zoom);
  const right = Math.trunc(((page.width - 1 - page.rightMargin) * 100) / zoom);
  const top = Math.trunc((page.topMargin * 100) / zoom) + headerFooterHeight(items, true);
  const bottom =
    Math.trunc(((page.height - 1 - page.bottomMargin) * 100) / zoom) -
    headerFooterHeight(items, false);
  const labels = (items.Get(ATTR_PAGE_HEADERS) as SfxBoolItem).GetValue();
  const border = items.Get(ATTR_BORDER) as SvxBoxItem;
  const shadow = items.Get(ATTR_SHADOW) as SvxShadowItem;
  /** Returns the print-area space belonging to one page border side. @param side - Border side. @param shadowSide - Matching shadow side. @returns Border, inset and shadow space. */
  function edge(side: SvxBoxItemLine, shadowSide: SvxShadowItemSide): number {
    return (
      (border.GetLine(side)?.GetScaledWidth() ?? 0) +
      border.GetDistance(side) +
      shadow.CalcShadowSpace(shadowSide)
    );
  }
  return new Size(
    right -
      left +
      1 -
      (labels ? PRINT_HEADER_WIDTH : 0) -
      edge(SvxBoxItemLine.LEFT, SvxShadowItemSide.LEFT) -
      edge(SvxBoxItemLine.RIGHT, SvxShadowItemSide.RIGHT),
    bottom -
      top +
      1 -
      (labels ? PRINT_HEADER_HEIGHT : 0) -
      edge(SvxBoxItemLine.TOP, SvxShadowItemSide.TOP) -
      edge(SvxBoxItemLine.BOTTOM, SvxShadowItemSide.BOTTOM),
  );
}

/** Collapses calculated boundaries without an intervening visible entry into one native page break. @param first - First position. @param last - Last position. @param breaks - Automatic page boundaries. @param hidden - Hidden-run access on this axis. @returns Inclusive page endings. */
function pageEnds(
  first: number,
  last: number,
  breaks: ReadonlySet<number>,
  hidden: (index: number, start?: [number], end?: [number]) => boolean,
): number[] {
  const ends: number[] = [];
  let visible = first;
  const spanEnd: [number] = [0];
  for (const start of [...breaks, last + 1]) {
    if (start <= first || start > last + 1) continue;
    while (visible < start && hidden(visible, undefined, spanEnd)) visible = spanEnd[0] + 1;
    if (visible >= start) continue;
    ends.push(start - 1);
    visible = start;
  }
  return ends;
}

/** Calculates the source page ranges and display data without routing through browser DOM. */
export class ScPrintFunc {
  private readonly items: SfxItemSet | undefined;
  private readonly columns = new Set<number>();
  private readonly rows = new Set<number>();

  /** Borrows the current table and its native effective print style. @param table - Active native sheet. @param forceBreaks - Original print options flag. @returns Print function. */
  constructor(
    private readonly table: ScTable,
    private readonly forceBreaks = false,
  ) {
    this.items = table
      .GetDoc()
      .GetStyleSheetPool()
      ?.GetPageStyle(table.GetPageStyle())
      ?.GetItemSet();
    const columns = table.GetRepeatColRange();
    const rows = table.GetRepeatRowRange();
    table.SetRepeatArea(
      columns?.aStart.Col() ?? -1,
      columns?.aEnd.Col() ?? -1,
      rows?.aStart.Row() ?? -1,
      rows?.aEnd.Row() ?? -1,
    );
  }

  /** Updates the sheet's normal-view print guides using the original nominal print scaling. @returns Nothing. */
  UpdatePages(): void {
    const { items, table } = this;
    if (!items) return;
    const scaling = this.GetScaling(items);
    const zoom =
      scaling.pages || scaling.width || scaling.height
        ? ZOOM_MIN
        : Math.max(ZOOM_MIN, scaling.percent || 100);
    table.SetPageSize(GetDocPageSize(items, zoom));
    table.UpdatePageBreaks(undefined, this.forceBreaks);
  }

  /** Fills the source Page Break Preview with the active sheet's original pagination and ordering. @returns Preview ranges. */
  GetPageBreakData(): ScPageBreakData {
    const data = new ScPageBreakData();
    const { items, table } = this;
    if (!items || !table.IsVisible()) return data;
    const document = table.GetDoc();
    const count = table.GetPrintRangeCount();
    const topDown = (items.Get(ATTR_PAGE_TOPDOWN) as SfxBoolItem).GetValue();
    if (count) {
      for (let index = 0; index < count; index++) {
        const requested = table.GetPrintRange(index);
        if (!requested) continue;
        const range = this.AdjustPrintArea(requested, items);
        if (range) data.Append(this.CalcZoom(items, range, topDown, false));
      }
    } else if (
      table.IsPrintEntireSheet() ||
      Array.from({ length: document.GetTableCount() }).every(
        /** Allows automatic used-area printing when the workbook has no explicit print ranges. @param _ - Table index placeholder. @param tab - Candidate sheet. @returns Whether the candidate has no explicit area. */
        (_, tab) => !document.FetchTable(tab)?.GetPrintRangeCount(),
      )
    ) {
      const lastCol: [number] = [0],
        lastRow: [number] = [0];
      table.GetPrintArea(lastCol, lastRow, (items.Get(ATTR_PAGE_NOTES) as SfxBoolItem).GetValue());
      const tab = table.GetTab();
      const range = new ScRange(0, 0, tab, lastCol[0], lastRow[0], tab);
      document.ExtendMergeRange(range);
      data.Append(this.CalcZoom(items, range, topDown, true));
    }
    if (count > 1) {
      table.UpdatePageBreaks(undefined, this.forceBreaks);
      data.AddPages();
    }
    return data;
  }

  /** Crops source whole-axis and near-whole-column print areas using native used geometry. @param requested - Original explicit print range. @param items - Effective page style. @returns Printable area when the source range contributes pages. */
  private AdjustPrintArea(requested: Readonly<ScRange>, items: SfxItemSet): ScRange | undefined {
    const table = this.table;
    const document = table.GetDoc();
    const notes = (items.Get(ATTR_PAGE_NOTES) as SfxBoolItem).GetValue();
    const firstCol = requested.aStart.Col();
    const firstRow = requested.aStart.Row();
    const lastCol = requested.aEnd.Col();
    const lastRow = requested.aEnd.Row();
    const cropColumns = firstCol === 0 && lastCol === document.MaxCol();
    const cropRows = firstRow === 0 && lastRow === document.MaxRow();
    let col = lastCol;
    let row = lastRow;
    if (cropColumns && cropRows) {
      const horizontal: [number] = [0],
        vertical: [number] = [0];
      if (!table.GetPrintArea(horizontal, vertical, notes)) return undefined;
      [col] = horizontal;
      [row] = vertical;
    } else if (cropColumns) {
      const found = GetPrintAreaHor(table, firstRow, lastRow);
      if (found === undefined) return undefined;
      col = found;
    } else if (firstRow === 0) {
      const found = GetPrintAreaVer(table, firstCol, lastCol, notes);
      if (cropRows || (found ?? 0) + 23 * 42 < lastRow) {
        if (found === undefined) return undefined;
        row = found;
      }
    }
    const tab = table.GetTab();
    const range = new ScRange(firstCol, firstRow, tab, col, row, tab);
    const extendColumns = cropColumns;
    const extendRows = cropRows || row !== lastRow;
    document.ExtendMergeRange(range);
    if (!extendColumns) range.aEnd.SetCol(col);
    if (!extendRows) range.aEnd.SetRow(row);
    return range;
  }

  /** Borrows the native mutually prioritized print scale flags and values. @param items - Active page style. @returns Print limits. */
  private GetScaling(items: SfxItemSet) {
    const fit = items.Get(ATTR_PAGE_SCALETO) as ScPageScaleToItem;
    return {
      pages: (items.Get(ATTR_PAGE_SCALETOPAGES) as SfxUInt16Item).GetValue(),
      percent: (items.Get(ATTR_PAGE_SCALE) as SfxUInt16Item).GetValue(),
      width: fit.GetWidth(),
      height: fit.GetHeight(),
    };
  }

  /** Applies source print scaling and computes complete page ends, including empty pages in this view. @param items - Active page style. @param range - Actual print area. @param topDown - Vertical-first page ordering. @param automatic - Whether the used area determined the bounds. @returns Printed preview range. */
  private CalcZoom(
    items: SfxItemSet,
    range: Readonly<ScRange>,
    topDown: boolean,
    automatic: boolean,
  ): ScPrintRangeData {
    const { table, forceBreaks } = this;
    const { percent, pages, width, height } = this.GetScaling(items);
    const columns = this.columns,
      rows = this.rows;

    /** Performs native page boundary calculation at a candidate print percentage. @param percent - Candidate print scaling. @returns Preview range at that scale. */
    function calculate(percent: number): ScPrintRangeData {
      table.SetPageSize(GetDocPageSize(items, percent));
      table.UpdatePageBreaks(automatic ? undefined : range, forceBreaks);
      table.GetAllColBreaks(columns, true, false);
      table.GetAllRowBreaks(rows, true, false);
      return new ScPrintRangeData(
        range,
        pageEnds(range.aStart.Col(), range.aEnd.Col(), columns, table.ColHidden.bind(table)),
        pageEnds(range.aStart.Row(), range.aEnd.Row(), rows, table.RowHidden.bind(table)),
        topDown,
        automatic,
      );
    }

    if (!pages && !width && !height) return calculate(Math.max(ZOOM_MIN, percent || 100));

    let firstFit = 0,
      lastNonFit = 0,
      zoom = 100;
    let result = calculate(zoom);
    let pagesWide = width,
      pagesHigh = height,
      total = pages;
    if (this.forceBreaks) {
      const manualColumns = new Set<number>(),
        manualRows = new Set<number>();
      table.GetAllColBreaks(manualColumns, false, true);
      table.GetAllRowBreaks(manualRows, false, true);
      pagesWide = Math.max(manualColumns.size + 1, width);
      pagesHigh = Math.max(manualRows.size + 1, height);
      total = Math.max((manualColumns.size + 1) * (manualRows.size + 1), pages);
    }
    while (zoom > ZOOM_MIN) {
      const x = result.columns.length,
        y = result.rows.length;
      const fits = pages
        ? x * y <= total
        : (!pagesWide || x <= pagesWide) && (!pagesHigh || y <= pagesHigh);
      if (fits) {
        if (zoom === 100) break;
        firstFit = zoom;
        zoom = Math.trunc((lastNonFit + zoom) / 2);
        if (firstFit === zoom) break;
      } else {
        if (zoom - firstFit <= 1) {
          zoom = firstFit;
          result = calculate(zoom);
          break;
        }
        lastNonFit = zoom;
        zoom = Math.trunc((firstFit + zoom) / 2);
      }
      if (zoom > ZOOM_MIN) result = calculate(zoom);
    }
    if (!pages && pagesWide && !pagesHigh && result.rows.length > 1) {
      const smaller = Math.trunc(zoom * 0.98);
      if (smaller < zoom) {
        const reduced = calculate(smaller);
        result = reduced.rows.length === result.rows.length ? calculate(zoom) : reduced;
      }
    }
    return result;
  }
}
