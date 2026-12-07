/** @fileoverview Connects native Calc page-break tracking to measured browser pane coordinates. */
import { useLayoutEffect, useRef, useState, type PointerEvent, type RefObject } from "react";
import { useWindowTracking } from "../../../vcl/browser/use-window-tracking";
import { ScAddress } from "../../inc/address";
import { SheetSplitMode } from "../../source/core/data/document.sheet-visibility";
import { ScSplitPos } from "../../source/ui/inc/viewdata";
import type { ScPageBreakData } from "../../source/ui/docshell/pagedata";
import type { ScViewData } from "../../source/ui/view/viewdata";
import {
  HitPageBreak,
  PagebreakMove,
  ScPageBreakDragMode,
  type ScPageBreakDrag,
  type ScPageBreakHit,
  type ScPageBreakPoint,
} from "../../source/ui/view/gridwin2.page-break";
import { calcGridInlineOffset, getMergedCellRange, type CalcGridAxis } from "./calc-grid-axis";

/** Supplies the real view's existing pane scrolling and release bindings. */
export interface ScPageBreakDragBindings {
  readonly commit: (hit: ScPageBreakHit, drag: ScPageBreakDrag) => void;
  readonly pan: (
    grid: HTMLDivElement,
    dx: number,
    dy: number,
    leadingX: boolean,
    leadingY: boolean,
  ) => void;
}

/** Current browser mapping of the source page-break surface. */
interface PageBreakGeometry {
  readonly xAxis: CalcGridAxis;
  readonly yAxis: CalcGridAxis;
  readonly headerWidth: number;
  readonly headerHeight: number;
}

/** Borrowed client pointer coordinates. */
type ClientPoint = Readonly<Pick<globalThis.PointerEvent, "clientX" | "clientY">>;

const mode = ScPageBreakDragMode;
const SCROLL_INTERVAL = 10;

/** Projects native cursor kinds to browser resize cursors. @param hit - Original hovered edge or break. @returns CSS cursor when a page boundary owns the pointer. */
function cursorFor(hit: ScPageBreakDragMode): string | undefined {
  switch (hit) {
    case mode.Left:
    case mode.Right:
    case mode.ColumnBreak:
      return "ew-resize";
    case mode.Top:
    case mode.Bottom:
    case mode.RowBreak:
      return "ns-resize";
    case mode.TopLeft:
    case mode.BottomRight:
      return "nwse-resize";
    case mode.TopRight:
    case mode.BottomLeft:
      return "nesw-resize";
    default:
      return undefined;
  }
}

/** Converts a native one-cell scroll into logical pane pixels. @param axis - Column or row geometry. @param leading - Whether to scroll the normal leading pane. @param direction - Negative, zero or positive scroll. @returns Logical pane delta. */
function scrollStep(axis: CalcGridAxis, leading: boolean, direction: number): number {
  if (!direction) return 0;
  const band = leading ? axis.bands[0] : axis.bands.at(-1);
  if (!band) return 0;
  const index = Math.max(0, band.first + Math.min(0, direction));
  return direction * Math.max(1, axis.Extent(index, index));
}

