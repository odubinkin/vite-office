/** @fileoverview Shared Sfx document fonts page using the native document Settings property names. */

/** Original DocumentFontsPage notebook labels and document Settings properties. */
export const documentFontFields = [
  ["EmbedFonts", "Embed fonts in the document"],
  ["EmbedOnlyUsedFonts", "Only embed fonts that are used in documents"],
  ["EmbedLatinScriptFonts", "Latin fonts"],
  ["EmbedAsianScriptFonts", "Asian fonts"],
  ["EmbedComplexScriptFonts", "Complex fonts"],
] as const;

/** Source label and Settings binding. */
export type DocumentFontField = (typeof documentFontFields)[number];
/** One boolean-valued document Settings property. */
export type DocumentFontSetting = DocumentFontField[0];

/** Draft of the original Font page Settings. */
export class SfxDocumentFontsPage {
  private readonly values = {} as Record<DocumentFontSetting, boolean>;

  /** Loads all five flags from the current document. @param read - Document Settings getter. @returns Draft. */
  constructor(read: (key: DocumentFontSetting) => boolean) {
    for (const [key] of documentFontFields) this.Set(key, read(key));
  }

  /** Returns the draft value of a source Settings property. @param key - Document Settings property. @returns Flag. */
  Get(key: DocumentFontSetting): boolean {
    return this.values[key];
  }

  /** Sets the draft value of a source Settings property. @param key - Document Settings property. @param value - Flag. @returns Nothing. */
  Set(key: DocumentFontSetting, value: boolean): void {
    this.values[key] = value;
  }
}
