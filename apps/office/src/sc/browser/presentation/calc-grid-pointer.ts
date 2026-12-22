/** @fileoverview Shared pane geometry for native Calc grid pointer tracking. */
import { ScAddress } from "../../inc/address";
import { SheetSplitMode } from "../../source/core/data/document.sheet-visibility";
import { ScSplitPos, type ScViewData } from "../../source/ui/view/viewdata";
import { calcGridInlineOffset, getMergedCellRange, type CalcGridAxis } from "./calc-grid-axis";

/** Current browser mapping of the native worksheet surface. */
export interface CalcGridPointerGeometry {
  readonly xAxis: CalcGridAxis;
  readonly yAxis: CalcGridAxis;
  readonly headerWidth: number;
  readonly headerHeight: number;
}

/** Borrowed client pointer coordinates. */
export type CalcGridClientPoint = Readonly<Pick<globalThis.PointerEvent, "clientX" | "clientY">>;

/** Converts a native one-cell scroll into logical pane pixels. @param axis - Column or row geometry. @param leading - Whether to scroll the normal leading pane. @param direction - Negative, zero or positive scroll. @returns Logical pane delta. */
export function calcGridScrollStep(
  axis: CalcGridAxis,
  leading: boolean,
  direction: number,
): number {
  if (!direction) return 0;
  const band = leading ? axis.bands[0] : axis.bands.at(-1);
  if (!band) return 0;
  const index = Math.max(0, band.first + Math.min(0, direction));
  return direction * Math.max(1, axis.Extent(index, index));
}

/** Maps the browser client to ScGridWindow, excluding the separate header and outline windows.
 * @param grid - Scrollable grid.
 * @param pointer - Captured client point.
 * @param geometry - Worksheet insets.
 * @param selection - Apply the zero pixel adjustment from ScViewFunctionSet::SetCursorAtPoint.
 * @returns Coordinates and extents of the worksheet body.
 */
export function calcGridBodyPoint(
  grid: HTMLDivElement,
  pointer: CalcGridClientPoint,
  geometry: CalcGridPointerGeometry,
  selection = false,
) {
  const bounds = grid.getBoundingClientRect();
  const x = calcGridInlineOffset(grid, pointer.clientX) - geometry.headerWidth;
  const y = pointer.clientY - bounds.top - grid.clientTop - geometry.headerHeight;
  return {
    x: selection && x === 0 ? -1 : x,
    y: selection && y === 0 ? -1 : y,
    width: (grid.clientWidth || bounds.width || Infinity) - geometry.headerWidth,
    height: (grid.clientHeight || bounds.height || Infinity) - geometry.headerHeight,
  };
}

/** Measures the pointer relative to the current cell of its independently visible pane. @param grid - Actual browser grid. @param pointer - Location in browser client pixels. @param geometry - Current measured logical pane device. @param view - Native view data. @param snap - Measure the full merge for GetMouseQuadrant and apply selection edges for AutoFill. @returns Native position and physical panning direction. */
export function measureCalcGridPointer(
  grid: HTMLDivElement,
  pointer: CalcGridClientPoint,
  geometry: CalcGridPointerGeometry,
  view: ScViewData,
  snap: boolean | "fill" = false,
) {
  const { xAxis, yAxis } = geometry;
  const body = calcGridBodyPoint(grid, pointer, geometry, snap === "fill");
  const { x, y, width, height } = body;
  const xBand = xAxis.BandAt(x);
  const yBand = yAxis.BandAt(y);
  const document = view.GetDocument();
  const cell = new ScAddress(xAxis.Hit(x), yAxis.Hit(y), view.CurrentTabForData());
  const pattern = document.GetPattern(cell);
  const merge = pattern && getMergedCellRange(document, cell, pattern);
  const column = merge ? merge.aStart.Col() : cell.Col();
  const row = merge ? merge.aStart.Row() : cell.Row();
  const point = {
    column,
    row,
    x: x - xAxis.Position(xBand, column),
    y: y - yAxis.Position(yBand, row),
    width: xAxis.Extent(column, snap && merge ? merge.aEnd.Col() : column),
    height: yAxis.Extent(row, snap && merge ? merge.aEnd.Row() : row),
    rtl: grid.dir === "rtl",
  };
  return {
    point,
    body,
    xBand,
    yBand,
    inside: x >= 0 && y >= 0 && x < width && y < height,
    dx: x < 0 ? -1 : x >= width ? 1 : 0,
    dy: y < 0 ? -1 : y >= height ? 1 : 0,
  };
}

/** Applies ScViewFunctionSet::CalcUpdateInterval and the VCL selection timer floor.
 * @param grid - Browser grid including headers.
 * @param pointer - Captured client coordinates.
 * @param geometry - Sheet header extents.
 * @returns Delay in milliseconds for the faster axis.
 */
export function calcSelectionDelay(
  grid: HTMLDivElement,
  pointer: CalcGridClientPoint,
  geometry: CalcGridPointerGeometry,
): number {
  const bounds = grid.getBoundingClientRect();
  const host = grid.ownerDocument.defaultView;
  const rtl = grid.dir === "rtl";
  const left = bounds.left + grid.clientLeft + (rtl ? 0 : geometry.headerWidth);
  const right = bounds.left + grid.clientLeft + grid.clientWidth - (rtl ? geometry.headerWidth : 0);
  const top = bounds.top + grid.clientTop + geometry.headerHeight;
  const bottom = bounds.top + grid.clientTop + grid.clientHeight;
  const acceleration = Math.max(
    0,
    (left - pointer.clientX) / Math.max(1, left),
    (pointer.clientX - right) / Math.max(1, (host?.innerWidth ?? right) - right),
    (top - pointer.clientY) / Math.max(1, top),
    (pointer.clientY - bottom) / Math.max(1, (host?.innerHeight ?? bottom) - bottom),
  );
  return Math.max(25, Math.trunc(300 * (1 - acceleration)));
}

