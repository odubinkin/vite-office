/** @fileoverview Fixed and movable sheet axis geometry at the DOM grid boundary. */
import { ViewOption } from "../../inc/viewopti";
import { ScMarkType, type ScViewData } from "../../source/ui/view/viewdata";
import type { ScTable } from "../../inc/table";
import { columnAtPixel, columnPixels, visibleColumns } from "./column-geometry";
import { rowAtPixel, rowPixels, visibleRows } from "./row-geometry";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScMergeAttr, ScMergeFlagAttr } from "../../inc/attrib";
import type { ScDocument } from "../../inc/document";
import type { ScPatternAttr } from "../../inc/patattr";
import { ATTR_MERGE, ATTR_MERGE_FLAG } from "../../inc/scitems";

/** Visible range and pixel width or height of the fixed side of one axis. */
export interface CalcFrozenBand {
  readonly first: number;
  readonly last: number;
  readonly pixels: number;
}
/** A scrollable left or top band preceding a normal divider. */
export interface CalcSplitBand {
  readonly first: number;
  readonly count: number;
  readonly displacement: number;
  readonly pixels: number;
}
/** Native desktop split handle width at browser CSS-pixel scale. */
export const CALC_SPLIT_HANDLE_SIZE = 5;
/** Logical visible rectangle and measured browser dimensions; this contains no cell data. */
export interface CalcGridViewport {
  /** Measured scrolling pane dimensions before adding paint overscan. */
  readonly bodyWidth?: number;
  readonly bodyHeight?: number;
  readonly pixelsPerTwip?: number;
  readonly firstColumn: number;
  readonly firstRow: number;
  readonly columns: number;
  readonly rows: number;
  readonly scrollWidth: number;
  readonly scrollLeft: number;
  readonly columnOffset: number;
  /** Column-header height only; body rows use actual native sheet geometry. */
  readonly rowHeight: number;
  /** Physical browser scroll offset; kept distinct from the native logical first row. */
  readonly scrollTop: number;
  /** Native pixel displacement within the first visible row. */
  readonly rowOffset: number;
  /** Physical scroll-track extent supplied by the viewport owner; large logical sheets must not exceed browser CSS geometry limits. */
  readonly scrollHeight: number;
  readonly frozenColumns?: CalcFrozenBand | undefined;
  readonly frozenRows?: CalcFrozenBand | undefined;
  readonly splitColumns?: CalcSplitBand | undefined;
  readonly splitRows?: CalcSplitBand | undefined;
}
/** Outline bitmap and inset sizes at the desktop view's CSS-pixel scale. */
export const SC_OL_BITMAPSIZE = 12;
export const SC_OL_POSOFFSET = 2;

/** Resolves outline controls and shared browser device insets for the active sheet. @param view - Active native view. @param rowHeight - Column header height. @returns Gutter trees and inset dimensions. */
export function calcGridInsets(view: ScViewData, rowHeight: number) {
  const table = view.GetDocument().FetchTable(view.GetTabNumber());
  const outline = view.GetOptions().GetOption(ViewOption.OUTLINER)
    ? table?.GetOutlineTable()
    : undefined;
  const rowOutline = outline?.GetRowArray();
  const columnOutline = outline?.GetColArray();
  /** Measures one native outline window. @param depth - Stored number of levels. @returns Pixels. */
  function size(depth: number): number {
    return depth ? (depth + 1) * SC_OL_BITMAPSIZE + 2 * SC_OL_POSOFFSET + 1 : 0;
  }
  const rowGutter = size(rowOutline?.GetDepth() ?? 0);
  const columnGutter = size(columnOutline?.GetDepth() ?? 0);
  const headerWidth = view.IsHeaderMode() ? 48 : 0;
  const headerHeight = view.IsHeaderMode() ? rowHeight : 0;
  return {
    rowOutline,
    columnOutline,
    rowGutter,
    columnGutter,
    headerWidth,
    headerHeight,
    left: headerWidth + rowGutter,
    top: headerHeight + columnGutter,
  };
}

/** A contiguous visible range and its location in the grid body. */
export interface CalcPaintBand {
  readonly cells: readonly number[];
  readonly first: number;
  readonly last: number;
  readonly offset: number;
  readonly clipStart: number;
  readonly clipEnd?: number;
  readonly leading: boolean;
}

/** Converts one worksheet axis between the clipped browser grid and document coordinates. */
export class CalcGridAxis {
  readonly bands: readonly CalcPaintBand[];
  readonly movingSize: number | undefined;
  private readonly pixels: typeof columnPixels;
  private readonly atPixel: typeof columnAtPixel;
  private readonly first: number;
  private readonly leading: CalcPaintBand | undefined;
  private readonly moving: CalcPaintBand;

