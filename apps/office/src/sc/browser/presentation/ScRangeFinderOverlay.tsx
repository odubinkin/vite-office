/** @fileoverview Original worksheet RangeFinder frames painted in the active browser panes. */
import { browserColor } from "../../../vcl/browser/color";
import { getReferencePaintRange } from "./calc-grid-axis";
import type { ScRangeFindList } from "../../source/ui/app/rfindlst";
import type { ScViewData } from "../../source/ui/view/viewdata";
import type { CalcGridPointerGeometry } from "./calc-grid-pointer";

/** Projects the original colored marks and corner grips into independently clipped panes. @param props - Borrowed references and current worksheet geometry. @returns Read-only worksheet overlays. */
export function ScRangeFinderOverlay({
  list,
  view,
  geometry,
}: {
  readonly list: ScRangeFindList;
  readonly view: ScViewData;
  readonly geometry: CalcGridPointerGeometry;
}) {
  if (list.IsHidden()) return null;
  const { xAxis, yAxis, headerWidth, headerHeight } = geometry;
  const tab = view.CurrentTabForData();
  const areas = list.GetEntries().flatMap(
    /** Orders original endpoints only for painting and applies the source same-tab rule. @param entry - Reference. @param index - Native painting order. @returns Visible mark if present. */
    (entry, index) => {
      const range = getReferencePaintRange(view, entry.aRef);
      const [left, top, firstTab, right, bottom, lastTab] = range.GetVars();
      if (firstTab < tab || lastTab > tab) return [];
      return [
        {
          left,
          top,
          right,
          bottom,
          color: browserColor(entry.nColor),
          index,
        },
      ];
    },
  );
  return xAxis.bands.flatMap(
    /** Borrows the horizontal source pane clip. @param x - Visible columns. @param column - Pane index. @returns Visual marks in the pane. */
    (x, column) =>
      yAxis.bands.map(
        /** Borrows the vertical source pane clip. @param y - Visible rows. @param row - Pane index. @returns Visual clip and source frames. */
        (y, row) => {
          const endX = x.clipEnd ?? xAxis.bands[column + 1]?.clipStart;
          const endY = y.clipEnd ?? yAxis.bands[row + 1]?.clipStart;
          return (
            <div
              key={`${column}:${row}`}
              aria-hidden="true"
              className="pointer-events-none absolute z-[8] overflow-hidden"
              style={{
                insetInlineStart: headerWidth + x.clipStart,
                top: headerHeight + y.clipStart,
                ...(endX === undefined ? { insetInlineEnd: 0 } : { width: endX - x.clipStart }),
                ...(endY === undefined ? { bottom: 0 } : { height: endY - y.clipStart }),
              }}
            >
              {areas.map(
                /** Draws the reference as a thin native colored border with corner handles. @param area - Source range and color. @returns A clipped reference outline. */
                (area) => {
                  if (
                    area.right < x.first ||
                    area.left > x.last ||
                    area.bottom < y.first ||
                    area.top > y.last
                  )
                    return null;
                  const xStart = xAxis.Position(x, area.left);
                  const yStart = yAxis.Position(y, area.top);
                  const width = xAxis.Position(x, area.right + 1) - xStart - 1;
                  const height = yAxis.Position(y, area.bottom + 1) - yStart - 1;
                  // DrawRefMark skips collapsed rectangles. A hidden endpoint still
                  // defines a corner at the preceding visible edge of a nonempty span.
                  if (width < 1 || height < 1) return null;
                  return (
                    <div
                      key={area.index}
                      data-calc-range-finder={area.index}
                      className="absolute border"
                      style={{
                        color: area.color,
                        borderColor: area.color,
                        insetInlineStart: xStart - x.clipStart,
                        top: yStart - y.clipStart,
                        width,
                        height,
                      }}
                    >
                      {area.right <= x.last && area.bottom <= y.last && (
                        <>
                          <span className="absolute -start-px -top-px size-[5px] bg-current opacity-60" />
                          <span className="absolute -end-px -top-px size-[5px] bg-current opacity-60" />
                          <span className="absolute -start-px -bottom-px size-[5px] bg-current opacity-60" />
                          <span className="absolute -end-px -bottom-px size-[5px] bg-current opacity-60" />
                        </>
                      )}
                    </div>
                  );
                },
              )}
            </div>
          );
        },
      ),
  );
}
