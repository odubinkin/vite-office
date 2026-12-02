/** @fileoverview Calc edit-shell superscript and subscript bindings from editsh.sdi and svx.sdi. */
import { SvxEscapement } from "../../editeng/inc/svxenum";
import type { SfxSlotDefinition } from "../../sfx2/source/control/msg";

/** Active Calc edit-shell command target. */
export interface CalcEditShellCommandTarget {
  GetEscapementState(mode: SvxEscapement): boolean | undefined;
  SetEscapement(mode: SvxEscapement): boolean;
}

/** Original edit-shell slots, dispatched only while the cell has an edit view. @returns Source slots. */
export function createCalcEditShellSlots(): SfxSlotDefinition<CalcEditShellCommandTarget>[] {
  return [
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
}
