/** @fileoverview Native table-shell AutoSum slot and formula child dispatch. */
import type { WriterSlotHandler } from "../../../sdi/swriter";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { GetAutoSum } from "../../core/frmedt/fetab-autosum";
import type { SwWrtShell } from "../wrtsh/wrtsh1";

/** Connects the source AutoSum slot to the existing formula child. @param shell - Original table editing shell. @returns Native table slot. */
export function tableAutoSumSlot(shell: SwWrtShell): WriterSlotHandler<unknown> {
  return {
    id: WRITER_COMMAND_IDS.autoSum,
    capabilityId: "CAP-0137",
    /** Checks admission of the table's formula editor. @returns Whether available. */
    isEnabled: () =>
      shell.IsCursorInTable() !== undefined && shell.GetView().GetInputWindow().CanInsert(),
    /** Opens the native child synchronously, then fills its draft using the selected table. @returns Whether a draft was opened. */
    execute: () => {
      const view = shell.GetView();
      if (view.Execute(WRITER_COMMAND_IDS.insertFormula).status !== "executed") return false;
      const input = view.GetInputWindow();
      if (!input.IsOpen()) return false;
      input.SetFormula(GetAutoSum(shell));
      return true;
    },
  };
}
