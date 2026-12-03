/** @fileoverview ScDocument and ScTable paste arithmetic dispatch over existing worksheets. */
import type { ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { InsertDeleteFlags, ScPasteFunc } from "../../../inc/global";
import type { ScMarkData } from "../../../inc/markdata";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import { MixData } from "./table2";

/** Captures original contents independently of the native history and attribute snapshot. @param doc - Active workbook. @param flags - Clipboard content mask. @param operation - Selected paste function. @param args - Rectangular paste or disjoint ranges and selected sheets. @returns Owned contents snapshot for arithmetic when needed. */
export function CreateMixDocument(
  doc: ScDocument,
  flags: InsertDeleteFlags,
  operation: ScPasteFunc,
  ...args: [range: ScRange] | [ranges: Iterable<ScRange>, marks: ScMarkData]
): ScDocument | undefined {
  if (operation === ScPasteFunc.NONE || !(flags & InsertDeleteFlags.CONTENTS)) return undefined;
  const snapshot = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
  try {
    if (args.length === 1) {
      const [range] = args;
      snapshot.InitUndo(doc, range.aStart.Tab(), range.aEnd.Tab());
      doc.CopyToDocument(range, InsertDeleteFlags.CONTENTS, false, snapshot);
    } else {
      const [ranges, marks] = args;
      snapshot.InitUndoSelected(doc, marks);
      for (const range of ranges)
        doc.CopyToDocument(range, InsertDeleteFlags.CONTENTS, false, snapshot, marks);
    }
    return snapshot;
  } catch (error) {
    snapshot.Dispose();
    throw error;
  }
}

/** Mixes an original content snapshot into the pasted rectangle via native worksheet and column owners. @param doc - Destination workbook. @param range - Physically affected rectangle. @param operation - Native arithmetic command. @param skipEmpty - Native mix flag. @param original - Original contents snapshot. @returns Nothing. */
export function MixDocument(
  doc: ScDocument,
  range: ScRange,
  operation: ScPasteFunc,
  skipEmpty: boolean,
  original: ScDocument,
): void {
  const [left, top, firstTab, right, bottom, lastTab] = range.GetVars();
  const tables = Math.min(doc.GetTableCount(), original.GetTableCount());
  const calculation = new AutoCalcSwitch(doc, false);
  try {
    for (let tab = firstTab; tab <= lastTab && tab < tables; ++tab) {
      const sheet = doc.FetchTable(tab);
      const snapshot = original.FetchTable(tab);
      if (!sheet || !snapshot) continue;
      MixData.call(sheet, left, top, right, bottom, operation, skipEmpty, snapshot);
    }
  } finally {
    calculation.Dispose();
  }
}
