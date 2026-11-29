/** @fileoverview Pinned date-only and date-time query preparation and member formatting. */
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { approxFloor } from "../../../../sal/inc/rtl/math";
import {
  NfIndexTableOffset,
  SV_COUNTRY_LANGUAGE_OFFSET,
  SvNumFormatType,
} from "../../../../svl/inc/zforlist";
import { Date } from "../../../../tools/source/datetime/tdate";
import type { ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";

/** Calendar parts and source serial used by the native date checklist. */
export interface ScFilterDate {
  readonly year: number;
  readonly month: number;
  readonly day: number;
  readonly serial: number;
}

/** Reads a date or date-time member with the native ISO spelling. @param doc - Workbook. @param position - Actual cell. @param value - Original numeric serial. @returns Date member or undefined for an ordinary number. */
export function GetFilterDate(
  doc: ScDocument,
  position: ScAddress,
  value: number,
): { text: string; date?: ScFilterDate } | undefined {
  const context = doc.GetNonThreadedContext();
  const formatter = context.GetFormatTable();
  const type = formatter.GetType(doc.GetPattern(position)?.GetNumberFormat(context) ?? 0);
  const dateOnly = IsDateOnly(type);
  if (!dateOnly && type !== SvNumFormatType.DATETIME) return;
  const serial = dateOnly ? approxFloor(value) : value;
  const key = formatter.GetFormatIndex(
    dateOnly
      ? NfIndexTableOffset.NF_DATE_DIN_YYYYMMDD
      : NfIndexTableOffset.NF_DATETIME_ISO_YYYYMMDD_HHMMSS,
  );
  const spelling = context.NFGetInputLineString(serial, key);
  try {
    if (!dateOnly) return { text: text(spelling) };
    const date = new Date(context.NFGetNullDate());
    date.AddDays(serial);
    return {
      text: text(spelling),
      date: { serial, year: date.GetYear(), month: date.GetMonth(), day: date.GetDay() },
    };
  } finally {
    spelling.dispose();
  }
}

/** Prepares a persisted date operand through the native number formatter. @param doc - Workbook and null date. @param lexical - Original ODS or dialog value. @returns Numeric query operand and date-only marker, if recognized. */
export function PrepareDateQuery(
  doc: ScDocument,
  lexical: string,
): { value: number; dateOnly: boolean } | undefined {
  const spelling = unicode(lexical);
  const formatter = doc.GetFormatTable();
  const key: [number] = [0];
  const value: [number] = [0];
  try {
    if (!formatter.IsNumberFormat(spelling, key, value)) return;
    const dateOnly =
      key[0] % SV_COUNTRY_LANGUAGE_OFFSET !== 0 &&
      IsDateOnly(formatter.GetEntry(key[0])?.GetType() ?? 0);
    return { value: value[0], dateOnly };
  } finally {
    spelling.dispose();
  }
}

/** Classifies the source date bit while excluding formats that also display time. @param type - Native number format flags. @returns Whether this is a date-only format. */
function IsDateOnly(type: number): boolean {
  return (type & (SvNumFormatType.DATE | SvNumFormatType.TIME)) === SvNumFormatType.DATE;
}
