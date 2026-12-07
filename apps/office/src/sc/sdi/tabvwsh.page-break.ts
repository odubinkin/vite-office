/** @fileoverview Native Normal and Page Break view slots. */
import type { SfxSlotDefinition } from "../../sfx2/source/control/msg";
import { SfxInterface } from "../../sfx2/source/control/objface";
import { SfxBoolItem } from "../../svl/source/items/cenumitm";
import { GetPrintZoom } from "../source/ui/docshell/docsh4";
import type { CalcViewController } from "../browser/controller/calc-view-controller";

const viewModes = [
  [".uno:NormalViewMode", 26249, "Normal View", false],
  [".uno:PagebreakMode", 26247, "Page Break", true],
] as const;

/** Binds native Calc view modes to the frame and the live worksheet. @param canOpen - Current modal admission. @returns Worksheet view interface. */
export function createCalcPageBreakInterface(
  canOpen: () => boolean,
): SfxInterface<CalcViewController> {
  const modes = viewModes.map(
    /** Defines one original mutually exclusive mode slot. @param mode - Command identity and selected view. @returns Mode slot. */
    ([commandUrl, slotId, label, preview]): SfxSlotDefinition<CalcViewController> => ({
      commandUrl,
      slotId,
      label,
      getState:
        /** Reads whether this source view mode is active. @param target - Current Calc worksheet. @returns Native radio state. */
        (target) => ({
          enabled: canOpen(),
          checked: target.viewData.IsPagebreakMode() === preview,
        }),
      execute:
        /** Applies the original explicit boolean or switches to the named view. @param target - Current Calc worksheet. @param request - Original slot request. @returns Whether the mode changed. */
        (target, request) => {
          if (!canOpen()) return false;
          const item = request.GetArgs().find(
            /** Reads the explicit item stored under the same original slot. @param argument - Requested item. @returns Whether it matches the active slot. */
            (argument) => argument.Which() === slotId,
          );
          const mode = item instanceof SfxBoolItem ? preview === item.GetValue() : preview;
          if (mode === target.viewData.IsPagebreakMode()) return false;
          target.viewData.SetPagebreakMode(mode);
          target.Changed();
          return true;
        },
    }),
  );
  return new SfxInterface<CalcViewController>([
    ...modes,
    {
      commandUrl: ".uno:DeleteAllBreaks",
      slotId: 26650,
      label: "Delete All Page Breaks",
      getState:
        /** Reads the original manual break admission on the current data tab. @param target - Active worksheet. @returns Whether the command is enabled. */
        (target) => ({
          enabled:
            canOpen() &&
            Boolean(
              target.viewData
                .GetDocument()
                .FetchTable(target.viewData.CurrentTabForData())
                ?.HasManualBreaks(),
            ),
        }),
      execute:
        /** Clears source manual row and column breaks as one undo action. @param target - Active worksheet. @returns Whether applied. */
        (target) => canOpen() && target.GetViewShell().RemoveManualBreaks(),
    },
    {
      commandUrl: ".uno:AdjustPrintZoom",
      slotId: 26652,
      label: "Adjust Scale",
      getState:
        /** Applies the common frame command admission. @returns Whether the original slot is available. */
        () => ({ enabled: canOpen() }),
      execute:
        /** Fits the current selection through the source view command. @param target - Active worksheet. @returns Whether the native request was handled. */
        (target) => {
          if (!canOpen()) return false;
          target.GetViewShell().AdjustPrintZoom();
          return true;
        },
    },
    {
      commandUrl: ".uno:ResetPrintZoom",
      slotId: 26653,
      label: "Reset Print Scaling",
      getState:
        /** Uses the original initial print percentage and total-pages gate. @param target - Active worksheet. @returns Whether the command is enabled. */
        (target) => {
          const zoom = GetPrintZoom(target.shell, target.viewData.CurrentTabForData());
          return { enabled: canOpen() && Boolean(zoom && (zoom[0] !== 100 || zoom[1] !== 0)) };
        },
      execute:
        /** Restores original 100% output scaling through the named page style. @param target - Active worksheet. @returns Whether reset. */
        (target) => canOpen() && target.GetViewShell().SetPrintZoom(100),
    },
  ]);
}
