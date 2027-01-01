/** @fileoverview Bounded browser scroll track for the active Calc grid window. */
import { ScAddress } from "../../inc/address";
import type { ScMergeAttr } from "../../inc/attrib";
import { ATTR_MERGE } from "../../inc/scitems";
import { SheetSplitMode } from "../../source/core/data/document.sheet-visibility";
import type { ScSplitAxisDevice, ScSplitDevice } from "../../source/ui/view/tabview";
import { GetFollowOrigin, type ScFollowMode } from "../../source/ui/view/tabview.page";
import type { ScGridWindowSize } from "../../source/ui/view/viewdata.page";
import type { ScTable } from "../../inc/table";
import {
  ScHSplitPos,
  ScVSplitPos,
  type ScSplitPos,
  type ScViewData,
} from "../../source/ui/view/viewdata";
import { columnAtPixel, columnPixels } from "../presentation/column-geometry";
import { rowAtPixel, rowPixels } from "../presentation/row-geometry";
import {
  CALC_SPLIT_HANDLE_SIZE,
  calcGridInsets,
  type CalcFrozenBand,
  type CalcGridViewport,
  type CalcSplitBand,
} from "../presentation/calc-grid-axis";

/** Matching pixel offsets of a restored worksheet cell boundary. */
interface ScrollAnchor {
  readonly logical: number;
  readonly physical: number;
}

/** Maps between logical worksheet pixels and the integer DOM scroll track. */
class ScrollAxis {
  private anchor?: ScrollAnchor;

  /** Creates the mapping for one set of measured viewport limits. @param logical - Logical scroll limit. @param physical - Physical scroll limit. @param anchor - Calibrated interior offset. @returns Scroll axis. */
  constructor(
    readonly logical: number,
    readonly physical: number,
    anchor?: ScrollAnchor,
  ) {
    if (anchor && anchor.physical < physical && anchor.logical < logical) this.anchor = anchor;
  }

  /** Anchors an imported cell boundary exactly despite integer DOM scroll offsets. @param origin - Logical cell origin. @returns New calibration, or no calibration at endpoints. */
  Restore(origin: number): ScrollAnchor | undefined {
    if (origin <= 0 || origin >= this.logical || this.physical < 2) return undefined;
    return {
      logical: origin,
      physical: Math.max(1, Math.min(this.physical - 1, Math.round(this.ToPhysical(origin)))),
    };
  }

  /** Projects a DOM offset. @param offset - Browser physical pixels. @returns Logical pixels. */
  ToLogical(offset: number): number {
    const { anchor, logical, physical } = this;
    const position = Math.max(0, Math.min(offset, physical));
    const logicalPosition = !anchor
      ? physical > 0
        ? (position / physical) * logical
        : 0
      : position <= anchor.physical
        ? (position / anchor.physical) * anchor.logical
        : anchor.logical +
          ((position - anchor.physical) / (physical - anchor.physical)) *
            (logical - anchor.logical);
    // Avoid dropping into the previous cell when an inverse ratio loses a few ULPs.
    const integer = Math.round(logicalPosition);
    return Math.abs(integer - logicalPosition) <= Number.EPSILON * logicalPosition * 4
      ? integer
      : logicalPosition;
  }

  /** Projects a logical offset onto a bounded DOM scroll track. @param offset - Logical pixels. @returns Browser physical pixels. */
  ToPhysical(offset: number): number {
    const { anchor, logical, physical } = this;
    const position = Math.max(0, Math.min(offset, logical));
    if (anchor) {
      if (position <= anchor.logical) return (position / anchor.logical) * anchor.physical;
      return (
        anchor.physical +
        ((position - anchor.logical) / (logical - anchor.logical)) * (physical - anchor.physical)
      );
    }
    return logical > 0 ? (position / logical) * physical : 0;
  }
}

