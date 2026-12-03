/** @fileoverview Native live Calc matrix insertion over the worksheet formula owners. */
import type { Grammar } from "../../../../formula/inc/grammar";
import type { OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScFormulaCell, ScMatrixMode } from "../../../inc/formulacell";
import type { ScMarkData } from "../../../inc/markdata";
import { ScSingleRefData } from "../../../inc/refdata";
import { ScTokenArray } from "../../../inc/tokenarray";
import { ScHorizontalCellIterator } from "./dociter";

/** Constructs one matrix member using the same relative source token for live entry and document import. @param doc - Workbook. @param origin - Matrix master. @param position - New member address. @param grammar - Source grammar. @returns Owned formula cell. */
export function CreateMatrixReferenceCell(
  doc: ScDocument,
  origin: ScAddress,
  position: ScAddress,
  grammar: Grammar,
): ScFormulaCell {
  const reference = new ScSingleRefData();
  reference.InitAddressRel(doc, origin, position);
  const tokens = new ScTokenArray(doc);
  tokens.AddMatrixSingleReference(reference);
  return new ScFormulaCell(doc, position, tokens, grammar, ScMatrixMode.Reference);
}

/** Tests materialized cells outside the declared top-left subrange for an original spill blocker. @param this - Workbook. @param range - Inferred result area. @param declaredCols - Columns already declared. @param declaredRows - Rows already declared. @returns Whether a stored blocker exists. */
export function IsMatrixSpillBlocked(
  this: ScDocument,
  range: ScRange,
  declaredCols = 1,
  declaredRows = 1,
): boolean {
  const [left, top, tab, right, bottom] = range.GetVars();
  const scan = new ScHorizontalCellIterator(this, tab, left, top, right, bottom);
  const col: [number] = [left];
  const row: [number] = [top];
  let cell;
  while ((cell = scan.GetNext(col, row))) {
    if (col[0] < left + declaredCols && row[0] < top + declaredRows) continue;
    if (cell.getFormula()?.GetMatrixFlag() !== ScMatrixMode.Reference) return true;
  }
  return false;
}

/** Installs original matrix masters on the marked sheets and generates their relative references. @param this - Workbook. @param area - Native block. @param marks - Selected sheets. @param formula - Actual formula string. @param grammar - Source grammar. @param checkForSpill - Whether the view inferred the destination. @param tokens - Optional precompiled formula. @returns Whether a matrix master was installed. */
export function InsertMatrixFormula(
  this: ScDocument,
  area: ScRange,
  marks: ScMarkData,
  formula: OUStringConstReference,
  grammar: Grammar,
  checkForSpill = false,
  tokens?: ScTokenArray,
): boolean {
  const bounds = new ScRange(area);
  bounds.PutInOrder();
  const [left, top, , right, bottom] = bounds.GetVars();
  const lastCol = Math.min(right, this.MaxCol());
  const lastRow = Math.min(bottom, this.MaxRow());
  if (!this.ValidColRow(left, top) || !this.ValidColRow(lastCol, lastRow)) return false;
  const sheets = [...marks].filter(
    /** Rejects unavailable source worksheet slots. @param tab - Marked sheet. @returns Whether the sheet exists. */
    (tab) => this.FetchTable(tab) !== null,
  );
  const [first] = sheets;
  if (first === undefined) return false;
  const firstOrigin = new ScAddress(left, top, first);
  const code = tokens?.Clone() ?? formula;
  const master = new ScFormulaCell(this, firstOrigin, code, grammar, ScMatrixMode.Formula);
  master.SetMatColsRows(lastCol - left + 1, lastRow - top + 1);
  if (!this.SetFormulaCell(firstOrigin, master)) return false;
  for (const tab of sheets.slice(1)) {
    const origin = new ScAddress(left, top, tab);
    this.SetFormulaCell(origin, new ScFormulaCell(master, this, origin));
  }

  if (checkForSpill && (left !== lastCol || top !== lastRow)) {
    const blocked = sheets.some(
      /** Tests every selected sheet before inserting any member cells. @param tab - Selected worksheet. @returns Whether this area has a blocker. */
      (tab) => this.IsMatrixSpillBlocked(new ScRange(left, top, tab, lastCol, lastRow, tab)),
    );
    if (blocked) {
      master.MarkAsSpilled(true);
      return true;
    }
  }

  for (const tab of sheets) {
    const origin = new ScAddress(left, top, tab);
    for (let col = left; col <= lastCol; col++)
      for (let row = col === left ? top + 1 : top; row <= lastRow; row++) {
        const position = new ScAddress(col, row, tab);
        this.SetFormulaCell(position, CreateMatrixReferenceCell(this, origin, position, grammar));
      }
  }
  return true;
}
