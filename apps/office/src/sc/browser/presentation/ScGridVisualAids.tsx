/** @fileoverview Native active-axis highlight and hidden row/column indicators in the measured grid panes. */
import type { ScAddress, ScRange } from "../../inc/address";
import type { CSSProperties } from "react";
import type { ColorConfigValue } from "../../../svtools/source/config/colorcfg";
import { browserColor } from "../../../vcl/browser/color";
import type { ScTable } from "../../inc/table";
import type { ScViewData } from "../../source/ui/inc/viewdata";
import type { CalcGridAxis, CalcPaintBand, referenceEdges } from "./calc-grid-axis";

/** Application visual preferences supplied by the active worksheet. */
export interface ScWorksheetVisualAids {
  readonly highlightAxes: boolean;
  readonly hiddenAxes: ColorConfigValue;
}

/** Clipped logical start and end coordinates in browser device pixels. */
type PixelSpan = readonly [start: number, end: number];

/** Finds the clipped painted interval of a pane. @param axis - Native projected axis. @param band - Measured pane. @returns The visible interval. */
function paneSpan(axis: CalcGridAxis, band: CalcPaintBand): PixelSpan {
  const start = band.clipStart;
  const extent = Math.max(0, axis.Position(band, band.last + 1) - start);
  return [start, start + extent - axis.ClipSpan(band, start, extent)[1]];
}

/** Clips an active row or column to the corresponding pane. @param axis - Worksheet axis. @param band - Measured pane. @param index - Actual cursor position. @param bounds - Visible pane limits. @returns Visible span or undefined. */
function cellSpan(
  axis: CalcGridAxis,
  band: CalcPaintBand,
  index: number,
  [first, last]: PixelSpan,
): PixelSpan | undefined {
  if (!band.cells.includes(index)) return undefined;
  const start = axis.Position(band, index);
  const left = Math.max(first, start);
  const right = Math.min(last, start + axis.Extent(index, index));
  return left < right ? [left, right] : undefined;
}

/** Finds one location for each contiguous run of hidden cells ending in the pane. @param axis - Worksheet axis. @param band - Measured pane. @param hidden - Source hidden flag reader. @param bounds - Visible pane limits. @returns Native indexes and indicator positions. */
function hiddenEdges(
  axis: CalcGridAxis,
  band: CalcPaintBand,
  hidden: (index: number) => boolean,
  [start, end]: PixelSpan,
): [number, number][] {
  const edges: [number, number][] = [];
  for (const cell of band.cells) {
    if (cell <= band.first || !hidden(cell - 1)) continue;
    const position = axis.Position(band, cell);
    if (position >= start && position < end) edges.push([cell, position]);
  }
  return edges;
}

