/** @fileoverview Worker transfer of the original Writer document settings. */
import {
  getDefaultDocumentSettings,
  type DocumentSettingId,
  type DocumentSettingManager,
} from "../../../source/core/doc/DocumentSettingManager";

/** Represented settings stored along with the native Writer graph. */
export interface WriterDocumentSettingsRecord {
  readonly documentSettings: Readonly<Record<DocumentSettingId, boolean>>;
  readonly imagePreferredDPI?: number;
}

/** Captures supported settings independently of the rest of the document graph. @param manager - Native document settings. @returns Worker settings record. */
export function encodeWriterDocumentSettings(
  manager: DocumentSettingManager,
): WriterDocumentSettingsRecord {
  const imagePreferredDPI = manager.getImagePreferredDPI();
  return {
    documentSettings: manager.GetValues(),
    ...(imagePreferredDPI === 0 ? {} : { imagePreferredDPI }),
  };
}

/** Restores represented settings and the native defaults used by older records. @param manager - Destination document settings. @param record - Browser document snapshot. @returns Nothing. */
export function decodeWriterDocumentSettings(
  manager: DocumentSettingManager,
  record: WriterDocumentSettingsRecord,
): void {
  const settings = { ...record.documentSettings };
  // Earlier graph records predate these settings. Existing properties retain their strict schema.
  for (const id of [
    "DO_NOT_RESET_PARA_ATTRS_FOR_NUM_FONT",
    "APPLY_PARAGRAPH_MARK_FORMAT_TO_NUMBERING",
    "GUTTER_AT_TOP",
    "MS_WORD_COMP_GRID_METRICS",
    "TABLE_ROW_KEEP",
  ] as const)
    if (!Object.hasOwn(settings, id)) settings[id] = getDefaultDocumentSettings()[id];
  const dpi = record.imagePreferredDPI ?? 0;
  if (
    (record.imagePreferredDPI !== undefined && typeof record.imagePreferredDPI !== "number") ||
    !Number.isInteger(dpi) ||
    (dpi | 0) !== dpi
  )
    throw new Error("Stored Writer preferred image DPI is invalid.");
  manager.SetValues(settings);
  manager.setImagePreferredDPI(dpi);
}
