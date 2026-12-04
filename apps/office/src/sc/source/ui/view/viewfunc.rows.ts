/** @fileoverview Native ScViewFunc routing from worksheet selection to whole-row edits. */
import { ScRange } from "../../../inc/address";
import { HasAttrFlags } from "../../../inc/global";
import { ScTableProtectionOption } from "../../../inc/tabprotection";
import { ScMarkData } from "../../../inc/markdata";
import type { ScDocShell } from "../docshell/docsh";
import type { ScTabViewShell } from "../inc/tabvwsh";
import { CanEditRows, type RowCellCommand } from "../operation/RowCellsOperation";
import { ScMarkType, type ScViewData } from "./viewdata";
import { ScViewUtil } from "./viewutil";

/** Checks the original protected-header selection before showing its popup. @param data - Current worksheet. @param row - Hit row. @returns Whether the row header can be selected. */
export function CanSelectRowHeader(data: ScViewData, row: number): boolean {
  const doc = data.GetDocument(),
    tab = data.GetTabNumber();
  const protection = doc.GetTabProtection(tab);
  if (!protection?.isProtected()) return true;
  return protection.isOptionEnabled(
    doc.HasAttrib(new ScRange(0, row, tab, doc.MaxCol(), row, tab), HasAttrFlags.Protected)
      ? ScTableProtectionOption.SELECT_LOCKED_CELLS
      : ScTableProtectionOption.SELECT_UNLOCKED_CELLS,
  );
}

/** Checks the row slots against the native selection and sheet permissions. @param view - Active worksheet view. @param command - Whole-row command. @returns Whether to enable the slot. */
export function CanExecuteRowCommand(view: ScTabViewShell, command: RowCellCommand): boolean {
  const data = view.GetViewData(),
    doc = data.GetDocument();
  const selection = new ScRange();
  const type = data.GetSimpleArea(selection);
  const insert = command !== "Rows";
  if (
    insert &&
    (type === ScMarkType.SC_MARK_MULTI ||
      (type === ScMarkType.SC_MARK_SIMPLE &&
        selection.aStart.Row() === 0 &&
        selection.aEnd.Row() === doc.MaxRow()))
  )
    return false;
  const marks = new ScMarkData(data.GetMarkData());
  if (type !== ScMarkType.SC_MARK_SIMPLE && !insert) marks.SelectOneTable(data.GetTabNumber());
  else if (!marks.GetSelectCount()) marks.SelectOneTable(data.GetTabNumber());
  if (insert && (selection.aStart.Col() !== 0 || selection.aEnd.Col() !== doc.MaxCol()))
    for (const tab of marks.GetSelectedTabs())
      if (
        !doc.IsBlockEditable(
          tab,
          selection.aStart.Col(),
          selection.aStart.Row(),
          selection.aEnd.Col(),
          selection.aEnd.Row(),
        )
      )
        return false;
  return CanEditRows(doc, selection, marks, insert);
}

/** Dispatches a whole-row slot using the current worksheet selection. @param view - Active worksheet view. @param shell - Native workbook shell. @param command - Whole-row command. @returns Whether the document changed. */
export function ExecuteRowCommand(
  view: ScTabViewShell,
  shell: ScDocShell,
  command: RowCellCommand,
): boolean {
  const data = view.GetViewData(),
    doc = data.GetDocument();
  const selection = new ScRange();
  const type = data.GetSimpleArea(selection);
  const marks = new ScMarkData(data.GetMarkData());
  const multi = command === "Rows" && type !== ScMarkType.SC_MARK_SIMPLE;
  let ranges = [selection];
  if (multi) {
    ScViewUtil.UnmarkFiltered(marks, doc);
    const tab = data.GetTabNumber();
    const spans = marks.GetMarkedRowSpans();
    ranges = spans.length
      ? spans.map(
          /** Projects a native row span to the active worksheet. @param span - Selected rows. @returns Full row range. */
          (span) => new ScRange(0, span.mnStart, tab, doc.MaxCol(), span.mnEnd, tab),
        )
      : [new ScRange(data.GetCurX(), data.GetCurY(), tab)];
  }
  if (type === ScMarkType.SC_MARK_MULTI && command !== "Rows") return false;
  const first = shell.GetDocFunc().EditRows(ranges, marks, command, multi);
  if (first === undefined) return false;
  if (command === "Rows") {
    view.SetCursor(data.GetCurX(), first);
    view.Unmark();
  }
  return true;
}
