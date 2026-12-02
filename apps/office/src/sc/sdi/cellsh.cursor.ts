/** @fileoverview Native cell-shell row, document and data edge slots consumed by the browser grid. */
import type { SfxSlotDefinition } from "../../sfx2/source/control/msg";
import {
  ExecuteCursorBoundary,
  ExecuteCursorScreen,
  type CalcCursorCommandTarget,
} from "../source/ui/view/cellsh4.cursor";

// SID_KEYFUNC_START is SID_SC_START (26000) + 521. The other IDs are SID_SFX_START offsets.
const commands = [
  {
    name: "GoToStartOfRow",
    label: "To Document Begin",
    id: 5745,
    selected: 26533,
    keys: ["HOME"],
    dx: -1,
    dy: 0,
  },
  {
    name: "GoToEndOfRow",
    label: "To Document End",
    id: 5746,
    selected: 26534,
    keys: ["END"],
    dx: 1,
    dy: 0,
  },
  {
    name: "GoToStart",
    label: "To File Begin",
    id: 5742,
    selected: 26531,
    keys: ["Ctrl+HOME", "Meta+HOME"],
    dx: -1,
    dy: -1,
  },
  {
    name: "GoToEndOfData",
    label: "To File End",
    id: 5741,
    selected: 26532,
    keys: ["Ctrl+END", "Meta+END"],
    dx: 1,
    dy: 1,
  },
  {
    name: "GoUpToStartOfData",
    label: "To Upper Block Margin",
    id: 26535,
    selected: 26539,
    keys: ["Ctrl+ARROWUP", "Meta+ARROWUP"],
    dx: 0,
    dy: -1,
    kind: "area",
  },
  {
    name: "GoDownToEndOfData",
    label: "To Lower Block Margin",
    id: 26536,
    selected: 26540,
    keys: ["Ctrl+DOWN", "Meta+DOWN"],
    dx: 0,
    dy: 1,
    kind: "area",
  },
  {
    name: "GoLeftToStartOfData",
    label: "To Left Block Margin",
    id: 26537,
    selected: 26541,
    keys: ["Ctrl+ARROWLEFT", "Meta+ARROWLEFT"],
    dx: -1,
    dy: 0,
    kind: "area",
  },
  {
    name: "GoRightToEndOfData",
    label: "To Right Block Margin",
    id: 26538,
    selected: 26542,
    keys: ["Ctrl+ARROWRIGHT", "Meta+ARROWRIGHT"],
    dx: 1,
    dy: 0,
    kind: "area",
  },
  {
    name: "GoDownBlock",
    label: "Page Down",
    id: 5735,
    selected: 26525,
    keys: ["PAGEDOWN"],
    dx: 0,
    dy: 1,
    kind: "page",
  },
  {
    name: "GoUpBlock",
    label: "Page Up",
    id: 5736,
    selected: 26526,
    keys: ["PAGEUP"],
    dx: 0,
    dy: -1,
    kind: "page",
  },
  {
    name: "GoLeftBlock",
    label: "Page Left",
    id: 26527,
    selected: 26528,
    keys: ["Alt+PAGEUP"],
    dx: -1,
    dy: 0,
    kind: "page",
  },
  {
    name: "GoRightBlock",
    label: "Page Right",
    id: 26529,
    selected: 26530,
    keys: ["Alt+PAGEDOWN"],
    dx: 1,
    dy: 0,
    kind: "page",
  },
] as const;

/** Creates paired native slot registrations on the active Calc shell. @returns Boundary navigation slots. */
export function createCalcCursorSlots(): SfxSlotDefinition<CalcCursorCommandTarget>[] {
  const paired = commands.flatMap(
    /** Binds ordinary and selected slot records. @param command - Source command and selection pair. @returns Two registrations. */ (
      command,
    ) =>
      [false, true].map(
        /** Binds one command direction. @param selected - Physical Shift variant. @returns Slot. */ (
          selected,
        ): SfxSlotDefinition<CalcCursorCommandTarget> => ({
          commandUrl: `.uno:${command.name}${selected ? "Sel" : ""}`,
          slotId: selected ? command.selected : command.id,
          label: selected
            ? command.label.startsWith("Page")
              ? `${command.name === "GoRightBlock" ? "Select to" : "Select"} ${command.label}`
              : command.label.replace(/^To /, "Select to ")
            : command.label,
          shortcuts: selected
            ? command.keys.map(
                /** Adds the selection modifier. @param key - Base shortcut. @returns Shift shortcut. */ (
                  key,
                ) => key.replace(/^(Ctrl\+|Meta\+|Alt\+)?/, "$1Shift+"),
              )
            : command.keys,
          execute:
            /** Routes to the native cell-shell operation. @param target - View owner. @param request - Sfx request. @returns Accepted. */ (
              target,
              request,
            ) => ExecuteCursorBoundary(target, command, selected, request),
        }),
      ),
  );
  return [
    ...paired,
    {
      commandUrl: ".uno:CursorTopOfScreen",
      slotId: 5744,
      label: "Cursor Top of Screen",
      execute:
        /** Runs the source top-of-screen slot. @param target - View. @param request - Slot request. @returns Accepted. */ (
          target,
          request,
        ) => ExecuteCursorScreen(target, false, request),
    },
    {
      commandUrl: ".uno:CursorEndOfScreen",
      slotId: 5743,
      label: "Cursor End of Screen",
      execute:
        /** Runs the source end-of-screen slot. @param target - View. @param request - Slot request. @returns Accepted. */ (
          target,
          request,
        ) => ExecuteCursorScreen(target, true, request),
    },
  ];
}

/** Identifies the native slots whose keyboard owner is the grid. @param id - Numeric slot. @returns Whether this is a boundary command. */
export function IsCalcCursorSlot(id: number): boolean {
  return commands.some(
    /** Matches either form of a native cursor slot. @param command - Source record. @returns Match. */ (
      command,
    ) => command.id === id || command.selected === id,
  );
}
