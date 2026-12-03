/** @fileoverview Registers native Writer row and column deletion slots. */
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { DeleteTableSelection, GetTableDeleteSelection } from "../../core/frmedt/fetab-delete";
import type { SwWrtShell } from "../wrtsh/wrtsh1";

/** Binds the native table-area slot to its Writer shell. @param this - Active Writer shell. @param id - Original table deletion command. @returns Command descriptor. */
export function tableDeleteSlot(
  this: SwWrtShell,
  id: typeof WRITER_COMMAND_IDS.deleteRows | typeof WRITER_COMMAND_IDS.deleteColumns,
) {
  const columns = id === WRITER_COMMAND_IDS.deleteColumns;
  return {
    id,
    capabilityId: "CAP-0137" as const,
    /** Deletes the selected native rows or columns. @returns Whether deleted. */
    execute: () => DeleteTableSelection(this, columns),
    /** Reports selection and protection state from the actual table. @returns Whether available. */
    isEnabled: () => GetTableDeleteSelection(this, columns) !== undefined,
  };
}

/** Checks the current table and the original recorded whole-table deletion mode. @param shell - Active Writer shell. @returns Whether the table can be deleted. */
export function CanDeleteTable(shell: SwWrtShell): boolean {
  return (
    shell.IsCursorInTable() !== undefined &&
    !shell.GetViewOptions().IsReadonly() &&
    (!shell.GetDoc().GetIDocumentRedlineAccess().IsRedlineOn() ||
      GetTableDeleteSelection(shell, false, true) !== undefined)
  );
}
