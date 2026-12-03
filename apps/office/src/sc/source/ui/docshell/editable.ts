/** @fileoverview Original ScEditableTester block and selected-sheet admission. */
import type { ScAddress } from "../../../inc/address";
import { ScMatrixMode } from "../../../inc/formulacell";
import { scPasteResourcesEnglish } from "../../../inc/globstr";
import type { ScDocument } from "../../../inc/document";
import type { ScMarkData } from "../../../inc/markdata";
/** Original editable.hxx tester starts editable with only-matrix true and accumulates actual block-test outcomes. */
export class ScEditableTester {
  private mbIsEditable = true;
  private mbOnlyMatrix = true;

  /** Creates the original tester for a selection. @param doc - Workbook. @param marks - Native selection. @returns Editability test. */
  static CreateAndTestSelection(doc: ScDocument, marks: ScMarkData): ScEditableTester {
    const tester = new ScEditableTester();
    tester.TestSelection(doc, marks);
    return tester;
  }

  /** Accumulates the selection's editability and matrix-only failure state. @param doc - Workbook. @param marks - Native selection. @returns Nothing. */
  TestSelection(doc: ScDocument, marks: ScMarkData): void {
    if (this.mbIsEditable || this.mbOnlyMatrix) {
      const matrix: [boolean] = [false];
      if (!doc.IsSelectionEditable(marks, matrix)) {
        this.mbIsEditable = false;
        if (!matrix[0]) this.mbOnlyMatrix = false;
      }
    }
  }

  /** Checks a coordinate block on every selected sheet. @param doc - Actual document. @param col1 - First column. @param row1 - First row. @param col2 - Last column. @param row2 - Last row. @param marks - Native selection. @returns Cumulative native result. */
  static CreateAndTestSelectedBlock(
    doc: ScDocument,
    col1: number,
    row1: number,
    col2: number,
    row2: number,
    marks: ScMarkData,
  ): ScEditableTester {
    const tester = new ScEditableTester();
    for (const tab of marks) {
      if (tab >= doc.GetTableCount()) break;
      tester.TestBlock(doc, tab, col1, row1, col2, row2);
    }
    return tester;
  }
  /** Original CreateAndTestBlock factory. @param doc - Actual document. @param tab - Sheet. @param col1 - First column. @param row1 - First row. @param col2 - Last column. @param row2 - Last row. @param noMatrix - Original defaultfalse. @returns Actual tester. */
  static CreateAndTestBlock(
    doc: ScDocument,
    tab: number,
    col1: number,
    row1: number,
    col2: number,
    row2: number,
    noMatrix = false,
  ): ScEditableTester {
    const tester = new ScEditableTester();
    tester.TestBlock(doc, tab, col1, row1, col2, row2, noMatrix);
    return tester;
  }
  /** Original cumulative block test including matrix fragment state. @param doc - Actual document. @param tab - Sheet. @param col1 - First column. @param row1 - First row. @param col2 - Last column. @param row2 - Last row. @param noMatrix - Original defaultfalse. @returns Nothing. */
  TestBlock(
    doc: ScDocument,
    tab: number,
    col1: number,
    row1: number,
    col2: number,
    row2: number,
    noMatrix = false,
  ): void {
    if (this.mbIsEditable || this.mbOnlyMatrix) {
      const matrix: [boolean] = [false];
      if (!doc.IsBlockEditable(tab, col1, row1, col2, row2, matrix, noMatrix)) {
        this.mbIsEditable = false;
        if (!matrix[0]) this.mbOnlyMatrix = false;
      }
    }
  }
  /** Original editable, matrix-fragment or protection result at the resolved resource boundary. @returns Empty for editable or the corresponding native error text. */
  GetMessageId(): string {
    if (this.mbIsEditable) return "";
    return this.mbOnlyMatrix
      ? scPasteResourcesEnglish.STR_MATRIXFRAGMENTERR
      : scPasteResourcesEnglish.STR_PROTECTIONERR;
  }
  /** Original inline editability query. @returns Actual state. */
  IsEditable(): boolean {
    return this.mbIsEditable;
  }
  /** Admits typing in a matrix member when fragmentation is the sole restriction. @param doc - Workbook. @param position - Destination cell. @returns Whether a single-cell write is allowed. */
  IsEditableOrMatrixCell(doc: ScDocument, position: ScAddress): boolean {
    if (this.mbIsEditable) return true;
    if (!this.mbOnlyMatrix) return false;
    const mode = doc.GetFormulaCell(position)?.GetMatrixFlag();
    return mode === ScMatrixMode.Reference || mode === ScMatrixMode.Formula;
  }
  /** Original inline format-editability query. @returns Actual state. */
  IsFormatEditable(): boolean {
    return this.mbIsEditable || this.mbOnlyMatrix;
  }
}