  /** Derives native cells for each visible part of a worksheet axis. @param table - Actual sheet. @param viewport - Visible grid. @param horizontal - Column or row axis. @param maximum - Last native index. @param factor - Current device pixels per twip. @returns Axis geometry. */
  constructor(
    private readonly table: ScTable,
    viewport: CalcGridViewport,
    horizontal: boolean,
    private readonly maximum: number,
    private readonly factor = viewport.pixelsPerTwip ?? 1 / 15,
  ) {
    this.movingSize = horizontal ? viewport.bodyWidth : viewport.bodyHeight;
    this.pixels = horizontal ? columnPixels : rowPixels;
    this.atPixel = horizontal ? columnAtPixel : rowAtPixel;
    const visible = horizontal ? visibleColumns : visibleRows;
    const first = (this.first = horizontal ? viewport.firstColumn : viewport.firstRow);
    const count = horizontal ? viewport.columns : viewport.rows;
    const displacement = horizontal ? viewport.columnOffset : viewport.rowOffset;
    const fixed: CalcFrozenBand | undefined = horizontal
      ? viewport.frozenColumns
      : viewport.frozenRows;
    const split = horizontal ? viewport.splitColumns : viewport.splitRows;
    const seam = fixed?.pixels ?? (split ? split.pixels + CALC_SPLIT_HANDLE_SIZE : 0);
    const last = Math.min(maximum, first + count - 1);
    if (fixed)
      this.leading = {
        cells: visible(table, fixed.first, fixed.last),
        first: fixed.first,
        last: fixed.last,
        offset: 0,
        clipStart: 0,
        leading: true,
      };
    else if (split) {
      const end = Math.min(maximum, split.first + split.count - 1);
      this.leading = {
        cells: visible(table, split.first, end),
        first: split.first,
        last: end,
        offset: -split.displacement,
        clipStart: 0,
        clipEnd: split.pixels,
        leading: true,
      };
    }
    this.moving = {
      cells: visible(table, first, last),
      first,
      last,
      offset: seam - displacement,
      clipStart: seam,
      leading: false,
    };
    this.bands = this.leading ? [this.leading, this.moving] : [this.moving];
  }

  /** Locates one actual cell in its paint band. @param band - Current pane axis. @param index - Native cell index. @returns Body coordinate in pixels. */
  Position(band: CalcPaintBand, index: number): number {
    return (
      band.offset +
      (index >= band.first
        ? this.pixels(this.table, band.first, index - 1, this.factor)
        : -this.pixels(this.table, index, band.first - 1, this.factor))
    );
  }

  /** Measures a source span with hidden entries contributing zero pixels. @param first - First index. @param last - Last index. @returns Extent in CSS pixels. */
  Extent(first: number, last: number): number {
    return this.pixels(this.table, first, last, this.factor);
  }

  /** Locates the logical end of a pane for bounded live edits. @param band - Active band. @returns Body pixel limit. */
  PaneEnd(band: CalcPaintBand): number {
    return (
      band.clipEnd ??
      (band.leading ? this.moving.clipStart : band.clipStart + (this.movingSize ?? Infinity))
    );
  }

  /** Adds whole neighboring columns as in ScViewData::EditGrowX. @param band - Active pane. @param first - First edited column. @param last - Last merged column. @param x - Logical start pixel. @param width - Initial edit width. @param required - Draft width. @param direction - Logical growth direction. @returns Extra width before and after the cell. */
  EditGrowX(
    band: CalcPaintBand,
    first: number,
    last: number,
    x: number,
    width: number,
    required: number,
    direction: "before" | "after" | "both",
  ): readonly [number, number] {
    const left = Math.max(0, x - band.clipStart),
      right = Math.max(0, this.PaneEnd(band) - x - width);
    const centered = direction === "both";
    const limit = centered ? 2 * Math.min(left, right) : direction === "before" ? left : right;
    let before = 0,
      after = 0;
    while (width + before + after < required && before + after < limit) {
      const prev = first > band.first && direction !== "after";
      const next = last < band.last && direction !== "before";
      if (!prev && !next) break;
      if (prev) {
        first--;
        before += this.Extent(first, first);
      }
      if (next) {
        last++;
        after += this.Extent(last, last);
      }
    }
    // EditGrowX clips the entire expanded rectangle around its new
    // midpoint. Unequal adjacent columns can shift that midpoint.
    if (centered) {
      const extra = Math.min(limit, before + after);
      const centeredBefore = (extra + before - after) / 2;
      before = Math.max(0, extra - right, Math.min(left, extra, centeredBefore));
      after = extra - before;
    } else {
      before = Math.min(left, before);
      after = Math.min(right, after);
    }
    return [before, after];
  }

