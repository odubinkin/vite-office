/** @fileoverview Original Duplicate Sheet slot shared by the Sheet menu and sheet-tab popup. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { CanDuplicateTable, DuplicateTable } from "../../source/ui/view/viewfun2.copy-table";
import type { CalcSheetWorkflows } from "./calc-sheet-workflows";

const FID_TAB_DUPLICATE = 26369;

/** Registers the native sheet-tab command. @param canExecute - Worksheet admission. @returns Duplicate Sheet slot. */
export function createCalcDuplicateSheetSlot(
  canExecute: () => boolean,
): SfxSlotDefinition<CalcSheetWorkflows> {
  return {
    commandUrl: ".uno:DuplicateSheet",
    slotId: FID_TAB_DUPLICATE,
    label: "Duplicate Sheet",
    /** Queries the native document and selection gate. @param target - Active worksheet. @returns Slot state. */
    getState: (target) => ({
      enabled: canExecute() && CanDuplicateTable(target.controller.GetViewShell()),
    }),
    /** Copies the selected native worksheets. @param target - Active worksheet. @param request - Original command. @returns Whether copied. */
    execute: (target, request) => {
      const { controller } = target;
      if (!canExecute() || !controller.Commit() || !DuplicateTable.call(controller.GetViewShell()))
        return false;
      controller.SyncSheetView();
      request.Done();
      return true;
    },
  };
}
