/** @fileoverview Original Calc selection function scan over marked, visible cell-store spans. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { ScRange, type ScAddress } from "../../../inc/address";
import { SingleColumnSpanSet, type RowSpan } from "../../../inc/columnspanset";
import { ScSubTotalFunc as Func } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import { ScFunctionData } from "../tool/subtotal";
import type { base_element_block } from "../../../../external/mdds/include/mdds/multi_type_vector/types";
import {
  formula_block,
  numeric_block,
  element_type_empty,
  element_type_formula,
  element_type_numeric,
} from "../../../inc/mtvelements";
import { ParseBlock, type CellStoreNode } from "../../../inc/mtvfunctions";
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
      const cells = table.FetchColumn(col)?.GetCellStore();
      if (!cells) continue;
      let position = cells.cbegin();
      const action = {
        /** Accumulates a borrowed native block without projecting individual cell wrappers. @param node - Store node. @param offset - First value index. @param count - Visible value count. @returns Nothing. */
        call(node: CellStoreNode, offset: number, count: number) {
          if (data.HasError() || node.type === element_type_empty) return;
          if (func === Func.CNT2) {
            data.update(0, count);
            return;
          }
          const block = node.data as base_element_block;
          if (node.type === element_type_numeric) {
            if (func === Func.CNT) data.update(0, count);
            else
              for (let index = offset; index < offset + count && !data.HasError(); ++index)
                data.update(numeric_block.at(block, index));
          } else if (node.type === element_type_formula) {
            for (let index = offset; index < offset + count && !data.HasError(); ++index) {
              const formula = formula_block.at(block, index);
              if (!formula) continue;
              if (formula.GetErrCode() !== FormulaError.NONE) {
                if (func !== Func.CNT) data.SetError();
              } else if (formula.IsValue()) data.update(formula.GetValue());
            }
          }
        },
      };
      for (const { mnRow1, mnRow2 } of spans) {
        const end: [number] = [mnRow1];
        for (let row = mnRow1; row <= mnRow2; row = end[0] + 1) {
          if (table.RowHidden(row, undefined, end)) continue;
          const last = Math.min(mnRow2, end[0]);
          if (func === Func.SELECTION_COUNT) data.update(last - row + 1);
          else position = ParseBlock(position, cells, action, row, last);
          if (data.HasError()) return undefined;
        }
      }
    }
  }
  return data.getResult();
}
