/** @fileoverview Original Calc view admission for the Multiple Operations command. */
import { ScRange } from "../../../inc/address";
import type { ScTabOpParam } from "../../../inc/paramisc";
import type { ScDocShell } from "../docshell/docsh";
import type { ScViewFunc } from "./viewfunc";
import { ScMarkType } from "./viewdata";

/** Routes a native simple mark to ScDocFunc::TabOp. @param view - Active view. @param shell - Workbook shell. @param input - Source typed request data. @returns Whether the table was inserted. */
export function TabOp(view: ScViewFunc, shell: ScDocShell, input: Readonly<ScTabOpParam>): boolean {
  const data = view.GetViewData();
  const range = new ScRange();
  if (data.GetSimpleArea(range) !== ScMarkType.SC_MARK_SIMPLE) {
    view.ErrorMessage("This function cannot be used with multiple selections.");
    return false;
  }
  return shell.GetDocFunc().TabOp(range, data.GetMarkData(), input, true, false);
}
