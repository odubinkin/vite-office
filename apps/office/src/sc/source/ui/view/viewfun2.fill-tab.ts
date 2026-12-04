/** @fileoverview Calc view admission and undo capture for the original Fill Sheets command. */
import { ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { InsertDeleteFlags as F } from "../../../inc/global";
import type { FillTabOptions } from "../../core/data/document.fill-tab";
import { ScEditableTester } from "../docshell/editable";
import type { ScDocShell } from "../docshell/docsh";
import { ScUndoFillTable } from "../undo/undoblk.fill-tab";
import type { ScViewFunc } from "./viewfunc";

/** Tests the view selection, or the active cursor if the user has no cell marks. @param view - Current view. @returns Native protection and matrix tester. */
export function GetFillTabEditableTester(view: ScViewFunc): ScEditableTester {
  const data = view.GetViewData();
  const doc = data.GetDocument();
  const marks = data.GetMarkData();
  if (marks.IsMarked() || marks.IsMultiMarked())
    return ScEditableTester.CreateAndTestSelection(doc, marks);
  const col = data.GetCurX();
  const row = data.GetCurY();
  return ScEditableTester.CreateAndTestBlock(doc, data.CurrentTabForData(), col, row, col, row);
}

/** Fills the marked sheets from the current view and records native history. @param view - Current view. @param shell - Document shell. @param options - Content and mix options. @returns Whether a destination sheet was filled. */
export function FillViewTabs(
  view: ScViewFunc,
  shell: ScDocShell,
  options: FillTabOptions,
): boolean {
  const tester = GetFillTabEditableTester(view);
  if (!tester.IsEditable()) {
    view.ErrorMessage(tester.GetMessageId());
    return false;
  }
  const data = view.GetViewData();
  const doc = data.GetDocument();
  const tab = data.CurrentTabForData();
  const marks = data.GetMarkData();
  marks.MarkToSimple();
  const multi = marks.IsMultiMarked();
  const range = multi
    ? new ScRange(marks.GetMultiMarkArea())
    : marks.IsMarked()
      ? new ScRange(marks.GetMarkArea())
      : new ScRange(data.GetCurX(), data.GetCurY(), tab);
  range.aStart.SetTab(tab);
  range.aEnd.SetTab(tab);
  const history = shell.GetUndoManager();
  const snapshot =
    history.GetMaxUndoActionCount() > 0 ? new ScDocument(ScDocumentMode.SCDOCMODE_UNDO) : undefined;
  let recorded = false;
  try {
    if (snapshot) {
      snapshot.InitUndo(doc, tab, tab);
      for (const destination of marks) {
        if (destination >= doc.GetTableCount()) break;
        if (destination === tab) continue;
        snapshot.AddUndoTab(destination, destination);
        const area = new ScRange(range);
        area.aStart.SetTab(destination);
        area.aEnd.SetTab(destination);
        // The native disjoint snapshot has no mark-data argument (CALC-1022).
        doc.CopyToDocument(area, F.ALL, multi, snapshot);
      }
    }
    const changed = multi
      ? doc.FillTabMarked(tab, marks, options)
      : doc.FillTab(range, marks, options);
    if (!changed) return false;
    if (snapshot) {
      history.AddUndoAction(new ScUndoFillTable(shell, range, marks, snapshot, multi, options));
      recorded = true;
    }
    shell.ResolveSpilledOutputs();
    shell.SetDocumentModified();
    return true;
  } finally {
    if (!recorded) snapshot?.Dispose();
  }
}
