/** @fileoverview Original Calc selection function scan over marked, visible cell-store spans. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { ScRange, type ScAddress } from "../../../inc/address";
import { SingleColumnSpanSet, type RowSpan } from "../../../inc/columnspanset";
import { CellType, ScSubTotalFunc as Func } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import { ScFunctionData } from "../tool/subtotal";
import { ScHorizontalCellIterator } from "./dociter";
import type { ScDocument } from "./document";

/** Original GetSelectionFunction result. @param document - Actual workbook. @param func - Status aggregate. @param cursor - Current cell. @param mark - Current marks. @returns Numeric result or undefined on error. */
export function GetSelectionFunction(
  document: ScDocument,
  func: Func,
  cursor: ScAddress,
  mark: ScMarkData,
): number | undefined {
  const marks = new ScMarkData(mark);
  marks.MarkToMulti();
  if (!marks.IsMultiMarked() && !marks.IsCellMarked(cursor.Col(), cursor.Row()))
    marks.SetMarkArea(new ScRange(cursor));
  const area = marks.IsMultiMarked() ? marks.GetMultiMarkArea() : marks.GetMarkArea();
  const data = new ScFunctionData(func);
  for (const tab of marks) {
    const table = document.FetchTable(tab);
    if (!table) continue;
    const ranges = marks.GetMarkedRangesForTab(tab);
    const endCol = table.ClampToAllocatedColumns(area.aEnd.Col());
    for (let col = area.aStart.Col(); col <= endCol; ++col) {
      if (table.ColHidden(col)) continue;
      const selected = new SingleColumnSpanSet(document.GetSheetLimits());
      for (const range of ranges) {
        if (range.aStart.Col() <= col && col <= range.aEnd.Col())
          selected.set(range.aStart.Row(), range.aEnd.Row(), true);
      }
      const spans: RowSpan[] = [];
      selected.getSpans(spans);
      for (const { mnRow1, mnRow2 } of spans) {
        if (func === Func.SELECTION_COUNT) {
          const end: [number] = [mnRow1];
          for (let row = mnRow1; row <= mnRow2; row = end[0] + 1) {
            if (!table.RowHidden(row, undefined, end))
              data.update(Math.min(mnRow2, end[0]) - row + 1);
          }
          continue;
        }
        const iterator = new ScHorizontalCellIterator(document, tab, col, mnRow1, col, mnRow2);
        const x: [number] = [col],
          y: [number] = [mnRow1];
        let cell;
        while ((cell = iterator.GetNext(x, y))) {
          if (table.RowHidden(y[0])) continue;
          if (func === Func.CNT2) {
            data.update(0);
            continue;
          }
          const formula = cell.getFormula();
          if (formula && formula.GetErrCode() !== FormulaError.NONE) {
            if (func === Func.CNT) continue;
            return undefined;
          }
          const number = formula?.IsValue()
            ? formula.GetValue()
            : cell.getType() === CellType.CELLTYPE_VALUE
              ? cell.getDouble()
              : undefined;
          if (number !== undefined) data.update(number);
          if (data.HasError()) return undefined;
        }
      }
    }
  }
  return data.getResult();
}
