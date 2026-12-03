/** @fileoverview Native SwNumFormatBase list choices and dialog input. */
import { LANGUAGE_DONTKNOW } from "../../../../i18nlangtag/inc/lang";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { OUString } from "../../../../sal/inc/rtl/ustring";
import {
  NfIndexTableOffset as NumberFormat,
  SvNumFormatType as T,
} from "../../../../svl/inc/zforlist";
import type { SwDocInfoFormatKind } from "../fldui/flddinf";
import type { SwFieldDlgWrapper } from "../fldui/fldwrap";
import type { SvNumberFormatter } from "../../../../svl/source/numbers/zforlist.formatter";

/** Number-info input, original standard key and category flags from SwNumFormatBase. */
export interface SwNumFormatDialogInput {
  readonly formatter: SvNumberFormatter;
  readonly category: number;
  readonly language: number;
  readonly standard?: number;
  readonly sample: number | string;
  readonly oneArea: boolean;
}

/** Rows and original selection of the field number format control. */
export interface SwFieldNumberFormats {
  readonly choices: (readonly [number, string])[];
  readonly selected: number | null;
  readonly input: SwNumFormatDialogInput;
}

/** Resolves the format locale at the insertion point. @param owner - Live Fields child. @returns Cursor language or the formatter default. */
function fieldFormatLanguage(owner: SwFieldDlgWrapper): number | undefined {
  const cursor = owner.shell.GetCursor();
  const point = cursor.GetPoint();
  const offset = point.GetContentIndex();
  return point
    .GetNode()
    .GetTextNode()
    ?.GetLang(offset > 0 && !cursor.HasMark() ? offset - 1 : offset);
}

const formatCategory = { date: T.DATE, time: T.TIME, datetime: T.DATETIME };

const formatRanges: Readonly<Partial<Record<number, readonly [number, number]>>> = {
  [T.NUMBER]: [NumberFormat.NF_NUMBER_START, NumberFormat.NF_NUMBER_END],
  [T.PERCENT]: [NumberFormat.NF_PERCENT_START, NumberFormat.NF_PERCENT_END],
  [T.CURRENCY]: [NumberFormat.NF_CURRENCY_START, NumberFormat.NF_CURRENCY_END],
  [T.DATE]: [NumberFormat.NF_DATE_START, NumberFormat.NF_DATE_END],
  [T.TIME]: [NumberFormat.NF_TIME_START, NumberFormat.NF_TIME_END],
  [T.DATETIME]: [NumberFormat.NF_DATE_START, NumberFormat.NF_TIME_END],
  [T.SCIENTIFIC]: [NumberFormat.NF_SCIENTIFIC_START, NumberFormat.NF_SCIENTIFIC_END],
  [T.FRACTION]: [NumberFormat.NF_FRACTION_START, NumberFormat.NF_FRACTION_END],
  [T.LOGICAL]: [NumberFormat.NF_BOOLEAN, NumberFormat.NF_BOOLEAN],
  [T.TEXT]: [NumberFormat.NF_TEXT, NumberFormat.NF_TEXT],
  [T.ALL]: [NumberFormat.NF_NUMERIC_START, NumberFormat.NF_INDEX_TABLE_ENTRIES - 1],
};

// SwNumFormatBase samples are shared with the upstream gallery.
const samples: Readonly<Partial<Record<number, number>>> = {
  [T.PERCENT]: -0.1295,
  [T.CURRENCY]: -1234,
  [T.DATE]: 36495.5678935185,
  [T.DATETIME]: 36495.5678935185,
  [T.TIME]: 36495.5678935185,
  [T.LOGICAL]: 1,
};

/** Lists the formats and sample output of Writer's native field format control. @param owner - Live Fields child. @param kind - Format category. @param storedFormat - Explicit format key, null for deselection or undefined for the page default. @param useSystemDefault - Whether the attached timestamp has no explicit format. @param oneArea - Whether the number dialog restricts its category. @returns Rows and selected format. */
export function GetFieldNumberFormats(
  owner: SwFieldDlgWrapper,
  kind: SwDocInfoFormatKind,
  storedFormat: number | null | undefined,
  useSystemDefault: boolean,
  oneArea: boolean,
): SwFieldNumberFormats {
  const formatter = owner.shell.GetDoc().GetNumberFormatter();
  const storedEntry = storedFormat == null ? null : formatter.GetEntry(storedFormat);
  const language = storedEntry?.GetLanguage() ?? fieldFormatLanguage(owner) ?? LANGUAGE_DONTKNOW;
  const originalCategory = formatCategory[kind];
  const storedCategory = storedEntry?.GetMaskedType();
  const category =
    storedCategory !== undefined && !(originalCategory & storedCategory)
      ? storedCategory
      : originalCategory;
  const [start, end] = formatRanges[category] ?? [
    NumberFormat.NF_NUMBER_START,
    NumberFormat.NF_NUMBER_START,
  ];
  const systemNumber = formatter.GetFormatIndex(NumberFormat.NF_NUMBER_SYSTEM, language);
  const shortDate = formatter.GetFormatIndex(NumberFormat.NF_DATE_SYSTEM_SHORT, language);
  const longDate = formatter.GetFormatIndex(NumberFormat.NF_DATE_SYSTEM_LONG, language);
  const choices: (readonly [number, string])[] = [];
  const output = new OUString();
  const sample = samples[category] ?? -1234.567890123457;
  const textSample = category === T.TEXT ? unicode('"ABC"') : undefined;
  const standard = formatter.GetStandardFormat(category, language);
  const input = {
    formatter,
    category,
    language: formatter.GetEntry(standard)?.GetLanguage() ?? language,
    standard,
    sample,
    oneArea,
  };
  try {
    for (let index: number = start; index <= end; index++) {
      const key = formatter.GetFormatIndex(index, language);
      const entry = formatter.GetEntry(key);
      if (key === systemNumber || key === shortDate || key === longDate || !entry) continue;
      formatter.GetOutputString(textSample ?? sample, key, output, [null]);
      choices.push([
        key,
        index === NumberFormat.NF_NUMBER_STANDARD ? text(entry.GetFormatstring()) : text(output),
      ]);
    }
    const defaultFormat =
      kind === "date" ? shortDate : formatter.GetFormatIndex(NumberFormat.NF_TIME_HHMM, language);
    if (storedFormat === null) return { choices, selected: null, input };
    const requested = storedFormat ?? (useSystemDefault ? defaultFormat : undefined);
    if (requested !== undefined && formatter.GetEntry(requested)) {
      if (
        !choices.some(
          /** Matches the attached format in the category. @param entry - Key and sample. @returns Whether present. */ ([
            key,
          ]) => key === requested,
        )
      ) {
        formatter.GetOutputString(textSample ?? sample, requested, output, [null]);
        const system =
          requested === systemNumber || requested === shortDate || requested === longDate;
        choices.unshift([requested, text(output) + (system ? " (System)" : "")]);
      }
      return { choices, selected: requested, input };
    }
    const selected =
      choices.find(
        /** Finds the formatter's standard entry. @param entry - Key and sample. @returns Whether standard. */ ([
          key,
        ]) => key === standard,
      )?.[0] ??
      choices[0]?.[0] ??
      0;
    return { choices, selected, input };
  } finally {
    textSample?.dispose();
    output.dispose();
  }
}
