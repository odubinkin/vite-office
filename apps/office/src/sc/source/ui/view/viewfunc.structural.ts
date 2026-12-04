/** @fileoverview Native ScViewFunc selection routing for whole rows and columns. */
import { ScRange } from "../../../inc/address";
import { HasAttrFlags } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import { ScTableProtectionOption } from "../../../inc/tabprotection";
import type { ScDocShell } from "../docshell/docsh";
import type { ScTabViewShell } from "../inc/tabvwsh";
import { CanEditWholeCells } from "../operation/WholeCellsOperation";
import {
  GetShiftExtent,
  IsColumnCommand,
  IsInsertCommand,
  type WholeCellCommand,
  WholeCellRange,
} from "../operation/StructuralEdit";
import { ScMarkType, type ScViewData } from "./viewdata";
import { ScViewUtil } from "./viewutil";

/** Checks the native protected-header selection before showing its popup. @param data - Active worksheet view. @param index - Hit row or column. @param columns - Whether this is a column header. @returns Whether it can be selected. */
export function CanSelectStructuralHeader(
  data: ScViewData,
  index: number,
  columns: boolean,
): boolean {
  const doc = data.GetDocument(),
    tab = data.GetTabNumber();
  const protection = doc.GetTabProtection(tab);
  if (!protection?.isProtected()) return true;
  return protection.isOptionEnabled(
    doc.HasAttrib(WholeCellRange(doc, tab, columns, index), HasAttrFlags.Protected)
      ? ScTableProtectionOption.SELECT_LOCKED_CELLS
      : ScTableProtectionOption.SELECT_UNLOCKED_CELLS,
  );
}

/** Checks native axis commands against the active selection and sheet permissions. @param view - Active worksheet view. @param command - Original cell command. @returns Slot availability. */
export function CanExecuteWholeCellCommand(
  view: ScTabViewShell,
  command: WholeCellCommand,
): boolean {
  const data = view.GetViewData(),
    doc = data.GetDocument();
  const selection = new ScRange();
  const type = data.GetSimpleArea(selection);
  const columns = IsColumnCommand(command),
    insert = IsInsertCommand(command);
  const [first, last] = GetShiftExtent(selection, columns);
  if (
    insert &&
    (type === ScMarkType.SC_MARK_MULTI ||
      (type === ScMarkType.SC_MARK_SIMPLE &&
        first === 0 &&
        last === (columns ? doc.MaxCol() : doc.MaxRow())))
  )
    return false;
  const marks = new ScMarkData(data.GetMarkData());
  if ((!insert && type !== ScMarkType.SC_MARK_SIMPLE) || !marks.GetSelectCount())
    marks.SelectOneTable(data.GetTabNumber());
  const [crossFirst, crossLast] = GetShiftExtent(selection, !columns);
  if (insert && (crossFirst !== 0 || crossLast !== (columns ? doc.MaxRow() : doc.MaxCol())))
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
  return CanEditWholeCells(doc, selection, marks, command);
}

/** Dispatches a structural slot using the actual worksheet selection. @param view - Active worksheet view. @param shell - Workbook shell. @param command - Original cell command. @returns Whether the document changed. */
export function ExecuteWholeCellCommand(
  view: ScTabViewShell,
  shell: ScDocShell,
  command: WholeCellCommand,
): boolean {
  const data = view.GetViewData(),
    doc = data.GetDocument();
  const selection = new ScRange();
  const type = data.GetSimpleArea(selection);
  const marks = new ScMarkData(data.GetMarkData());
  const columns = IsColumnCommand(command),
    insert = IsInsertCommand(command);
  if (insert && type === ScMarkType.SC_MARK_MULTI) return false;
  const multi = !insert && type !== ScMarkType.SC_MARK_SIMPLE;
  let ranges = [selection];
  if (multi) {
    ScViewUtil.UnmarkFiltered(marks, doc);
    const tab = data.GetTabNumber();
    const spans = columns ? marks.GetMarkedColSpans() : marks.GetMarkedRowSpans();
    ranges = spans.length
      ? spans.map(
          /** Projects native marked axes to the active worksheet. @param span - Selected axis span. @returns Whole interval. */
          (span) => WholeCellRange(doc, tab, columns, span.mnStart, span.mnEnd),
        )
      : [new ScRange(data.GetCurX(), data.GetCurY(), tab)];
  }
  const first = shell.GetDocFunc().EditWholeCells(ranges, marks, command, multi);
  if (first === undefined) return false;
  if (!insert) {
    view.SetCursor(columns ? first : data.GetCurX(), columns ? data.GetCurY() : first);
    view.Unmark();
  }
  return true;
}
