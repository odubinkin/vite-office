/** @fileoverview Implements the bounded settings ownership boundary from pinned LibreOffice `sw/source/core/doc/DocumentSettingManager.cxx`. */

/** Setting identities consumed by the currently implemented paragraph, list, style and line paths. */
export type DocumentSettingId =
  | "ADD_EXT_LEADING"
  | "APPLY_PARAGRAPH_MARK_FORMAT_TO_NUMBERING"
  | "AUTO_FIRST_LINE_INDENT_DISREGARD_LINE_SPACE"
  | "DO_NOT_JUSTIFY_LINES_WITH_MANUAL_BREAK"
  | "DO_NOT_RESET_PARA_ATTRS_FOR_NUM_FONT"
  | "GUTTER_AT_TOP"
  | "HTML_MODE"
  | "IGNORE_FIRST_LINE_INDENT_IN_NUMBERING"
  | "IGNORE_TABS_AND_BLANKS_FOR_LINE_CALCULATION"
  | "MS_WORD_COMP_GRID_METRICS"
  | "OLD_LINE_SPACING"
  | "OLD_NUMBERING"
  | "PARA_SPACE_MAX"
  | "PARA_SPACE_MAX_AT_PAGES"
  | "PROP_LINE_SPACING_SHRINKS_FIRST_LINE"
  | "STYLES_NODEFAULT"
  | "TAB_AT_LEFT_INDENT_FOR_PARA_IN_LIST"
  | "TAB_COMPAT"
  | "TAB_OVERFLOW"
  | "TABLE_ROW_KEEP"
  | "TABS_RELATIVE_TO_INDENT";

/** Pinned upstream defaults independent of host configuration. */
const DEFAULT_DOCUMENT_SETTINGS: Readonly<Record<DocumentSettingId, boolean>> = Object.freeze({
  ADD_EXT_LEADING: true,
  APPLY_PARAGRAPH_MARK_FORMAT_TO_NUMBERING: false,
  AUTO_FIRST_LINE_INDENT_DISREGARD_LINE_SPACE: true,
  DO_NOT_JUSTIFY_LINES_WITH_MANUAL_BREAK: false,
  DO_NOT_RESET_PARA_ATTRS_FOR_NUM_FONT: false,
  GUTTER_AT_TOP: false,
  HTML_MODE: false,
  IGNORE_FIRST_LINE_INDENT_IN_NUMBERING: false,
  IGNORE_TABS_AND_BLANKS_FOR_LINE_CALCULATION: false,
  MS_WORD_COMP_GRID_METRICS: false,
  OLD_LINE_SPACING: false,
  OLD_NUMBERING: false,
  PARA_SPACE_MAX: true,
  PARA_SPACE_MAX_AT_PAGES: true,
  PROP_LINE_SPACING_SHRINKS_FIRST_LINE: true,
  STYLES_NODEFAULT: false,
  TAB_AT_LEFT_INDENT_FOR_PARA_IN_LIST: false,
  TAB_COMPAT: true,
  TAB_OVERFLOW: true,
  TABLE_ROW_KEEP: false,
  TABS_RELATIVE_TO_INDENT: true,
});

/** Settings used by the current browser Writer slice. */
export class DocumentSettingManager {
  private readonly values: Record<DocumentSettingId, boolean> = { ...DEFAULT_DOCUMENT_SETTINGS };

  private imagePreferredDPI = 0;

  /** Reads the signed native DPI setting; a zero value uses the original raster extent. @returns Preferred document image DPI. */
  public getImagePreferredDPI(): number {
    return this.imagePreferredDPI;
  }

  /** Assigns the native signed 32-bit image setting. @param value - Preferred DPI. @returns Nothing. */
  public setImagePreferredDPI(value: number): void {
    this.imagePreferredDPI = value | 0;
  }

  /** Reports whether the model is operating in HTML mode. @param documentSettingId - Setting identity. @returns HTML mode flag. */
  public get(documentSettingId: DocumentSettingId): boolean {
    return this.values[documentSettingId];
  }

  /** Changes one supported document setting. @param documentSettingId - Setting identity. @param value - New value. @returns Nothing. */
  public set(documentSettingId: DocumentSettingId, value: boolean): void {
    this.values[documentSettingId] = value;
  }

  /** Returns a primitive copy for document-boundary persistence. @returns Every supported setting. */
  public GetValues(): Readonly<Record<DocumentSettingId, boolean>> {
    return Object.freeze({ ...this.values });
  }

  /** Restores a complete current-schema settings record. @param values - Stored values. @returns Nothing. */
  public SetValues(values: Readonly<Record<DocumentSettingId, boolean>>): void {
    for (const id of Object.keys(DEFAULT_DOCUMENT_SETTINGS) as DocumentSettingId[]) {
      if (typeof values[id] !== "boolean")
        throw new Error(`Stored Writer document setting is invalid: ${id}`);
      this.values[id] = values[id];
    }
  }
}

/** Returns the complete pinned default record for focused differential tests. @returns Settings defaults. */
export function getDefaultDocumentSettings(): Readonly<Record<DocumentSettingId, boolean>> {
  return DEFAULT_DOCUMENT_SETTINGS;
}
