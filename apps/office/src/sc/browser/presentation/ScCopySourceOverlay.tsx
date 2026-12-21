/** @fileoverview Dashed copy-source border from the original Calc grid window. */
import "./ScCopySourceOverlay.css";
import type { ScRange } from "../../inc/address";
import { calcGridPaneClip, firstVisible, type CalcGridAxis } from "./calc-grid-axis";

/** Source selection and the current grid's paint coordinates. */
interface Props {
  readonly ranges: Iterable<ScRange>;
  readonly tab: number;
  readonly rtl: boolean;
  readonly axes: readonly [CalcGridAxis, CalcGridAxis];
  readonly inset: readonly [number, number];
}

/** Paints the native border from the source clip ranges in each applicable pane. @param props - Source ranges and native pane geometry. @returns Copy source overlay. */
export function ScCopySourceOverlay({
  ranges,
  tab,
  rtl,
  axes: [horizontal, vertical],
  inset,
}: Props): React.JSX.Element {
  const copied = [...ranges].filter(
    /** Checks whether the original copy began on this worksheet. @param range - Source clip range. @returns Whether to render it. */ (
      range,
    ) => range.aStart.Tab() === tab,
  );
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
      {horizontal.bands.flatMap(
        /** Projects one or more vertical panes in the current horizontal window. @param x - Column pane. @returns Pane overlays. */ (
          x,
        ) =>
          vertical.bands.map(
            /** Draws the clipped source selection in the given pane. @param y - Row pane. @returns Pane overlay. */ (
              y,
            ) => {
              const boxes = copied.flatMap(
                /** Computes one visible source rectangle from stored worksheet dimensions. @param range - Original clip range. @param index - Source list index. @returns Range element or empty. */ (
                  range,
                  index,
                ) => {
                  const [left, top] = range.aStart.GetVars();
                  const [right, bottom] = range.aEnd.GetVars();
                  if (
                    firstVisible(x, left, right) === undefined ||
                    firstVisible(y, top, bottom) === undefined
                  )
                    return [];
                  const width = horizontal.Extent(left, right);
                  const height = vertical.Extent(top, bottom);
                  if (width <= 0 || height <= 0) return [];
                  // ScGridWindow::UpdateCopySourceOverlay includes the leading
                  // grid line and runs to the edge of the following cell.
                  const rect = { x: 0.5, y: 0.5, width, height };
                  return (
                    <svg
                      key={index}
                      data-calc-copy-source=""
                      className="absolute"
                      width={width + 1}
                      height={height + 1}
                      style={{
                        [rtl ? "right" : "left"]: inset[0] + horizontal.Position(x, left) - 1,
                        top: inset[1] + vertical.Position(y, top) - 1,
                      }}
                    >
                      <rect {...rect} />
                      <rect {...rect} strokeDasharray="4 4" />
                    </svg>
                  );
                },
              );
              if (!boxes.length) return null;
              const clipX =
                x.leading && x.clipEnd === undefined
                  ? { ...x, clipEnd: horizontal.bands.at(-1)?.clipStart ?? 0 }
                  : x;
              const clipY =
                y.leading && y.clipEnd === undefined
                  ? { ...y, clipEnd: vertical.bands.at(-1)?.clipStart ?? 0 }
                  : y;
              return (
                <div
                  key={`${x.leading}:${y.leading}`}
                  className="absolute inset-0"
                  style={{ clipPath: calcGridPaneClip(inset, clipX, clipY, rtl) }}
                >
                  {boxes}
                </div>
              );
            },
          ),
      )}
    </div>
  );
}
