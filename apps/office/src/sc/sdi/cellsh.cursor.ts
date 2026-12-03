/** @fileoverview Native cell-shell row, document and data edge slots consumed by the browser grid. */
import type { SfxSlotDefinition } from "../../sfx2/source/control/msg";
import {
  ExecuteCursorBoundary,
  ExecuteCursorScreen,
  ExecuteCursorTraversal,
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
  {
    name: "GoDown",
    label: "Move Down",
    id: 5731,
    selected: 26521,
    keys: ["DOWN"],
    dx: 0,
    dy: 1,
    kind: "relative",
  },
  {
    name: "GoUp",
    label: "Move Up",
    id: 5732,
    selected: 26522,
    keys: ["ARROWUP"],
    dx: 0,
    dy: -1,
    kind: "relative",
  },
  {
    name: "GoLeft",
    label: "Move Left",
    id: 5733,
    selected: 26523,
    keys: ["ARROWLEFT"],
    dx: -1,
    dy: 0,
    kind: "relative",
  },
  {
    name: "GoRight",
    label: "Move Right",
    id: 5734,
    selected: 26524,
    keys: ["ARROWRIGHT"],
    dx: 1,
    dy: 0,
    kind: "relative",
  },
] as const;

const traversalCommands = [
  {
    name: "JumpToNextUnprotected",
    label: "To Next Unprotected Cell",
    id: 26545,
    key: "TAB",
    horizontal: true,
    reverse: false,
  },
  {
    name: "JumpToPreviousUnprotected",
    label: "To Previous Unprotected Cell",
    id: 26546,
    key: "Shift+TAB",
    horizontal: true,
    reverse: true,
  },
  {
    name: "JumpToNextCell",
    label: "Jump to Next Cell",
    id: 26559,
    key: "ENTER",
    horizontal: false,
    reverse: false,
  },
  {
    name: "JumpToPreviousCell",
    label: "Jump to Previous Cell",
    id: 26558,
    key: "Shift+ENTER",
    horizontal: false,
    reverse: true,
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
              : command.label.replace(/^To /, "Select to ").replace(/^Move /, "Select ")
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
    {
      commandUrl: ".uno:SelectArrayFormula",
      slotId: 26560,
      label: "Select Array Formula",
      shortcuts: ["Ctrl+DIVIDE", "Meta+DIVIDE"],
      execute:
        /** Selects the matrix through the active grid shell. @param target - Calc view. @param request - Source cursor request. @returns Whether the action was admitted. */
        (target, request) => {
          const accepted = target.MarkMatrixFormula();
          if (accepted) request.Done();
          return accepted;
        },
    },
    ...paired,
    ...traversalCommands.map(
      /** Binds source input movement. @param command - Native traversal command. @returns Slot. */ (
        command,
      ): SfxSlotDefinition<CalcCursorCommandTarget> => ({
        commandUrl: `.uno:${command.name}`,
        slotId: command.id,
        label: command.label,
        shortcuts: [command.key],
        execute:
          /** Sends keyboard or API traversal through the cell shell. @param target - View owner. @param request - Native request. @returns Accepted. */ (
            target,
            request,
          ) => ExecuteCursorTraversal(target, command.horizontal, command.reverse, request),
      }),
    ),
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
  return (
    id === 26560 ||
    commands.some(
      /** Matches either form of a native cursor slot. @param command - Source record. @returns Match. */ (
        command,
      ) => command.id === id || command.selected === id,
    )
  );
}
