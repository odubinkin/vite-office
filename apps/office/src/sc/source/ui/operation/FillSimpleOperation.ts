/** @fileoverview Native directional fill admission, sources and history. */
import { ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { FillDir, InsertDeleteFlags } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import { Fill } from "../../core/data/documen3";
import type { ScDocFunc } from "../docshell/docfunc";
import type { ScDocShell } from "../docshell/docsh";
import { ScEditableTester } from "../docshell/editable";
import { ScUndoAutoFill } from "../undo/undoblk.autofill";
import { Operation, OperationType } from "./Operation";

/** Extends a strip to include the adjacent source when the fill axis is one cell wide. @param doc - Workbook bounds. @param range - Ordered fill selection. @param direction - Native fill direction. @returns Nothing. */
function adjustFillRangeForAdjacentCopy(doc: ScDocument, range: ScRange, direction: FillDir): void {
  const { aStart, aEnd } = range;
  switch (direction) {
    case FillDir.FILL_TO_BOTTOM:
      if (aStart.Row() > 0 && aStart.Row() === aEnd.Row()) aStart.IncRow(-1);
      break;
    case FillDir.FILL_TO_RIGHT:
      if (aStart.Col() > 0 && aStart.Col() === aEnd.Col()) aStart.IncCol(-1);
      break;
    case FillDir.FILL_TO_TOP:
      if (aEnd.Row() < doc.MaxRow() && aStart.Row() === aEnd.Row()) aEnd.IncRow(1);
      break;
    case FillDir.FILL_TO_LEFT:
      if (aEnd.Col() < doc.MaxCol() && aStart.Col() === aEnd.Col()) aEnd.IncCol(1);
      break;
  }
}

/** Extracts the edge strip and the number of repeated copies. @param source - Initially the entire filled block. @param direction - Native fill direction. @returns Number of destination rows or columns. */
function selectSource(source: ScRange, direction: FillDir): number {
  const { aStart, aEnd } = source;
  const width = aEnd.Col() - aStart.Col();
  const height = aEnd.Row() - aStart.Row();
  switch (direction) {
    case FillDir.FILL_TO_BOTTOM:
      aEnd.SetRow(aStart.Row());
      return height;
    case FillDir.FILL_TO_RIGHT:
      aEnd.SetCol(aStart.Col());
      return width;
    case FillDir.FILL_TO_TOP:
      aStart.SetRow(aEnd.Row());
      return height;
    case FillDir.FILL_TO_LEFT:
      aStart.SetCol(aEnd.Col());
      return width;
  }
}

/** Executes the source simple fill operation in the default sheet view. */
export class FillSimpleOperation extends Operation {
  /** Binds the requested block and selected sheets. @param docFunc - Native row-height owner. @param shell - Workbook owner. @param range - Fill selection. @param marks - Optional selected sheets. @param direction - Native fill direction. @param api - Silent API request. @returns Operation. */
  constructor(
    private readonly docFunc: ScDocFunc,
    private readonly shell: ScDocShell,
    private readonly range: ScRange,
    private readonly marks: ScMarkData | null,
    private readonly direction: FillDir,
    api: boolean,
  ) {
    super(OperationType.FillSimple, true, api);
  }

  /** Validates the expanded selection and records one native Autofill action. @returns Whether accepted. */
  protected override runImplementation(): boolean {
    const doc = this.shell.GetDocument();
    const area = new ScRange(this.range);
    adjustFillRangeForAdjacentCopy(doc, area, this.direction);
    const { aStart, aEnd } = area;
    const marks = this.marks ? new ScMarkData(this.marks) : new ScMarkData(doc.GetSheetLimits());
    if (!this.marks)
      for (let tab = aStart.Tab(); tab <= aEnd.Tab(); tab++) marks.SelectTable(tab, true);
    const tester = ScEditableTester.CreateAndTestSelectedBlock(
      doc,
      aStart.Col(),
      aStart.Row(),
      aEnd.Col(),
      aEnd.Row(),
      marks,
    );
    if (!tester.IsEditable()) {
      if (!this.mbApi) this.shell.ErrorMessage(tester.GetMessageId());
      return false;
    }

    const source = new ScRange(area);
    const count = selectSource(source, this.direction);
    const history = this.shell.GetUndoManager();
    const undo =
      this.mbRecord && history.GetMaxUndoActionCount() > 0
        ? new ScDocument(ScDocumentMode.SCDOCMODE_UNDO)
        : null;
    try {
      if (undo) {
        undo.InitUndoSelected(doc, marks);
        const copyRange = new ScRange(area);
        copyRange.aStart.SetTab(0);
        copyRange.aEnd.SetTab(doc.GetTableCount() - 1);
        doc.CopyToDocument(copyRange, InsertDeleteFlags.AUTOFILL, false, undo, marks);
      }
      Fill.call(doc, source, marks, count, this.direction);
      this.docFunc.AdjustRowHeight(area, true, this.mbApi);
      if (undo)
        history.AddUndoAction(new ScUndoAutoFill(area, source, marks, count, this.direction, undo));
    } catch (error) {
      undo?.Dispose();
      throw error;
    }
    this.shell.SetDocumentModified();
    return true;
  }
}
