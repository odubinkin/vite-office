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

/** Measures the pointer relative to the current cell of its independently visible pane. @param grid - Actual browser grid. @param pointer - Location in browser client pixels. @param geometry - Current measured logical pane device. @param view - Native view data. @param snap - Whether to measure the full cell merge for GetMouseQuadrant. @returns Native position and physical panning direction. */
export function measureCalcGridPointer(
  grid: HTMLDivElement,
  pointer: CalcGridClientPoint,
  geometry: CalcGridPointerGeometry,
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
  const point = {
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
  const left = bounds.left + (rtl ? 0 : geometry.headerWidth);
  const right = bounds.left + grid.clientWidth - (rtl ? geometry.headerWidth : 0);
  const top = bounds.top + geometry.headerHeight;
  const bottom = bounds.top + grid.clientHeight;
  const acceleration = Math.max(
    0,
    (left - pointer.clientX) / Math.max(1, left),
    (pointer.clientX - right) / Math.max(1, (host?.innerWidth ?? right) - right),
    (top - pointer.clientY) / Math.max(1, top),
    (pointer.clientY - bottom) / Math.max(1, (host?.innerHeight ?? bottom) - bottom),
  );
  return Math.max(25, Math.trunc(300 * (1 - acceleration)));
}
