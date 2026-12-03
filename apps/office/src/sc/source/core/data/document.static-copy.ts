/** @fileoverview The document's static clipboard copy converts formulas and edit cells to results. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { ScAddress, type ScRange } from "../../../inc/address";
import { ScHorizontalCellIterator } from "../../../inc/dociter";
import type { ScDocument } from "../../../inc/document";
import { CellType, InsertDeleteFlags } from "../../../inc/global";
import { GetString } from "../tool/editutil";

/** Copies the represented static cell payload and number formats to an empty same-sheet clipboard document. @param source - Actual source clipboard. @param range - Original selection. @param target - Prepared static clipboard. @returns Nothing. */
export function CopyStaticToDocument(source: ScDocument, range: ScRange, target: ScDocument): void {
  const [left, top, tab, right, bottom] = range.GetVars();
  const cells = new ScHorizontalCellIterator(source, tab, left, top, right, bottom);
  const col: [number] = [left];
  const row: [number] = [top];
  let cell;
  while ((cell = cells.GetNext(col, row))) {
    const position = new ScAddress(col[0], row[0], tab);
    switch (cell.getType()) {
      case CellType.CELLTYPE_VALUE:
        target.SetValue(position, cell.getDouble());
        break;
      case CellType.CELLTYPE_STRING: {
        const string = cell.getSharedString();
        if (string) target.SetTextCell(position, string.getString());
        break;
      }
      case CellType.CELLTYPE_EDIT: {
        const edit = cell.getEditText();
        if (!edit) break;
        const string = GetString(edit, source);
        try {
          target.SetTextCell(position, string);
        } finally {
          string.dispose();
        }
        break;
      }
      case CellType.CELLTYPE_FORMULA: {
        const formula = cell.getFormula();
        if (!formula || formula.GetErrCode() !== FormulaError.NONE) break;
        if (formula.IsValue()) target.SetValue(position, formula.GetValue());
        else {
          const string = formula.GetString().getString();
          if (string) target.SetTextCell(position, string);
        }
        break;
      }
    }
    const format = source.GetNumberFormat(col[0], row[0], tab);
    if (format) target.SetNumberFormat(position, format);
  }
  source.CopyToDocument(range, InsertDeleteFlags.NOTE, false, target);
}