/** Measures the pointer relative to the current cell of its independently visible pane. @param grid - Actual browser grid. @param pointer - Location in browser client pixels. @param geometry - Current measured logical pane device. @param view - Native view data. @param snap - Whether to measure the full cell merge for GetMouseQuadrant. @returns Native position and physical panning direction. */
function measure(
  grid: HTMLDivElement,
  pointer: ClientPoint,
  geometry: PageBreakGeometry,
  view: ScViewData,
  snap = false,
) {
  const { xAxis, yAxis, headerWidth, headerHeight } = geometry;
  const bounds = grid.getBoundingClientRect();
  const physicalX = calcGridInlineOffset(grid, pointer.clientX);
  const physicalY = pointer.clientY - bounds.top;
  const x = physicalX - headerWidth;
  const y = physicalY - headerHeight;
  const xBand = xAxis.BandAt(x);
  const yBand = yAxis.BandAt(y);
  const document = view.GetDocument();
  const cell = new ScAddress(xAxis.Hit(x), yAxis.Hit(y), view.CurrentTabForData());
  const pattern = document.GetPattern(cell);
  const merge = pattern && getMergedCellRange(document, cell, pattern);
  const column = merge ? merge.aStart.Col() : cell.Col();
  const row = merge ? merge.aStart.Row() : cell.Row();
  const point: ScPageBreakPoint = {
    column,
    row,
    x: x - xAxis.Position(xBand, column),
    y: y - yAxis.Position(yBand, row),
    width: xAxis.Extent(column, snap && merge ? merge.aEnd.Col() : column),
    height: yAxis.Extent(row, snap && merge ? merge.aEnd.Row() : row),
    rtl: grid.dir === "rtl",
  };
  const width = grid.clientWidth || bounds.width;
  const height = grid.clientHeight || bounds.height;
  return {
    point,
    xBand,
    yBand,
    inside: x >= 0 && y >= 0 && physicalX < (width || Infinity) && physicalY < (height || Infinity),
    dx: physicalX < 0 ? -1 : width && physicalX >= width ? 1 : 0,
    dy: physicalY < 0 ? -1 : height && physicalY >= height ? 1 : 0,
  };
}

