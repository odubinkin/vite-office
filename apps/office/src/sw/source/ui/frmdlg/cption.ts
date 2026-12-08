/** @fileoverview Writer caption dialog input and the original sequence preview. */
import { SvxNumType } from "../../../../editeng/inc/svxenum";

import { WRITER_CHARACTER_STYLE_POOL } from "../../../inc/poolfmt";
import type { SwDoc } from "../../core/doc/doc";
import { WRITER_MAX_LIST_LEVEL } from "../../core/doc/list";
import { SwGetSetExpType } from "../../core/fields/expfld";
import type { SwLabelOptions } from "../../core/doc/doclay";

/** Editable options shared by the dialog and the native label insertion. */
export type SwCaptionOptions = SwLabelOptions;

/** Settings exchanged by the native sequence options dialog. */
export interface SwSequenceOptions {
  readonly level: number;
  readonly delimiter: string;
  readonly characterStyle: string;
  readonly numberingFirst: boolean;
  readonly copyAttributes: boolean;
}

/** Initializes the caption controls for the active document object. */
export interface SwCaptionDialogInput {
  readonly initial: SwCaptionOptions;
  readonly aboveBelow: boolean;
  readonly characterStyles: readonly string[];
  readonly chapterSample: (category: string) => string;
  readonly getSequenceOptions: (
    category: string,
  ) => Readonly<Pick<SwSequenceOptions, "level" | "delimiter">>;
  readonly applySequenceOptions: (category: string, options: SwSequenceOptions) => void;
  readonly categories: readonly {
    readonly name: string;
    readonly valid: boolean;
    readonly format: number;
  }[];
}

/** Reads the original heading settings when Caption Options opens. @param doc - Writer document. @param category - Sequence name. @returns Dialog level and separator. */
export function GetSequenceOptions(doc: SwDoc, category: string) {
  const type = doc.getIDocumentFieldsAccess().FindSetExpFieldType(category);
  const level = type?.GetOutlineLvl() ?? -1;
  return {
    level: level <= WRITER_MAX_LIST_LEVEL ? level : -1,
    delimiter: type?.GetDelimiter() ?? ": ",
  };
}

/** Applies sequence master settings at acceptance of the child dialog. @param doc - Writer document. @param category - Sequence name. @param options - Accepted heading options. @returns Nothing. */
export function ApplySequenceOptions(
  doc: SwDoc,
  category: string,
  options: SwSequenceOptions,
): void {
  if (!category) return;
  const fields = doc.getIDocumentFieldsAccess();
  const existing = fields.FindSetExpFieldType(category);
  const type = existing ?? fields.GetSequenceFieldType(category);
  if (type.GetType() !== SwGetSetExpType.Sequence) return;
  type.SetDelimiter(options.delimiter.charAt(0) || "\0");
  type.SetOutlineLvl(options.level);
  fields.UpdateRefFields();
  const state = doc.GetDocumentStateManager();
  if (existing) state.NotifyModelChange({ kind: "document-state-changed" });
  else state.SetModified();
}

/** Lists native pool and document character styles in the caption picker. @param doc - Writer document. @returns Sorted English UI names. */
export function GetCaptionCharacterStyles(doc: SwDoc): string[] {
  const styles = new Set(
    WRITER_CHARACTER_STYLE_POOL.map(
      /** Reads the pool style UI name. @param style - Pool entry. @returns Name. */
      (style) => style.uiName,
    ),
  );
  for (const style of doc.GetCharFormats()) if (!style.IsDefault()) styles.add(style.GetName());
  return Array.from(styles).sort(
    /** Compares the names in the default UI locale. @param left - First name. @param right - Second name. @returns Ordering. */
    (left, right) => left.localeCompare(right, "en-US"),
  );
}

/** Uses the actual outline rule for the source all-ones chapter sample. @param doc - Writer document. @param category - Sequence name. @returns Chapter number and delimiter. */
export function DrawChapterSample(doc: SwDoc, category: string): string {
  const { level, delimiter } = GetSequenceOptions(doc, category);
  if (level < 0) return "";
  const chapter = doc
    .GetOutlineNumRule()
    .MakeNumString(Array<number>(level + 1).fill(1), level, false);
  return chapter ? chapter + delimiter : "";
}

/** Original sequence formats offered by both caption dialogs. */
export const WRITER_CAPTION_NUMBER_FORMATS = [
  [SvxNumType.SVX_NUM_CHARS_UPPER_LETTER, "A, B, C, …"],
  [SvxNumType.SVX_NUM_CHARS_LOWER_LETTER, "a, b, c, …"],
  [SvxNumType.SVX_NUM_ROMAN_UPPER, "I, II, III, …"],
  [SvxNumType.SVX_NUM_ROMAN_LOWER, "i, ii, iii, …"],
  [SvxNumType.SVX_NUM_ARABIC, "1, 2, 3, …"],
  [SvxNumType.SVX_NUM_NUMBER_NONE, "None"],
  [SvxNumType.SVX_NUM_CHARS_UPPER_LETTER_N, "A, …, AA, …"],
  [SvxNumType.SVX_NUM_CHARS_LOWER_LETTER_N, "a, …, aa, …"],
] as const;

/** Returns the original single-number sample for a sequence format. @param numbering - Native numbering identifier. @returns Representative value. */
export function CaptionNumberSample(numbering: number): string {
  const samples: Readonly<Record<number, string>> = {
    [SvxNumType.SVX_NUM_CHARS_UPPER_LETTER]: "A",
    [SvxNumType.SVX_NUM_CHARS_UPPER_LETTER_N]: "A",
    [SvxNumType.SVX_NUM_CHARS_LOWER_LETTER]: "a",
    [SvxNumType.SVX_NUM_CHARS_LOWER_LETTER_N]: "a",
    [SvxNumType.SVX_NUM_ROMAN_UPPER]: "I",
    [SvxNumType.SVX_NUM_ROMAN_LOWER]: "i",
  };
  return samples[numbering] ?? "1";
}

/** Builds the original one-number sample. @param value - Caption draft. @param chapter - Formatted heading sample. @returns Dialog preview. */
export function DrawCaptionSample(value: SwCaptionOptions, chapter = ""): string {
  if (value.category === "") return value.caption;
  const number = CaptionNumberSample(value.numbering);
  const prefix =
    value.numbering === SvxNumType.SVX_NUM_NUMBER_NONE
      ? ""
      : value.numberingFirst
        ? chapter + number + value.numberSeparator + value.category
        : value.category + " " + chapter + number;
  return prefix + (value.caption ? value.separator + value.caption : "");
}
