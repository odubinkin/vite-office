/** @fileoverview Source Sfx slots for native insertion and deletion of whole rows and columns. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { InsCellCmd } from "../../inc/global";
import {
  CanExecuteWholeCellCommand,
  ExecuteWholeCellCommand,
} from "../../source/ui/view/viewfunc.structural";
import type { CalcSheetWorkflows } from "./calc-sheet-workflows";

const structuralSlots = [
  [".uno:InsertRowsBefore", 26282, "Insert Rows Above", InsCellCmd.INS_INSROWS_BEFORE],
  [".uno:InsertRowsAfter", 26280, "Insert Rows Below", InsCellCmd.INS_INSROWS_AFTER],
  [".uno:DeleteRows", 26236, "Delete Rows", "Rows"],
  [".uno:InsertColumnsBefore", 26283, "Insert Columns Before", InsCellCmd.INS_INSCOLS_BEFORE],
  [".uno:InsertColumnsAfter", 26281, "Insert Columns After", InsCellCmd.INS_INSCOLS_AFTER],
  [".uno:DeleteColumns", 26237, "Delete Columns", "Cols"],
] as const;

/** Binds the native Calc whole-row and whole-column slots to the active worksheet. @returns Source Sfx slots. */
export function createCalcStructuralEditSlots(): SfxSlotDefinition<CalcSheetWorkflows>[] {
  return structuralSlots.map(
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
            CanExecuteWholeCellCommand(target.controller.GetViewShell(), command),
        }),
      execute:
        /** Applies the native slot after committing input. @param target - Command owner. @param request - Sfx request. @returns Nothing. */
        (target, request) => {
          const controller = target.controller;
          if (!controller.Commit()) return;
          const view = controller.GetViewShell();
          if (ExecuteWholeCellCommand(view, controller.shell, command)) controller.SyncSheetView();
          request.Done();
        },
    }),
  );
}
