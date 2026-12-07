/** @fileoverview Calc edit-shell formatting and Unicode notation bindings from editsh.sdi. */
import {
  createCalcTransliterationSlots,
  type CalcTransliterationCommandTarget,
} from "./cellsh.transliteration";
import { SvxEscapement } from "../../editeng/inc/svxenum";
import type { ScEditSelection } from "../source/ui/view/editsh";
import type { SfxSlotDefinition } from "../../sfx2/source/control/msg";

/** Active Calc edit-shell command target. */
export interface CalcEditShellCommandTarget extends CalcTransliterationCommandTarget {
  GetEscapementState(mode: SvxEscapement): boolean | undefined;
  SetEscapement(mode: SvxEscapement): boolean;
  GetEditSelection(): ScEditSelection | null;
  ToggleUnicodeNotation(): boolean;
  ToggleRelative(): boolean;
}

/** Original edit-shell slots, dispatched only while the cell has an edit view. @returns Source slots. */
export function createCalcEditShellSlots(): SfxSlotDefinition<CalcEditShellCommandTarget>[] {
  const escapementSlots: SfxSlotDefinition<CalcEditShellCommandTarget>[] = [
    {
      commandUrl: ".uno:SuperScript",
      slotId: 10294,
      label: "Superscript",
      mode: SvxEscapement.Superscript,
    },
    {
      commandUrl: ".uno:SubScript",
      slotId: 10295,
      label: "Subscript",
      mode: SvxEscapement.Subscript,
    },
  ].map(
    /** Binds checked state and dispatch through the native selection owner. @param slot - Native slot. @returns Bound slot. */
    ({ mode, ...slot }) => ({
      ...slot,
      capabilityId: "CAP-4258e5a9-8bc1-427d-8117-4c43eaab805e",
      getState:
        /** Reads the active edit view. @param target - Calc target. @returns Binding state. */
        (target: CalcEditShellCommandTarget) => {
          const checked = target.GetEscapementState(mode);
          return checked === undefined ? { enabled: false } : { enabled: true, checked };
        },
      execute:
        /** Toggles the current edit attribute and completes the request. @param target - Calc target. @param request - Sfx request. @returns Success. */
        (target, request) => {
          if (!target.SetEscapement(mode)) return false;
          request.Done();
          return true;
        },
    }),
  );
  return [
    ...escapementSlots,
    ...createCalcTransliterationSlots(),
    {
      commandUrl: ".uno:ToggleRelative",
      slotId: 26609,
      label: "Cycle Cell Reference Types",
      shortcuts: ["F4"],
      getState:
        /** Checks that the edit is available outside a blocking validation alert. @param target - Current view shell. @returns Slot state. */
        (target) => ({ enabled: !target.GetEditSelection()?.input.validityAlerts.GetSnapshot() }),
      execute:
        /** Cycles the current formula references without committing active input. @param target - Current view shell. @returns Whether executed. */
        (target) => target.ToggleRelative(),
    },
    {
      commandUrl: ".uno:UnicodeNotationToggle",
      slotId: 5792,
      label: "Toggle Unicode Notation",
      capabilityId: "CAP-e3360478-919c-47ea-a6db-654a3b99900b",
      shortcuts: ["Alt+X", "Alt+Meta+X"],
      getState:
        /** Restricts the slot to a live cell edit. @param target - Calc target. @returns Binding state. */
        (target) => {
          const edit = target.GetEditSelection();
          return { enabled: !!edit && !edit.input.validityAlerts.GetSnapshot() };
        },
      execute:
        /** Executes the original no-argument editing command. @param target - Calc target. @returns Whether text was replaced. */
        (target) => target.ToggleUnicodeNotation(),
    },
  ];
}
