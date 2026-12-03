/** @fileoverview Calc status selection mode and accelerator slots from scalc.sdi and cellsh3.cxx. */
import { KEY_MOD1, KEY_SHIFT } from "../../vcl/keycodes";
import type { SfxSlotDefinition } from "../../sfx2/source/control/msg";
import { SfxUnoAnyItem } from "../../sfx2/source/view/frame";
import { SfxInt16Item, SfxUInt16Item } from "../../svl/source/items/intitem";
import type { ScTabView } from "../source/ui/inc/tabview";

/** Native main selection status WhichId. */
export const SID_STATUS_SELMODE = 26116;
/** Selection modes available for Calc in the source svx selection menu. */
export const selectionModeOptions = [
  "Standard selection",
  "Extending selection",
  "Adding selection",
] as const;

/** Binds the selection slots to the current worksheet view. */
interface SelectionModeTarget {
  GetViewShell(): ScTabView;
}

/** Translates the native lock bits into the original status values. @param view - Active sheet view. @returns Native status value. */
export function GetSelectionMode(view: ScTabView): number {
  switch (view.GetLockedModifiers()) {
    case KEY_SHIFT:
      return 1;
    case KEY_MOD1:
      return 2;
    default:
      return 0;
  }
}

/** Reads the original mode argument over typed requests and the browser UNO record boundary. @param value - Unwrapped property payload. @returns Admitted unsigned value. */
function readMode(value: unknown): number | undefined {
  const mode =
    value && typeof value === "object"
      ? (value as { readonly StatusSelectionMode?: unknown }).StatusSelectionMode
      : value;
  return typeof mode === "number" && Number.isInteger(mode) && mode >= 0 && mode <= 65535
    ? mode
    : undefined;
}

/** Supplies the native status and hidden accelerators. @param invalidate - Invalidates the mode status item. @returns Slots. */
export function createSelectionModeSlots(
  invalidate: () => void,
): readonly SfxSlotDefinition<SelectionModeTarget>[] {
  return [
    {
      commandUrl: ".uno:StatusSelectionMode",
      slotId: SID_STATUS_SELMODE,
      label: "Selection mode",
      getState:
        /** Reads the native numeric mode. @param target - Active sheet view. @returns Sfx state. */
        (target) => ({ enabled: true, value: GetSelectionMode(target.GetViewShell()) }),
      execute:
        /** Applies a typed mode or cycles the current view when given no arguments. @param target - Active sheet view. @param request - Native slot request. @returns Whether handled. */
        (target, request) => {
          const view = target.GetViewShell();
          const args = request.GetArgs();
          const item = args[0];
          let value: number | undefined;
          if (!item) value = (GetSelectionMode(view) + 1) % selectionModeOptions.length;
          else if (item.Which() === SID_STATUS_SELMODE) {
            if (item instanceof SfxUInt16Item || item instanceof SfxInt16Item)
              value = readMode(item.GetValue());
            else if (item instanceof SfxUnoAnyItem) value = readMode(item.GetValue());
          }
          if (value === undefined) return false;
          view.LockModifiers(value === 1 ? KEY_SHIFT : value === 2 ? KEY_MOD1 : 0);
          invalidate();
          request.Done();
          return true;
        },
    },
    ...(
      [
        [".uno:StatusSelectionModeExp", 26122, KEY_MOD1, ["Shift+F8"]],
        [".uno:StatusSelectionModeExt", 26123, KEY_SHIFT, ["F8"]],
        [".uno:StatusSelectionModeNorm", 26124, 0, []],
      ] as const
    ).map(
      /** Binds the original standard and toggle slots to native lock bits. @param entry - Slot metadata. @returns Slot definition. */
      ([commandUrl, slotId, mask, shortcuts]): SfxSlotDefinition<SelectionModeTarget> => ({
        commandUrl,
        slotId,
        shortcuts,
        label: "Selection mode",
        execute:
          /** Chooses standard or toggles the matching original modifier. @param target - Active sheet view. @returns Whether applied. */
          (target) => {
            const view = target.GetViewShell();
            view.LockModifiers(view.GetLockedModifiers() & mask ? 0 : mask);
            invalidate();
            return true;
          },
      }),
    ),
  ];
}
