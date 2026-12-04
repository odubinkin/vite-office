/** @fileoverview Original Fill Series source selection, editability, and Autofill history ownership. */
import { ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { FillCmd, FillDir, InsertDeleteFlags, type FillSeriesOptions } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import { Fill, SetFillStart } from "../../core/data/documen3";
import { GetEmptyLinesInBlock } from "../../core/data/table1.fill";
import type { ScDocFunc } from "../docshell/docfunc";
import type { ScDocShell } from "../docshell/docsh";
import { ScEditableTester } from "../docshell/editable";
import { ScUndoAutoFill } from "../undo/undoblk.autofill";
import { Operation, OperationType } from "./Operation";

/** Runs the original Calc series mutation on the marked sheets. */
export class FillSeriesOperation extends Operation {
  /** Binds the original requested block and sequence parameters. @param docFunc - Document operation owner. @param shell - Document shell. @param area - Fill block. @param marks - Selected sheets, if provided. @param options - Native fill command values. @param api - Whether to suppress messages. @returns Operation. */
  constructor(
    private readonly docFunc: ScDocFunc,
    private readonly shell: ScDocShell,
    private readonly area: ScRange,
    private readonly marks: ScMarkData | null,
    private readonly options: FillSeriesOptions,
    api: boolean,
  ) {
    super(OperationType.FillSeries, true, api);
  }

  /** Trims empty lines, captures the original destination and fills the series. @returns Whether editability admitted the operation. */
  protected override runImplementation(): boolean {
    const doc = this.shell.GetDocument();
    const { area, options } = this;
    const [left, top, tab, right, bottom, lastTab] = area.GetVars();
    const marks = this.marks ? new ScMarkData(this.marks) : new ScMarkData(doc.GetSheetLimits());
    if (!this.marks)
      for (let index = tab; index <= lastTab; ++index) marks.SelectTable(index, true);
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
    const table = doc.FetchTable(tab);
    if (!table) return false;
    const source = new ScRange(area);
    const { direction } = options;
    const vertical = direction === FillDir.FILL_TO_BOTTOM || direction === FillDir.FILL_TO_TOP;
    const count = Math.min(
      GetEmptyLinesInBlock(table, area, direction),
      vertical ? bottom - top : right - left,
    );
    switch (direction) {
      case FillDir.FILL_TO_BOTTOM:
        source.aEnd.IncRow(-count);
        break;
      case FillDir.FILL_TO_RIGHT:
        source.aEnd.IncCol(-count);
        break;
      case FillDir.FILL_TO_TOP:
        source.aStart.IncRow(count);
        break;
      case FillDir.FILL_TO_LEFT:
        source.aStart.IncCol(count);
        break;
    }

    const history = this.shell.GetUndoManager();
    const undo =
      this.mbRecord && history.GetMaxUndoActionCount() > 0
        ? new ScDocument(ScDocumentMode.SCDOCMODE_UNDO)
        : undefined;
    try {
      if (undo) {
        undo.InitUndo(doc, tab, tab);
        for (const index of marks) {
          if (index >= doc.GetTableCount()) break;
          if (index !== tab) undo.AddUndoTab(index, index);
        }
        const snapshot = new ScRange(left, top, 0, right, bottom, doc.GetTableCount() - 1);
        doc.CopyToDocument(snapshot, InsertDeleteFlags.AUTOFILL, false, undo, marks);
      }
      SetFillStart(doc, area, options);
      const lists =
        options.command === FillCmd.FILL_AUTO
          ? this.shell.GetAppOptions().GetUserList()
          : undefined;
      Fill.call(doc, source, marks, count, direction, options, lists);
      this.docFunc.AdjustRowHeight(area, true, this.mbApi);
      if (undo)
        history.AddUndoAction(
          new ScUndoAutoFill(area, source, marks, count, direction, undo, options),
        );
    } catch (error) {
      undo?.Dispose();
      throw error;
    }
    this.shell.ResolveSpilledOutputs();
    this.shell.SetDocumentModified();
    return true;
  }
}