/** Derives the fixed band from the actual visible widths or heights before the freeze. @param first - Fixed origin. @param boundary - First movable index. @param size - Grid body span. @param pixels - Measured fixed span. @returns Shown band, if the split fits. */
function frozenBand(
  first: number,
  boundary: number,
  size: number,
  pixels: number,
): CalcFrozenBand | undefined {
  // ScTabView::DoResize leaves a 30-pixel margin for the additional pane.
  return pixels > 0 && pixels <= size - 30
    ? { first, last: boundary - 1, pixels: pixels + 1 }
    : undefined;
}

/** Converts the source absolute splitter position to an available body span. @param twips - Native physical position. @param header - Reserved header pixels. @param size - Client body size. @returns Leading pane size. */
function splitSize(twips: number, header: number, size: number): number {
  const pixels = Math.trunc(twips / 15) - header;
  return pixels > 0 && pixels <= size - 30 ? pixels : 0;
}

/** Measures a scrollable leading band in actual sheet geometry. @param table - Sheet. @param logical - Requested logical offset. @param size - Leading pane size. @param maximum - Axis index limit. @param pixels - Native extent query. @param atPixel - Native coordinate query. @param factor - Device pixels per twip. @returns Actual band geometry and clamped offset. */
function measureLeading(
  table: ScTable,
  logical: number,
  size: number,
  maximum: number,
  pixels: typeof columnPixels,
  atPixel: typeof columnAtPixel,
  factor: number,
): [CalcSplitBand, number] {
  const position = Math.max(0, Math.min(logical, pixels(table, 0, maximum, factor) - size));
  const first = atPixel(table, position, maximum, factor);
  return [
    {
      pixels: size,
      first,
      displacement: position - pixels(table, 0, first - 1, factor),
      count: atPixel(table, position + size, maximum, factor) - first + 1,
    },
    position,
  ];
}

/** Projects native grid positions onto a bounded browser scrollbar on each movable axis. */
export class CalcViewport {
  current: CalcGridViewport = {
    firstColumn: 0,
    firstRow: 0,
    columns: 16,
    rows: 36,
    scrollWidth: 1_000_000,
    scrollLeft: 0,
    columnOffset: 0,
    rowHeight: 22,
    scrollTop: 0,
    rowOffset: 0,
    scrollHeight: 1_000_000,
  };
  private client: { left: number; top: number; width: number; height: number } | undefined;
  private horizontalAnchor: ScrollAnchor | undefined;
  private verticalAnchor: ScrollAnchor | undefined;
  private leadingX = 0;
  private leadingY = 0;
  private pageScroll: { left: number; top: number } | undefined;

  /** Returns the active grid part's measured drawable dimensions. @param view - Native view. @returns Active grid width and height. */
  GetCursorPaneSize(view: ScViewData): ScGridWindowSize {
    if (!this.client) return [0, 0];
    const { width, height } = this.client;
    const { bodyWidth, bodyHeight, frozenColumns, frozenRows, leadingWidth, leadingHeight } =
      this.Axes(view, width, height);
    const part = view.GetActivePart();
    const leftWidth = frozenColumns ? frozenColumns.pixels - 1 : leadingWidth || bodyWidth;
    const topHeight = frozenRows ? frozenRows.pixels - 1 : leadingHeight || bodyHeight;
    return [part & 1 ? bodyWidth : leftWidth, part & 2 ? bodyHeight : topHeight];
  }

  /** Measures the native fit pane bounds without header or splitter space. @param view - Active Calc view. @param wholePage - Use the largest pane for the page fit. @returns Device pixels. */
  GetZoomFitSize(view: ScViewData, wholePage: boolean): ScGridWindowSize {
    if (!this.client?.width || !this.client.height) return [0, 0];
    const { width, height } = this.client;
    const { bodyWidth, bodyHeight, frozenColumns, frozenRows, leadingWidth, leadingHeight } =
      this.Axes(view, width, height);
    const part = view.GetActivePart();
    return [
      frozenColumns
        ? bodyWidth + frozenColumns.pixels - 1
        : wholePage
          ? Math.max(bodyWidth, leadingWidth)
          : part & 1
            ? bodyWidth
            : leadingWidth || bodyWidth,
      frozenRows
        ? bodyHeight + frozenRows.pixels - 1
        : wholePage
          ? Math.max(bodyHeight, leadingHeight)
          : part & 2
            ? bodyHeight
            : leadingHeight || bodyHeight,
    ];
  }

