/** @fileoverview Native scenario frames and saved choices on the base sheet grid. */
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { COL_LIGHTGRAY } from "../../../tools/inc/color";
import { browserColor } from "../../../vcl/browser/color";
import { ScRange } from "../../inc/address";
import { ScScenarioFlags } from "../../inc/global";
import { ScMarkData } from "../../inc/markdata";
import { ScRangeList } from "../../inc/rangelst";
import {
  ExtendScenarioFrame,
  HasScenarioRange,
  ScenarioSheets,
} from "../../source/core/data/documen3.scenario";
import type { ScViewData } from "../../source/ui/inc/viewdata";
import { columnLabel, firstVisible, type CalcGridAxis, type CalcPaintBand } from "./calc-grid-axis";

/** Scenario overlay uses the grid's actual pane positions and origin. */
interface Props {
  readonly view: ScViewData;
  readonly inactive: boolean;
  readonly axes: readonly [CalcGridAxis, CalcGridAxis];
  readonly inset: readonly [number, number];
}

/** Derives the native union of marked Show Frame scenario ranges. @param view - Active grid view. @returns Scenario frame ranges. */
function MarkScenarioFrames(view: ScViewData): ScRangeList {
  const doc = view.GetDocument();
  const tab = view.CurrentTabForData();
  const marks = new ScMarkData(doc.GetSheetLimits());
  for (const [, table] of ScenarioSheets(doc, tab)) {
    if (!(table.GetScenarioData().flags & ScScenarioFlags.ShowFrame)) continue;
    for (const item of table.GetScenarioRanges()) {
      const range = new ScRange(item);
      range.aStart.SetTab(tab);
      range.aEnd.SetTab(tab);
      marks.SetMultiMarkArea(range);
    }
  }
  const ranges = new ScRangeList();
  marks.FillRangeListWithMarks(ranges, false);
  return ranges;
}

/** Clips the scenario controls to one original physical pane. @param inset - Grid header offsets. @param x - Horizontal pane. @param y - Vertical pane. @returns CSS pane clip. */
function clipPane([left, top]: Props["inset"], x: CalcPaintBand, y: CalcPaintBand): string {
  return `inset(${top + y.clipStart}px ${x.clipEnd === undefined ? 0 : `max(0px, 100% - ${left + x.clipEnd}px)`} ${y.clipEnd === undefined ? 0 : `max(0px, 100% - ${top + y.clipEnd}px)`} ${left + x.clipStart}px)`;
}

/** Shows the original range frame, active title and selectable scenario list. @param props - View and pane geometry. @returns Grid scenario overlay. */
export function ScScenarioFrames({
  view,
  axes: [horizontal, vertical],
  inset,
  inactive,
}: Props): React.JSX.Element | null {
  const ranges = MarkScenarioFrames(view);
  if (ranges.empty()) return null;
  const [left, top] = inset;
  const tab = view.CurrentTabForData();
  const doc = view.GetDocument();
  const sheets = [...ScenarioSheets(doc, tab)];
  const rtl = doc.IsLayoutRTL(tab);
  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      {horizontal.bands.flatMap(
        /** Projects the same frame in each horizontal pane. @param x - Column pane. @returns Pane overlays. */ (
          x,
        ) =>
          vertical.bands.map(
            /** Clips the frame to the proper vertical pane. @param y - Row pane. @returns Pane overlay. */ (
              y,
            ) => (
              <div
                key={`${x.leading}:${y.leading}`}
                className="absolute inset-0"
                style={{ clipPath: clipPane(inset, x, y) }}
              >
                {Array.from(
                  ranges,
                  /** Paints a unioned scenario range and its saved choices. @param mark - Base frame. @returns Visible frame or absence. */ (
                    mark,
                  ) => {
                    const range = new ScRange(mark);
                    ExtendScenarioFrame(doc, range);
                    const { aStart, aEnd } = range;
                    const x1 = aStart.Col(),
                      y1 = aStart.Row(),
                      x2 = aEnd.Col(),
                      y2 = aEnd.Row();
                    const below = y1 === 0;
                    const headerRow = below ? Math.min(y2 + 1, doc.MaxRow()) : y1 - 1;
                    if (
                      firstVisible(x, x1, x2) === undefined ||
                      firstVisible(y, Math.min(y1, headerRow), Math.max(y2, headerRow)) ===
                        undefined
                    )
                      return null;
                    const choices = sheets.filter(
                      /** Retains every original scenario intersecting the frame. @param entry - Saved scenario. @returns Whether it participates. */ ([
                        ,
                        sheet,
                      ]) => HasScenarioRange(sheet, range),
                    );
                    const active = choices
                      .filter(
                        /** Uses the last active scenario as in the original paint loop. @param entry - Candidate. @returns Active state. */ ([
                          ,
                          sheet,
                        ]) => sheet.IsActiveScenario(),
                      )
                      .at(-1)?.[1];
                    const color = browserColor(active?.GetScenarioData().color ?? COL_LIGHTGRAY);
                    const width = horizontal.Extent(x1, x2);
                    const height = vertical.Extent(y1, y2);
                    const headerHeight = Math.max(16, vertical.Extent(headerRow, headerRow));
                    const name = active ? text(active.GetName()) : "(Empty)";
                    const address = `${columnLabel(x1)}${y1 + 1}:${columnLabel(x2)}${y2 + 1}`;
                    const selector =
                      !inactive &&
                      firstVisible(x, rtl ? x1 : x2, rtl ? x1 : x2) !== undefined &&
                      firstVisible(y, headerRow, headerRow) !== undefined;
                    return (
                      <div
                        key={address}
                        data-calc-scenario-frame={address}
                        className="absolute border-2"
                        style={{
                          left: left + horizontal.Position(x, x1),
                          top: top + vertical.Position(y, y1),
                          width,
                          height,
                          borderColor: color,
                        }}
                      >
                        <div
                          className="absolute inset-x-0 flex items-center gap-1 overflow-hidden px-1 text-xs text-slate-900"
                          dir={rtl ? "rtl" : "ltr"}
                          style={{
                            backgroundColor: color,
                            height: headerHeight,
                            ...(below ? { top: "100%" } : { bottom: "100%" }),
                          }}
                        >
                          <span className="min-w-0 flex-1 truncate">{name}</span>
                          {selector && (
                            <select
                              className="pointer-events-auto w-6 cursor-pointer rounded bg-white text-slate-800"
                              aria-label={`Scenario for ${address}`}
                              value=""
                              onKeyDown={
                                /** Gives the browser selector its original keyboard input. @param event - Selector key event. @returns Nothing. */ (
                                  event,
                                ) => event.stopPropagation()
                              }
                              onChange={
                                /** Applies a selected saved scenario through the original view path. @param event - Scenario selector. @returns Nothing. */ (
                                  event,
                                ) => {
                                  if (event.currentTarget.value)
                                    view.GetViewShell()?.UseScenario(event.currentTarget.value);
                                }
                              }
                            >
                              <option value="" disabled hidden>
                                {name}
                              </option>
                              {choices.map(
                                /** Renders a selectable scenario even when it is currently active. @param entry - Workbook sheet entry. @returns Scenario choice. */ ([
                                  index,
                                  sheet,
                                ]) => {
                                  const label = text(sheet.GetName());
                                  return (
                                    <option key={index} value={label}>
                                      {label}
                                    </option>
                                  );
                                },
                              )}
                            </select>
                          )}
                        </div>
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
