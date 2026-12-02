/** @fileoverview Original active sheet and marked-area status from cellsh.cxx and tabvwsha.cxx. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { OUString } from "../../../../sal/inc/rtl/ustring";
import { ScAddress } from "../../../inc/address";
import { ScGlobal, ScSubTotalFunc as Func } from "../../../inc/global";
import { GetSelectionFunction } from "../../core/data/documen4.selection";
import type { ScViewData } from "./viewdata";

/** Original table position label. @param view - Active view. @returns Position including the workbook sheet count. */
export function StatusDocPos(view: ScViewData): string {
  return `Sheet ${view.CurrentTabForData() + 1} of ${view.GetDocument().GetTableCount()}`;
}

/** Returns the native row/column count when all areas share a row or column interval. @param view - Active view. @returns Localized count or empty state. */
export function RowColSelCount(view: ScViewData): string {
  const ranges = view.GetMultiArea(),
    first = ranges.front();
  if (!first || (ranges.size() === 1 && first.aStart.equals(first.aEnd))) return "";
  const doc = view.GetDocument();
  let sameRows = true,
    sameCols = true,
    rows = 0,
    cols = 0;
  for (const range of ranges) {
    const { aStart: start, aEnd: end } = range;
    sameRows &&= first.aStart.Row() === start.Row() && first.aEnd.Row() === end.Row();
    sameCols &&= first.aStart.Col() === start.Col() && first.aEnd.Col() === end.Col();
    if (!sameRows && !sameCols) return "";
    const width = end.Col() - start.Col() + 1;
    const height =
      sameCols || rows === 0 ? doc.CountNonFilteredRows(start.Row(), end.Row(), start.Tab()) : rows;
    if (sameRows) {
      rows = height;
      cols += width;
    } else {
      rows += height;
      cols = width;
    }
  }
  return `Selected: ${rows.toLocaleString()} ${rows === 1 ? "row" : "rows"}, ${cols.toLocaleString()} ${cols === 1 ? "column" : "columns"}`;
}

/** Source status bit order and English captions. */
export const statusFunctions = [
  [Func.AVE, "Average"],
  [Func.CNT, "Count"],
  [Func.CNT2, "CountA"],
  [Func.MAX, "Max"],
  [Func.MIN, "Min"],
  [Func.SUM, "Sum"],
  [Func.SELECTION_COUNT, "Selection count"],
] as const;

/** Formats the supplied status function result using the nonthreaded native number formatter. @param view - Actual view. @param mask - Selected function bitset. @returns Status text. */
export function GetFunction(view: ScViewData, mask: number): string {
  if (view.GetDocument().IsInInterpreter()) return "...";
  const document = view.GetDocument(),
    marks = view.GetMarkData();
  const pos = new ScAddress(view.GetCurX(), view.GetCurY(), view.CurrentTabForData());
  const formula = document.GetFormulaCell(pos);
  let error = formula && !formula.IsRunning() ? formula.GetErrCode() : FormulaError.NONE;
  const descriptions: string[] = [];
  for (const [func, label] of statusFunctions) {
    if (!(mask & (1 << func))) continue;
    const count = func === Func.CNT || func === Func.CNT2;
    if (count && (marks.IsMarked() || marks.IsMultiMarked())) error = FormulaError.NONE;
    if (error !== FormulaError.NONE) {
      const message = ScGlobal.GetErrorString(error);
      try {
        return text(message);
      } finally {
        message.dispose();
      }
    }
    const result = GetSelectionFunction(document, func, pos, marks);
    let value = "";
    if (result === 0) value = "0";
    else if (result !== undefined) {
      const formatted = new OUString();
      try {
        const format =
          count || func === Func.SELECTION_COUNT
            ? 0
            : document.GetNumberFormat(pos.Col(), pos.Row(), pos.Tab());
        document.GetNonThreadedContext().NFGetOutputString(result, format, formatted, [null]);
        value = text(formatted);
      } finally {
        formatted.dispose();
      }
    }
    descriptions.push(`${label}: ${value}`);
  }
  return descriptions.join("; ");
}
