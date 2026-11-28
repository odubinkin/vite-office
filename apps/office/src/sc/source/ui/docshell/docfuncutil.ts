/** @fileoverview Native document snapshots for cell, formatting and note deletion history. */
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { ScRange } from "../../../inc/address";
import type { ScMarkData } from "../../../inc/markdata";
import { InsertDeleteFlags } from "../../../inc/global";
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
  let copyFlags = flags;
  if (flags & InsertDeleteFlags.ATTRIB) copyFlags |= InsertDeleteFlags.ATTRIB;
  if (flags & InsertDeleteFlags.EDITATTR) copyFlags |= InsertDeleteFlags.STRING;
  if (flags & InsertDeleteFlags.NOTE) copyFlags |= InsertDeleteFlags.CONTENTS;
  copyFlags |= InsertDeleteFlags.NOCAPTIONS;
  doc.CopyToDocument(copy, copyFlags, onlyMarked, undo, marks);
  return undo;
}
