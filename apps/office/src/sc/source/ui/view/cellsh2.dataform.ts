/** @fileoverview Original SID_DATA_FORM selection validation and dialog creation from cellsh2.cxx. */
import { ScRange } from "../../../inc/address";
import type { ScDocShell } from "../docshell/docsh";
import type { ScViewData } from "../inc/viewdata";
import { MAX_DATAFORM_COLS, ScDataFormDlg } from "../miscdlgs/datafdlg";

export const SID_DATA_FORM = 25015;

/** Opens the original form for the currently marked data rectangle. @param shell - Workbook shell. @param view - Native worksheet view. @returns Dialog or absence after source admission rejects the selection. */
export function CreateDataForm(shell: ScDocShell, view: ScViewData): ScDataFormDlg | undefined {
  const range = new ScRange();
  view.GetSimpleArea(range);
  if (range.aEnd.Col() - range.aStart.Col() >= MAX_DATAFORM_COLS) {
    shell.ErrorMessage("Too many columns in the data form.");
    return;
  }
  return new ScDataFormDlg(shell, view, range);
}