  /** Takes a pending scroll-track update for the attached DOM grid. @returns Physical positions when queued. */
  TakePageScrollPosition(): { left: number; top: number } | undefined {
    const position = this.pageScroll;
    this.pageScroll = undefined;
    return position;
  }

  /** ScTabView::ScrollX/Y for keyboard scrolling in the left and bottom panes. @param view - Active sheet. @param dx - Column movement. @param dy - Row movement. @returns Whether the viewport moved. */
  ScrollByCells(view: ScViewData, dx: number, dy: number): boolean {
    if (!this.client || (!dx && !dy)) return false;
    const { width, height, left, top } = this.client;
    const { table, factor, frozenColumns, frozenRows } = this.Axes(view, width, height);
    const horizontal = dx !== 0;
    if (horizontal && frozenColumns) return false;
    const doc = view.GetDocument();
    const delta = horizontal ? dx : dy;
    const leading = horizontal ? this.current.splitColumns : undefined;
    const old = horizontal ? (leading?.first ?? this.current.firstColumn) : this.current.firstRow;
    const min = horizontal ? 0 : frozenRows ? frozenRows.last + 1 : 0;
    const max = horizontal ? doc.MaxCol() : doc.MaxRow();
    let next = Math.max(min, Math.min(max, old + delta));
    const first: [number] = [next],
      last: [number] = [next];
    if (horizontal ? table.ColHidden(next, first, last) : table.RowHidden(next, first, last)) {
      next = delta > 0 ? Math.min(max, last[0] + 1) : Math.max(min, first[0] - 1);
    }
    if (next === old) return false;
    const pixels = horizontal ? columnPixels : rowPixels;
    const offset =
      leading?.displacement ?? (horizontal ? this.current.columnOffset : this.current.rowOffset);
    const distance =
      (next > old ? pixels(table, old, next - 1, factor) : -pixels(table, next, old - 1, factor)) -
      offset;
    if (leading) {
      this.ScrollLeading(distance, 0);
      return true;
    }
    const position = this.WheelTrailing(
      view,
      left,
      top,
      width,
      height,
      horizontal ? distance : 0,
      horizontal ? 0 : distance,
    );
    this.pageScroll = position;
    this.Measure(position.left, position.top, width, height);
    return true;
  }

  /** Aligns SID_CURRENTCELL even on a repeated address. @param view - Destination worksheet view. @param origin - Cursor before the jump. @param target - Address to reveal independently of the active cell. @returns Whether the pane origin or active part changed. */
  FollowAddress(
    view: ScViewData,
    origin: ScAddress,
    target: readonly [number, number] = [view.GetCurX(), view.GetCurY()],
  ): boolean {
    if (!this.client) return false;
    if (origin.Tab() !== view.GetTabNumber()) {
      // The sheet attachment effect has not yet restored this tab. Measure
      // its own saved panes before deciding which axes need to scroll.
      const { width, height } = this.client;
      const { left, top } = this.Restore(view, width, height);
      this.Measure(left, top, width, height);
      this.Update(view);
    }
    return this.FollowCursor(view, [origin.Col(), origin.Row()], target, "jump");
  }

