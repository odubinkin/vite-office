/** @fileoverview Native AutoFill operation over an explicit source range and directional extent. */
import { ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import {
  FillCmd,
  FillDateCmd,
  FillDir,
  InsertDeleteFlags,
  type FillSeriesOptions,
} from "../../../inc/global";
import { scPasteResourcesEnglish } from "../../../inc/globstr";
import { ScMarkData } from "../../../inc/markdata";
import { Fill } from "../../core/data/documen3";
import type { ScDocFunc } from "../docshell/docfunc";
import type { ScDocShell } from "../docshell/docsh";
import { ScEditableTester } from "../docshell/editable";
import { ScUndoAutoFill } from "../undo/undoblk.autofill";
import { ScViewData } from "../view/viewdata";
import { Operation, OperationType } from "./Operation";

/** Applies the original source strip and writes the filled range back to its caller. */
export class FillAutoOperation extends Operation {
  /** Binds the active document and original fill request. @param docFunc - Native operations. @param shell - Actual workbook. @param range - Initial source area and resulting selection. @param selected - Optional source sheet marks. @param direction - Native fill direction. @param requestedCount - Cell count. @param api - Whether errors are silent. @returns Native operation. */
  constructor(
    private readonly docFunc: ScDocFunc,
    private readonly shell: ScDocShell,
    private readonly range: ScRange,
    private readonly selected: ScMarkData | null,
    private readonly direction: FillDir,
    private readonly requestedCount: number,
    api: boolean,
  ) {
    super(OperationType.FillAuto, true, api);
  }

  /** Applies source bounds, protection and sparse undo before filling the destination. @returns Whether applied. */
  protected override runImplementation(): boolean {
    const doc = this.shell.GetDocument();
    const source = new ScRange(this.range);
    const destination = new ScRange(source);
    const [left, top, tab, right, bottom, lastTab] = source.GetVars();
    let count = this.requestedCount;
    switch (this.direction) {
      case FillDir.FILL_TO_BOTTOM:
        destination.aEnd.IncRow(count);
        break;
      case FillDir.FILL_TO_TOP:
        count = Math.min(count, top);
        destination.aStart.IncRow(-count);
        break;
      case FillDir.FILL_TO_RIGHT:
        destination.aEnd.IncCol(count);
        break;
      case FillDir.FILL_TO_LEFT:
        count = Math.min(count, left);
        destination.aStart.IncCol(-count);
        break;
    }
    if (!count || !doc.ValidColRow(destination.aEnd.Col(), destination.aEnd.Row())) return false;

    const marks = this.selected
      ? new ScMarkData(this.selected)
      : new ScMarkData(doc.GetSheetLimits());
    if (!this.selected)
      for (let index = tab; index <= lastTab; index++) marks.SelectTable(index, true);

    const tester = new ScEditableTester();
    for (let index = tab; index <= lastTab; index++)
      tester.TestBlock(
        doc,
        index,
        destination.aStart.Col(),
        destination.aStart.Row(),
        destination.aEnd.Col(),
        destination.aEnd.Row(),
      );
    if (!tester.IsEditable()) {
      if (!this.mbApi) this.shell.ErrorMessage(tester.GetMessageId());
      return false;
    }
    for (const index of marks)
      if (doc.FetchTable(index)?.HasBlockMatrixFragment(left, top, right, bottom)) {
        if (!this.mbApi) this.shell.ErrorMessage(scPasteResourcesEnglish.STR_MATRIXFRAGMENTERR);
        return false;
      }
    if (ScViewData.SelectionFillDOOM(destination)) return false;

    const history = this.shell.GetUndoManager();
    const undo =
      this.mbRecord && history.GetMaxUndoActionCount() > 0
        ? new ScDocument(ScDocumentMode.SCDOCMODE_UNDO)
        : undefined;
    const options: FillSeriesOptions = {
      direction: this.direction,
      command: FillCmd.FILL_AUTO,
      unit: FillDateCmd.FILL_DAY,
      start: Number.MAX_VALUE,
      step: 1,
      limit: Number.MAX_VALUE,
    };
    try {
      if (undo) {
        undo.InitUndo(doc, tab, tab);
        for (const index of marks) {
          if (index >= doc.GetTableCount()) break;
          if (index !== tab) undo.AddUndoTab(index, index);
        }
        const snapshot = new ScRange(destination);
        snapshot.aStart.SetTab(0);
        snapshot.aEnd.SetTab(doc.GetTableCount() - 1);
        doc.CopyToDocument(snapshot, InsertDeleteFlags.AUTOFILL, false, undo, marks);
      }
      Fill.call(
        doc,
        source,
        marks,
        count,
        this.direction,
        options,
        this.shell.GetAppOptions().GetUserList(),
      );
      this.docFunc.AdjustRowHeight(destination, true, this.mbApi);
      if (undo)
        history.AddUndoAction(
          new ScUndoAutoFill(destination, source, marks, count, this.direction, undo, options),
        );
    } catch (error) {
      undo?.Dispose();
      throw error;
    }
    this.shell.ResolveSpilledOutputs();
    this.shell.SetDocumentModified();
    this.range.assign(destination);
    return true;
  }
}
