/** @fileoverview ScDocShell::GetDocStat and the Calc Statistics page from pinned sc/source/ui/docshell. */
import { ScHorizontalCellIterator } from "../../../inc/dociter";
import type { ScDocument } from "../../core/data/document";

/** Reads the native sheet, cell and formula-group counts over the live Calc model. @param document - Active workbook. @returns Values for StatisticsInfoPage. */
export function GetDocStat(document: ScDocument): ReadonlyArray<readonly [string, number]> {
  const sheets = document.GetTableCount();
  let cells = 0,
    formulas = 0;
  for (let tab = 0; tab < sheets; tab++) {
    const iterator = new ScHorizontalCellIterator(
      document,
      tab,
      0,
      0,
      document.MaxCol(),
      document.MaxRow(),
    );
    const col: [number] = [0],
      row: [number] = [0];
    let cell;
    while ((cell = iterator.GetNext(col, row))) {
      cells++;
      const formula = cell.getFormula();
      if (formula && (!formula.IsShared() || formula.IsSharedTop())) formulas++;
    }
  }
  // GetDocStat initializes this to zero when the shell has no native printer.
  return [
    ["Sheets", sheets],
    ["Pages", 0],
    ["Cells", cells],
    ["Formula groups", formulas],
  ];
}