/** Paints the original independent visual marks in real worksheet geometry. @param props - Model, pane geometry and live application configuration. @returns Grid overlay. */
export function ScGridVisualAids({
  view,
  table,
  axes: [horizontal, vertical],
  inset: [inline, top],
  visualAids: { highlightAxes, hiddenAxes },
}: {
  view: ScViewData;
  table: ScTable;
  axes: readonly [CalcGridAxis, CalcGridAxis];
  inset: readonly [number, number];
  visualAids: ScWorksheetVisualAids;
}): React.JSX.Element | null {
  if (!highlightAxes && !hiddenAxes.bIsVisible) return null;
  const rtl = view.GetDocument().IsLayoutRTL(view.GetTabNumber());
  const color = browserColor(hiddenAxes.nColor);

  /** Resolves the pane's logical start edges in the browser's writing direction. @param x - Horizontal interval. @param y - Vertical interval. @returns Device rectangle. */
  function rectangle([x, right]: PixelSpan, [y, bottom]: PixelSpan): CSSProperties {
    return {
      [rtl ? "right" : "left"]: inline + x,
      top: top + y,
      width: right - x,
      height: bottom - y,
    };
  }

  /** Produces a single transparent part of the cursor-axis union. @param axis - Which highlighted axis. @param x - Horizontal span. @param y - Vertical span. @param key - Part identity. @returns Highlight rectangle or nothing. */
  function highlight(
    axis: "row" | "column",
    x: PixelSpan,
    y: PixelSpan,
    key: string,
  ): React.JSX.Element | null {
    if (x[0] >= x[1] || y[0] >= y[1]) return null;
    return (
      <div
        key={key}
        data-calc-axis-highlight={axis}
        className="absolute"
        style={{
          ...rectangle(x, y),
          backgroundColor: "color-mix(in srgb, AccentColor 22%, transparent)",
        }}
      />
    );
  }

  /** Paints a pane's independent active axes and hidden edges. @param x - Column band. @param y - Row band. @returns Pane marks. */
  function paintPane(x: CalcPaintBand, y: CalcPaintBand): React.JSX.Element {
    const columns = paneSpan(horizontal, x);
    const rows = paneSpan(vertical, y);
    const column = highlightAxes ? cellSpan(horizontal, x, view.GetCurX(), columns) : undefined;
    const row = highlightAxes ? cellSpan(vertical, y, view.GetCurY(), rows) : undefined;
    const hiddenColumns = hiddenAxes.bIsVisible
      ? hiddenEdges(
          horizontal,
          x,
          /** Checks the source hidden column flag. @param col - Column index. @returns Hidden. */ (
            col,
          ) => table.ColHidden(col),
          columns,
        )
      : [];
    const hiddenRows = hiddenAxes.bIsVisible
      ? hiddenEdges(
          vertical,
          y,
          /** Checks the source hidden row flag. @param index - Row index. @returns Hidden. */ (
            index,
          ) => table.RowHidden(index),
          rows,
        )
      : [];
    const dots = `radial-gradient(circle, ${color} 0.9px, transparent 1px)`;
    return (
      <div key={`${x.leading}:${y.leading}`} data-calc-visual-pane={`${x.leading}:${y.leading}`}>
        {column && highlight("column", column, rows, "column")}
        {row &&
          (column ? (
            <>
              {highlight("row", [columns[0], column[0]], row, "start")}
              {highlight("row", [column[1], columns[1]], row, "end")}
            </>
          ) : (
            highlight("row", columns, row, "row")
          ))}
        {hiddenColumns.map(
          /** Renders one original hidden column boundary. @param edge - Index and position. @returns Dotted marker. */ ([
            col,
            pixel,
          ]) => (
            <div
              key={`column-${col}`}
              data-calc-hidden-column={col}
              className="absolute"
              style={{
                ...rectangle([pixel, Math.min(pixel + 2, columns[1])], rows),
                backgroundImage: dots,
                backgroundSize: "2px 16px",
              }}
            />
          ),
        )}
        {hiddenRows.map(
          /** Renders one original hidden row boundary. @param edge - Index and position. @returns Dotted marker. */ ([
            rowIndex,
            pixel,
          ]) => (
            <div
              key={`row-${rowIndex}`}
              data-calc-hidden-row={rowIndex}
              className="absolute"
              style={{
                ...rectangle(columns, [pixel, Math.min(pixel + 2, rows[1])]),
                backgroundImage: dots,
                backgroundSize: "16px 2px",
              }}
            />
          ),
        )}
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {horizontal.bands.flatMap(
        /** Paints the applicable row bands for one horizontal pane. @param x - Column band. @returns Per-pane marks. */ (
          x,
        ) =>
          vertical.bands.map(
            /** Paints one row band for the fixed or moving column window. @param y - Row band. @returns Pane marks. */ (
              y,
            ) => paintPane(x, y),
          ),
      )}
    </div>
  );
}

/** Cell dimensions and source range highlights for the current grid pane. */
interface RangeHighlightProps {
  readonly sort: ScRange | undefined;
  readonly reference: ReturnType<typeof referenceEdges>;
  readonly xAxis: CalcGridAxis;
  readonly yAxis: CalcGridAxis;
  readonly position: ScAddress;
  readonly firstCol: number;
  readonly lastCol: number;
  readonly firstRow: number;
  readonly lastRow: number;
  readonly sheetRtl: boolean;
}

/** Paints a sort preview or the reference-input outline within a grid cell. @param props - Cell and source bounds. @returns Native grid highlight. */
export function ScGridRangeHighlight({
  sort,
  reference,
  xAxis,
  yAxis,
  position,
  firstCol,
  firstRow,
  lastCol,
  lastRow,
  sheetRtl,
}: RangeHighlightProps): React.JSX.Element | null {
  if (sort?.Contains(position))
    return (
      <div
        aria-hidden="true"
        data-calc-sort-highlight="true"
        className="pointer-events-none absolute inset-0 z-[3] bg-sky-300/25"
      />
    );
  // DrawRefMark uses the reference rectangle, even where it cuts through
  // a merged cell whose anchor may lie outside the referenced area.
  if (
    !reference ||
    position.Tab() < reference.range.aStart.Tab() ||
    position.Tab() > reference.range.aEnd.Tab() ||
    lastCol < reference.left ||
    firstCol > reference.right ||
    lastRow < reference.top ||
    firstRow > reference.bottom
  )
    return null;
  const line = "2px solid #ef0fff";
  return (
    <div
      aria-hidden="true"
      data-calc-reference="true"
      className="pointer-events-none absolute inset-0 z-[3]"
      style={{
        [sheetRtl ? "right" : "left"]:
          firstCol < reference.left ? xAxis.Extent(firstCol, reference.left - 1) : undefined,
        [sheetRtl ? "left" : "right"]:
          lastCol > reference.right ? xAxis.Extent(reference.right + 1, lastCol) : undefined,
        top: firstRow < reference.top ? yAxis.Extent(firstRow, reference.top - 1) : undefined,
        bottom:
          lastRow > reference.bottom ? yAxis.Extent(reference.bottom + 1, lastRow) : undefined,
        borderTop: firstRow <= reference.top ? line : undefined,
        borderBottom: lastRow >= reference.bottom ? line : undefined,
        [sheetRtl ? "borderRight" : "borderLeft"]: firstCol <= reference.left ? line : undefined,
        [sheetRtl ? "borderLeft" : "borderRight"]: lastCol >= reference.right ? line : undefined,
      }}
    />
  );
}
