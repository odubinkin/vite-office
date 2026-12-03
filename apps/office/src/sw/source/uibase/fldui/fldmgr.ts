/** @fileoverview SwFieldMgr construction of the represented native Writer field types. */
import { SvxNumType } from "../../../../editeng/inc/svxenum";
import { SwDateTimeSubType, type SwField } from "../../../inc/fldbas";
import { SwFormatField } from "../../../inc/fmtfld";
import { RES_TXTATR_FIELD } from "../../../inc/hintids";
import { SwTextField, type SwTextOrdinaryField } from "../../../inc/txtfld";
import { SwChapterField, type SwChapterFormat } from "../../core/fields/chpfld";
import {
  SwDocInfoField,
  SwDocStatField,
  SwHiddenParaField,
  SwHiddenTextField,
  type SwDocStatSubType,
} from "../../core/fields/docufld";
import { SwJumpEditField, type SwJumpEditFormat } from "../../core/fields/docufld.jumpedit";
import { SwPageNumberField, SwPageNumSubType } from "../../core/fields/docufld.pagenumber";
import { SwDateTimeField } from "../../core/fields/flddat";
import { SwDropDownField } from "../../core/fields/flddropdown";
import type { SwWrtShell } from "../wrtsh/wrtsh1";
import { InsertField } from "../wrtsh/wrtsh-editing";

/** Field types implemented by the current insertion pages, retaining the source enum values. */
export enum SwFieldTypesEnum {
  Date = 0,
  Time = 1,
  Chapter = 4,
  PageNumber = 5,
  DocumentStatistics = 6,
  HiddenText = 11,
  HiddenParagraph = 17,
  DocumentInfo = 18,
  ConditionalText = 27,
  NextPage = 28,
  PreviousPage = 29,
  JumpEdit = 38,
  Dropdown = 42,
}

/** Parameters exchanged by the native field pages and field manager. */
export interface SwInsertFieldData {
  readonly type: SwFieldTypesEnum;
  readonly subtype?: number;
  readonly name?: string;
  readonly content?: string;
  readonly format?: number;
}

/** Original separator used by the Input list field page to transfer its choices. */
export const DB_DELIM = "\u00ff";

/** Decodes the native Input list transfer string. @param value - Serialized choices. @returns The ordered list entries. */
export function splitFieldList(value: string): string[] {
  return value === "" ? [] : value.split(DB_DELIM);
}

/** Original separator for the two Conditional text branches. */
export const CONDITIONAL_FIELD_SEPARATOR = "\0";

/** Builds a native point attribute of the field's concrete type. @param field - Detached field value. @returns Original text-hint owner. */
function makeFieldHint<Field extends SwField<Field>>(field: Field): SwTextField<Field> {
  return new SwTextField(new SwFormatField(field, RES_TXTATR_FIELD), 0);
}

/** Resolves the document system type, native parameters and field anchor. @param shell - Original editing shell. @param data - Native page output. @returns Detached field hint. */
function makeField(shell: SwWrtShell, data: SwInsertFieldData): SwTextOrdinaryField {
  const fields = shell.GetDoc().getIDocumentFieldsAccess();
  const { type, subtype = 0, name = "", content = "", format = 0 } = data;
  const value = Number.parseInt(content, 10) || 0;
  switch (type) {
    case SwFieldTypesEnum.Date:
    case SwFieldTypesEnum.Time: {
      const dateTime =
        type === SwFieldTypesEnum.Date ? SwDateTimeSubType.Date : SwDateTimeSubType.Time;
      const field = new SwDateTimeField(
        fields.GetDateTimeFieldType(),
        dateTime | (subtype === 1 ? SwDateTimeSubType.None : SwDateTimeSubType.Fixed),
        format,
      );
      field.SetOffset(value >= -2147483648 && value <= 2147483647 ? value : 0);
      return makeFieldHint(field);
    }
    case SwFieldTypesEnum.PageNumber:
    case SwFieldTypesEnum.PreviousPage:
    case SwFieldTypesEnum.NextPage: {
      const mode =
        type === SwFieldTypesEnum.PreviousPage
          ? SwPageNumSubType.Previous
          : type === SwFieldTypesEnum.NextPage
            ? SwPageNumSubType.Next
            : SwPageNumSubType.Random;
      const adjustment =
        mode === SwPageNumSubType.Previous ? -1 : mode === SwPageNumSubType.Next ? 1 : 0;
      const isContinuation = format === SvxNumType.SVX_NUM_CHAR_SPECIAL && adjustment !== 0;
      const offset = (((isContinuation ? 0 : value) + adjustment) << 16) >> 16;
      return makeFieldHint(
        new SwPageNumberField(
          fields.GetPageNumberFieldType(),
          mode,
          format as SvxNumType,
          offset,
          isContinuation ? content : "",
        ),
      );
    }
    case SwFieldTypesEnum.Chapter:
      return makeFieldHint(
        new SwChapterField(
          fields.GetChapterFieldType(),
          format as SwChapterFormat,
          Math.min(10, Math.max(1, value & 0xffff)) - 1,
        ),
      );
    case SwFieldTypesEnum.DocumentStatistics:
      return makeFieldHint(
        new SwDocStatField(
          fields.GetDocStatFieldType(),
          subtype as SwDocStatSubType,
          format as SvxNumType,
        ),
      );
    case SwFieldTypesEnum.DocumentInfo:
      return makeFieldHint(
        new SwDocInfoField(fields.GetDocInfoFieldType(), subtype, undefined, format, name),
      );
    case SwFieldTypesEnum.JumpEdit:
      return makeFieldHint(
        new SwJumpEditField(
          fields.GetJumpEditFieldType(),
          format as SwJumpEditFormat,
          name,
          content,
        ),
      );
    case SwFieldTypesEnum.Dropdown:
      return makeFieldHint(
        new SwDropDownField(fields.GetDropDownFieldType(), {
          name,
          items: splitFieldList(content),
          selectedItem: "",
          help: "",
          toolTip: "",
        }),
      );
    case SwFieldTypesEnum.HiddenParagraph:
      return makeFieldHint(new SwHiddenParaField(fields.GetHiddenParaFieldType(), name));
    case SwFieldTypesEnum.HiddenText:
    case SwFieldTypesEnum.ConditionalText: {
      const conditional = type === SwFieldTypesEnum.ConditionalText;
      const [yes = "", no = ""] = conditional
        ? content.split(CONDITIONAL_FIELD_SEPARATOR)
        : [content];
      return makeFieldHint(
        new SwHiddenTextField(fields.GetHiddenTextFieldType(), {
          conditional,
          condition: name,
          trueContent: yes,
          falseContent: no,
          hidden: false,
        }),
      );
    }
  }
}

/** Inserts one field at the active cursor through native text and history ownership. @param shell - Current Writer shell. @param data - Dialog or command parameters. @returns Whether inserted. */
export function InsertFieldFromData(shell: SwWrtShell, data: SwInsertFieldData): boolean {
  return InsertField(shell, makeField(shell, data));
}