  /** Aligns the viewport using the native cursor follow policy. @param mode - Command follow mode. @param view - Native view. @param old - Cursor before moving. @param target - New cursor or selection endpoint. @param preserve - Keep the current pane and pixel offset on fully selected axes. @returns Whether scroll or pane state changed. */
  FollowCursor(
    view: ScViewData,
    old: readonly [number, number],
    target: readonly [number, number],
    mode: ScFollowMode,
    preserve?: readonly [boolean, boolean],
  ): boolean {
    if (!this.client) return false;
    const { width, height, left, top } = this.client;
    const axes = this.Axes(view, width, height);
    const { table, frozenColumns, frozenRows } = axes;
    const part = view.GetActivePart();
    const right =
      frozenColumns && !preserve?.[0] ? Number(target[0] > frozenColumns.last) : part & 1;
    const bottom = frozenRows && !preserve?.[1] ? (target[1] > frozenRows.last ? 2 : 0) : part & 2;
    const active = (right | bottom) as ScSplitPos;
    if (active !== part) view.SetActivePart(active);
    const size = this.GetCursorPaneSize(view);
    const corner =
      mode === "jump-end" && target[0] > view.GetRefStartX() && target[1] > view.GetRefStartY();
    const jump = mode === "jump" || mode === "jump-end";
    const merge = jump
      ? (view
          .GetDocument()
          .GetPattern(new ScAddress(...target, view.CurrentTabForData()))
          ?.GetItem(ATTR_MERGE) as ScMergeAttr | undefined)
      : undefined;
    let x = left,
      y = top,
      changed = active !== part;
    for (const axis of [0, 1] as const) {
      if (preserve?.[axis]) continue;
      const horizontal = axis === 0;
      const freeze = horizontal ? frozenColumns : frozenRows;
      if (freeze && target[axis] <= freeze.last) {
        // AlignToCursor scrolls the outgoing pane up to the freeze boundary
        // before activating the fixed pane. Travel within it leaves the other pane alone.
        if (horizontal && part & 1) {
          this.horizontalAnchor = undefined;
          x = 0;
        } else if (!horizontal && part & 2) {
          this.verticalAnchor = undefined;
          y = 0;
        }
        continue;
      }
      const leading = horizontal
        ? !right && this.current.splitColumns
        : !bottom && this.current.splitRows;
      const first =
        (leading ? leading.first : undefined) ??
        (horizontal ? this.current.firstColumn : this.current.firstRow);
      const cellSize = !jump
        ? 0
        : horizontal
          ? columnPixels(
              table,
              target[0],
              target[0] + Math.max(1, merge?.GetColMerge() ?? 1) - 1,
              axes.factor,
            )
          : rowPixels(
              table,
              target[1],
              target[1] + Math.max(1, merge?.GetRowMerge() ?? 1) - 1,
              axes.factor,
            );
      const displacement = leading
        ? leading.displacement
        : horizontal
          ? this.current.columnOffset
          : this.current.rowOffset;
      let origin = GetFollowOrigin(
        view,
        first,
        old[axis],
        target[axis],
        size[axis],
        horizontal,
        mode,
        cellSize,
        corner,
        displacement,
      );
      // CellsAtY counts the terminal row even when clipped. Let the browser
      // track clamp its top to the sheet end so the cursor is fully painted.
      if (!horizontal && target[1] === view.GetDocument().MaxRow()) {
        const clipped = origin === first ? displacement : 0;
        if (rowPixels(table, origin, target[1], axes.factor) - clipped > size[1])
          origin = target[1];
      }
      // Pixel wheel travel can leave the first cell clipped under a heading
      // even when AlignToCursor resolves to the same worksheet index.
      if (origin === first && (target[axis] !== first || !displacement)) continue;
      const pixels = horizontal
        ? columnPixels(table, 0, origin - 1, axes.factor)
        : rowPixels(table, 0, origin - 1, axes.factor);
      if (leading) {
        if (horizontal) this.leadingX = pixels;
        else this.leadingY = pixels;
      } else if (horizontal) {
        const logical = pixels - axes.xBase;
        this.horizontalAnchor = axes.horizontal.Restore(logical);
        x = this.horizontalAnchor?.physical ?? axes.horizontal.ToPhysical(logical);
      } else {
        const logical = pixels - axes.yBase;
        this.verticalAnchor = axes.vertical.Restore(logical);
        y = this.verticalAnchor?.physical ?? axes.vertical.ToPhysical(logical);
      }
      changed = true;
    }
    if (x !== left || y !== top) {
      this.Measure(x, y, width, height);
      this.pageScroll = { left: x, top: y };
    }
    return changed;
  }