  /** Clips a merged span against this pane's boundaries. @param band - Paint pane. @param start - Span origin. @param extent - Span size. @returns Insets from the leading and trailing edges. */
  ClipSpan(band: CalcPaintBand, start: number, extent: number): readonly [number, number] {
    const end = band.clipEnd ?? (band.leading ? this.moving.clipStart : Infinity);
    return [Math.max(0, band.clipStart - start), Math.max(0, start + extent - end)];
  }

  /** Returns the original leading or trailing pane for an axis position. @param pixel - Physical coordinate within the grid body. @returns Active paint band. */
  BandAt(pixel: number): CalcPaintBand {
    return this.leading && pixel < this.moving.clipStart ? this.leading : this.moving;
  }

  /** Maps a selection relative to its capturing pane, even beyond the divider. @param pixel - Body pixel. @param band - Capturing pane. @returns Sheet index before merge repair. */
  SelectionHit(pixel: number, band: CalcPaintBand): number {
    const origin = this.pixels(this.table, 0, band.first - 1, this.factor);
    return this.atPixel(
      this.table,
      Math.max(0, origin + pixel - band.offset),
      this.maximum,
      this.factor,
    );
  }

  /** Maps ScHeaderControl::GetMousePos within the captured header. @param pixel - Logical worksheet coordinate. @param band - Pressed header band. @returns Native row or column. */
  HeaderHit(pixel: number, band: CalcPaintBand): number {
    const point = Math.floor(pixel);
    if (point < band.offset) return band.first;
    // The native scan stops after the first boundary beyond the window.
    const index = this.SelectionHit(Math.min(point, this.PaneEnd(band)), band);
    const start = this.Position(band, index);
    const end = start + this.Extent(index, index) - 1;
    // A boundary owns five pixels on either side of its inclusive last pixel.
    if (point > end + 5) return Math.min(index + 1, this.maximum);
    if (index > band.first && point < start + 5 && point < end - 5) return index - 1;
    return index;
  }

  /** Maps a physical body point to the cell in its own visible pane. @param pixel - Pointer coordinate within the body. @returns Actual source index. */
  Hit(pixel: number): number {
    const band = this.BandAt(pixel);
    const start = band.cells[0] ?? this.first;
    const locked = band.leading && band.clipEnd === undefined;
    const last = band.leading ? (band.cells.at(-1) ?? start) : this.maximum;
    const delta = pixel - band.offset;
    return this.atPixel(
      this.table,
      this.pixels(this.table, 0, start - 1, this.factor) + (locked ? Math.max(0, delta) : delta),
      last,
      this.factor,
    );
  }
}

/** Determines the amount of a cell clipped by a neighboring pane. @param band - Pane along the axis. @param start - Cell edge in body pixels. @param size - Cell extent. @returns Inset distances. */
export function cellInsets(
  band: CalcPaintBand,
  start: number,
  size: number,
): readonly [number, number] {
  const near =
    band.clipStart || band.clipEnd !== undefined ? Math.max(0, band.clipStart - start) : 0;
  const far = band.clipEnd === undefined ? 0 : Math.max(0, start + size - band.clipEnd);
  return [near, far];
}

/** Formats a nonempty clipping rectangle. @param top - Top inset. @param right - Right inset. @param bottom - Bottom inset. @param left - Left inset. @param rtl - Whether to mirror horizontal clipping. @returns Optional CSS clipping rectangle. */
export function paneClip(
  top: number,
  right: number,
  bottom: number,
  left: number,
  rtl = false,
): string | undefined {
  return top || right || bottom || left
    ? `inset(${top}px ${rtl ? left : right}px ${bottom}px ${rtl ? right : left}px)`
    : undefined;
}

/** Finds the first visible representative of the source span in this pane. @param band - Native paint band. @param first - Source range start. @param last - Source range end. @returns Visible coordinate. */
export function firstVisible(band: CalcPaintBand, first: number, last: number): number | undefined {
  return band.cells.find(
    /** Checks the intersection with the span. @param index - Visible coordinate. @returns Whether the coordinate is in range. */
    (index) => index >= first && index <= last,
  );
}

/** Applies ScOutputData::DrawRefMark to a copy so painting never changes formula endpoints. @param view - Current sheet view. @param reference - Logical formula range. @returns Ordered bounds including a merged end cell. */
export function getReferencePaintRange(view: ScViewData, reference: ScRange): ScRange {
  const range = new ScRange(reference);
  range.PutInOrder();
  const [, , firstTab, right, bottom, lastTab] = range.GetVars();
  const tab = view.CurrentTabForData();
  if (tab < firstTab || tab > lastTab) return range;
  const lastCol: [number] = [right],
    lastRow: [number] = [bottom];
  view.GetDocument().ExtendMerge(right, bottom, lastCol, lastRow, tab);
  range.aEnd.SetCol(lastCol[0]);
  range.aEnd.SetRow(lastRow[0]);
  return range;
}

