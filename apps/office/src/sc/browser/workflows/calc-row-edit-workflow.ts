/** @fileoverview Source Sfx slots for native whole-row insertion and deletion. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { InsCellCmd } from "../../inc/global";
import { CanExecuteRowCommand, ExecuteRowCommand } from "../../source/ui/view/viewfunc.rows";
import type { CalcSheetWorkflows } from "./calc-sheet-workflows";

const rowSlots = [
  [".uno:InsertRowsBefore", 26282, "Insert Rows Above", InsCellCmd.INS_INSROWS_BEFORE],
  [".uno:InsertRowsAfter", 26280, "Insert Rows Below", InsCellCmd.INS_INSROWS_AFTER],
  [".uno:DeleteRows", 26236, "Delete Rows", "Rows"],
] as const;

/** Binds the native Calc whole-row slots to the active worksheet. @returns Source Sfx slots. */
export function createCalcRowEditSlots(): SfxSlotDefinition<CalcSheetWorkflows>[] {
  return rowSlots.map(
    /** Binds a source command. @param slot - Native identity and geometry. @returns Sfx binding. */
    ([commandUrl, slotId, label, command]) => ({
      commandUrl,
      slotId,
      label,
      getState:
        /** Uses the actual selection and protects the worksheet during dialogs. @param target - Command owner. @returns Availability. */
        (target) => ({
          enabled:
            !target.HasSheetDialog() &&
            CanExecuteRowCommand(target.controller.GetViewShell(), command),
        }),
      execute:
        /** Applies the native slot after committing input. @param target - Command owner. @param request - Sfx request. @returns Nothing. */
        (target, request) => {
          const controller = target.controller;
          if (!controller.Commit()) return;
          const view = controller.GetViewShell();
          if (ExecuteRowCommand(view, controller.shell, command)) controller.SyncSheetView();
          request.Done();
        },
    }),
  );
}