/** Connects source hit detection, page dragging, capture cancellation and scrolling. @param grid - Active worksheet grid. @param view - Native view owner. @param data - Preview data when Page Break Preview is active. @param geometry - Current browser pane mapping. @param bindings - View scroll and release actions. @param enabled - Current input gesture admission. @returns Browser handlers, current cursor and drag rectangle. */
export function useScPageBreakDrag(
  grid: RefObject<HTMLDivElement | null>,
  view: ScViewData,
  data: ScPageBreakData | undefined,
  geometry: PageBreakGeometry,
  bindings: ScPageBreakDragBindings | undefined,
  enabled: boolean,
) {
  const active = Boolean(enabled && data && bindings);
  const tracking = useWindowTracking(
    active,
    view.GetDocument().FetchTable(view.GetTabNumber()) ?? view,
  );
  const currentGeometry = useRef(geometry);
  const isTracking = useRef(false);
  const [hover, setHover] = useState(mode.None);
  const [drag, setDrag] = useState<ScPageBreakDrag>();
  useLayoutEffect(
    /** Updates the borrowed pane geometry after a native viewport change. @returns Nothing. */
    () => {
      currentGeometry.current = geometry;
    },
    [geometry],
  );

  /** Reads the active preview hit only over the actual scroll client. @param pointer - Current browser pointer. @returns Original boundary admission. */
  function hitAt(pointer: ClientPoint): ScPageBreakHit | undefined {
    const client = grid.current;
    if (!active || !client || !data) return undefined;
    const { inside, point } = measure(client, pointer, currentGeometry.current, view);
    return inside ? HitPageBreak(data, point) : undefined;
  }

  /** Updates the native page boundary pointer without changing selection. @param event - Hovering browser pointer. @returns Nothing. */
  function onPointerMove(event: PointerEvent<HTMLDivElement>): void {
    if (!isTracking.current && !event.buttons)
      setHover(
        event.target instanceof HTMLElement &&
          event.target.closest("button,input,textarea,[contenteditable]")
          ? mode.None
          : (hitAt(event)?.mode ?? mode.None),
      );
  }

  /** Clears the page-specific hover pointer when leaving the worksheet. @returns Nothing. */
  function onPointerLeave(): void {
    if (!isTracking.current) setHover(mode.None);
  }

  /** Admits an original page boundary before ordinary cell pointer tracking. @param event - Current grid button press. @returns Nothing. */
  function onPointerDownCapture(event: PointerEvent<HTMLDivElement>): void {
    const client = grid.current;
    if (
      event.button !== 0 ||
      event.detail > 1 ||
      !client ||
      !bindings ||
      (event.target instanceof HTMLElement &&
        event.target.closest("button,input,textarea,[contenteditable]"))
    )
      return;
    const source = hitAt(event);
    if (!source) return;
    const hit = source;
    const clientGrid = client;
    const actions = bindings;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const layout = view.GetPaneLayout();
    const horizontalFixed = layout?.horizontalMode === SheetSplitMode.FIX;
    const verticalFixed = layout?.verticalMode === SheetSplitMode.FIX;
    const { xBand: sourceX, yBand: sourceY } = measure(
      clientGrid,
      event,
      currentGeometry.current,
      view,
    );
    let leadingX = sourceX.leading;
    let leadingY = sourceY.leading;

    /** Advances the matching fixed pane once tracking crosses its forward edge. @param trailingX - Pointer has reached the moving horizontal pane. @param trailingY - Pointer has reached the moving vertical pane. @returns Nothing. */
    function promote(trailingX: boolean, trailingY: boolean) {
      const active = view.GetActivePart();
      const right = horizontalFixed && leadingX && trailingX;
      const bottom = verticalFixed && leadingY && trailingY;
      const startingPart = (!leadingX && layout?.horizontalMode ? 1 : 0) | (!leadingY ? 2 : 0);
      if (startingPart === active && (right || bottom))
        view.SetActivePart(
          (active |
            (right ? ScSplitPos.SC_SPLIT_TOPRIGHT : 0) |
            (bottom ? ScSplitPos.SC_SPLIT_BOTTOMLEFT : 0)) as ScSplitPos,
        );
      if (right) leadingX = false;
      if (bottom) leadingY = false;
    }

    /** Updates the snap and viewport until the original pointer returns or releases. @param pointer - Tracked browser pointer. @returns Nothing. */
    function move(pointer: ClientPoint): void {
      clearTimeout(timer);
      const geometry = currentGeometry.current;
      const { point, dx, dy, xBand, yBand } = measure(clientGrid, pointer, geometry, view, true);
      promote(!xBand.leading, !yBand.leading);
      const next = PagebreakMove(hit, point);
      setDrag(
        /** Repaints only when the source boundary or visibility has changed. @param previous - Previous overlay. @returns Current overlay. */
        (previous) =>
          previous?.column === next.column &&
          previous.row === next.row &&
          previous.hidden === next.hidden
            ? previous
            : next,
      );
      if (dx || dy) {
        actions.pan(
          clientGrid,
          scrollStep(geometry.xAxis, leadingX, horizontalFixed && leadingX ? 0 : dx),
          scrollStep(geometry.yAxis, leadingY, verticalFixed && leadingY ? 0 : dy),
          leadingX,
          leadingY,
        );
        timer = setTimeout(
          /** Repeats the original out-of-client scroll at the source timer interval. @returns Nothing. */
          () => move(pointer),
          SCROLL_INTERVAL,
        );
      }
    }

    event.stopPropagation();
    tracking.StartTracking(event, {
      onStart:
        /** Retains the original source hit before the cell grid can process the click. @returns Nothing. */
        () => {
          isTracking.current = true;
          setHover(hit.mode);
          move(event);
        },
      onMove: move,
      onEnd:
        /** Releases the native drag and commits the actual final position only when accepted. @param cancelled - Whether the window cancelled the drag. @param pointer - Actual final pointer position. @returns Nothing. */
        (cancelled, pointer) => {
          clearTimeout(timer);
          isTracking.current = false;
          setDrag(undefined);
          setHover(mode.None);
          if (cancelled || !pointer) return;
          const { point } = measure(clientGrid, pointer, currentGeometry.current, view, true);
          actions.commit(hit, PagebreakMove(hit, point));
        },
    });
  }

  return {
    drag: active ? drag : undefined,
    cursor: active ? cursorFor(hover) : undefined,
    handlers: { onPointerMove, onPointerLeave, onPointerDownCapture },
  };
}
