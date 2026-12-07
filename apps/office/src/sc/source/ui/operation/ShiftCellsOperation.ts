/** @fileoverview Native InsertCells and DeleteCells branches for bounded perpendicular strips. */
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { HasAttrFlags } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import type { ScDocShell } from "../docshell/docsh";
import { ScUndoStructuralEdit, ScUndoStructuralCells } from "../undo/undoblk.structural";
import { ApplyShiftMerges, GetCellMergeChanges, RemoveShiftMerges } from "./CellShiftMerges";
import {
  GetShiftExtent,
  IsColumnCommand,
  IsInsertCommand,
  SetShiftExtent,
  ShiftCells,
  type ShiftCellCommand,
} from "./StructuralEdit";

/** Covers every area whose contents will move in a partial row or column shift. @param doc - Workbook. @param range - Selected cells. @param columns - Whether columns move. @returns Original movement strip. */
function GetMovementStrip(doc: ScDocument, range: ScRange, columns: boolean): ScRange {
  const strip = new ScRange(range);
  SetShiftExtent(
    strip,
    columns,
    GetShiftExtent(range, columns)[0],
    columns ? doc.MaxCol() : doc.MaxRow(),
  );
  return strip;
}

/** Finds the native protection or array error for the strip. @param doc - Workbook. @param strip - Movement area. @param marks - Selected sheets. @returns Source error message, if any. */
function GetStripEditError(doc: ScDocument, strip: ScRange, marks: ScMarkData): string | undefined {
  const [left, top, , right, bottom] = strip.GetVars();
  let matrix = false;
  for (const tab of marks.GetSelectedTabs()) {
    const onlyMatrix: [boolean] = [false];
    if (doc.IsBlockEditable(tab, left, top, right, bottom, onlyMatrix)) continue;
    if (!onlyMatrix[0]) return "Protected cells can not be modified.";
    matrix = true;
  }
  if (matrix) return "You cannot change only part of an array.";
}

/** Refuses to shift cells through a merge that crosses a perpendicular edge. @param doc - Workbook. @param range - Bounded movement strip. @param marks - Selected sheets. @param columns - Whether columns move. @returns Whether all moved merges fit across the strip. */
function MergesFitStrip(
  doc: ScDocument,
  range: ScRange,
  marks: ScMarkData,
  columns: boolean,
): boolean {
  const [first, last] = GetShiftExtent(range, !columns);
  for (const tab of marks.GetSelectedTabs()) {
    const strip = new ScRange(range);
    strip.SetTab(tab);
    if (!doc.HasAttrib(strip, HasAttrFlags.Merged | HasAttrFlags.Overlapped)) continue;
    doc.ExtendMergeRange(strip);
    doc.ExtendOverlapped(strip);
    const [extendedFirst, extendedLast] = GetShiftExtent(strip, !columns);
    if (first !== extendedFirst || last !== extendedLast) return false;
  }
  return true;
}

/** Applies a native bounded cell shift, recording one undo action for merge and content effects. @param shell - Workbook shell. @param selection - Ordered selected cells. @param selected - Original sheet marks. @param command - Native bounded shift. @param record - Retain history. @param api - Suppress interactive command errors. @returns Whether the document changed. */
export function RunShiftCellsOperation(
  shell: ScDocShell,
  selection: ScRange,
  selected: ScMarkData,
  command: ShiftCellCommand,
  record: boolean,
  api = false,
): boolean {
  const doc = shell.GetDocument(),
    history = shell.GetUndoManager();
  const columns = IsColumnCommand(command),
    insert = IsInsertCommand(command);
  const [firstCross, lastCross] = GetShiftExtent(selection, !columns);
  if (
    doc.GetChangeTrack() &&
    (firstCross !== 0 || lastCross !== (columns ? doc.MaxRow() : doc.MaxCol()))
  )
    return false;
  const range = new ScRange(selection);
  if (range.aStart.equals(range.aEnd)) doc.ExtendMergeRange(range);
  const marks = new ScMarkData(selected);
  if (!marks.GetSelectCount()) marks.SelectOneTable(range.aStart.Tab());
  const strip = GetMovementStrip(doc, range, columns);
  const editError = GetStripEditError(doc, strip, marks);
  if (editError) {
    if (!api) shell.ErrorMessage(editError);
    return false;
  }
  const mergeError = insert
    ? "Inserting into merged ranges not possible"
    : "Deleting in merged ranges not possible";
  if (!MergesFitStrip(doc, strip, marks, columns)) {
    if (!api) shell.ErrorMessage(mergeError);
    return false;
  }
  for (const sheet of [...marks.GetSelectedTabs()])
    for (let scenario = sheet + 1; doc.IsScenario(scenario); ++scenario)
      marks.SelectTable(scenario, true);

  const [first, last] = GetShiftExtent(range, columns);
  const [crossFirst, crossLast] = GetShiftExtent(range, !columns);
  const max = columns ? doc.MaxCol() : doc.MaxRow();
  const changes = GetCellMergeChanges(doc, marks, columns, first, last - first + 1, insert).filter(
    /** Keeps only affected merge areas. @param change - Crossing merge. @returns Whether this area is in the shifted strip. */
    (change) => {
      const [start, end] = GetShiftExtent(change.before, !columns);
      return crossFirst <= start && end <= crossLast;
    },
  );
  if (
    changes.some(
      /** Checks the shifted merge remains in the sheet. @param change - Crossing merge. @returns Would leave the sheet. */
      (change) => change.after && GetShiftExtent(change.after, columns)[1] > max,
    )
  ) {
    if (!api) shell.ErrorMessage("Failed to insert cells");
    return false;
  }
  const undo =
    record && history.GetMaxUndoActionCount() > 0
      ? new ScUndoStructuralEdit(doc, range, marks, command, changes)
      : undefined;
  RemoveShiftMerges(doc, changes, true);
  if (!ShiftCells(doc, range, columns, marks, insert, undo?.refs.original)) {
    ApplyShiftMerges(doc, changes, true);
    undo?.Dispose();
    if (!api) shell.ErrorMessage("Failed to insert cells");
    return false;
  }
  ApplyShiftMerges(doc, changes, false);
  if (undo) history.AddUndoAction(new ScUndoStructuralCells([undo], range, command, false));
  shell.ResolveSpilledOutputs();
  shell.SetDocumentModified();
  return true;
}
