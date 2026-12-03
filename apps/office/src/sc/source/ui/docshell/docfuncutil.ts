/** @fileoverview Native document snapshots for cell, formatting and note deletion history. */
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { ScRange, type ScAddress } from "../../../inc/address";
import { ScMarkData } from "../../../inc/markdata";
import { MatrixRange } from "../../core/data/documen4.spill";
import type { ScDocFunc } from "./docfunc";
import { InsertDeleteFlags } from "../../../inc/global";
import type { ScDeleteObjectsUndo } from "../../core/data/drwlayer";

/** Expands a single selected master to all of its materialized members. @param doc - Workbook. @param marks - Working selection. @returns Whether the selection expanded. */
export function ExpandSingleMasterToFullMatrix(doc: ScDocument, marks: ScMarkData): boolean {
  if (!marks.IsMarked() || marks.IsMultiMarked()) return false;
  const range = marks.GetMarkArea();
  if (!range.aStart.equals(range.aEnd)) return false;
  const cell = doc.GetFormulaCell(range.aStart);
  const size = cell?.GetMatColsRows();
  if (!size || cell?.IsSpilled() || (size[0] <= 1 && size[1] <= 1)) return false;
  marks.SetMarkArea(MatrixRange(range.aStart, size));
  return true;
}

/** Deletes the entire matrix through normal document history before replacing a multi-cell master. @param functions - Document operations. @param doc - Workbook. @param position - Input target. @param api - API invocation. @returns Nothing. */
export function DemolishMatrixMaster(
  functions: ScDocFunc,
  doc: ScDocument,
  position: ScAddress,
  api: boolean,
): void {
  const cell = doc.GetFormulaCell(position);
  const size = cell?.GetMatColsRows();
  if (!size || cell?.IsSpilled() || (size[0] <= 1 && size[1] <= 1)) return;
  const marks = new ScMarkData(doc.GetSheetLimits());
  marks.SelectOneTable(position.Tab());
  marks.SetMarkArea(new ScRange(position));
  functions.DeleteContents(marks, InsertDeleteFlags.CONTENTS, true, api);
}

/** Deletes native drawing objects only when every selected sheet permits it. @param doc - Actual document. @param marks - Active selection. @param range - Selection bounds. @param flags - Requested clear flags. @param multi - Whether the selection is disjoint. @returns Drawing undo records. */
export function DeleteContentsObjects(
  doc: ScDocument,
  marks: ScMarkData,
  range: ScRange,
  flags: InsertDeleteFlags,
  multi: boolean,
): ScDeleteObjectsUndo[] {
  const result: ScDeleteObjectsUndo[] = [];
  if (
    !(flags & InsertDeleteFlags.OBJECTS) ||
    [...marks].some(
      /** Tests the original protected-sheet exclusion. @param tab - Selected sheet. @returns Whether protected. */ (
        tab,
      ) => doc.IsTabProtected(tab),
    )
  )
    return result;
  for (const tab of marks) {
    const table = doc.FetchTable(tab);
    const bounds = new ScRange(range);
    bounds.aStart.SetTab(tab);
    bounds.aEnd.SetTab(tab);
    const undo = table?.drawPage.DeleteObjectsInArea(
      tab,
      /** Checks the rectangle and any disjoint marks. @param object - Anchored object extent. @returns Whether to remove it. */ (
        object,
      ) => bounds.Contains(object) && (!multi || marks.IsAllMarked(object)),
    );
    if (undo) {
      table?.SetStreamValid(false);
      result.push(undo);
    }
  }
  return result;
}
/** The original deletion snapshot copies full attributes and includes the content associated with note deletion. @param doc - Actual document. @param marks - Original selected sheets/spans. @param range - Native affected range. @param onlyMarked - Copy disjoint marks. @param flags - Original delete flags. @returns Owned undo document. */
export function createDeleteContentsUndoDoc(
  doc: ScDocument,
  marks: ScMarkData,
  range: ScRange,
  onlyMarked: boolean,
  flags: InsertDeleteFlags,
): ScDocument {
  const undo = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO),
    tab = range.aStart.Tab();
  undo.InitUndo(doc, tab, tab);
  for (const selected of marks) if (selected !== tab) undo.AddUndoTab(selected, selected);
  const copy = new ScRange(range);
  copy.aStart.SetTab(0);
  copy.aEnd.SetTab(doc.GetTableCount() - 1);
  let copyFlags = flags & ~InsertDeleteFlags.OBJECTS;
  if (flags & InsertDeleteFlags.ATTRIB) copyFlags |= InsertDeleteFlags.ATTRIB;
  if (flags & InsertDeleteFlags.EDITATTR) copyFlags |= InsertDeleteFlags.STRING;
  if (flags & InsertDeleteFlags.NOTE) copyFlags |= InsertDeleteFlags.CONTENTS;
  copyFlags |= InsertDeleteFlags.NOCAPTIONS;
  doc.CopyToDocument(copy, copyFlags, onlyMarked, undo, marks);
  return undo;
}
