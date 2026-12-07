/** @fileoverview Refreshes original Calc preview ranges and normal-view boundary guides. */
import { ViewOption } from "../../../inc/viewopti";
import { ScPrintFunc } from "./printfun";
import type { ScTabView } from "./tabview3";

/** Rebuilds the original page break data when the view or workbook changes. @param this - Active Calc tab view. @returns Nothing. */
export function UpdatePageBreakData(this: ScTabView): void {
  const view = this.GetViewData();
  const table = view.GetDocument().FetchTable(view.CurrentTabForData());
  const preview = view.IsPagebreakMode();
  this["pPageBreakData"] = undefined;
  if (!table || (!preview && !view.GetOptions().GetOption(ViewOption.PAGEBREAKS))) return;
  const print = new ScPrintFunc(table);
  if (preview) this["pPageBreakData"] = print.GetPageBreakData();
  else print.UpdatePages();
}
