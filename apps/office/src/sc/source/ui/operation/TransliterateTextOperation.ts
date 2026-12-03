/** @fileoverview Original source selection admission and undo for Calc text transliteration. */
import type { TransliterationFlags } from "../../../../i18nutil/inc/transliteration";
import { ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { InsertDeleteFlags } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import type { ScDocShell } from "../docshell/docsh";
import { ScEditableTester } from "../docshell/editable";
import { ScUndoTransliterate } from "../undo/undoblk.transliteration";
import { Operation, OperationType } from "./Operation";

/** Actual Calc document operation over the native sheet marks. */
export class TransliterateTextOperation extends Operation {
  /** Borrows the original document shell and marks. @param shell - Active document shell. @param selection - View marks. @param mode - Source transliteration. @param api - Whether error handling is silent. @returns Source operation. */
  constructor(
    private readonly shell: ScDocShell,
    private readonly selection: ScMarkData,
    private readonly mode: TransliterationFlags,
    api: boolean,
  ) {
    super(OperationType.TransliterateText, true, api);
  }

  /** Checks editability, saves native contents and applies the requested conversion. @returns Whether the operation was admitted. */
  protected override runImplementation(): boolean {
    const doc = this.shell.GetDocument();
    const marks = new ScMarkData(this.selection);
    marks.SetMarking(false);
    marks.MarkToMulti();
    const tester = ScEditableTester.CreateAndTestSelection(doc, marks);
    if (!tester.IsEditable()) {
      if (!this.mbApi) this.shell.ErrorMessage(tester.GetMessageId());
      return false;
    }
    const area = new ScRange(marks.GetMultiMarkArea());
    if (this.mbRecord) {
      const undo = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
      try {
        undo.InitUndoSelected(doc, marks);
        const copy = new ScRange(area);
        copy.aStart.SetTab(0);
        copy.aEnd.SetTab(doc.GetTableCount() - 1);
        doc.CopyToDocument(copy, InsertDeleteFlags.CONTENTS, true, undo, marks);
        this.shell.GetUndoManager().AddUndoAction(new ScUndoTransliterate(marks, undo, this.mode));
      } catch (error) {
        undo.Dispose();
        throw error;
      }
    }

    doc.TransliterateText(marks, this.mode);
    this.shell.GetDocFunc().AdjustRowHeight(area, true, true);
    this.shell.SetDocumentModified();
    return true;
  }
}
