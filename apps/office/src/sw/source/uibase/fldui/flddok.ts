/** @fileoverview Parameters exchanged by the Document field page and Writer's field manager. */
import { SvxNumType } from "../../../../editeng/inc/svxenum";
import { SwDateTimeSubType } from "../../../inc/fldbas";
import type { SwTextFieldValue } from "../../../inc/txtfld";
import { SwChapterField, type SwChapterFormat } from "../../core/fields/chpfld";
import { SwDocStatField, type SwDocStatSubType } from "../../core/fields/docufld";
import { SwPageNumberField, SwPageNumSubType } from "../../core/fields/docufld.pagenumber";
import { SwDateTimeField } from "../../core/fields/flddat";
import { SwFieldTypesEnum as Type } from "./fldmgr";

/** The Document fields backed by the current native model. */
export type SwDocumentField = SwChapterField | SwDateTimeField | SwDocStatField | SwPageNumberField;

/** Native parameters of an attached Document field. Date offsets travel in minutes. */
export interface SwDocumentFieldEditData {
  readonly type:
    | Type.Date
    | Type.Time
    | Type.Chapter
    | Type.DocumentStatistics
    | Type.PageNumber
    | Type.PreviousPage
    | Type.NextPage;
  readonly subtype: number;
  readonly format: number;
  readonly automaticLanguage?: boolean;
  readonly content: string;
}

/** Classifies the fields handled by the Document page. @param field - Attached field. @returns Whether this page owns the field. */
export function IsDocumentField(field: SwTextFieldValue | undefined): field is SwDocumentField {
  return (
    field instanceof SwChapterField ||
    field instanceof SwDateTimeField ||
    field instanceof SwDocStatField ||
    field instanceof SwPageNumberField
  );
}

/** Fetches the current edit parameters using native display values, before editing. @param field - Attached Document field. @returns Document page inputs. */
export function GetDocumentFieldEditData(field: SwDocumentField): SwDocumentFieldEditData {
  const format = field.GetFormat();
  if (field instanceof SwChapterField)
    return { type: Type.Chapter, subtype: 0, format, content: String(field.GetLevel() + 1) };
  if (field instanceof SwDateTimeField) {
    const date = field.IsDate();
    const offset = date ? Math.trunc(field.GetOffset() / 1440) * 1440 : field.GetOffset();
    return {
      type: date ? Type.Date : Type.Time,
      subtype: field.IsFixed() ? 0 : 1,
      format,
      automaticLanguage: field.IsAutomaticLanguage(),
      content: String(offset),
    };
  }
  if (field instanceof SwDocStatField)
    return { type: Type.DocumentStatistics, subtype: field.GetSubType(), format, content: "" };

  const subtype = field.GetSubType();
  const type =
    subtype === SwPageNumSubType.Previous
      ? Type.PreviousPage
      : subtype === SwPageNumSubType.Next
        ? Type.NextPage
        : Type.PageNumber;
  if (subtype === SwPageNumSubType.Random)
    return { type, subtype, format, content: String(field.GetOffset()) };
  const offset = field.GetOffset() - (subtype === SwPageNumSubType.Next ? 1 : -1);
  return {
    type,
    subtype,
    format,
    content:
      format === SvxNumType.SVX_NUM_CHAR_SPECIAL
        ? field.GetUserString()
        : offset
          ? String(offset)
          : "",
  };
}

/** Applies the native field manager's Document edit rules to the original field copy. @param field - Original attached field. @param data - Accepted native page values. @returns Replacement or absence for an unchanged page. */
export function MakeDocumentFieldEdit(
  field: SwDocumentField,
  data: SwDocumentFieldEditData,
): SwDocumentField | undefined {
  const original = GetDocumentFieldEditData(field);
  if (
    original.type !== data.type ||
    (original.subtype === data.subtype &&
      original.format === data.format &&
      original.content === data.content)
  )
    return undefined;

  const numeric = /^\s*[+-]?\d+/u.exec(data.content);
  const parsed = numeric ? Number(numeric[0]) : 0;
  const value = parsed >= -2147483648 && parsed <= 2147483647 ? parsed : 0;
  if (field instanceof SwChapterField)
    return new SwChapterField(
      field.GetTyp(),
      data.format as SwChapterFormat,
      Math.min(10, Math.max(1, value & 0xffff)) - 1,
      field.GetState(),
    );
  if (field instanceof SwDateTimeField) {
    const subtype =
      (field.IsDate() ? SwDateTimeSubType.Date : SwDateTimeSubType.Time) |
      (data.subtype === 1 ? SwDateTimeSubType.None : SwDateTimeSubType.Fixed);
    const replacement = new SwDateTimeField(field.GetTyp(), subtype, data.format);
    replacement.SetValue(field.GetValue());
    replacement.SetOffset(value);
    replacement.SetAutomaticLanguage(data.automaticLanguage ?? field.IsAutomaticLanguage());
    return replacement;
  }
  if (field instanceof SwDocStatField)
    return new SwDocStatField(
      field.GetTyp(),
      data.subtype as SwDocStatSubType,
      data.format as SvxNumType,
      field.GetVirtPageCount(),
    );

  const subtype = field.GetSubType();
  const adjacent =
    subtype === SwPageNumSubType.Next ? 1 : subtype === SwPageNumSubType.Previous ? -1 : 0;
  const isContinuation = adjacent !== 0 && data.format === SvxNumType.SVX_NUM_CHAR_SPECIAL;
  const format =
    !isContinuation && data.format + 2 === SvxNumType.SVX_NUM_PAGEDESC
      ? SvxNumType.SVX_NUM_PAGEDESC
      : (data.format as SvxNumType);
  const offset = (((isContinuation ? 0 : value) + adjacent) << 16) >> 16;
  const replacement = new SwPageNumberField(
    field.GetTyp(),
    subtype,
    format,
    offset,
    field.GetUserString(),
  );
  // SwFieldMgr writes the continuation string to the current field after copying it.
  if (isContinuation) field.SetUserString(data.content);
  return replacement;
}