  /** Supplies the same measured geometry used for painting and scroll tracks. @param view - Native sheet view. @returns Grid device geometry. */
  SplitDevice(view: ScViewData): ScSplitDevice {
    const doc = view.GetDocument(),
      table = doc.FetchTable(view.GetTabNumber()) as ScTable;
    const factor = view.GetZoomedPixelsPerTwip();
    /** Adapts one measured browser axis to native offset and cell hit-testing. @param size - Visible span. @param header - Header width or height. @param maximum - Last cell index. @param pixels - Axis pixel extent. @param atPixel - Axis hit test. @returns Axis geometry. */
    function axis(
      size: number,
      header: number,
      maximum: number,
      pixels: typeof rowPixels,
      atPixel: typeof rowAtPixel,
    ): ScSplitAxisDevice {
      return {
        size,
        header,
        offset:
          /** Computes signed pixels between cell boundaries. @param first - Origin index. @param index - Target index. @returns Pixel delta. */
          (first, index) =>
            index >= first
              ? pixels(table, first, index - 1, factor)
              : -pixels(table, index, first - 1, factor),
        cellAt:
          /** Finds the actual cell at an absolute pixel position. @param absolutePixel - Pixel from sheet start. @returns Cell index. */
          (absolutePixel) => atPixel(table, absolutePixel, maximum, factor),
      };
    }
    const { left, top } = calcGridInsets(view, this.current.rowHeight);
    return {
      column: axis(this.client?.width ?? 0, left, doc.MaxCol(), columnPixels, columnAtPixel),
      row: axis(this.client?.height ?? 0, top, doc.MaxRow(), rowPixels, rowAtPixel),
    };
  }

  /** Receives the actual browser measurements. @param left - Physical offset. @param top - Physical offset. @param width - Client width. @param height - Client height. @returns Whether the scroll position changed. */
  Measure(left: number, top: number, width: number, height: number): boolean {
    const moved = this.client?.left !== left || this.client.top !== top;
    this.client = { left, top, width, height };
    return moved;
  }

  /** Sets the DOM scroll position for a newly attached sheet. @param view - Native view. @param width - Client width. @param height - Client height. @returns New physical offsets and whether the file supplied an origin. */
  Restore(view: ScViewData, width: number, height: number) {
    this.horizontalAnchor = undefined;
    this.verticalAnchor = undefined;
    this.pageScroll = undefined;
    const layout = view.GetPaneLayout();
    this.leadingX = 0;
    this.leadingY = 0;
    const stored = layout !== undefined;
    if (!stored) return { left: 0, top: 0, stored };
    const {
      table,
      factor,
      horizontal,
      vertical,
      frozenColumns,
      frozenRows,
      leadingWidth,
      leadingHeight,
      xBase,
      yBase,
    } = this.Axes(view, width, height);
    this.leadingX = columnPixels(table, 0, layout.first[0] - 1, factor);
    this.leadingY = rowPixels(table, 0, layout.first[1] - 1, factor);
    const right =
      frozenColumns || leadingWidth ? ScHSplitPos.SC_SPLIT_RIGHT : ScHSplitPos.SC_SPLIT_LEFT;
    const bottom =
      frozenRows || leadingHeight || layout.verticalMode === SheetSplitMode.NONE
        ? ScVSplitPos.SC_SPLIT_BOTTOM
        : ScVSplitPos.SC_SPLIT_TOP;
    const x = columnPixels(table, 0, view.GetPosX(right) - 1, factor) - xBase;
    const y = rowPixels(table, 0, view.GetPosY(bottom) - 1, factor) - yBase;
    this.horizontalAnchor = horizontal.Restore(x);
    this.verticalAnchor = vertical.Restore(y);
    return {
      left: this.horizontalAnchor?.physical ?? horizontal.ToPhysical(x),
      top: this.verticalAnchor?.physical ?? vertical.ToPhysical(y),
      stored,
    };
  }

