/** @fileoverview Calc mixed range values used by the original XCellRangeData contract. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, type ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";

/** Native mixed UNO array entries as equivalent browser double, string and void values. */
export type ScRangeValue = number | string | undefined;

/** Reads the original mixed array in record order, preserving formula errors as void. @param doc - Workbook. @param range - Original one-sheet rectangle. @returns Rows of original mixed values. */
export function FillMixedArray(doc: ScDocument, range: ScRange): ScRangeValue[][] {
  const [left, top, tab, right, bottom] = range.GetVars();
  const rows: ScRangeValue[][] = [];
  const position = new ScAddress(left, top, tab);
  for (let row = top; row <= bottom; ++row) {
    const cells: ScRangeValue[] = [];
    position.SetRow(row);
    for (let col = left; col <= right; ++col) {
      position.SetCol(col);
      const cell = doc.GetRefCellValue(position);
      const formula = cell.getFormula();
      if (formula && formula.GetErrCode() !== FormulaError.NONE) cells.push(undefined);
      else if (cell.hasNumeric()) cells.push(formula ? formula.GetValue() : cell.getDouble());
      else {
        const value = cell.getString(doc);
        try {
          cells.push(text(value));
        } finally {
          value.dispose();
        }
      }
    }
    rows.push(cells);
  }
  return rows;
}
