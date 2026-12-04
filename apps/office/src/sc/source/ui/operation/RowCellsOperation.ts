/** @fileoverview Whole-row paths of the native InsertCells and DeleteCells operations. */
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { HasAttrFlags, InsCellCmd } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import { ScTableProtectionOption } from "../../../inc/tabprotection";
import type { ScDocShell } from "../docshell/docsh";
import { ScUndoRowEdit, ScUndoRows, ShiftRows } from "../undo/undoblk.rows";
import {
  ApplyRowMerges,
  FindRowCrossingMerges,
  GetRowMergeChanges,
  RemoveRowMerges,
} from "./RowMerges";

/** Whole-row commands represented by the native cell shell. */
export type RowCellCommand = InsCellCmd.INS_INSROWS_BEFORE | InsCellCmd.INS_INSROWS_AFTER | "Rows";

/** Admits a whole-row structural edit under the original sheet action permissions. @param doc - Actual workbook. @param range - Row bounds. @param marks - Explicit selected sheets. @param insert - Whether inserting. @returns Whether every sheet permits the edit. */
export function CanEditRows(
  doc: ScDocument,
  range: ScRange,
  marks: ScMarkData,
  insert: boolean,
): boolean {
  const first = range.aStart.Row(),
    last = range.aEnd.Row();
  if (!doc.ValidRow(first) || !doc.ValidRow(last)) return false;
  for (const tab of marks.GetSelectedTabs()) {
    const table = doc.FetchTable(tab);
    if (!table) continue;
    if (!table.IsProtected()) {
      const right = Math.max(0, table.GetAllocatedColumnsCount() - 1);
      if (!doc.IsBlockEditable(tab, 0, first, right, last)) return false;
    } else {
      const protection = doc.GetTabProtection(tab);
      const option = insert
        ? ScTableProtectionOption.INSERT_ROWS
        : ScTableProtectionOption.DELETE_ROWS;
      if (table.IsScenario() || !protection?.isOptionEnabled(option)) return false;
      if (
        insert
          ? table.HasBlockMatrixFragment(0, first, doc.MaxCol(), last)
          : table.HasAttrib(0, first, doc.MaxCol(), last, HasAttrFlags.Protected)
      )
        return false;
    }
  }
  return true;
}

/** Executes native row geometry and records reverse operations on the live undo manager. @param shell - Workbook shell. @param ranges - Selected row bands, in ascending order. @param selected - Original sheet selection. @param command - Whole-row command. @param multi - Original DeleteMulti path. @param record - Track the operation in history. @returns First actual affected row, or absence on failure. */
export function RunRowCellsOperation(
  shell: ScDocShell,
  ranges: readonly ScRange[],
  selected: ScMarkData,
  command: RowCellCommand,
  multi: boolean,
  record: boolean,
): number | undefined {
  const doc = shell.GetDocument();
  const marks = new ScMarkData(selected);
  const history = shell.GetUndoManager();
  const firstRange = ranges[0];
  if (!firstRange) return;
  const selection = new ScRange(firstRange);
  const tab = selection.aStart.Tab();
  const insert = command !== "Rows";
  if (multi || !marks.GetSelectCount()) marks.SelectOneTable(tab);

  const targets = ranges.map(
    /** Expands the destination across whole rows. @param range - Original selected interval. @returns Native target. */
    (range) => {
      const target = new ScRange(range);
      if (command === InsCellCmd.INS_INSROWS_AFTER) {
        const count = range.aEnd.Row() - range.aStart.Row() + 1;
        target.aStart.IncRow(count);
        target.aEnd.IncRow(count);
      }
      if (!multi && target.aStart.equals(target.aEnd)) doc.ExtendMergeRange(target);
      target.aStart.SetCol(0);
      target.aEnd.SetCol(doc.MaxCol());
      return target;
    },
  );
  const firstTarget = targets[0];
  if (!firstTarget) return;
  if (multi) {
    if (!doc.IsBlockEditable(tab, 0, selection.aStart.Row(), doc.MaxCol(), doc.MaxRow())) return;
    for (const range of targets)
      if (FindRowCrossingMerges(doc, marks, range.aStart.Row()).length) return;
  } else {
    if (!CanEditRows(doc, firstTarget, marks, insert)) return;
    for (const sheet of [...marks.GetSelectedTabs()])
      for (let scenario = sheet + 1; doc.IsScenario(scenario); ++scenario)
        marks.SelectTable(scenario, true);
  }

  const edits: ScUndoRowEdit[] = [];
  for (const target of [...targets].reverse()) {
    const first = target.aStart.Row();
    const count = target.aEnd.Row() - first + 1;
    const changes = GetRowMergeChanges(doc, marks, first, count, insert);
    if (
      changes.some(
        /** Tests the native last-row boundary. @param change - Resized merge. @returns Would exceed the sheet. */
        (change) => change.after && !doc.ValidRow(change.after.aEnd.Row()),
      )
    )
      return;
    const undo =
      record && history.GetMaxUndoActionCount() > 0
        ? new ScUndoRowEdit(doc, target, marks, insert, changes)
        : undefined;
    RemoveRowMerges(doc, changes, true);
    if (!ShiftRows(doc, target, marks, insert, undo?.refs.original)) {
      ApplyRowMerges(doc, changes, true);
      undo?.Dispose();
      return;
    }
    ApplyRowMerges(doc, changes, false);
    if (undo) edits.push(undo);
  }
  selection.aStart.SetCol(0);
  selection.aEnd.SetCol(doc.MaxCol());
  selection.aStart.SetRow(firstTarget.aStart.Row());
  selection.aEnd.SetRow(targets.at(-1)?.aEnd.Row() ?? firstTarget.aEnd.Row());
  if (edits.length) history.AddUndoAction(new ScUndoRows(edits, selection, command, multi));
  shell.ResolveSpilledOutputs();
  shell.SetDocumentModified();
  return selection.aStart.Row();
}
