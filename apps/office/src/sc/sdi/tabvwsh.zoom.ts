/** @fileoverview Original Calc view zoom slots and source preset forwarding. */
import { SID_ATTR_ZOOM, SvxZoomItem, SvxZoomType } from "../../sfx2/inc/zoomitem";
import type { SfxSlotDefinition } from "../../sfx2/source/control/msg";
import { SfxInterface } from "../../sfx2/source/control/objface";
import { SID_ATTR_ZOOMSLIDER, SvxZoomSliderItem } from "../../svx/inc/zoomslideritem";
import type { CalcViewController } from "../browser/controller/calc-view-controller";
import { MAXZOOM, MINZOOM } from "../source/ui/view/tabview2.zoom";

const zoomCommands = [
  [".uno:Zoom", SID_ATTR_ZOOM, "Zoom"],
  [".uno:Scale", 26244, "Scale"],
] as const;

const steps = [
  [true, ".uno:ZoomIn", 10098, "Zoom In"],
  [false, ".uno:ZoomOut", 10097, "Zoom Out"],
] as const;

const presets = [
  ["ZoomPageWidth", 11420, "Page Width", SvxZoomType.PAGEWIDTH, 0],
  ["ZoomOptimal", 27099, "Optimal", SvxZoomType.OPTIMAL, 0],
  ["ZoomPage", 10100, "Entire Page", SvxZoomType.WHOLEPAGE, 0],
  ["Zoom50Percent", 11421, "50%", SvxZoomType.PERCENT, 50],
  ["Zoom75Percent", 11422, "75%", SvxZoomType.PERCENT, 75],
  ["Zoom100Percent", 10099, "100%", SvxZoomType.PERCENT, 100],
  ["Zoom150Percent", 11423, "150%", SvxZoomType.PERCENT, 150],
  ["Zoom200Percent", 11424, "200%", SvxZoomType.PERCENT, 200],
] as const;

/** Registers the original Calc zoom dialog, status slider, commands and View presets. @param canOpen - Current Calc modal admission. @returns Native frame interface. */
export function createCalcZoomInterface(canOpen: () => boolean): SfxInterface<CalcViewController> {
  const definitions: SfxSlotDefinition<CalcViewController>[] = [
    ...zoomCommands.map(
      /** Hosts a source zoom entry point with its own status slot. @param command - Source command descriptor. @returns Slot. */
      ([commandUrl, slotId, label]): SfxSlotDefinition<CalcViewController> => ({
        commandUrl,
        slotId,
        label,
        getState:
          /** Projects the reported source status item. @param target - Active Calc view. @returns Command state. */
          (target) => ({
            enabled: canOpen(),
            value: new SvxZoomItem(SvxZoomType.PERCENT, target.zoom.GetDisplayPercent(), slotId),
          }),
        execute:
          /** Reads the native argument or opens the original dialog. @param target - Active Calc view. @param request - Source request. @returns Whether applied. */
          (target, request) => {
            if (!canOpen()) return false;
            const [item] = request.GetArgs();
            return item instanceof SvxZoomItem
              ? target.zoom.Execute(item)
              : item === undefined && target.zoom.Open();
          },
      }),
    ),
    {
      commandUrl: ".uno:ZoomSlider",
      slotId: SID_ATTR_ZOOMSLIDER,
      label: "Zoom Slider",
      getState:
        /** Reads the active worksheet slider with its original limits. @param target - Active view shell. @returns Source item state. */
        (target) => ({ enabled: canOpen(), value: target.zoom.GetSliderItem() }),
      execute:
        /** Applies the original slider item. @param target - Active view. @param request - Native request. @returns Whether applied. */
        (target, request) => {
          const [item] = request.GetArgs();
          return canOpen() && item instanceof SvxZoomSliderItem && target.zoom.ExecuteSlider(item);
        },
    },
    ...steps.map(
      /** Connects either original keyboard or toolbar zoom step. @param definition - Direction and metadata. @returns Slot. */
      ([increase, commandUrl, slotId, label]): SfxSlotDefinition<CalcViewController> => {
        return {
          commandUrl,
          slotId,
          label,
          getState:
            /** Keeps native limits and availability. @param target - Calc view. @returns Step state. */
            (target) => ({
              enabled:
                canOpen() &&
                (increase
                  ? target.zoom.GetDisplayPercent() < MAXZOOM
                  : target.zoom.GetDisplayPercent() > MINZOOM),
            }),
          execute:
            /** Changes the active view with the source basegfx step. @param target - Calc view. @returns Whether applied. */
            (target) => canOpen() && target.zoom.Step(increase),
        };
      },
    ),
    ...presets.map(
      /** Forwards original View menu commands as source zoom items. @param preset - Source name, mode and value. @returns Slot. */
      ([url, slotId, label, type, value]): SfxSlotDefinition<CalcViewController> => ({
        commandUrl: ".uno:" + url,
        slotId,
        label,
        getState: /** Reads modal admission. @returns Availability. */ () => ({
          enabled: canOpen(),
        }),
        execute:
          /** Applies the native preset item. @param target - Calc view. @returns Whether applied. */ (
            target,
          ) => canOpen() && target.zoom.Execute(new SvxZoomItem(type, value)),
      }),
    ),
  ];
  return new SfxInterface(definitions);
}
