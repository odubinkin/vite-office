/** @fileoverview Whole-row and whole-column branches of native InsertCells and DeleteCells. */
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { HasAttrFlags, InsCellCmd } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import { ScTableProtectionOption } from "../../../inc/tabprotection";
import type { ScDocShell } from "../docshell/docsh";
import { ScUndoStructuralEdit, ScUndoStructuralCells } from "../undo/undoblk.structural";
import {
  ApplyShiftMerges,
  FindCrossingMerges,
  GetCellMergeChanges,
  RemoveShiftMerges,
} from "./CellShiftMerges";
import {
  GetShiftExtent,
  IsColumnCommand,
  IsInsertCommand,
  SetShiftExtent,
  ShiftWholeCells,
  type WholeCellCommand,
  WholeCellRange,
} from "./StructuralEdit";

/** Admits an entire row or column operation under the native worksheet action permissions. @param doc - Workbook. @param range - Structural interval. @param marks - Explicit selected sheets. @param command - Source operation. @returns Whether every sheet permits the edit. */
export function CanEditWholeCells(
  doc: ScDocument,
  range: ScRange,
  marks: ScMarkData,
  command: WholeCellCommand,
): boolean {
  const columns = IsColumnCommand(command),
    insert = IsInsertCommand(command);
  const [first, last] = GetShiftExtent(range, columns);
  const max = columns ? doc.MaxCol() : doc.MaxRow();
  if (first < 0 || last > max || first > last) return false;
  const left = columns ? first : 0,
    top = columns ? 0 : first;
  const right = columns ? last : doc.MaxCol(),
    bottom = columns ? doc.MaxRow() : last;
  for (const tab of marks.GetSelectedTabs()) {
    const table = doc.FetchTable(tab);
    if (!table) continue;
    if (!table.IsProtected()) {
      const allocated = columns ? right : Math.max(0, table.GetAllocatedColumnsCount() - 1);
      if (!doc.IsBlockEditable(tab, left, top, allocated, bottom)) return false;
    } else {
      const protection = doc.GetTabProtection(tab);
      const option = columns
        ? insert
          ? ScTableProtectionOption.INSERT_COLUMNS
          : ScTableProtectionOption.DELETE_COLUMNS
        : insert
          ? ScTableProtectionOption.INSERT_ROWS
          : ScTableProtectionOption.DELETE_ROWS;
      if (table.IsScenario() || !protection?.isOptionEnabled(option)) return false;
      if (
        insert
          ? table.HasBlockMatrixFragment(left, top, right, bottom)
          : table.HasAttrib(left, top, right, bottom, HasAttrFlags.Protected)
      )
        return false;
    }
  }
  return true;
}

/** Runs a whole slice with the original sheet mark and structural history. @param shell - Workbook shell. @param ranges - Selected bands in ascending order. @param selected - Original selected sheets. @param command - Native structural command. @param multi - Original DeleteMulti branch. @param record - Track in history. @param extra - Native additional inserted positions. @returns First affected position or absence on failure. */
export function RunWholeCellsOperation(
  shell: ScDocShell,
  ranges: readonly ScRange[],
  selected: ScMarkData,
  command: WholeCellCommand,
  multi: boolean,
  record: boolean,
  extra = 0,
): number | undefined {
  const firstRange = ranges[0];
  if (!firstRange) return;
  const doc = shell.GetDocument(),
    history = shell.GetUndoManager();
  const marks = new ScMarkData(selected);
  const tab = firstRange.aStart.Tab();
  const columns = IsColumnCommand(command),
    insert = IsInsertCommand(command);
  if (multi || !marks.GetSelectCount()) marks.SelectOneTable(tab);
  const targets = ranges.map(
    /** Expands the destination across the axis perpendicular to the shift. @param range - Original selection. @returns Native target. */
    (range) => {
      const target = new ScRange(range);
      if (command === InsCellCmd.INS_INSROWS_AFTER || command === InsCellCmd.INS_INSCOLS_AFTER) {
        const [first, last] = GetShiftExtent(target, columns);
        const count = last - first + 1;
        SetShiftExtent(target, columns, last + 1, last + count);
      }
      if (!multi && target.aStart.equals(target.aEnd)) doc.ExtendMergeRange(target);
      const [first, last] = GetShiftExtent(target, columns);
      return WholeCellRange(doc, tab, columns, first, last + extra);
    },
  );
  const firstTarget = targets[0];
  if (!firstTarget) return;
  if (insert && !doc.ValidRow(firstRange.aEnd.Row() + extra)) return;
  const start = GetShiftExtent(firstTarget, columns)[0];
  if (multi) {
    if (
      !doc.IsBlockEditable(
        tab,
        columns ? start : 0,
        columns ? 0 : start,
        doc.MaxCol(),
        doc.MaxRow(),
      )
    )
      return;
    for (const range of targets)
      if (FindCrossingMerges(doc, marks, columns, GetShiftExtent(range, columns)[0]).length) return;
  } else {
    if (!CanEditWholeCells(doc, firstTarget, marks, command)) return;
    for (const sheet of [...marks.GetSelectedTabs()])
      for (let scenario = sheet + 1; doc.IsScenario(scenario); ++scenario)
        marks.SelectTable(scenario, true);
  }
  const edits: ScUndoStructuralEdit[] = [];
  const max = columns ? doc.MaxCol() : doc.MaxRow();
  for (const target of [...targets].reverse()) {
    const [first, last] = GetShiftExtent(target, columns);
    const changes = GetCellMergeChanges(doc, marks, columns, first, last - first + 1, insert);
    if (
      changes.some(
        /** Verifies the merged area fits after the operation. @param change - Merge change. @returns Whether the area would leave the sheet. */
        (change) => change.after && GetShiftExtent(change.after, columns)[1] > max,
      )
    )
      return;
    const undo =
      record && history.GetMaxUndoActionCount() > 0
        ? new ScUndoStructuralEdit(doc, target, marks, command, changes)
        : undefined;
    RemoveShiftMerges(doc, changes, true);
    if (!ShiftWholeCells(doc, target, columns, marks, insert, undo?.refs.original)) {
      ApplyShiftMerges(doc, changes, true);
      undo?.Dispose();
      return;
    }
    ApplyShiftMerges(doc, changes, false);
    if (undo) edits.push(undo);
  }
  const [, end] = GetShiftExtent(targets.at(-1) ?? firstTarget, columns);
  if (edits.length)
    history.AddUndoAction(
      new ScUndoStructuralCells(
        edits,
        WholeCellRange(doc, tab, columns, start, end),
        command,
        multi,
      ),
    );
  shell.ResolveSpilledOutputs();
  shell.SetDocumentModified();
  return start;
}
