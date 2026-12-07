/** @fileoverview Original worksheet RangeFinder frames painted in the active browser panes. */
import { browserColor } from "../../../vcl/browser/color";
import { ScRange } from "../../inc/address";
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
  const doc = view.GetDocument();
  const areas = list.GetEntries().flatMap(
    /** Orders original endpoints only for painting and applies the source same-tab rule. @param entry - Reference. @param index - Native painting order. @returns Visible mark if present. */
    (entry, index) => {
      const range = new ScRange(entry.aRef);
      range.PutInOrder();
      const [left, top, firstTab, right, bottom, lastTab] = range.GetVars();
      if (firstTab < tab || lastTab > tab) return [];
      const lastCol: [number] = [right];
      const lastRow: [number] = [bottom];
      doc.ExtendMerge(right, bottom, lastCol, lastRow, tab);
      return [
        {
          left,
          top,
          right: lastCol[0],
          bottom: lastRow[0],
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
                        width: Math.max(1, xAxis.Position(x, area.right + 1) - xStart - 1),
                        height: Math.max(1, yAxis.Position(y, area.bottom + 1) - yStart - 1),
                      }}
                    >
                      {x.cells.includes(area.right) && y.cells.includes(area.bottom) && (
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
