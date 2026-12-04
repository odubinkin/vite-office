/** @fileoverview Native area-link clipboard transfer and before/after document snapshots. */
import { ScRange } from "../../../inc/address";
import { ScMergeAttr, ScMergeFlagAttr } from "../../../inc/attrib";
import { ScClipParam } from "../../../inc/clipparam";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { HasAttrFlags, InsertDeleteFlags } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import { ScPatternAttr } from "../../../inc/patattr";
import type { ScLinkedAreaPlacement } from "./arealink.source";

/** Flags used for area-link snapshots and clearing before non-inserting refresh. */
export const areaLinkUpdateFlags = InsertDeleteFlags.ALL & ~InsertDeleteFlags.NOTE;

/** Prepares the native clipboard for one linked source range. @param source - Detached workbook. @param range - Selected source rectangle. @returns Owned clipboard. */
export function CreateAreaLinkClipboard(source: ScDocument, range: ScRange): ScDocument {
  const tab = range.aStart.Tab();
  const clip = new ScDocument(ScDocumentMode.SCDOCMODE_CLIP);
  try {
    clip.ResetClip(source, tab);
    source.CopyToDocument(range, InsertDeleteFlags.ALL, false, clip);
    clip.SetClipParam(new ScClipParam(range, false));
    if (clip.HasAttrib(range, HasAttrFlags.Merged | HasAttrFlags.Overlapped)) {
      const pattern = new ScPatternAttr(clip.getCellAttributeHelper());
      try {
        pattern.ItemSetPut(new ScMergeAttr());
        pattern.ItemSetPut(new ScMergeFlagAttr());
        clip.ApplyPatternAreaTab(
          range.aStart.Col(),
          range.aStart.Row(),
          range.aEnd.Col(),
          range.aEnd.Row(),
          tab,
          pattern,
        );
      } finally {
        pattern.Dispose();
      }
    }
    return clip;
  } catch (error) {
    clip.Dispose();
    throw error;
  }
}

/** Clears the existing linked block and copies each of the prepared source clips to its assigned destination. @param doc - Receiving workbook. @param area - Overall block to clear. @param placements - Native source placements in order. @param clips - Corresponding clipboard documents. @param clear - Whether to clear the block before pasting. @returns Nothing. */
export function PasteAreaLink(
  doc: ScDocument,
  area: ScRange,
  placements: readonly ScLinkedAreaPlacement[],
  clips: readonly ScDocument[],
  clear = true,
): void {
  const tab = area.aStart.Tab();
  const marks = new ScMarkData(doc.GetSheetLimits());
  marks.SelectOneTable(tab);
  if (clear)
    doc.DeleteArea(
      area.aStart.Col(),
      area.aStart.Row(),
      area.aEnd.Col(),
      area.aEnd.Row(),
      marks,
      areaLinkUpdateFlags,
    );
  for (const [index, placement] of placements.entries()) {
    const clip = clips[index];
    if (!clip) throw new Error("External data clipboard is missing.");
    marks.SetMarkArea(placement.destination);
    doc.CopyFromClip(placement.destination, marks, InsertDeleteFlags.ALL, null, clip, false);
  }
}

/** Captures the native content and optional workbook formulas for area-link history. @param doc - Actual workbook. @param area - History block. @param includeFormulas - Whether structural changes require all workbook formulas. @returns Owned undo document. */
export function SnapshotAreaLinkContent(
  doc: ScDocument,
  area: ScRange,
  includeFormulas = false,
): ScDocument {
  const tab = area.aStart.Tab();
  const snapshot = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
  try {
    if (includeFormulas) {
      const lastTab = doc.GetTableCount() - 1;
      snapshot.InitUndo(doc, 0, lastTab);
      doc.CopyToDocument(
        new ScRange(0, 0, 0, doc.MaxCol(), doc.MaxRow(), lastTab),
        InsertDeleteFlags.FORMULA,
        false,
        snapshot,
      );
    } else snapshot.InitUndo(doc, tab, tab);
    doc.CopyToDocument(area, areaLinkUpdateFlags, false, snapshot);
    return snapshot;
  } catch (error) {
    snapshot.Dispose();
    throw error;
  }
}

/** Restores link cell contents from an existing history snapshot. @param doc - Target workbook. @param area - History block. @param snapshot - Original snapshot. @param restoreReferences - Whether to restore formulas outside the block. @returns Nothing. */
export function RestoreAreaLinkContent(
  doc: ScDocument,
  area: ScRange,
  snapshot: ScDocument,
  restoreReferences = false,
): void {
  PasteAreaLink(doc, area, [], []);
  if (restoreReferences) snapshot.UndoToDocument(area, areaLinkUpdateFlags, false, doc);
  else snapshot.CopyToDocument(area, areaLinkUpdateFlags, false, doc);
}
