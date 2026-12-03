/** @fileoverview Native tracked-change range painting in the browser's measured worksheet panes. */
import type { ScDocument } from "../../inc/document";
import { ScChangeActionType } from "../../source/core/tool/chgtrack";
import { GetChangeMarks } from "../../source/ui/view/viewutil.changes";
import type { ScPatternAttr } from "../../inc/patattr";
import { browserColor } from "../../../vcl/browser/color";
import {
  calcGridPaneClip,
  firstVisible,
  getMergedCellRange,
  type CalcGridAxis,
} from "./calc-grid-axis";

/** Paints the represented original DrawChangeTrack output for the visible sheet. @param props - Workbook, pane axes and their insets. @returns Native overlays. */
export function ScChangeTrackMarks({
  doc,
  tab,
  axes: [horizontal, vertical],
  inset,
}: {
  readonly doc: ScDocument;
  readonly tab: number;
  readonly axes: readonly [CalcGridAxis, CalcGridAxis];
  readonly inset: readonly [number, number];
}): React.JSX.Element | null {
  const marks = GetChangeMarks(doc, tab);
  if (!marks.length) return null;
  const rtl = doc.IsLayoutRTL(tab);
  const [inline, top] = inset;
  return (
    <div className="pointer-events-none absolute inset-0 z-[6]" aria-hidden="true">
      {horizontal.bands.flatMap(
        /** Projects overlays within one horizontal pane. @param x - Column band. @returns Pane overlays. */ (
          x,
        ) =>
          vertical.bands.map(
            /** Applies the exact pane clip to all visible action ranges. @param y - Row band. @returns Pane. */ (
              y,
            ) => (
              <div
                key={`${x.leading}:${y.leading}`}
                className="absolute inset-0"
                style={{ clipPath: calcGridPaneClip(inset, x, y, rtl) }}
              >
                {marks.map(
                  /** Mirrors a source mark including the two-pixel deletion edge and cell corner. @param mark - Native tracked action range. @returns Visible mark. */ (
                    mark,
                  ) => {
                    const start = mark.range.aStart;
                    const cell = mark.range.aEnd.equals(start);
                    const range = cell
                      ? (getMergedCellRange(doc, start, doc.GetPattern(start) as ScPatternAttr) ??
                        mark.range)
                      : mark.range;
                    const end = range.aEnd;
                    if (
                      firstVisible(x, start.Col(), end.Col()) === undefined ||
                      firstVisible(y, start.Row(), end.Row()) === undefined
                    )
                      return null;
                    const row = mark.type === ScChangeActionType.SC_CAT_DELETE_ROWS;
                    const col = mark.type === ScChangeActionType.SC_CAT_DELETE_COLS;
                    const color = browserColor(mark.color);
                    return (
                      <div
                        key={`${mark.id}:${mark.from}`}
                        data-calc-change-mark={mark.id}
                        data-calc-change-origin={mark.from || undefined}
                        className="absolute"
                        style={{
                          [rtl ? "right" : "left"]: inline + horizontal.Position(x, start.Col()),
                          top: top + vertical.Position(y, start.Row()),
                          width: horizontal.Extent(start.Col(), end.Col()),
                          height: vertical.Extent(start.Row(), end.Row()),
                          borderStyle: "solid",
                          borderColor: color,
                          borderWidth: row || col ? 0 : 1,
                          borderTopWidth: row ? 2 : undefined,
                          borderInlineStartWidth: col ? 2 : undefined,
                        }}
                      >
                        {!row && !col && (
                          <span
                            className="absolute start-0 top-0 block size-[3px]"
                            style={{ backgroundColor: color }}
                          />
                        )}
                      </div>
                    );
                  },
                )}
              </div>
            ),
          ),
      )}
    </div>
  );
}
