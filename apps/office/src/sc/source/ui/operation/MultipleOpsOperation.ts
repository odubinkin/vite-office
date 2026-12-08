/** @fileoverview Original calculation-table operation over document admission, listeners and history. */
import type { ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { ScMarkData } from "../../../inc/markdata";
import type { ScTabOpParam } from "../../../inc/paramisc";
import type { ScDocShell } from "../docshell/docsh";
import { ScEditableTester } from "../docshell/editable";
import { ScUndoTabOp, tableOpUndoFlags } from "../undo/undoblk.table-op";
import { Operation, OperationType } from "./Operation";

/** Owns the original TabOp operation and its editable selected-block check. */
export class MultipleOpsOperation extends Operation {
  /** Binds the source operation arguments. @param shell - Workbook shell. @param area - Selected rectangle. @param tabs - Optional original marked sheets. @param input - Native calculation-table input. @param record - Record undo. @param api - Suppress UI errors. @returns Operation. */
  constructor(
    private readonly shell: ScDocShell,
    private readonly area: ScRange,
    private readonly tabs: ScMarkData | null,
    private readonly input: Readonly<ScTabOpParam>,
    record: boolean,
    api: boolean,
  ) {
    super(OperationType.MultipleOps, record, api);
  }

  /** Applies the original pre-insertion dirty pass and formula placement. @returns Whether the operation was admitted. */
  protected override runImplementation(): boolean {
    const doc = this.shell.GetDocument();
    const [left, top, firstTab] = this.area.aStart.GetVars();
    const [right, bottom, lastTab] = this.area.aEnd.GetVars();
    const marks = this.tabs ?? new ScMarkData(doc.GetSheetLimits());
    if (!this.tabs) for (let tab = firstTab; tab <= lastTab; tab++) marks.SelectTable(tab, true);
    const tester = ScEditableTester.CreateAndTestSelectedBlock(
      doc,
      left,
      top,
      right,
      bottom,
      marks,
    );
    if (!tester.IsEditable()) {
      if (!this.mbApi) this.shell.ErrorMessage(tester.GetMessageId());
      return false;
    }

    doc.SetDirty(this.area);
    if (this.mbRecord) {
      const undo = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
      undo.InitUndo(doc, firstTab, lastTab);
      try {
        doc.CopyToDocument(this.area, tableOpUndoFlags, false, undo);
        this.shell.GetUndoManager().AddUndoAction(new ScUndoTabOp(this.area, undo, this.input));
      } catch (error) {
        undo.Dispose();
        throw error;
      }
    }
    doc.InsertTableOp(this.input, left, top, right, bottom, marks);
    this.shell.SetDocumentModified();
    return true;
  }
}
