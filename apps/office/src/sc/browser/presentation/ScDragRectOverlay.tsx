/** @fileoverview Browser painting of the original private block drop rectangle. */
import { InsCellCmd } from "../../inc/global";
import type { ScPrivateDrop } from "../../source/ui/view/gridwin.drag-drop";
import { paneClip, type CalcPaintBand } from "./calc-grid-axis";
import type { CalcGridPointerGeometry } from "./calc-grid-pointer";

/** Draws the released source frame as a clipped invert outline in the worksheet's native panes. @param props - Live drop region and browser pane geometry. @returns Internal drop feedback. */
export function ScDragRectOverlay({
  drop: { range, insert },
  geometry: { xAxis, yAxis, headerWidth, headerHeight },
  rtl,
}: {
  drop: ScPrivateDrop;
  geometry: CalcGridPointerGeometry;
  rtl: boolean;
}): React.JSX.Element {
  const [left, top, , right, bottom] = range.GetVars();
  const width = xAxis.Extent(left, right);
  const height = yAxis.Extent(top, bottom);

  /** Clipped drop outline for an intersecting pane. @param xBand - Horizontal pane. @param yBand - Vertical pane. @returns Visible overlay or nothing. */
  function pane(xBand: CalcPaintBand, yBand: CalcPaintBand): React.JSX.Element | null {
    const x = xAxis.Position(xBand, left);
    const y = yAxis.Position(yBand, top);
    const [clipLeft, clipRight] = xAxis.ClipSpan(xBand, x, width);
    const [clipTop, clipBottom] = yAxis.ClipSpan(yBand, y, height);
    if (clipLeft + clipRight >= width || clipTop + clipBottom >= height) return null;
    return (
      <div
        key={`${xBand.leading}:${yBand.leading}`}
        className="absolute border-solid border-white mix-blend-difference"
        style={{
          [rtl ? "right" : "left"]: headerWidth + x,
          top: headerHeight + y,
          width,
          height,
          borderTopWidth: insert === InsCellCmd.INS_CELLSRIGHT ? 1 : 3,
          borderBottomWidth: insert === InsCellCmd.INS_NONE ? 3 : 1,
          borderInlineStartWidth: insert === InsCellCmd.INS_CELLSDOWN ? 1 : 3,
          borderInlineEndWidth: insert === InsCellCmd.INS_NONE ? 3 : 1,
          clipPath: paneClip(clipTop, clipRight, clipBottom, clipLeft, rtl),
        }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      data-calc-drag-rect=""
      data-calc-drag-insert={
        insert === InsCellCmd.INS_NONE
          ? undefined
          : insert === InsCellCmd.INS_CELLSDOWN
            ? "down"
            : "right"
      }
      className="pointer-events-none absolute inset-0 z-[18] overflow-hidden"
    >
      {yAxis.bands.map(
        /** Paints matched horizontal panes independently. @param y - Vertical pane. @returns Native frames. */ (
          y,
        ) =>
          xAxis.bands.map(
            /** Projects the frame into a single pane. @param x - Horizontal pane. @returns Pane frame. */ (
              x,
            ) => pane(x, y),
          ),
      )}
    </div>
  );
}
