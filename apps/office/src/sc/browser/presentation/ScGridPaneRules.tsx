/** @fileoverview Native page break and pane divider overlays in the worksheet client. */
import { ScPageBreakPreview } from "./ScPageBreakPreview";
import type { ScPageBreakData } from "../../source/ui/docshell/pagedata";
import type { ScPageBreakDrag } from "../../source/ui/view/gridwin2.page-break";
import type { ScTable } from "../../inc/table";
import { CALC_SPLIT_HANDLE_SIZE, type CalcGridViewport, type CalcGridAxis } from "./calc-grid-axis";
import { calcGridPageBreaks } from "./calc-grid-borders";

/** Paints native page rules, fixed boundaries and split dividers. @param props - Active sheet and measured viewport. @returns Worksheet overlay. */
export function ScGridPaneRules({
  table,
  xAxis,
  yAxis,
  viewport,
  headerWidth,
  headerHeight,
  rtl,
  showBreaks,
  pageBreakData,
  drag,
}: {
  readonly table: ScTable;
  readonly xAxis: CalcGridAxis;
  readonly yAxis: CalcGridAxis;
  readonly viewport: CalcGridViewport;
  readonly headerWidth: number;
  readonly headerHeight: number;
  readonly rtl: boolean;
  readonly showBreaks: boolean;
  readonly drag?: ScPageBreakDrag | undefined;
  readonly pageBreakData?: ScPageBreakData | undefined;
}): React.JSX.Element {
  const inline = rtl ? "right" : "left";
  return (
    <>
      {pageBreakData && (
        <ScPageBreakPreview
          data={pageBreakData}
          drag={drag}
          {...{ table, xAxis, yAxis, headerWidth, headerHeight, rtl }}
        />
      )}
      {showBreaks &&
        !pageBreakData &&
        [false, true].flatMap(
          /** Paints native break rules on each visible axis and pane. @param columns - Axis. @returns Visible rules. */
          (columns) =>
            calcGridPageBreaks(table, columns ? xAxis : yAxis, columns).map(
              /** Paints a single dashed native break boundary. @param rule - Measured rule. @returns Break line. */
              ({ index, pixel, leading, manual }) => (
                <div
                  key={`${columns}:${leading}:${index}`}
                  aria-hidden="true"
                  data-calc-break={columns ? "column" : "row"}
                  data-calc-break-index={index}
                  data-calc-break-kind={manual ? "manual" : "computed"}
                  className={`pointer-events-none absolute z-[4] border-dashed ${columns ? "bottom-0 border-s" : "end-0 border-t"} ${manual ? "border-indigo-600" : "border-slate-500"}`}
                  style={{
                    [inline]: headerWidth + (columns ? pixel : 0),
                    top: headerHeight + (columns ? 0 : pixel),
                  }}
                />
              ),
            ),
        )}
      {viewport.frozenColumns && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-[10] w-px bg-slate-500"
          style={{ [inline]: headerWidth + viewport.frozenColumns.pixels - 1 }}
        />
      )}
      {viewport.frozenRows && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 z-[10] h-px bg-slate-500"
          style={{ top: headerHeight + viewport.frozenRows.pixels - 1 }}
        />
      )}
      {viewport.splitColumns && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-[10] bg-slate-400"
          style={{
            [inline]: headerWidth + viewport.splitColumns.pixels,
            width: CALC_SPLIT_HANDLE_SIZE,
          }}
        />
      )}
      {viewport.splitRows && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 z-[10] bg-slate-400"
          style={{ top: headerHeight + viewport.splitRows.pixels, height: CALC_SPLIT_HANDLE_SIZE }}
        />
      )}
    </>
  );
}
