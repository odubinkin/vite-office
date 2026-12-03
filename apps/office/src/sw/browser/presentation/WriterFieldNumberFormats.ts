/** @fileoverview Locale-aware number-format lists shared by Writer field pages. */
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { OUString } from "../../../sal/inc/rtl/ustring";
import { NfIndexTableOffset as NumberFormat, SvNumFormatType } from "../../../svl/inc/zforlist";
import type { SwDocInfoFormatKind } from "../../source/uibase/fldui/flddinf";
import type { SwFieldDlgWrapper } from "../../source/uibase/fldui/fldwrap";

const formatOffsets = {
  date: [
    NumberFormat.NF_DATE_SYSTEM_SHORT,
    NumberFormat.NF_DATE_SYSTEM_LONG,
    NumberFormat.NF_DATE_ISO_YYYYMMDD,
  ],
  time: [
    NumberFormat.NF_TIME_HHMM,
    NumberFormat.NF_TIME_HHMMSS,
    NumberFormat.NF_TIME_HHMMAMPM,
    NumberFormat.NF_TIME_HHMMSSAMPM,
  ],
};

/** Resolves the locale's number formats of the selected category. @param owner - Live Fields child. @param kind - Number-format category. @returns Native format keys and captions. */
export function fieldNumberFormats(
  owner: SwFieldDlgWrapper,
  kind: "date" | "time",
): (readonly [number, string])[] {
  const language = fieldFormatLanguage(owner);
  const formatter = owner.shell.GetDoc().GetNumberFormatter();
  const offsets = formatOffsets[kind];
  return offsets.flatMap(
    /** Looks up the format's localized representation. @param index - Built-in format identity. @returns A matching choice, if available. */ (
      index,
    ) => {
      const key = formatter.GetFormatIndex(index, language);
      const entry = formatter.GetEntry(key);
      return entry ? [[key, text(entry.GetFormatstring())]] : [];
    },
  );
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

const formatCategory = {
  date: SvNumFormatType.DATE,
  time: SvNumFormatType.TIME,
  datetime: SvNumFormatType.DATETIME,
};

const formatRange = {
  date: [NumberFormat.NF_DATE_START, NumberFormat.NF_DATE_END],
  time: [NumberFormat.NF_TIME_START, NumberFormat.NF_TIME_END],
  datetime: [NumberFormat.NF_DATE_START, NumberFormat.NF_TIME_END],
} as const;

/** Lists the formats and sample output of the native DocInformation format control. @param owner - Live Fields child. @param kind - Format category. @param storedFormat - Format shown when editing an existing field. @param useSystemDefault - Whether the attached timestamp has no explicit format. @returns Rows and selected format. */
export function docInfoNumberFormats(
  owner: SwFieldDlgWrapper,
  kind: SwDocInfoFormatKind,
  storedFormat: number,
  useSystemDefault: boolean,
): { choices: (readonly [number, string])[]; selected: number } {
  const formatter = owner.shell.GetDoc().GetNumberFormatter();
  const storedEntry = storedFormat ? formatter.GetEntry(storedFormat) : null;
  const language = storedEntry?.GetLanguage() ?? fieldFormatLanguage(owner);
  const [start, end] = formatRange[kind];
  const shortDate = formatter.GetFormatIndex(NumberFormat.NF_DATE_SYSTEM_SHORT, language);
  const longDate = formatter.GetFormatIndex(NumberFormat.NF_DATE_SYSTEM_LONG, language);
  const choices: (readonly [number, string])[] = [];
  const output = new OUString();
  const sample = 36495.5678935185; // SwNumFormatBase's example date and time.
  try {
    for (let index: number = start; index <= end; index++) {
      const key = formatter.GetFormatIndex(index, language);
      if (key === shortDate || key === longDate || !formatter.GetEntry(key)) continue;
      formatter.GetOutputString(sample, key, output, [null]);
      choices.push([key, text(output)]);
    }
    const defaultFormat =
      kind === "date" ? shortDate : formatter.GetFormatIndex(NumberFormat.NF_TIME_HHMM, language);
    const requested = storedFormat || (useSystemDefault ? defaultFormat : 0);
    if (requested && formatter.GetEntry(requested)) {
      if (
        !choices.some(
          /** Matches the attached format in the category. @param entry - Key and sample. @returns Whether present. */ ([
            key,
          ]) => key === requested,
        )
      ) {
        formatter.GetOutputString(sample, requested, output, [null]);
        const system = requested === shortDate || requested === longDate;
        choices.unshift([requested, text(output) + (system ? " (System)" : "")]);
      }
      return { choices, selected: requested };
    }
    const standard = formatter.GetStandardFormat(formatCategory[kind], language);
    const selected =
      choices.find(
        /** Finds the formatter's standard entry. @param entry - Key and sample. @returns Whether standard. */ ([
          key,
        ]) => key === standard,
      )?.[0] ??
      choices[0]?.[0] ??
      0;
    return { choices, selected };
  } finally {
    output.dispose();
  }
}
