/** @fileoverview Native Detective arrows and range frames in the grid's physical panes. */
import type { ScTable } from "../../inc/table";
import type { ScDetectiveArrow, ScDetectivePoint } from "../../source/core/data/drwlayer";
import type { CalcGridAxis, CalcPaintBand } from "./calc-grid-axis";

const alienOffset = (1000 * 96) / 2540;

/** Grid coordinate and clip for one frozen or scrollable pane. */
interface Pane {
  readonly horizontal: CalcGridAxis;
  readonly vertical: CalcGridAxis;
  readonly x: CalcPaintBand;
  readonly y: CalcPaintBand;
  readonly left: number;
  readonly top: number;
  readonly rtl: boolean;
}

/** Projects the original quarter-width, half-height arrow endpoint. @param pane - Native pane. @param point - Cell anchor. @returns Drawing coordinate. */
function pointAt(pane: Pane, [column, row]: ScDetectivePoint): ScDetectivePoint {
  return [
    pane.left +
      pane.horizontal.Position(pane.x, column) +
      pane.horizontal.Extent(column, column) / 4,
    pane.top + pane.vertical.Position(pane.y, row) + pane.vertical.Extent(row, row) / 2,
  ];
}

/** Offsets the native other-sheet symbol away from a cell anchor. @param point - Local end. @param pane - Drawing geometry. @param outgoing - Whether the line points to another sheet. @returns Offset endpoint. */
function alien(point: ScDetectivePoint, pane: Pane, outgoing: boolean): ScDetectivePoint {
  const dx = (pane.rtl ? -1 : 1) * (outgoing ? 1 : -1) * alienOffset;
  const x = point[0] + dx;
  const y = point[1] - alienOffset;
  return [x < pane.left ? point[0] - dx : x, y < pane.top ? point[1] + alienOffset : y];
}

/** Paints the represented native connector and its optional range box. @param props - Arrow and active pane. @returns Decorative drawing. */
function Connector({
  arrow,
  pane,
}: {
  readonly arrow: ScDetectiveArrow;
  readonly pane: Pane;
}): React.JSX.Element | null {
  const source = arrow.source && pointAt(pane, [arrow.source[0], arrow.source[1]]);
  const target = arrow.destination && pointAt(pane, arrow.destination);
  if (!source && !target) return null;
  const start = source ?? alien(target as ScDetectivePoint, pane, false);
  const end = target ?? alien(start, pane, true);
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const angle = Math.atan2(dy, dx);
  const length = Math.hypot(dx, dy);
  const color = arrow.error ? "#dc2626" : "#2563eb";
  const range = arrow.source;
  const hasFrame = range && (range[0] !== range[2] || range[1] !== range[3]);
  const symbol = !source ? start : !target ? end : null;
  return (
    <div data-calc-detective-arrow="" className="contents" style={{ color }}>
      {hasFrame && (
        <div
          className="absolute border border-current"
          style={{
            left: pane.left + pane.horizontal.Position(pane.x, range[0]),
            top: pane.top + pane.vertical.Position(pane.y, range[1]),
            width: pane.horizontal.Extent(range[0], range[2]),
            height: pane.vertical.Extent(range[1], range[3]),
          }}
        />
      )}
      <div
        className="absolute origin-left bg-current"
        style={{
          left: start[0],
          top: start[1],
          width: length,
          height: hasFrame ? 2 : 1,
          transform: `rotate(${angle}rad)`,
        }}
      />
      {target && (
        <div
          className="absolute origin-right border-y-[4px] border-l-[8px] border-y-transparent border-l-current"
          style={{ left: end[0] - 8, top: end[1] - 4, transform: `rotate(${angle}rad)` }}
        />
      )}
      {source && (
        <div
          className="absolute size-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-current"
          style={{ left: start[0], top: start[1] }}
        />
      )}
      {symbol && (
        <div
          className="absolute size-[9px] -translate-x-1/2 -translate-y-1/2 border border-current bg-white"
          style={{ left: symbol[0], top: symbol[1] }}
        />
      )}
    </div>
  );
}

/** Projects the drawing page separately under each actual pane clip. @param props - Active grid axes and header insets. @returns Worksheet drawing layers. */
export function ScDetectiveArrows({
  table,
  axes,
  inset,
}: {
  readonly table: ScTable;
  readonly axes: readonly [horizontal: CalcGridAxis, vertical: CalcGridAxis];
  readonly inset: readonly [left: number, top: number];
}): React.JSX.Element | null {
  const arrows = table.drawPage.GetDetectiveArrows();
  if (!arrows.length) return null;
  const [horizontal, vertical] = axes;
  const [left, top] = inset;
  const rtl = table.IsLayoutRTL();
  return (
    <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
      {horizontal.bands.flatMap(
        /** Clips to each horizontal pane. @param x - Current column band. @returns Vertical fragments. */
        (x) =>
          vertical.bands.map(
            /** Clips to the matching vertical pane. @param y - Current row band. @returns Drawing layer. */
            (y) => (
              <div
                key={`${x.leading}:${y.leading}`}
                className="absolute inset-0"
                style={{
                  clipPath: `inset(${top + y.clipStart}px ${x.clipEnd === undefined ? 0 : `max(0px, 100% - ${left + x.clipEnd}px)`} ${y.clipEnd === undefined ? 0 : `max(0px, 100% - ${top + y.clipEnd}px)`} ${left + x.clipStart}px)`,
                }}
              >
                {arrows.map(
                  /** Draws each stored arrow with the same origin and clip. @param arrow - Draw object. @param index - Object order. @returns Native connector. */
                  (arrow, index) => (
                    <Connector
                      key={index}
                      arrow={arrow}
                      pane={{ horizontal, vertical, x, y, left, top, rtl }}
                    />
                  ),
                )}
              </div>
            ),
          ),
      )}
    </div>
  );
}
