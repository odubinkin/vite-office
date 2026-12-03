/** @fileoverview Original view expansion and selection admission for Calc array formula entry. */
import type { Grammar } from "../../../../formula/inc/grammar";
import type { OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScFormulaCell, ScMatrixMode } from "../../../inc/formulacell";
import type { ScDocShell } from "../docshell/docsh";
import type { ScViewFunc } from "./viewfunc";
import { ScMarkType } from "./viewdata";

/** Accepts an explicit source selection or derives an unmarked formula's result area. @param view - Actual worksheet view. @param shell - Document shell. @param formula - Original input. @param grammar - Workbook grammar. @returns Whether the operation wrote an array. */
export function EnterMatrix(
  view: ScViewFunc,
  shell: ScDocShell,
  formula: OUStringConstReference,
  grammar: Grammar,
): boolean {
  const data = view.GetViewData();
  const marks = data.GetMarkData();
  const autoExpand = !marks.IsMarked() && !marks.IsMultiMarked();
  if (autoExpand) {
    const doc = data.GetDocument();
    const position = new ScAddress(data.GetCurX(), data.GetCurY(), data.CurrentTabForData());
    const cell = new ScFormulaCell(doc, position, formula, grammar, ScMatrixMode.Formula);
    try {
      const [columns, rows] = cell.GetResultDimensions();
      if (columns && rows) {
        const end = new ScAddress(
          position.Col() + columns - 1,
          position.Row() + rows - 1,
          position.Tab(),
        );
        if (doc.ValidColRow(end.Col(), end.Row()))
          view.MarkRange(new ScRange(position, end), false);
      }
    } finally {
      cell.Dispose();
    }
  }
  const range = new ScRange();
  if (data.GetSimpleArea(range) !== ScMarkType.SC_MARK_SIMPLE) {
    view.ErrorMessage("This function cannot be used with multiple selections.");
    return false;
  }
  return shell.GetDocFunc().EnterMatrix(range, marks, formula, grammar, autoExpand);
}