/** Finds the first and last visible edges once per reference, retaining the logical
 * range for merged anchors and membership tests.
 * @param table - Current sheet.
 * @param range - Ordered, merge-expanded paint range.
 * @returns Source and visible bounds, or null for a fully hidden span.
 */
export function referenceEdges(table: ScTable, range: ScRange) {
  let [left, top, , right, bottom] = range.GetVars();
  const boundary: [number] = [0];
  if (table.ColHidden(left, undefined, boundary)) left = boundary[0] + 1;
  if (table.RowHidden(top, undefined, boundary)) top = boundary[0] + 1;
  if (table.ColHidden(right, boundary)) right = boundary[0] - 1;
  if (table.RowHidden(bottom, boundary)) bottom = boundary[0] - 1;
  return left > right || top > bottom ? null : { range, left, top, right, bottom };
}

/** Resolves the original merge rectangle, including a hidden origin, from the document attributes. @param document - Actual Calc document. @param cell - Visible candidate. @param pattern - Actual candidate attributes. @returns Complete source range, if merged. */
export function getMergedCellRange(
  document: ScDocument,
  cell: ScAddress,
  pattern: ScPatternAttr,
): ScRange | undefined {
  const overlap = (pattern.GetItem(ATTR_MERGE_FLAG) as ScMergeFlagAttr).IsOverlapped();
  const tab = cell.Tab();
  const [col, row] = overlap
    ? document.SkipOverlapped(cell.Col(), cell.Row(), tab)
    : [cell.Col(), cell.Row()];
  const anchor = overlap ? document.GetPattern(new ScAddress(col, row, tab)) : pattern;
  const merge = anchor?.GetItem(ATTR_MERGE) as ScMergeAttr | undefined;
  if (!merge?.IsMerged()) return undefined;
  return new ScRange(
    col,
    row,
    tab,
    col + merge.GetColMerge() - 1,
    row + merge.GetRowMerge() - 1,
    tab,
  );
}

/** Emits the native A1 column header alphabet without locale-dependent case or numeric coercion. @param column - Valid zero-based column. @returns Column label. */
export function columnLabel(column: number): string {
  let label = "";
  for (let value = column + 1; value > 0; value = Math.floor((value - 1) / 26))
    label = String.fromCharCode(65 + ((value - 1) % 26)) + label;
  return label;
}

/** Locates a browser pointer from the logical start of the worksheet client. @param client - Scroll container. @param x - Client pointer x coordinate. @returns Logical inline offset. */
export function calcGridInlineOffset(client: HTMLElement, x: number): number {
  const bounds = client.getBoundingClientRect();
  const left = bounds.left + client.clientLeft;
  // GetPosFromPixel mirrors the containing pixel, including both ends of
  // the client. A fractional pointer still belongs to the same CSS pixel.
  const offset = x - left;
  return client.dir === "rtl"
    ? (client.clientWidth || bounds.width) - 1 - Math.floor(offset)
    : offset;
}

/** Maps positive worksheet offsets to or from the browser's signed RTL scroll track. @param client - Scroll container. @param pixels - Either physical or logical offset. @returns Mirrored offset. */
export function calcGridScrollX(client: HTMLElement, pixels: number): number {
  return client.dir === "rtl" ? -pixels : pixels;
}

/** Clips an overlay to the actual row and column pane. @param inset - Inline and block grid insets. @param x - Column band. @param y - Row band. @param rtl - Mirrored sheet. @returns CSS inset shape. */
export function calcGridPaneClip(
  [inline, top]: readonly [number, number],
  x: CalcPaintBand,
  y: CalcPaintBand,
  rtl = false,
): string {
  const start = `${inline + x.clipStart}px`;
  const end = x.clipEnd === undefined ? "0px" : `max(0px, 100% - ${inline + x.clipEnd}px)`;
  const bottom = y.clipEnd === undefined ? "0px" : `max(0px, 100% - ${top + y.clipEnd}px)`;
  return `inset(${top + y.clipStart}px ${rtl ? start : end} ${bottom} ${rtl ? end : start})`;
}

/** Resolves the native column and row header highlight from a simple selection or the current cell. @param view - Active worksheet view. @param enabled - Source HighlightSelection preference. @returns Range to highlight, if present. */
export function getGridHeaderMark(view: ScViewData, enabled: boolean): ScRange | undefined {
  if (!enabled) return undefined;
  const range = new ScRange();
  const type = view.GetSimpleArea(range);
  return type === ScMarkType.SC_MARK_SIMPLE || type === ScMarkType.SC_MARK_SIMPLE_FILTERED
    ? range
    : undefined;
}