  /** Moves the left and top normal panes by logical pixels. @param dx - Left horizontal wheel delta. @param dy - Top vertical wheel delta. @returns Nothing. */
  ScrollLeading(dx: number, dy: number): void {
    this.leadingX += dx;
    this.leadingY += dy;
  }
  /** Moves the trailing panes by logical wheel deltas using their DOM scroll tracks. @param view - Native view. @param left - Current physical horizontal offset. @param top - Current physical vertical offset. @param width - Measured client width. @param height - Measured client height. @param dx - Right pane delta. @param dy - Bottom pane delta. @returns Physical offsets. */
  WheelTrailing(
    view: ScViewData,
    left: number,
    top: number,
    width: number,
    height: number,
    dx: number,
    dy: number,
  ) {
    const { horizontal, vertical } = this.Axes(view, width, height);
    if (dx) {
      const x = horizontal.ToLogical(left) + dx;
      this.horizontalAnchor = horizontal.Restore(x);
      left = this.horizontalAnchor?.physical ?? horizontal.ToPhysical(x);
    }
    if (dy) {
      const y = vertical.ToLogical(top) + dy;
      this.verticalAnchor = vertical.Restore(y);
      top = this.verticalAnchor?.physical ?? vertical.ToPhysical(y);
    }
    return { left, top };
  }

  /** Refreshes the visible range and publishes confirmed origins from scroll events. @param view - Native view. @param publish - Whether to publish a measured scroll as the new view origin. @returns Nothing. */
  Update(view: ScViewData, publish = false): void {
    if (!this.client) return;
    const { left, top, width, height } = this.client;
    const document = view.GetDocument();
    // Shell history can notify the presenter before it selects a replacement sheet.
    if (!document.FetchTable(view.GetTabNumber())) return;
    const {
      table,
      factor,
      horizontal,
      vertical,
      bodyWidth,
      bodyHeight,
      frozenColumns,
      frozenRows,
      leadingWidth,
      leadingHeight,
      xBase,
      yBase,
    } = this.Axes(view, width, height);
    const x = horizontal.ToLogical(left) + xBase;
    const y = vertical.ToLogical(top) + yBase;
    const firstColumn = columnAtPixel(table, x, document.MaxCol(), factor);
    const firstRow = rowAtPixel(table, y, document.MaxRow(), factor);
    let splitColumns: CalcSplitBand | undefined;
    let splitRows: CalcSplitBand | undefined;
    if (leadingWidth)
      [splitColumns, this.leadingX] = measureLeading(
        table,
        this.leadingX,
        leadingWidth,
        document.MaxCol(),
        columnPixels,
        columnAtPixel,
        factor,
      );
    if (leadingHeight)
      [splitRows, this.leadingY] = measureLeading(
        table,
        this.leadingY,
        leadingHeight,
        document.MaxRow(),
        rowPixels,
        rowAtPixel,
        factor,
      );
    this.current = {
      ...this.current,
      pixelsPerTwip: factor,
      bodyWidth,
      bodyHeight,
      firstColumn,
      firstRow,
      columns: columnAtPixel(table, x + bodyWidth, document.MaxCol(), factor) - firstColumn + 2,
      rows: rowAtPixel(table, y + bodyHeight, document.MaxRow(), factor) - firstRow + 2,
      scrollLeft: left,
      scrollTop: top,
      columnOffset: x - columnPixels(table, 0, firstColumn - 1, factor),
      rowOffset: y - rowPixels(table, 0, firstRow - 1, factor),
      frozenColumns,
      frozenRows,
      splitColumns,
      splitRows,
    };
    if (publish) {
      const layout = view.GetPaneLayout();
      if (layout && (layout.horizontalMode || layout.verticalMode))
        view.SetPaneOrigins(
          layout.horizontalMode === SheetSplitMode.NONE ? firstColumn : splitColumns?.first,
          splitRows?.first,
          frozenColumns || splitColumns ? firstColumn : undefined,
          frozenRows || splitRows || layout.verticalMode === SheetSplitMode.NONE
            ? firstRow
            : undefined,
        );
      else view.SetUnsplitOrigin(firstColumn, firstRow);
    }
  }

