/** @fileoverview Native Page Break Preview frames, boundaries and page numbers projected into grid panes. */
import type { CSSProperties } from "react";
import type { ScTable } from "../../inc/table";
import type { ScPageBreakData, ScPrintRangeData } from "../../source/ui/docshell/pagedata";
import type { ScPageBreakDrag } from "../../source/ui/view/gridwin2.page-break";
import type { CalcGridAxis, CalcPaintBand } from "./calc-grid-axis";

/** Visible paint-band geometry and original sheet coordinates. */
interface PrintAxis {
  readonly axis: CalcGridAxis;
  readonly band: CalcPaintBand;
}

/** Part of the preview that belongs to one pair of visible pane axes. */
interface PrintPane {
  readonly x: PrintAxis;
  readonly y: PrintAxis;
  readonly rtl: boolean;
}

/** Projects one logical native position into its clipped pane's local coordinate. @param axis - Active pane axis. @param index - Cell boundary index. @returns Device pixels measured from the pane edge. */
function offset({ axis, band }: PrintAxis, index: number): number {
  return axis.Position(band, index) - band.clipStart;
}

/** Checks whether a native printed range intersects this pane. @param pane - Active pane. @param range - Computed page layout. @returns Whether to draw the range. */
function intersects(pane: PrintPane, { range }: Pick<ScPrintRangeData, "range">): boolean {
  return (
    range.aStart.Col() <= pane.x.band.last + 1 &&
    range.aEnd.Col() + 1 >= pane.x.band.first &&
    range.aStart.Row() <= pane.y.band.last + 1 &&
    range.aEnd.Row() + 1 >= pane.y.band.first
  );
}

/** Retains native page positions when the viewport covers only a portion of the sheet. @param ends - Inclusive axis page ends. @param first - Print area's first cell. @param axis - Active pane axis. @returns Visible page indices and canvas extents. */
function visiblePages(ends: readonly number[], first: number, axis: PrintAxis) {
  const visible: { index: number; from: number; to: number }[] = [];
  for (const [index, last] of ends.entries()) {
    const start = index ? (ends[index - 1] as number) + 1 : first;
    if (start > axis.band.last) break;
    if (last >= axis.band.first) {
      visible.push({ index, from: offset(axis, start), to: offset(axis, last + 1) });
    }
  }
  return visible;
}

/** Paints one pane of the native preview without capturing grid selection or edit events. @param props - View page data, table and measured pane layout. @returns Pane overlay. */
function PrintRange({
  data,
  table,
  pane,
}: {
  readonly data: ScPrintRangeData;
  readonly table: ScTable;
  readonly pane: PrintPane;
}) {
  const { range, columns, rows } = data;
  const { x, y, rtl } = pane;
  const firstColumn = range.aStart.Col();
  const firstRow = range.aStart.Row();
  const left = offset(x, firstColumn);
  const top = offset(y, firstRow);
  const width = offset(x, range.aEnd.Col() + 1) - left;
  const height = offset(y, range.aEnd.Row() + 1) - top;
  const scale = Math.max(8, Math.min(32, height / 6, width / 5));
  const inline = rtl ? "right" : "left";
  const pageColumns = visiblePages(columns, firstColumn, x);
  const pageRows = visiblePages(rows, firstRow, y);
  return (
    <>
      <div
        data-calc-print-area={data.automatic ? "automatic" : "manual"}
        className={
          data.automatic
            ? "absolute border-[3px] border-sky-500"
            : "absolute border-[3px] border-indigo-700"
        }
        style={{ [inline]: left, top, width, height }}
      />
      {pageColumns.map(
        /** Paints the native manual or automatic column boundary. @param page - Visible column page. @returns Rule. */
        ({ index, to }) => {
          const boundary = (columns[index] as number) + 1;
          if (index + 1 === columns.length || boundary > x.band.last + 1) return null;
          const manual = table.HasColManualBreak(boundary);
          return (
            <div
              key={boundary}
              data-calc-preview-break={manual ? "manual" : "automatic"}
              className={manual ? "absolute w-0.5 bg-indigo-700" : "absolute w-0.5 bg-sky-500"}
              style={{ [inline]: to - 1, top, height }}
            />
          );
        },
      )}
      {pageRows.map(
        /** Paints the native manual or automatic row boundary. @param page - Visible row page. @returns Rule. */
        ({ index, to }) => {
          const boundary = (rows[index] as number) + 1;
          if (index + 1 === rows.length || boundary > y.band.last + 1) return null;
          const manual = table.HasRowManualBreak(boundary);
          return (
            <div
              key={boundary}
              data-calc-preview-break={manual ? "manual" : "automatic"}
              className={manual ? "absolute h-0.5 bg-indigo-700" : "absolute h-0.5 bg-sky-500"}
              style={{ [inline]: left, top: to - 1, width }}
            />
          );
        },
      )}
      {pageRows.flatMap(
        /** Places page numbers using the original page ordering. @param pageRow - Visible row page. @returns Page numbers in that row. */
        (pageRow) =>
          pageColumns.map(
            /** Centers the native page label without changing grid contents. @param pageColumn - Visible column page. @returns Page label. */
            (pageColumn) => {
              const page = data.GetPageNumber(pageColumn.index, pageRow.index);
              return (
                <div
                  key={page}
                  className="absolute flex items-center justify-center font-medium text-slate-300"
                  style={{
                    [inline]: pageColumn.from,
                    top: pageRow.from,
                    width: pageColumn.to - pageColumn.from,
                    height: pageRow.to - pageRow.from,
                    fontSize: scale,
                  }}
                >
                  Page {page}
                </div>
              );
            },
          ),
      )}
    </>
  );
}

