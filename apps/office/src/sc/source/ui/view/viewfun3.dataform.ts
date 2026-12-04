/** @fileoverview Original DataFormPutData worksheet operation in viewfun3.cxx. */
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { InsertDeleteFlags } from "../../../inc/global";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import type { ScDocShell } from "../docshell/docsh";
import type { ScViewData } from "../inc/viewdata";
import { ScUndoDataForm } from "../undo/undodat.dataform";

/** Writes one original Data Form record and captures its numeric-only undo payload. @param shell - Workbook shell. @param view - Original selection owner. @param row - Record row. @param first - First data column. @param values - Visible field values with hidden columns omitted in place. @returns Whether the record fits the sheet. */
export function DataFormPutData(
  shell: ScDocShell,
  view: ScViewData,
  row: number,
  first: number,
  values: readonly (string | undefined)[],
): boolean {
  const doc = shell.GetDocument();
  const tab = view.CurrentTabForData();
  if (!doc.FetchTable(tab) || !doc.ValidRow(row)) return false;
  const range = new ScRange(first, row, tab, first + values.length - 1, row, tab);
  const history = shell.GetUndoManager();
  let undo: ScDocument | undefined;
  if (history.GetMaxUndoActionCount() > 0) {
    undo = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
    undo.InitUndoSelected(doc, view.GetMarkData());
    doc.CopyToDocument(range, InsertDeleteFlags.VALUE, false, undo);
  }
  const calc = new AutoCalcSwitch(doc, false);
  try {
    for (const [offset, value] of values.entries()) {
      if (value === undefined) continue;
      const input = unicode(value);
      try {
        doc.SetString(first + offset, row, tab, input);
      } finally {
        input.dispose();
      }
    }
    doc.BroadcastCells(range, SfxHintId.ScDataChanged);
    if (undo) {
      history.AddUndoAction(new ScUndoDataForm(range, undo));
      undo = undefined;
    }
  } finally {
    undo?.Dispose();
    calc.Dispose();
  }
  shell.ResolveSpilledOutputs();
  shell.SetDocumentModified();
  return true;
}
