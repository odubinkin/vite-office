/** @fileoverview Original native worksheet MoveBlockOperation over the represented cell stores. */
import { ScRange, type ScAddress } from "../../../inc/address";
import { ScClipParam } from "../../../inc/clipparam";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { HasAttrFlags } from "../../../inc/global";
import { scMergeResourcesEnglish, scPasteResourcesEnglish } from "../../../inc/globstr";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import type { ScDocShell } from "../docshell/docsh";
import { ScEditableTester } from "../docshell/editable";
import { ScRefUndoData } from "../undo/refundo";
import {
  DragDropMark,
  dragDropFlags,
  dragDropUndoFlags,
  ScUndoDragDrop,
} from "../undo/undoblk.drag-drop";
import { AdjustBlockHeight } from "../view/viewfun2";
import { CopyClipboardFilteredRows, CopyRangeToClipboard } from "../view/viewfun3.transfer";

const mergeFlags = HasAttrFlags.Merged | HasAttrFlags.Overlapped;
const mergeError = scMergeResourcesEnglish.STR_MSSG_MOVEBLOCKTO_0;

/** Original clipboard-based block transfer, including overlapping source and destination. */
export class MoveBlockOperation {
  /** Captures the source rectangle, drop target and native operation flags. @param shell - Actual workbook shell. @param source - Source rectangle. @param target - Target upper-left address. @param cut - Whether to move. @param record - Whether to record history. @param api - Suppress interactive errors. @returns Operation. */
  constructor(
    private readonly shell: ScDocShell,
    private readonly source: ScRange,
    private readonly target: ScAddress,
    private readonly cut: boolean,
    private readonly record = true,
    private readonly api = false,
  ) {}

  /** Reports an admitted native operation error. @param message - Original resolved error. @returns Failure. */
  private Error(message: string): false {
    if (!this.api) this.shell.ErrorMessage(message);
    return false;
  }

  /** Performs the original block copy or move using disposable native clipboard storage. @returns Whether it completed. */
  Run(): boolean {
    const { shell, source, target, cut } = this;
    const doc = shell.GetDocument();
    const [left, top, sourceTab, right, bottom, lastTab] = source.GetVars();
    const [column, row, tab] = target.GetVars();
    if (
      sourceTab !== lastTab ||
      !doc.FetchTable(sourceTab) ||
      !doc.FetchTable(tab) ||
      !doc.GetSheetLimits().ValidRange(source) ||
      !doc.ValidColRow(column, row)
    )
      return false;

    const clip = new ScDocument(ScDocumentMode.SCDOCMODE_CLIP);
    try {
      const undoSource = new ScRange(source);
      const merged = doc.ExtendMergeRange(undoSource);
      clip.ResetClip(doc, sourceTab);
      clip.SetGrammar(doc.GetGrammar());
      CopyRangeToClipboard(doc, clip, undoSource);
      CopyClipboardFilteredRows(doc, clip, sourceTab, top, undoSource.aEnd.Row());
      clip.SetClipParam(new ScClipParam(source, cut));
      const columns: [number] = [0];
      const rows: [number] = [0];
      clip.GetClipArea(columns, rows, cut);
      const destination = new ScRange(column, row, tab, column + columns[0], row + rows[0], tab);
      const undoDestination = new ScRange(destination);
      undoDestination.aEnd.IncCol(undoSource.aEnd.Col() - right);
      undoDestination.aEnd.IncRow(undoSource.aEnd.Row() - bottom);
      if (!doc.GetSheetLimits().ValidRange(undoDestination))
        return this.Error(scPasteResourcesEnglish.STR_PASTE_FULL);
      const tester = new ScEditableTester();
      tester.TestBlock(
        doc,
        tab,
        column,
        row,
        undoDestination.aEnd.Col(),
        undoDestination.aEnd.Row(),
      );
      if (cut)
        tester.TestBlock(doc, sourceTab, left, top, undoSource.aEnd.Col(), undoSource.aEnd.Row());
      if (!tester.IsEditable()) return this.Error(tester.GetMessageId());
      if (merged && !cut && doc.HasAttrib(undoDestination, mergeFlags))
        return this.Error(mergeError);

      return this.Transfer(doc, clip, destination, undoSource, undoDestination, merged);
    } finally {
      clip.Dispose();
    }
  }

  /** Deletes the optional source, updates references while pasting and records one drag operation. @param doc - Live workbook. @param clip - Original native clipboard document. @param destination - Actual drop region. @param undoSource - Extended source region. @param undoDestination - Extended destination region. @param merged - Whether the source contains merged cells. @returns Whether the native transfer completed. */
  private Transfer(
    doc: ScDocument,
    clip: ScDocument,
    destination: ScRange,
    undoSource: ScRange,
    undoDestination: ScRange,
    merged: boolean,
  ): boolean {
    const { shell, source, cut } = this;
    const [left, top, sourceTab, right, bottom] = source.GetVars();
    const tab = destination.aStart.Tab();
    const mark = DragDropMark(doc, destination);
    const before = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
    before.InitUndo(
      doc,
      Math.min(sourceTab, tab),
      Math.max(sourceTab, tab),
      top === 0 && bottom === doc.MaxRow(),
      left === 0 && right === doc.MaxCol(),
    );
    if (cut) doc.CopyToDocument(undoSource, dragDropUndoFlags, false, before);
    doc.CopyToDocument(undoDestination, dragDropUndoFlags, false, before);
    const references = new ScRefUndoData(doc);
    if (cut) references.CaptureReferenceOwners(doc);
    const history = new ScUndoDragDrop(
      source,
      destination,
      undoSource,
      undoDestination,
      cut,
      before,
      references,
    );
    let recorded = false;
    const calc = new AutoCalcSwitch(doc, false);
    try {
      if (cut) {
        const sourceMark = DragDropMark(doc, source);
        doc.DeleteArea(left, top, right, bottom, sourceMark, dragDropFlags);
        if (merged && doc.HasAttrib(undoDestination, mergeFlags)) {
          history.UndoWithContext(shell);
          return this.Error(mergeError);
        }
        AdjustBlockHeight(doc, sourceMark, top, bottom);
      }
      doc.CopyFromClip(
        destination,
        mark,
        dragDropFlags,
        cut ? references.original : null,
        clip,
        true,
        false,
        cut,
      );
      if (!cut && doc.HasFilteredRows(top, bottom, sourceTab))
        shell.GetDocFunc().UnmergeCells(destination, false);
      AdjustBlockHeight(doc, mark, destination.aStart.Row(), destination.aEnd.Row());
      const refreshed = new ScRange(destination);
      doc.ExtendMergeRange(refreshed, true);
      if (cut)
        doc.RefreshAutoFilter(left, top, undoSource.aEnd.Col(), undoSource.aEnd.Row(), sourceTab);
      if (this.record) {
        shell.GetUndoManager().AddUndoAction(history);
        recorded = true;
      }
    } catch (error) {
      history.UndoWithContext(shell);
      throw error;
    } finally {
      calc.Dispose();
      if (!recorded) history.Dispose();
    }
    shell.ResolveSpilledOutputs();
    shell.SetDocumentModified();
    return true;
  }
}