/** Paints the current native drag line or print range outline inside a pane. @param props - Snapped range and pane projection. @returns Visible drag feedback. */
function DragOutline({ drag, pane }: { readonly drag: ScPageBreakDrag; readonly pane: PrintPane }) {
  if (drag.hidden || !intersects(pane, drag)) return null;
  const { aStart, aEnd } = drag.range;
  const left = offset(pane.x, aStart.Col());
  const top = offset(pane.y, aStart.Row());
  const width = offset(pane.x, aEnd.Col() + 1) - left;
  const height = offset(pane.y, aEnd.Row() + 1) - top;
  return (
    <div
      data-calc-page-break-drag=""
      className="absolute border-2 border-indigo-700"
      style={{
        [pane.rtl ? "right" : "left"]: left,
        top,
        width: Math.max(2, width),
        height: Math.max(2, height),
      }}
    />
  );
}

/** Hosts original page rules inside each independently scrolled grid pane. @param props - Calculated native data and browser pane geometry. @returns Worksheet preview overlays. */
export function ScPageBreakPreview({
  data,
  drag,
  table,
  xAxis,
  yAxis,
  headerWidth,
  headerHeight,
  rtl,
}: {
  readonly data: ScPageBreakData;
  readonly drag?: ScPageBreakDrag | undefined;
  readonly table: ScTable;
  readonly xAxis: CalcGridAxis;
  readonly yAxis: CalcGridAxis;
  readonly headerWidth: number;
  readonly headerHeight: number;
  readonly rtl: boolean;
}) {
  return xAxis.bands.flatMap(
    /** Supplies each horizontal pane's current clip. @param x - Horizontal pane. @param column - Pane index. @returns Visible two-dimensional panes. */
    (x, column) =>
      yAxis.bands.map(
        /** Clips each group to its actual grid pane. @param y - Vertical pane. @param row - Pane index. @returns Preview for this pane. */
        (y, row) => {
          const inline = rtl ? "right" : "left";
          const endX = x.clipEnd ?? xAxis.bands[column + 1]?.clipStart;
          const endY = y.clipEnd ?? yAxis.bands[row + 1]?.clipStart;
          const pane: PrintPane = {
            x: { axis: xAxis, band: x },
            y: { axis: yAxis, band: y },
            rtl,
          };
          const style: CSSProperties = {
            [inline]: headerWidth + x.clipStart,
            top: headerHeight + y.clipStart,
            ...(endX === undefined ? { insetInlineEnd: 0 } : { width: endX - x.clipStart }),
            ...(endY === undefined ? { bottom: 0 } : { height: endY - y.clipStart }),
          };
          return (
            <div
              key={`${column}:${row}`}
              aria-hidden="true"
              className="pointer-events-none absolute z-[4] overflow-hidden"
              style={style}
            >
              {data.GetRanges().map(
                /** Paints only source print areas meeting this pane. @param area - Computed print range. @param index - Native print ordering. @returns Print range overlay. */
                (area, index) =>
                  intersects(pane, area) ? (
                    <PrintRange key={index} data={area} {...{ table, pane }} />
                  ) : null,
              )}
              {drag && <DragOutline {...{ drag, pane }} />}
            </div>
          );
        },
      ),
  );
}
