/** @fileoverview Writer caption dialog input and the original sequence preview. */
import { SvxNumType } from "../../../../editeng/inc/svxenum";

import type { SwLabelOptions } from "../../core/doc/doclay";

/** Editable options shared by the dialog and the native label insertion. */
export type SwCaptionOptions = SwLabelOptions;

/** Initializes the caption controls for the active document object. */
export interface SwCaptionDialogInput {
  readonly initial: SwCaptionOptions;
  readonly table: boolean;
  readonly categories: readonly {
    readonly name: string;
    readonly valid: boolean;
    readonly format: number;
  }[];
}

/** Builds the original one-number sample. @param value - Caption draft. @returns Dialog preview. */
export function DrawCaptionSample(value: SwCaptionOptions): string {
  if (value.category === "") return value.caption;
  const samples: Readonly<Record<number, string>> = {
    [SvxNumType.SVX_NUM_CHARS_UPPER_LETTER]: "A",
    [SvxNumType.SVX_NUM_CHARS_UPPER_LETTER_N]: "A",
    [SvxNumType.SVX_NUM_CHARS_LOWER_LETTER]: "a",
    [SvxNumType.SVX_NUM_CHARS_LOWER_LETTER_N]: "a",
    [SvxNumType.SVX_NUM_ROMAN_UPPER]: "I",
    [SvxNumType.SVX_NUM_ROMAN_LOWER]: "i",
  };
  const number = samples[value.numbering] ?? "1";
  const prefix =
    value.numbering === SvxNumType.SVX_NUM_NUMBER_NONE
      ? ""
      : value.numberingFirst
        ? number + value.numberSeparator + value.category
        : value.category + " " + number;
  return prefix + (value.caption ? value.separator + value.caption : "");
}