/** Coordinates retained by the selection engine without keeping a live event. */
type MovePoint = CalcGridClientPoint & { readonly target?: EventTarget | null };

/** Shares VCL SelectionEngine timing across the worksheet, AutoFill and headers.
 * @param grid - Live worksheet client.
 * @param grid.current - Mounted grid or null after teardown.
 * @param getGeometry - Current worksheet insets.
 * @param kind - Captured surface.
 * @param apply - Applies one accepted pointer sample.
 * @returns Gesture-local selection timer controls.
 */
export function calcSelectionWatchdog(
  grid: { readonly current: HTMLDivElement | null },
  getGeometry: () => CalcGridPointerGeometry,
  kind: "cell" | "column" | "row",
  apply: (pointer: MovePoint, body: ReturnType<typeof calcGridBodyPoint>) => void,
) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let pending: MovePoint | undefined;
  /** Mirrors SelectionEngine::ImpWatchDog. Replay the latest outside coordinates against the current viewport. @returns Nothing. */
  function repeat(): void {
    timer = undefined;
    if (pending) move(pending);
  }
  /** In-client moves take effect immediately. Outside moves share the active VCL deadline. @param pointer - Current client coordinates. @returns Nothing. */
  function move(pointer: MovePoint): void {
    const client = grid.current;
    if (!client) return;
    const geometry = getGeometry();
    // The selection engine checks the unadjusted window point before Calc maps zero to -1.
    const body = calcGridBodyPoint(client, pointer, geometry);
    const { x, y, width, height } = body;
    const outside =
      client.clientHeight > 0 &&
      client.clientWidth > 0 &&
      ((kind !== "row" && (x < 0 || x >= width)) || (kind !== "column" && (y < 0 || y >= height)));
    pending = outside
      ? { clientX: pointer.clientX, clientY: pointer.clientY, target: null }
      : undefined;
    if (outside && timer !== undefined) return;
    clearTimeout(timer);
    timer = setTimeout(
      repeat,
      outside && kind === "cell" ? calcSelectionDelay(client, pointer, geometry) : 50,
    );

    apply(pointer, body);
  }
  return {
    move,
    /** Header presses and frozen pane switches restore the default repeat interval. @returns Nothing. */
    resetInterval() {
      clearTimeout(timer);
      timer = setTimeout(repeat, 50);
    },
    /** Stops tracking without replaying a pending sample. @returns Nothing. */
    stop() {
      clearTimeout(timer);
      pending = undefined;
    },
  };
}

/** One native ScTabView scroll followed by synchronous pane measurement. */
export type CalcDragPan = (
  grid: HTMLDivElement,
  dx: number,
  dy: number,
  leadingX: boolean,
  leadingY: boolean,
) => Pick<CalcGridPointerGeometry, "xAxis" | "yAxis"> | undefined;

/** Shares the scrolling and pane switch in ScGridWindow::RFMouseMove and PagebreakMove.
 * @param grid - Capturing worksheet.
 * @param view - Active Calc view.
 * @param start - Initial pointer.
 * @param geometry - Initial pane layout.
 * @param pan - Scrolls by native cells.
 * @returns Captured origin and a sampler for moves and release.
 */
export function calcGridDrag(
  grid: HTMLDivElement,
  view: ScViewData,
  start: CalcGridClientPoint,
  geometry: CalcGridPointerGeometry,
  pan: CalcDragPan,
) {
  const layout = view.GetPaneLayout();
  const fixedX = layout?.horizontalMode === SheetSplitMode.FIX;
  const fixedY = layout?.verticalMode === SheetSplitMode.FIX;
  const origin = calcGridBodyPoint(grid, start, geometry);
  let leadingX = geometry.xAxis.BandAt(origin.x).leading;
  let leadingY = geometry.yAxis.BandAt(origin.y).leading;
  let pane = ((!leadingX && layout?.horizontalMode ? 1 : 0) | (!leadingY ? 2 : 0)) as ScSplitPos;
  return {
    pane,
    /** Scroll before hit testing, including on mouse up. @param pointer - Current event. @param current - Latest rendered axes. @returns Snapped cell and repeat flag. */
    sample(pointer: CalcGridClientPoint, current: CalcGridPointerGeometry) {
      const { x, y, width, height } = calcGridBodyPoint(grid, pointer, current);
      const right = fixedX && leadingX && !current.xAxis.BandAt(x).leading;
      const down = fixedY && leadingY && !current.yAxis.BandAt(y).leading;
      if (pane === view.GetActivePart() && (right || down)) {
        pane = (pane |
          (right ? ScSplitPos.SC_SPLIT_TOPRIGHT : 0) |
          (down ? ScSplitPos.SC_SPLIT_BOTTOMLEFT : 0)) as ScSplitPos;
        view.SetActivePart(pane);
      }
      if (right) leadingX = false;
      if (down) leadingY = false;
      const dx = x < 0 ? -1 : x >= width ? 1 : 0;
      const dy = y < 0 ? -1 : y >= height ? 1 : 0;
      const repeat = !!(dx || dy);
      const axes = repeat
        ? pan(grid, fixedX && leadingX ? 0 : dx, fixedY && leadingY ? 0 : dy, leadingX, leadingY)
        : undefined;
      const { point } = measureCalcGridPointer(
        grid,
        pointer,
        axes ? { ...current, ...axes } : current,
        view,
        true,
      );
      return { point, repeat };
    },
  };
}
