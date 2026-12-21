/** @fileoverview Native Calc zoom slider and percentage status controls. */
import { statusPress, statusMenuPosition } from "./calc-status-input";
import increase from "../../../icon-themes/colibre_dark_svg/svx/res/slidezoomin_10.svg";
import decrease from "../../../icon-themes/colibre_dark_svg/svx/res/slidezoomout_10.svg";
import thumb from "../../../icon-themes/colibre_dark_svg/svx/res/slidezoombutton_10.svg";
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
// scalc/statusbar/statusbar.xml reserves 130 pixels, including 20 at each end.
const trackWidth = 130 - 2 * 20;
const snappingPixels = 5;
const stepButton = "grid size-5 place-items-center rounded hover:bg-slate-800 disabled:opacity-40";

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

  /** Converts a percentage to the pixel occupied by the native slider image. @param value - Zoom percentage. @returns Offset from track start. */
  function zoomOffset(value: number): number {
    const half = trackWidth / 2;
    const left = value <= sliderCenter;
    const rate = Math.floor((1000 * half) / (left ? sliderCenter - min : max - sliderCenter));
    return (left ? 0 : half) + Math.floor(((value - (left ? min : sliderCenter)) * rate) / 1000);
  }

  /** Implements Offset2Zoom with the native integer pixels and thousandths per pixel. @param offset - Track pixel. @returns Nothing. */
  function applyOffset(offset: number): void {
    const half = trackWidth / 2;
    const snap = item.GetSnappingPoints().find(
      /** Matches the painted tick. @param point - Zoom percentage. @returns Whether within the snap radius. */
      (point) => Math.abs(zoomOffset(point) - offset) < snappingPixels,
    );
    const left = offset < half;
    const rate = Math.floor((1000 * (left ? sliderCenter - min : max - sliderCenter)) / half);
    apply(
      snap ??
        (left ? min : sliderCenter) + Math.floor(((left ? offset : offset - half) * rate) / 1000),
    );
  }

  /** Reads the painted track independently of the platform range thumb width. @param input - Mounted slider. @param x - Client coordinate. @returns Nothing. */
  function seek(input: HTMLInputElement, x: number): void {
    const bounds = input.getBoundingClientRect();
    if (bounds.width && x >= bounds.left && x <= bounds.right)
      applyOffset(Math.round(((x - bounds.left) * trackWidth) / bounds.width));
  }

  return (
    <div className="flex shrink-0 items-center">
      <button
        type="button"
        className={stepButton}
        title="Zoom Out"
        aria-label="Zoom out"
        disabled={!slider.enabled || current <= min}
        {...statusPress(
          /** Applies the original step down. @returns Nothing. */ () => apply(zoomOut(current)),
          true,
        )}
      >
        <img src={decrease} width="10" height="10" alt="" draggable={false} />
      </button>
      <div
        className="relative flex h-5 items-center focus-within:outline"
        style={{ width: trackWidth }}
      >
        <span aria-hidden="true" className="h-px w-full bg-slate-400 shadow-[0_1px_#475569]" />
        {item.GetSnappingPoints().map(
          /** Draws the native zoom snap mark behind the thumb. @param point - Zoom percentage. @returns Tick. */
          (point) => (
            <span
              aria-hidden="true"
              key={point}
              className="absolute h-[5px] w-[2px] -translate-x-1/2 bg-slate-400"
              style={{ left: zoomOffset(point) }}
            />
          ),
        )}
        <img
          alt=""
          draggable={false}
          src={thumb}
          width="10"
          height="10"
          className="absolute -translate-x-1/2"
          style={{ left: zoomOffset(current) }}
        />
        <input
          type="range"
          className="absolute inset-0 size-full touch-none opacity-0"
          aria-label="Zoom slider"
          aria-valuetext={`${current}%`}
          min={0}
          max={sliderEnd}
          step="any"
          value={zoomPosition(current, min, max)}
          disabled={!slider.enabled}
          onPointerDown={
            /** Starts dragging only from within the active track. @param event - Device press. @returns Nothing. */
            (event) => {
              if (event.button !== 0 || !slider.enabled) return;
              event.preventDefault();
              event.currentTarget.setPointerCapture(event.pointerId);
              seek(event.currentTarget, event.clientX);
            }
          }
          onPointerMove={
            /** Tracks the pressed pointer while it remains within the slider. @param event - Device movement. @returns Nothing. */
            (event) => {
              if (
                event.buttons === 1 &&
                slider.enabled &&
                event.currentTarget.hasPointerCapture(event.pointerId)
              )
                seek(event.currentTarget, event.clientX);
            }
          }
          onChange={
            /** Handles direct range input from accessibility devices. @param event - Range input event. @returns Nothing. */
            (event) => {
              const position = event.currentTarget.valueAsNumber;
              if (position === sliderEnd) apply(max);
              else applyOffset(Math.round((position * trackWidth) / sliderEnd));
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
      </div>
      <button
        type="button"
        className={stepButton}
        title="Zoom In"
        aria-label="Zoom in"
        disabled={!slider.enabled || current >= max}
        {...statusPress(
          /** Applies the original step up. @returns Nothing. */ () => apply(zoomIn(current)),
          true,
        )}
      >
        <img src={increase} width="10" height="10" alt="" draggable={false} />
      </button>
      <button
        type="button"
        className="w-[35px] rounded py-0.5 text-center tabular-nums hover:bg-slate-800 disabled:hover:bg-transparent"
        aria-label={`Zoom: ${zoomItem.GetValue()}%`}
        aria-haspopup="menu"
        disabled={!zoom.enabled}
        title="Zoom factor. Right-click to change zoom factor or click to open Zoom dialog."
        onKeyDown={
          /** Positions keyboard presets over the zoom field. @param event - Key press. @returns Nothing. */
          (event) => {
            const position = statusMenuPosition(event);
            if (position) setPopup(position);
          }
        }
        onContextMenu={
          /** Opens the original percentage field's context menu. @param event - Popup request. @returns Nothing. */
          (event) => {
            if (!zoom.enabled) return;
            event.preventDefault();

            const rect = event.currentTarget.getBoundingClientRect();
            setPopup({ x: event.clientX || rect.left, y: event.clientY || rect.top });
          }
        }
        {...statusPress(
          /** Opens the Zoom & View Layout dialog. @returns Dispatch result. */ () =>
            source.Execute(".uno:Zoom"),
        )}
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
