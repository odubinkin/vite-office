/** @fileoverview Native Calc status entry order projected onto the browser worksheet. */
import { useRef, useState } from "react";
import { CalcZoomStatus } from "./CalcZoomStatus";
import {
  useBrowserCommandState,
  type BrowserCommandSource,
} from "../../../framework/browser/presentation/command-surface";
import { SID_STATUS_SELMODE, selectionModeOptions } from "../../sdi/selection-mode";
import { SfxUInt16Item, SfxUInt32Item } from "../../../svl/source/items/intitem";
import { statusFunctions } from "../../source/ui/view/tabvwsha.status";
import { SID_PSZ_FUNCTION } from "../workflows/calc-status-bar";

const buttonStyle =
  "rounded px-2 py-0.5 text-left hover:bg-slate-800 disabled:hover:bg-transparent";

/** Frame status bar presentation properties. */
interface Props {
  readonly source: BrowserCommandSource;
  readonly inactive: boolean;
  readonly focusDocument: () => void;
}

/** Mounts status controllers only while the source frame shows them. @param props - Active command source and availability. @returns Status bar or null. */
export function CalcStatusBar(props: Props) {
  const visibility = useBrowserCommandState(props.source, ".uno:StatusBarVisible");
  return visibility.checked ? <VisibleStatusBar {...props} /> : null;
}

/** Binds the visible native status sections to Sfx. @param props - Active command source and availability. @returns Status bar. */
function VisibleStatusBar({ source, inactive, focusDocument }: Props) {
  const modified = useBrowserCommandState(source, ".uno:ModifiedStatus");
  const sheet = useBrowserCommandState(source, ".uno:StatusDocPos");
  const dimensions = useBrowserCommandState(source, ".uno:RowColSelCount");
  const pageStyle = useBrowserCommandState(source, ".uno:StatusPageStyle");
  const selection = useBrowserCommandState(source, ".uno:StatusSelectionMode");
  const automatic = useBrowserCommandState(source, ".uno:AutomaticCalculation");
  const summary = useBrowserCommandState(source, ".uno:StateTableCell");
  const summaryText = typeof summary.value === "string" ? summary.value : "";
  const preference = useBrowserCommandState(source, ".uno:StatusBarFunc");
  const mask = typeof preference.value === "number" ? preference.value : 0;
  const [showFunctions, setShowFunctions] = useState(false);
  const summaryButton = useRef<HTMLButtonElement>(null);
  /** Sets the native function bitset. @param value - Preferred set. @returns Nothing. */
  function setFunctions(value: number): void {
    source.Execute(".uno:StatusBarFunc", [new SfxUInt32Item(SID_PSZ_FUNCTION, value)]);
  }
  return (
    <div
      aria-label="Calc status bar"
      role="status"
      aria-live="off"
      inert={inactive}
      className="flex min-h-7 shrink-0 flex-wrap items-center gap-x-1 border-t border-slate-700 bg-slate-950 px-2 text-xs text-slate-300"
    >
      <span
        className="px-1"
        role="img"
        aria-label={modified.checked ? "Document modified" : "Document saved"}
        title={modified.checked ? "Document modified" : "Document saved"}
        data-modified={Boolean(modified.checked)}
      >
        <span
          aria-hidden="true"
          className={modified.checked ? "text-orange-400" : "text-slate-400"}
        >
          ●
        </span>
      </span>
      <button
        type="button"
        className={buttonStyle}
        onClick={
          /** Opens Navigator from the sheet-position slot. @returns Dispatch result. */ () =>
            source.Execute(".uno:StatusDocPos")
        }
      >
        {typeof sheet.value === "string" ? sheet.value : ""}
      </button>
      {typeof dimensions.value === "string" && dimensions.value !== "" && (
        <span className="px-2">{dimensions.value}</span>
      )}
      <button
        type="button"
        className={buttonStyle}
        disabled={!pageStyle.enabled}
        title="Page style"
        onClick={
          /** Opens the active page style. @returns Dispatch result. */ () =>
            source.Execute(".uno:StatusPageStyle")
        }
      >
        {typeof pageStyle.value === "string" ? pageStyle.value : ""}
      </button>
      <select
        aria-label="Selection mode"
        className="rounded bg-slate-950 px-2 py-0.5 text-slate-300"
        value={typeof selection.value === "number" ? selection.value : 0}
        disabled={!selection.enabled}
        onChange={
          /** Sends the original UInt16 argument when a selection type is chosen. @param event - Selection change. @returns Nothing. */
          (event) => {
            source.Execute(".uno:StatusSelectionMode", [
              new SfxUInt16Item(SID_STATUS_SELMODE, Number(event.currentTarget.value)),
            ]);
            focusDocument();
          }
        }
      >
        {selectionModeOptions.map(
          /** Labels the source selection modes in their original order. @param mode - Visible label. @param index - Native selection mode value. @returns Option. */
          (mode, index) => (
            <option key={mode} value={index}>
              {mode}
            </option>
          ),
        )}
      </select>
      {automatic.enabled && !automatic.checked && (
        <button
          type="button"
          className={`${buttonStyle} font-medium text-red-300`}
          onClick={
            /** Re-enables automatic calculation, like the source red indicator. @returns Dispatch result. */ () =>
              source.Execute(".uno:AutomaticCalculation", true)
          }
        >
          Enable automatic calculation
        </button>
      )}
      <div
        className="relative ml-auto"
        onBlur={
          /** Closes the functions popover when focus leaves it. @param event - Focus transition. @returns Nothing. */
          (event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setShowFunctions(false);
          }
        }
      >
        <button
          type="button"
          className={`${buttonStyle} min-w-32`}
          ref={summaryButton}
          aria-label={summaryText ? `${summaryText} (Selection summary)` : "Selection summary"}
          aria-expanded={showFunctions}
          onClick={
            /** Shows the status function choices. @returns Nothing. */ () =>
              setShowFunctions(!showFunctions)
          }
          onContextMenu={
            /** Opens the source status field's checkable menu. @param event - Browser context menu event. @returns Nothing. */
            (event) => {
              event.preventDefault();
              setShowFunctions(true);
            }
          }
        >
          {summaryText}
        </button>
        {showFunctions && (
          <fieldset
            className="absolute bottom-full right-0 z-20 w-36 rounded border border-slate-300 bg-white p-2 text-slate-900 shadow"
            onKeyDown={
              /** Dismisses the function choices with Escape. @param event - Browser key event. @returns Nothing. */
              (event) => {
                if (event.key === "Escape") {
                  event.stopPropagation();
                  setShowFunctions(false);
                  summaryButton.current?.focus();
                }
              }
            }
          >
            <legend className="sr-only">Status bar functions</legend>
            <label className="flex gap-2">
              <input
                type="checkbox"
                checked={mask === 0}
                onChange={
                  /** Clears or restores the status summary. @returns Nothing. */ () =>
                    setFunctions(mask ? 0 : 514)
                }
              />
              None
            </label>
            {statusFunctions.map(
              /** Shows one original status bit. @param field - Function code and name. @returns Choice. */
              ([func, label]) => (
                <label key={func} className="flex gap-2">
                  <input
                    type="checkbox"
                    checked={Boolean(mask & (1 << func))}
                    onChange={
                      /** Toggles one actual source status bit. @returns Nothing. */ () =>
                        setFunctions(mask ^ (1 << func))
                    }
                  />
                  {label}
                </label>
              ),
            )}
          </fieldset>
        )}
      </div>
      <CalcZoomStatus source={source} />
    </div>
  );
}
