/** @fileoverview Native Calc status entry order projected onto the browser worksheet. */
import { useState, type MouseEvent } from "react";
import { CalcZoomStatus } from "./CalcZoomStatus";
import {
  useBrowserCommandState,
  type BrowserCommandSource,
} from "../../../framework/browser/presentation/command-surface";
import { SID_STATUS_SELMODE, selectionModeOptions } from "../../sdi/selection-mode";
import { SfxUInt16Item, SfxUInt32Item } from "../../../svl/source/items/intitem";
import { ScSubTotalFunc as Func } from "../../inc/global";
import {
  CommandPopupMenu,
  type CommandPopupMenuProps,
} from "../../../framework/browser/presentation/CommandPopupMenu";
import { getCalcCommandResource } from "../../uiconfig/scalc/menubar/menubar";
import standard from "../../../icon-themes/colibre_dark_svg/svx/res/standard-selection.svg";
import extending from "../../../icon-themes/colibre_dark_svg/svx/res/extending-selection.svg";
import adding from "../../../icon-themes/colibre_dark_svg/svx/res/adding-selection.svg";
import { SID_PSZ_FUNCTION } from "../workflows/calc-status-bar";

const selectionImages = [standard, extending, adding];
// svx/ui/functionmenu.ui uses different labels and ordering from the result string.
const functionMenu = [
  [Func.AVE, "Average"],
  [Func.CNT2, "CountA"],
  [Func.CNT, "Count"],
  [Func.MAX, "Maximum"],
  [Func.MIN, "Minimum"],
  [Func.SUM, "Sum"],
  [Func.SELECTION_COUNT, "Selection count"],
  [null, "None"],
] as const;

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
  const mode = typeof selection.value === "number" ? selection.value : 0;
  const [popup, setPopup] = useState<{
    kind: "selection" | "functions";
    position: CommandPopupMenuProps["position"];
  }>();
  /** Positions a status menu at the pointer or keyboard trigger. @param event - Activation. @param kind - Status field. @returns Nothing. */
  function openMenu(event: MouseEvent<HTMLButtonElement>, kind: "selection" | "functions"): void {
    event.preventDefault();
    // The newly mounted menu listens for outside mouse presses on document.
    if (event.type === "mousedown") event.stopPropagation();
    const rect = event.currentTarget.getBoundingClientRect();
    const position =
      event.clientX || event.clientY
        ? { x: event.clientX, y: event.clientY }
        : { x: rect.left, y: rect.top };
    setPopup({ kind, position });
  }
  /** Builds the checked choices for the active source control. @returns Popup entries. */
  function choices(): CommandPopupMenuProps["items"] {
    if (popup?.kind === "selection")
      return selectionModeOptions.map(
        /** Projects a Calc selection type. @param label - Source caption. @param index - Mode value. @returns Radio entry. */
        (label, index) => ({
          kind: "local",
          id: String(index),
          label,
          semantics: "radio",
          checked: mode === index,
          activate: /** Changes the modifier lock only on a new choice. @returns Nothing. */ () => {
            if (index !== mode)
              source.Execute(".uno:StatusSelectionMode", [
                new SfxUInt16Item(SID_STATUS_SELMODE, index),
              ]);
            focusDocument();
          },
        }),
      );
    return functionMenu.map(
      /** Projects the native aggregate toggle. @param entry - Function and caption. @returns Checked menu entry. */
      ([func, label]) => ({
        kind: "local",
        id: label,
        label,
        semantics: "check",
        checked: func === null ? mask === 0 : Boolean(mask & (1 << func)),
        activate:
          /** None always clears the mask, including a repeat selection. @returns Nothing. */ () => {
            const value = func === null ? 0 : mask ^ (1 << func);
            source.Execute(".uno:StatusBarFunc", [new SfxUInt32Item(SID_PSZ_FUNCTION, value)]);
            focusDocument();
          },
      }),
    );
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
      <button
        type="button"
        aria-label="Selection mode"
        aria-haspopup="menu"
        aria-expanded={popup?.kind === "selection"}
        title={
          selection.enabled
            ? `${selectionModeOptions[mode]}. Click to change selection mode.`
            : undefined
        }
        disabled={!selection.enabled}
        className="w-8 shrink-0 rounded py-0.5 enabled:hover:bg-slate-800"
        onMouseDown={
          /** Opens on press like SvxSelectionModeControl. @param event - Pointer press. @returns Nothing. */ (
            event,
          ) => {
            if (event.button === 0) openMenu(event, "selection");
          }
        }
        onClick={
          /** Supports keyboard activation. @param event - Button activation. @returns Nothing. */ (
            event,
          ) => {
            if (!event.detail) openMenu(event, "selection");
          }
        }
        onContextMenu={
          /** Handles a secondary press. @param event - Context request. @returns Nothing. */ (
            event,
          ) => openMenu(event, "selection")
        }
      >
        {selection.enabled && <img alt="" src={selectionImages[mode]} width={32} height={16} />}
      </button>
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
      <button
        type="button"
        className="ml-auto min-h-5 min-w-[200px] grow rounded px-2 py-0.5 text-center hover:bg-slate-800"
        aria-label={summaryText ? `${summaryText} (Selection summary)` : "Selection summary"}
        aria-haspopup="menu"
        aria-expanded={popup?.kind === "functions"}
        onContextMenu={
          /** Shows the native function choices. @param event - Context request. @returns Nothing. */ (
            event,
          ) => openMenu(event, "functions")
        }
        onClick={
          /** Allows keyboard activation of the context menu. @param event - Activation. @returns Nothing. */ (
            event,
          ) => {
            if (!event.detail) openMenu(event, "functions");
          }
        }
      >
        {summaryText}
      </button>
      {popup && !inactive && (
        <CommandPopupMenu
          key={popup.kind}
          ariaLabel={popup.kind === "selection" ? "Selection mode" : "Status bar functions"}
          commandSource={source}
          getCommandResource={getCalcCommandResource}
          items={choices()}
          position={popup.position}
          resolveArguments={
            /** Entries dispatch their typed arguments directly. @returns No generic arguments. */ () =>
              undefined
          }
          onClose={
            /** Releases the current status popup. @returns Nothing. */ () => setPopup(undefined)
          }
        />
      )}
      <CalcZoomStatus source={source} />
    </div>
  );
}
