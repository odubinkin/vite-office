/** @fileoverview Shared pane geometry for native Calc grid pointer tracking. */
import { ScAddress } from "../../inc/address";
import type { ScViewData } from "../../source/ui/view/viewdata";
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
