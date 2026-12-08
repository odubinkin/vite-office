/** @fileoverview Fixed array resize through the native document-function transaction. */
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScRange, type ScAddress } from "../../../inc/address";
import { InsertDeleteFlags } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import type { ScDocFunc } from "./docfunc";
import type { ScDocShell } from "./docsh";

/** Replaces or restores a fixed array through the original delete/enter operation group. @param operations - Native document functions. @param shell - Workbook and history owner. @param oldRange - Exact original array. @param end - Requested new end. @returns Whether re-entry succeeded. */
export function ResizeMatrix(
  operations: ScDocFunc,
  shell: ScDocShell,
  oldRange: ScRange,
  end: ScAddress,
): boolean {
  const doc = shell.GetDocument();
  const grammar = doc.GetGrammar();
  const origin = doc.GetFormulaCell(oldRange.aStart);
  if (!origin) return false;
  const formula = origin.GetFormula(grammar);
  try {
    const source = text(formula);
    if (!source.startsWith("{") || !source.endsWith("}")) return false;
    const marks = new ScMarkData(doc.GetSheetLimits());
    marks.SetMarkArea(oldRange);
    marks.SelectTable(oldRange.aStart.Tab(), true);
    const range = new ScRange(oldRange.aStart, end);
    const history = shell.GetUndoManager();
    const record = history.GetMaxUndoActionCount() > 0;
    const input = unicode(source.slice(1, -1));
    if (record) history.EnterListAction("Adapt array area", "Adapt array area");
    try {
      if (!operations.DeleteContents(marks, InsertDeleteFlags.CONTENTS, true, false)) return false;
      if (operations.EnterMatrix(range, marks, input, grammar, false)) return true;
      operations.EnterMatrix(oldRange, marks, input, grammar, false);
      return false;
    } finally {
      input.dispose();
      if (record) history.LeaveListAction();
    }
  } finally {
    formula.dispose();
  }
}
