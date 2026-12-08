/** @fileoverview Original FormatPaintbrush slot and PersistentCopy item adapter. */
import type { SfxSlotDefinition } from "../../sfx2/source/control/msg";
import { SfxUnoAnyItem } from "../../sfx2/source/view/frame";
import { SfxBoolItem } from "../../svl/source/items/cenumitm";

const SID_FORMATPAINTBRUSH = 5715;

/** Original FormatShell admission and command. */
export interface CalcPaintbrushTarget {
  GetFormatPaintbrushState(): boolean | undefined;
  ExecuteFormatPaintbrush(locked: boolean): boolean;
}

/** Registers the original formatting slot. @returns Native command definition. */
export function createCalcFormatPaintbrushSlot(): SfxSlotDefinition<CalcPaintbrushTarget> {
  return {
    commandUrl: ".uno:FormatPaintbrush",
    slotId: SID_FORMATPAINTBRUSH,
    label: "Clone Formatting",
    getState:
      /** Reads the original edit exclusion and checked state. @param target - Calc view. @returns Slot state. */
      (target) => {
        const checked = target.GetFormatPaintbrushState();
        return checked === undefined ? { enabled: false } : { enabled: true, checked };
      },
    execute:
      /** Reads the original optional bool item and applies the view operation. @param target - Calc view. @param request - Native slot request. @returns Whether admitted. */
      (target, request) => {
        const [argument] = request.GetArgs();
        let persistent = false;
        if (argument instanceof SfxBoolItem && argument.Which() === SID_FORMATPAINTBRUSH)
          persistent = argument.GetValue();
        else if (argument instanceof SfxUnoAnyItem) {
          const parameters = argument.GetValue();
          if (
            typeof parameters !== "object" ||
            parameters === null ||
            !("PersistentCopy" in parameters) ||
            typeof parameters.PersistentCopy !== "boolean"
          )
            return false;
          persistent = parameters.PersistentCopy;
        } else if (argument) return false;
        return target.ExecuteFormatPaintbrush(persistent);
      },
  };
}