  /** Projects a native column onto the bounded track. @param view - Native view. @param column - Requested column. @param width - Client width. @returns Physical offset. */
  LeftForColumn(view: ScViewData, column: number, width: number): number {
    const { table, factor, horizontal, xBase } = this.Axes(view, width, this.client?.height ?? 0);
    return horizontal.ToPhysical(columnPixels(table, 0, column - 1, factor) - xBase);
  }

  /** Projects a native row onto the bounded track. @param view - Native view. @param row - Requested row. @param height - Client height. @returns Physical offset. */
  TopForRow(view: ScViewData, row: number, height: number): number {
    const { table, factor, vertical, yBase } = this.Axes(view, this.client?.width ?? 0, height);
    return vertical.ToPhysical(rowPixels(table, 0, row - 1, factor) - yBase);
  }

  /** Measures both logical and physical scroll domains from the browser client. @param view - Actual view. @param width - Client width. @param height - Client height. @returns Axis mappings and document dimensions. */
  private Axes(view: ScViewData, width: number, height: number) {
    const document = view.GetDocument();
    const table = document.FetchTable(view.GetTabNumber()) as ScTable;
    const factor = view.GetZoomedPixelsPerTwip();
    const { left: headerWidth, top: headerHeight } = calcGridInsets(view, this.current.rowHeight);
    const widthWithoutHeader = Math.max(1, width - headerWidth);
    const heightWithoutHeader = Math.max(1, height - headerHeight);
    const layout = view.GetPaneLayout();
    const frozenColumns =
      layout?.horizontalMode === SheetSplitMode.FIX
        ? frozenBand(
            layout.first[0],
            layout.horizontalPosition,
            widthWithoutHeader,
            columnPixels(table, layout.first[0], layout.horizontalPosition - 1, factor),
          )
        : undefined;
    const frozenRows =
      layout?.verticalMode === SheetSplitMode.FIX
        ? frozenBand(
            layout.first[1],
            layout.verticalPosition,
            heightWithoutHeader,
            rowPixels(table, layout.first[1], layout.verticalPosition - 1, factor),
          )
        : undefined;
    const leadingWidth =
      layout?.horizontalMode === SheetSplitMode.NORMAL
        ? splitSize(layout.horizontalPosition, headerWidth, widthWithoutHeader)
        : 0;
    const leadingHeight =
      layout?.verticalMode === SheetSplitMode.NORMAL
        ? splitSize(layout.verticalPosition, headerHeight, heightWithoutHeader)
        : 0;
    const bodyWidth =
      widthWithoutHeader -
      (frozenColumns?.pixels ?? (leadingWidth ? leadingWidth + CALC_SPLIT_HANDLE_SIZE : 0));
    const bodyHeight =
      heightWithoutHeader -
      (frozenRows?.pixels ?? (leadingHeight ? leadingHeight + CALC_SPLIT_HANDLE_SIZE : 0));
    const xBase = frozenColumns ? columnPixels(table, 0, frozenColumns.last, factor) : 0;
    const yBase = frozenRows ? rowPixels(table, 0, frozenRows.last, factor) : 0;
    const horizontal = new ScrollAxis(
      Math.max(0, columnPixels(table, 0, document.MaxCol(), factor) - bodyWidth - xBase),
      Math.max(0, this.current.scrollWidth - width),
      this.horizontalAnchor,
    );
    const vertical = new ScrollAxis(
      Math.max(0, rowPixels(table, 0, document.MaxRow(), factor) - bodyHeight - yBase),
      Math.max(0, this.current.scrollHeight - height),
      this.verticalAnchor,
    );
    return {
      table,
      factor,
      horizontal,
      vertical,
      bodyWidth,
      bodyHeight,
      frozenColumns,
      frozenRows,
      leadingWidth,
      leadingHeight,
      xBase,
      yBase,
    };
  }
}
