/** @fileoverview Original Calc range discovery, duplicate highlighting and cell shifts. */
import { ScRange } from "../../../inc/address";
import { ScMarkData } from "../../../inc/markdata";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import { FillMixedArray, type ScRangeValue } from "../../core/tool/rangeseq";
import type { ScDocShell } from "../docshell/docsh";
import type { ScTabViewShell } from "../inc/tabvwsh";
import { ScMarkType } from "./viewdata";
import type { DuplicatesResponse } from "../miscdlgs/duplicaterecordsdlg";
import { RunShiftCellsOperation } from "../operation/ShiftCellsOperation";

/** Intersects the original supplied or selected range with data and extends a cursor-only selection. @param view - Active Calc view. @param input - Optional typed original cell rectangle. @returns Source range with data or absence. */
export function GetRangeWithSheet(view: ScTabViewShell, input?: ScRange): ScRange | undefined {
  const data = view.GetViewData();
  const doc = data.GetDocument();
  const range = input ? new ScRange(input) : new ScRange();
  if (!input && data.GetSimpleArea(range) === ScMarkType.SC_MARK_MULTI) return;
  const left: [number] = [range.aStart.Col()];
  const top: [number] = [range.aStart.Row()];
  const right: [number] = [range.aEnd.Col()];
  const bottom: [number] = [range.aEnd.Row()];
  const tab = range.aStart.Tab();
  if (!doc.ShrinkToDataArea(tab, left, top, right, bottom)) return;
  if (!input && !data.GetMarkData().IsMarked()) {
    doc.GetDataArea(tab, left, top, right, bottom, true, false);
    const extended = new ScRange(left[0], top[0], tab, right[0], bottom[0], tab);
    view.MarkRange(extended, false);
    return extended;
  }
  return new ScRange(left[0], top[0], tab, right[0], bottom[0], tab);
}

/** Compares the selected fields in native record order and keeps each first occurrence. @param data - Mixed worksheet values. @param response - Source orientation, headers and checked fields. @returns Zero-based duplicate record indexes. */
export function FindDuplicateRecords(
  data: readonly (readonly ScRangeValue[])[],
  response: DuplicatesResponse,
): number[] {
  const { bDuplicateRows, bIncludesHeaders, vEntries } = response;
  const count = bDuplicateRows ? data.length : (data[0]?.length ?? 0);
  const unique: ScRangeValue[][] = [];
  const duplicates: number[] = [];
  if (!vEntries.length) return duplicates;
  for (let record = Number(bIncludesHeaders); record < count; ++record) {
    const values = vEntries.map(
      /** Reads the original typed value for the selected field. @param field - Checked field index. @returns Native result value. */
      (field) => (bDuplicateRows ? data[record]?.[field] : data[field]?.[record]),
    );
    const found = unique.some(
      /** Compares the selected cells to an earlier record. @param existing - Previously kept record. @returns Whether all fields match. */
      (existing) =>
        values.every(
          /** Checks type and content as in native Any comparison. @param value - Source value. @param index - Selected field index. @returns Equality. */
          (value, index) => value === existing[index],
        ),
    );
    if (found) duplicates.push(record);
    else unique.push(values);
  }
  return duplicates;
}

/** Combines consecutive original duplicate records into source bands. @param range - Selected source rectangle. @param indexes - Original duplicate positions. @param rows - Row orientation. @param remove - Whether to account for earlier removals. @returns Bands in source execution order. */
function GetDuplicateRanges(
  range: ScRange,
  indexes: readonly number[],
  rows: boolean,
  remove: boolean,
): ScRange[] {
  const [left, top, tab, right, bottom] = range.GetVars();
  const ranges: ScRange[] = [];
  let prior = -1;
  for (const [i, position] of indexes.entries()) {
    const previous = ranges.at(-1);
    if (position === prior + 1 && previous) {
      if (rows) previous.aEnd.SetRow(previous.aEnd.Row() + 1);
      else previous.aEnd.SetCol(previous.aEnd.Col() + 1);
    } else {
      const offset = position - (remove ? i : 0);
      ranges.push(
        rows
          ? new ScRange(left, top + offset, tab, right, top + offset, tab)
          : new ScRange(left + offset, top, tab, left + offset, bottom, tab),
      );
    }
    prior = position;
  }
  return ranges;
}

/** Highlights original duplicates as worksheet marks or removes them through the native shift owner. @param shell - Document shell. @param view - Active Calc view. @param range - Native source range. @param response - Original accepted options and fields. @returns Nothing. */
export function HandleDuplicateRecords(
  shell: ScDocShell,
  view: ScTabViewShell,
  range: ScRange,
  response: DuplicatesResponse,
): void {
  if (!response.vEntries.length) {
    view.Unmark();
    return;
  }
  const doc = shell.GetDocument();
  const active = new ScRange(range);
  active.SetTab(view.GetViewData().GetTabNumber());
  const data = FillMixedArray(doc, active);
  const indexes = FindDuplicateRecords(data, response);
  const ranges = GetDuplicateRanges(range, indexes, response.bDuplicateRows, response.bRemove);
  if (!response.bRemove) {
    if (!ranges.length) view.Unmark();
    for (const [i, marked] of ranges.entries()) view.MarkRange(marked, false, i > 0);
    return;
  }
  if (!ranges.length) return;
  const marks = new ScMarkData(doc.GetSheetLimits());
  marks.SelectOneTable(range.aStart.Tab());
  const history = shell.GetUndoManager();
  const calc = new AutoCalcSwitch(doc, true);
  history.EnterListAction("HandleDuplicateRecords");
  try {
    shell.RunDocumentEditGroup(
      /** Removes each independently computed source band as one native edit. @returns Nothing. */
      () => {
        for (const deleted of ranges)
          RunShiftCellsOperation(
            shell,
            deleted,
            marks,
            response.bDuplicateRows ? "CellsUp" : "CellsLeft",
            true,
          );
      },
    );
  } finally {
    history.LeaveListAction();
    calc.Dispose();
  }
}
