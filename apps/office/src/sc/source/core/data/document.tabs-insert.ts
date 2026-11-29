/** @fileoverview Native single and contiguous sheet insertion from document.cxx. */
import type { OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import { MAXTAB, SC_TAB_APPEND, ScRange, ValidTab } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { UpdateRefMode } from "../../../inc/global";
import { RefUpdateInsertTabContext, SetFormulaDirtyContext } from "../../../inc/refupdatecontext";
import { ScTable } from "../../../inc/table";
import { UpdateLabelRangesOnTab } from "./documen4";

/** Inserts one valid sheet in the existing document table collection. @param this - Workbook. @param position - Native position or append sentinel. @param name - New native name. @returns Whether inserted. */
export function InsertTab(
  this: ScDocument,
  position: number,
  name: OUStringConstReference,
): boolean {
  if (!ValidTab(this.GetTableCount()) || !this.ValidNewTabName(name)) return false;
  return insertTabs(this, position, [name]);
}

/** Inserts native prevalidated names as one contiguous group. @param this - Workbook. @param position - Native position or append sentinel. @param names - Ordered, available names. @returns Whether inserted. */
export function InsertTabs(
  this: ScDocument,
  position: number,
  names: readonly OUStringConstReference[],
): boolean {
  if (!names.length || !ValidTab(this.GetTableCount() + names.length)) return false;
  return insertTabs(this, position, names);
}

/** Displaces physical sheet indices and their native document-owned references. @param doc - Workbook. @param position - Insertion position. @param names - Checked names. @returns Whether inserted. */
function insertTabs(
  doc: ScDocument,
  position: number,
  names: readonly OUStringConstReference[],
): boolean {
  const tables = doc["maTabs"];
  if (position === SC_TAB_APPEND || position >= tables.length) position = tables.length;
  if (!ValidTab(position)) return false;
  const count = names.length;
  const insertion = position < tables.length;
  const shifted = new ScRange(0, 0, position, doc.MaxCol(), doc.MaxRow(), MAXTAB);
  if (insertion) {
    UpdateLabelRangesOnTab(doc, shifted, count);
    doc.GetDetOpList()?.UpdateReference(doc, UpdateRefMode.URM_INSDEL, shifted, 0, 0, count);
    doc.GetValidationList()?.UpdateInsertTab(new RefUpdateInsertTabContext(doc, position, count));
  }
  const inserted = names.map(
    /** Allocates each new sheet in document order. @param name - Validated name. @param offset - Position within the group. @returns New table. */ (
      name,
      offset,
    ) => new ScTable(doc, position + offset, name),
  );
  tables.splice(position, 0, ...inserted);
  for (let index = position + count; index < tables.length; index++) tables[index]?.SetTabNo(index);
  if (insertion) doc["pBASM"]?.UpdateBroadcastAreas(UpdateRefMode.URM_INSDEL, shifted, 0, 0, count);
  doc.SetAllFormulasDirty(new SetFormulaDirtyContext());
  return true;
}
