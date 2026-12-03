/** @fileoverview Native CutToClip source mutation for a rectangular single-sheet selection. */
import { ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { HasAttrFlags, InsertDeleteFlags } from "../../../inc/global";
import { ScHorizontalCellIterator } from "../../../inc/dociter";
import { ScMatrixMode } from "../../../inc/formulacell";
import { scMergeResourcesEnglish } from "../../../inc/globstr";
import { ScMarkData } from "../../../inc/markdata";
import { ScEditableTester } from "../docshell/editable";
import { ScMarkType } from "../inc/viewdata";
import { cutUndoFlags, ScUndoCut } from "../undo/undoblk.cut";
import type { ScViewFunc } from "./viewfunc";
import { AdjustBlockHeight } from "./viewfun2";

/** Resolves the supported source range and confirms native editability. @param view - Active view. @param showError - Whether to report native protection errors. @returns Admitted range. */
export function GetCutRange(view: ScViewFunc, showError = false): ScRange | undefined {
  const data = view.GetViewData();
  const range = new ScRange();
  if (
    data.GetSimpleArea(range) !== ScMarkType.SC_MARK_SIMPLE ||
    [...data.GetMarkData()].length !== 1
  ) {
    if (showError) view.ErrorMessage(scMergeResourcesEnglish.STR_NOMULTISELECT);
    return undefined;
  }
  const doc = data.GetDocument();
  const tester = ScEditableTester.CreateAndTestBlock(
    doc,
    data.CurrentTabForData(),
    range.aStart.Col(),
    range.aStart.Row(),
    range.aEnd.Col(),
    range.aEnd.Row(),
  );
  if (!tester.IsEditable()) {
    if (showError) view.ErrorMessage(tester.GetMessageId());
    return undefined;
  }
  if (doc.HasAttrib(range, HasAttrFlags.Merged | HasAttrFlags.Overlapped)) return undefined;
  const cells = new ScHorizontalCellIterator(
    doc,
    data.CurrentTabForData(),
    range.aStart.Col(),
    range.aStart.Row(),
    range.aEnd.Col(),
    range.aEnd.Row(),
  );
  const col: [number] = [0],
    row: [number] = [0];
  for (let cell = cells.GetNext(col, row); cell; cell = cells.GetNext(col, row)) {
    const formula = cell.getFormula();
    if (formula && formula.GetMatrixFlag() !== ScMatrixMode.NONE) return undefined;
  }
  return range;
}

/** Removes the prepared cut source after the platform has accepted the clipboard. @param this - Original view. @param clip - Prepared native cut clipboard. @returns Whether the source was cut. */
export function CutToClip(this: ScViewFunc, clip: ScDocument): boolean {
  const range = GetCutRange(this, true);
  if (
    !range ||
    !clip.GetClipParam().mbCutMode ||
    !range.equals(clip.GetClipParam().getWholeRange())
  )
    return false;
  const data = this.GetViewData();
  const doc = data.GetDocument();
  const shell = this["shell"];
  const selection = data.GetMarkData();
  const marks = new ScMarkData(selection);
  marks.SetMarking(false);
  marks.SetMarkArea(range);
  const undo = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
  let ownsUndo = false;
  try {
    undo.InitUndoSelected(doc, marks);
    doc.CopyToDocument(range, cutUndoFlags, false, undo);
    if (!selection.IsMarked() && !selection.IsMultiMarked()) {
      this.DoneBlockMode();
      this.InitOwnBlockMode(range);
      selection.SetMarkArea(range);
    }
    marks.MarkToMulti();
    doc.DeleteSelection(
      (InsertDeleteFlags.CONTENTS | InsertDeleteFlags.ATTRIB) as InsertDeleteFlags,
      marks,
    );
    marks.MarkToSimple();
    shell.GetUndoManager().AddUndoAction(new ScUndoCut(shell, range, marks, undo));
    ownsUndo = true;
    AdjustBlockHeight(doc, marks, range.aStart.Row(), range.aEnd.Row());
    shell.ResolveSpilledOutputs();
    shell.SetDocumentModified();
    return true;
  } finally {
    if (!ownsUndo) undo.Dispose();
  }
}
