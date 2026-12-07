/** @fileoverview Native Calc zoom slider and percentage status controls. */
import { useState } from "react";
import {
  CommandPopupMenu,
  type CommandPopupMenuProps,
} from "../../../framework/browser/presentation/CommandPopupMenu";
import {
  useBrowserCommandState,
  type BrowserCommandSource,
} from "../../../framework/browser/presentation/command-surface";
import { zoomIn, zoomOut } from "../../../basegfx/source/tools/zoomtools";
import { SvxZoomEnableFlags, SvxZoomItem, SvxZoomType } from "../../../sfx2/inc/zoomitem";
import { SvxZoomSliderItem } from "../../../svx/inc/zoomslideritem";
import { getCalcCommandResource } from "../../uiconfig/scalc/menubar/menubar";

const sliderCenter = 100;
const sliderEnd = 2 * sliderCenter;
const snappingPixels = 5;
const button = "rounded px-1.5 py-0.5 hover:bg-slate-800 disabled:hover:bg-transparent";

const popupEntries = [
  ["page", "Entire Page", SvxZoomType.WHOLEPAGE, 0, SvxZoomEnableFlags.WHOLEPAGE],
  ["width", "Page Width", SvxZoomType.PAGEWIDTH, 0, SvxZoomEnableFlags.PAGEWIDTH],
  ["optimal", "Optimal View", SvxZoomType.OPTIMAL, 0, SvxZoomEnableFlags.OPTIMAL],
  ["50", "50%", SvxZoomType.PERCENT, 50, SvxZoomEnableFlags.N50],
  ["75", "75%", SvxZoomType.PERCENT, 75, SvxZoomEnableFlags.N75],
  ["100", "100%", SvxZoomType.PERCENT, 100, SvxZoomEnableFlags.N100],
  ["150", "150%", SvxZoomType.PERCENT, 150, SvxZoomEnableFlags.N150],
  ["200", "200%", SvxZoomType.PERCENT, 200, SvxZoomEnableFlags.N200],
] as const;

/** Projects the native center and endpoints onto an HTML input. @param zoom - Percentage. @param min - Minimum zoom. @param max - Maximum zoom. @returns Range position. */
function zoomPosition(zoom: number, min: number, max: number): number {
  return zoom < sliderCenter
    ? ((zoom - min) * sliderCenter) / (sliderCenter - min)
    : sliderCenter + ((zoom - sliderCenter) * sliderCenter) / (max - sliderCenter);
}

/** Connects the status slider and factor popup to the original Sfx commands. @param props - Active Calc command source. @returns Status controls. */
export function CalcZoomStatus({ source }: { readonly source: BrowserCommandSource }) {
  const zoom = useBrowserCommandState(source, ".uno:Zoom");
  const slider = useBrowserCommandState(source, ".uno:ZoomSlider");
  const [popup, setPopup] = useState<CommandPopupMenuProps["position"]>();
  if (!(zoom.value instanceof SvxZoomItem) || !(slider.value instanceof SvxZoomSliderItem))
    return null;
  const zoomItem = zoom.value;
  const item = slider.value;
  const current = item.GetValue();
  const min = item.GetMinZoom();
  const max = item.GetMaxZoom();

  /** Submits a slider update bounded by the native Calc control. @param value - Requested zoom. @returns Nothing. */
  function apply(value: number): void {
    const bounded = Math.min(max, Math.max(min, value));
    if (bounded !== current) source.Execute(".uno:ZoomSlider", [new SvxZoomSliderItem(bounded)]);
  }

  return (
    <div className="flex shrink-0 items-center gap-1">
      <button
        type="button"
        className={button}
        aria-label="Zoom out"
        disabled={!slider.enabled || current <= min}
        onClick={
          /** Applies the original step down. @returns Nothing. */ () => apply(zoomOut(current))
        }
      >
        −
      </button>
      <input
        type="range"
        className="h-3 w-24 accent-sky-500"
        aria-label="Zoom slider"
        aria-valuetext={`${current}%`}
        min={0}
        max={sliderEnd}
        step="any"
        value={zoomPosition(current, min, max)}
        disabled={!slider.enabled}
        onChange={
          /** Picks a percentage from the browser slider, including native snap points. @param event - Range input event. @returns Nothing. */
          (event) => {
            const { clientWidth, valueAsNumber: position } = event.currentTarget;
            const snap = item.GetSnappingPoints().find(
              /** Finds the nearest available snap point in device pixels. @param point - Native zoom snap. @returns Whether the thumb is near the point. */
              (point) =>
                Math.abs(zoomPosition(point, min, max) - position) <
                (snappingPixels * sliderEnd) / (clientWidth || 96),
            );
            const percent =
              position < sliderCenter
                ? min + (position * (sliderCenter - min)) / sliderCenter
                : sliderCenter + ((position - sliderCenter) * (max - sliderCenter)) / sliderCenter;
            apply(snap ?? Math.trunc(percent));
          }
        }
        onKeyDown={
          /** Keeps arrow and paging movement in percentage units. @param event - Native slider key. @returns Nothing. */
          (event) => {
            const offsets: Record<string, number> = {
              ArrowLeft: -1,
              ArrowDown: -1,
              ArrowRight: 1,
              ArrowUp: 1,
              PageDown: -10,
              PageUp: 10,
              Home: min - current,
              End: max - current,
            };
            const offset = offsets[event.key];
            if (offset === undefined) return;
            event.preventDefault();
            apply(current + offset);
          }
        }
      />
      <button
        type="button"
        className={button}
        aria-label="Zoom in"
        disabled={!slider.enabled || current >= max}
        onClick={
          /** Applies the original step up. @returns Nothing. */ () => apply(zoomIn(current))
        }
      >
        +
      </button>
      <button
        type="button"
        className={`${button} min-w-11 text-right tabular-nums`}
        aria-label={`Zoom: ${zoomItem.GetValue()}%`}
        aria-haspopup="menu"
        disabled={!zoom.enabled}
        onContextMenu={
          /** Opens the original percentage field's context menu. @param event - Popup request. @returns Nothing. */
          (event) => {
            if (!zoom.enabled) return;
            event.preventDefault();
            event.currentTarget.focus();
            const rect = event.currentTarget.getBoundingClientRect();
            setPopup({ x: event.clientX || rect.left, y: event.clientY || rect.top });
          }
        }
        onClick={
          /** Opens the Zoom & View Layout dialog. @returns Dispatch result. */ () =>
            source.Execute(".uno:Zoom")
        }
      >
        {zoomItem.GetValue()}%
      </button>
      {popup && zoom.enabled && (
        <CommandPopupMenu
          ariaLabel="Zoom presets"
          commandSource={source}
          getCommandResource={getCalcCommandResource}
          items={popupEntries.map(
            /** Maps the original percentage menu and enable-mask flags. @param entry - Source preset. @returns Menu entry. */
            ([id, label, type, value, flag]) => ({
              kind: "local",
              id,
              label,
              semantics: "action",
              disabled: !(zoomItem.GetValueSet() & flag),
              activate:
                /** Dispatches actual changes as an original typed zoom request. @returns Nothing. */
                () => {
                  if (value !== zoomItem.GetValue())
                    source.Execute(".uno:Zoom", [new SvxZoomItem(type, value)]);
                },
            }),
          )}
          position={popup}
          resolveArguments={
            /** Uses local typed activation for the source percentage menu. @returns No generic arguments. */ () =>
              undefined
          }
          onClose={
            /** Releases the status field popup. @returns Nothing. */ () => setPopup(undefined)
          }
        />
      )}
    </div>
  );
}
