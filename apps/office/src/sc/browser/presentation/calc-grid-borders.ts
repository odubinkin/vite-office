/** @fileoverview Browser grid borders use native box items and SVX frame styles, projected through the shared CSS line renderer. */
import { SvxShadowLocation as Shadow } from "../../../editeng/inc/svxenum";
import type { SvxShadowItem } from "../../../editeng/source/items/frmitems.shadow";
import type { SvxMarginItem } from "../../../svx/source/items/algitem";
import type { CSSProperties } from "react";
import { Array as FrameArray } from "../../../svx/source/dialog/framelinkarray";
import { Style } from "../../../svx/source/dialog/framelink";
import { browserBorderLine } from "../../../svx/browser/dialog/border-line";
import type { SvxBoxItem } from "../../../editeng/source/items/frmitems";
import { ScAddress } from "../../inc/address";
import type { ScTable } from "../../inc/table";
import type { CalcGridAxis } from "./calc-grid-axis";
import type { ScViewData } from "../../source/ui/inc/viewdata";
/** Transient native frame array and coordinate mapping for the actual visible paint window. */
export interface CalcGridFrames {
  readonly array: FrameArray;
  readonly firstColumn: number;
  readonly rowIndexes: ReadonlyMap<number, number>;
}
/** Populates native style cells with a one-cell halo,following the represented unmerged FillInfo frame path. @param view - Actual view. @param columns - Visible native columns. @param rows - Visible native rows. @returns Actual frame-array paint data. */
export function createCalcGridFrames(
  view: ScViewData,
  columns: readonly number[],
  rows: readonly number[],
): CalcGridFrames {
  const array = new FrameArray(),
    firstColumn = (columns[0] ?? 0) - 1,
    lastColumn = (columns[columns.length - 1] ?? -1) + 1,
    rowIndexes = new Map<number, number>();
  if (columns.length === 0 || rows.length === 0) return { array, firstColumn, rowIndexes };
  const doc = view.GetDocument(),
    tab = view.GetTabNumber(),
    paintRows = [(rows[0] as number) - 1, ...rows, (rows[rows.length - 1] as number) + 1];
  array.Initialize(lastColumn - firstColumn + 1, paintRows.length);
  for (const [index, row] of paintRows.entries()) {
    rowIndexes.set(row, index);
    for (let col = firstColumn; col <= lastColumn; col++) {
      const pattern = doc.GetPattern(new ScAddress(col, row, tab));
      if (!pattern) continue;
      const box = pattern.GetItem(150) as SvxBoxItem,
        x = col - firstColumn;
      array.SetCellStyleLeft(x, index, new Style(box.GetLeft()));
      array.SetCellStyleRight(x, index, new Style(box.GetRight()));
      array.SetCellStyleTop(x, index, new Style(box.GetTop()));
      array.SetCellStyleBottom(x, index, new Style(box.GetBottom()));
    }
  }
  return { array, firstColumn, rowIndexes };
}
/** Assigns each interior seam to the following cell's top/left paint edge as native frame primitive traversal does,avoiding doubled CSS widths. @param frames - Actual frame array. @param col - Native column. @param row - Native row. @param lastColumn - Last visible column. @param lastRow - Last visible row. @param showGrid - Native combined global/sheet grid visibility. @param rtl - Sheet direction. @returns Shared Writer CSS line values. */
export function calcGridBorderStyle(
  frames: CalcGridFrames,
  col: number,
  row: number,
  lastColumn: boolean,
  lastRow: boolean,
  showGrid = true,
  rtl = false,
): CSSProperties {
  const x = col - frames.firstColumn,
    y = frames.rowIndexes.get(row) as number,
    a = frames.array,
    top = a.GetCellStyleTop(x, y),
    left = a.GetCellStyleLeft(x, y),
    right = a.GetCellStyleLeft(x + 1, y),
    bottom = a.GetCellStyleTop(x, y + 1);
  return {
    borderTop: top.GetWidth() ? browserBorderLine(top, false) : undefined,
    [rtl ? "borderRight" : "borderLeft"]: left.GetWidth()
      ? browserBorderLine(left, false)
      : undefined,
    [rtl ? "borderLeft" : "borderRight"]: right.GetWidth()
      ? lastColumn
        ? browserBorderLine(right, false)
        : "none"
      : showGrid
        ? undefined
        : "1px solid transparent",
    borderBottom: bottom.GetWidth()
      ? lastRow
        ? browserBorderLine(bottom, false)
        : "none"
      : showGrid
        ? undefined
        : "1px solid transparent",
  };
}

