/** @fileoverview Original Calc EnterMatrixOperation over the document, edit guard and block undo. */
import type { Grammar } from "../../../../formula/inc/grammar";
import type { OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import type { ScTokenArray } from "../../../inc/tokenarray";
import type { ScRange } from "../../../inc/address";
import type { ScMarkData } from "../../../inc/markdata";
import type { ScDocShell } from "../docshell/docsh";
import { ScEditableTester } from "../docshell/editable";
import { ScUndoEnterMatrix, matrixUndoFlags } from "../undo/undoblk.matrix";
import { Operation, OperationType } from "./Operation";

/** Applies the original explicit array formula operation. */
export class EnterMatrixOperation extends Operation {
  /** Binds the document and source formula. @param shell - Workbook owner. @param range - Target block. @param marks - Selected sheets. @param formula - Formula source. @param grammar - Document grammar. @param checkForSpill - Whether the caller inferred the area. @param tokens - Compiled clipboard code. @returns Operation. */
  constructor(
    private readonly shell: ScDocShell,
    private readonly range: ScRange,
    private readonly marks: ScMarkData,
    private readonly formula: OUStringConstReference,
    private readonly grammar: Grammar,
    private readonly checkForSpill: boolean,
    private readonly tokens?: ScTokenArray,
  ) {
    super(OperationType.EnterMatrix, true, false);
  }

  /** Checks the original range size and editability before taking the undo snapshot. @returns Whether the formula was inserted. */
  protected override runImplementation(): boolean {
    const { aStart, aEnd } = this.range;
    const [left, top, firstTab] = aStart.GetVars();
    const [right, bottom, lastTab] = aEnd.GetVars();
    if (bottom - top + 1 > (23 * 1024 * 1024) / (right - left + 1)) return false;

    const doc = this.shell.GetDocument();
    const tester = ScEditableTester.CreateAndTestSelectedBlock(
      doc,
      left,
      top,
      right,
      bottom,
      this.marks,
    );
    if (!tester.IsEditable()) {
      this.shell.ErrorMessage(tester.GetMessageId());
      return false;
    }

    const undo = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
    undo.InitUndo(doc, firstTab, lastTab);
    try {
      doc.CopyToDocument(this.range, matrixUndoFlags, false, undo);
      if (
        !doc.InsertMatrixFormula(
          this.range,
          this.marks,
          this.formula,
          this.grammar,
          this.checkForSpill,
          this.tokens,
        )
      ) {
        undo.Dispose();
        return false;
      }
    } catch (error) {
      undo.Dispose();
      throw error;
    }

    this.shell
      .GetUndoManager()
      .AddUndoAction(new ScUndoEnterMatrix(this.range, undo, this.formula, this.tokens));
    this.shell.SetDocumentModified();
    return true;
  }
}