/** Projects the original merge anchor's box around the complete merged cell. @param box - Effective box item. @param showGrid - Combined grid visibility. @param rtl - Sheet direction. @returns CSS for the four perimeter edges. */
export function calcMergedBorderStyle(
  box: SvxBoxItem,
  showGrid: boolean,
  rtl = false,
): CSSProperties {
  const top = new Style(box.GetTop()),
    right = new Style(box.GetRight()),
    bottom = new Style(box.GetBottom()),
    left = new Style(box.GetLeft());
  const gridEdge = showGrid ? undefined : "1px solid transparent";
  return {
    borderTop: top.GetWidth() ? browserBorderLine(top, false) : undefined,
    [rtl ? "borderLeft" : "borderRight"]: right.GetWidth()
      ? browserBorderLine(right, false)
      : gridEdge,
    borderBottom: bottom.GetWidth() ? browserBorderLine(bottom, false) : gridEdge,
    [rtl ? "borderRight" : "borderLeft"]: left.GetWidth()
      ? browserBorderLine(left, false)
      : undefined,
  };
}

/** Projects the first break at each visible boundary, including breaks before hidden detail. @param table - Actual sheet. @param axis - Painted pane geometry. @param columns - Column break axis. @returns Visible break rules. */
export function calcGridPageBreaks(table: ScTable, axis: CalcGridAxis, columns: boolean) {
  const indices = new Set<number>();
  if (columns) table.GetAllColBreaks(indices, true, true);
  else table.GetAllRowBreaks(indices, true, true);

  const rules: { index: number; pixel: number; leading: boolean; manual: boolean }[] = [];
  for (const [number, band] of axis.bands.entries()) {
    const end = band.clipEnd ?? axis.bands[number + 1]?.clipStart ?? Infinity;
    let lastPixel: number | undefined;
    for (const index of indices) {
      if (index <= band.first) continue;
      if (index > band.last + 1) break;
      const pixel = axis.Position(band, index);
      if (pixel > end) break;
      if (pixel <= band.clipStart || pixel === lastPixel) continue;
      lastPixel = pixel;
      const manual = columns ? table.HasColManualBreak(index) : table.HasRowManualBreak(index);
      rules.push({ index, pixel: pixel - 1, leading: band.leading, manual });
    }
  }
  return rules;
}

/** Projects the independent cell padding and original shadow offset. @param margin - Effective margin item. @param shadow - Cell shadow item. @param leftIndent - Horizontal left indent. @param rightIndent - Horizontal right indent. @returns CSS edge metrics and shadow. */
export function calcCellEdgeStyle(
  margin: SvxMarginItem,
  shadow: SvxShadowItem,
  leftIndent: number,
  rightIndent: number,
): CSSProperties {
  const location = shadow.GetLocation();
  const width = shadow.GetWidth() / 20;
  const x = (location === Shadow.TopLeft || location === Shadow.BottomLeft ? -1 : 1) * width;
  const y = (location === Shadow.TopLeft || location === Shadow.TopRight ? -1 : 1) * width;
  const color = shadow.GetColor();
  return {
    paddingTop: Math.trunc(margin.GetTopMargin() / 15),
    paddingBottom: Math.trunc(margin.GetBottomMargin() / 15),
    paddingLeft: Math.trunc((margin.GetLeftMargin() + leftIndent) / 15),
    paddingRight: Math.trunc((margin.GetRightMargin() + rightIndent) / 15),
    boxShadow:
      location === Shadow.NONE
        ? undefined
        : `${x}pt ${y}pt rgb(${color.GetRed()} ${color.GetGreen()} ${color.GetBlue()} / ${color.GetAlpha() / 255})`,
  };
}
