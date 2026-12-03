/** @fileoverview Document information fields from Writer's docufld.cxx. */
import type { SwDoc } from "../doc/doc";
import { DateTime } from "../../../../tools/source/datetime/datetime";
import { Date as ToolsDate } from "../../../../tools/source/datetime/tdate";
import { Time } from "../../../../tools/source/datetime/ttime";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { LANGUAGE_SYSTEM } from "../../../../i18nlangtag/inc/lang";
import { convertLanguageToLocale } from "../../../../i18nlangtag/source/isolang/mslangid";
import { LocaleDataWrapper } from "../../../../unotools/source/i18n/localedatawrapper";
import { getProcessComponentContext } from "../../../../comphelper/inc/processfactory";
import { Exception } from "../../../../cppu/inc/com/sun/star/uno/Exception";
import { Reference, UNO_QUERY_THROW } from "../../../../cppu/inc/com/sun/star/uno/Reference";
import type { Any } from "../../../../cppu/inc/com/sun/star/uno/Any";
import { XPropertySet } from "../../../../udkapi/com/sun/star/beans/XPropertySet";
import { Converter } from "../../../../udkapi/com/sun/star/script/Converter";
import { TypeClass } from "../../../../udkapi/com/sun/star/uno/TypeClass";
import type { XComponentContext } from "../../../../udkapi/com/sun/star/uno/XComponentContext";
import {
  Date as UnoDate,
  cppu_detail_getUnoType_Date,
} from "../../../../offapi/com/sun/star/util/Date";
import {
  DateTime as UnoDateTime,
  cppu_detail_getUnoType_DateTime,
} from "../../../../offapi/com/sun/star/util/DateTime";
import {
  Duration,
  cppu_detail_getUnoType_Duration,
} from "../../../../offapi/com/sun/star/util/Duration";
import { OUString } from "../../../../sal/inc/rtl/ustring";
import type { rtl_uStringSlot } from "../../../../sal/inc/rtl/ustring.h";
import type { SwField } from "../../../inc/fldbas";
import { STR_DURATION_FORMAT } from "../../../inc/strings";
import { SwDateTimeField } from "./flddat";
import { SwValueFieldType } from "./fldbas";

/** Original document information subtype and flag values. */
export enum SwDocInfoSubType {
  Title = 0,
  Subject = 1,
  Keys = 2,
  Comment = 3,
  Create = 4,
  Change = 5,
  Print = 6,
  DocNo = 7,
  Edit = 8,
  Custom = 9,
  LowerMask = 0x00ff,
  SubMask = 0x0f00,
  SubAuthor = 0x0100,
  SubTime = 0x0200,
  SubDate = 0x0300,
  SubFixed = 0x1000,
  SubSoftFixed = 0x2000,
}

/** Native DocInfo subtypes admitted from the represented UNO services. */
export const docInfoServiceSubTypes = {
  "DocInfo.Title": SwDocInfoSubType.Title,
  "DocInfo.Subject": SwDocInfoSubType.Subject,
  "DocInfo.KeyWords": SwDocInfoSubType.Keys,
  "DocInfo.Description": SwDocInfoSubType.Comment,
  "DocInfo.CreateAuthor": SwDocInfoSubType.Create | SwDocInfoSubType.SubAuthor,
  "DocInfo.ChangeAuthor": SwDocInfoSubType.Change | SwDocInfoSubType.SubAuthor,
  "DocInfo.PrintAuthor": SwDocInfoSubType.Print | SwDocInfoSubType.SubAuthor,
  "DocInfo.Revision": SwDocInfoSubType.DocNo,
  "DocInfo.CreateDateTime": SwDocInfoSubType.Create | SwDocInfoSubType.SubDate,
  "DocInfo.ChangeDateTime": SwDocInfoSubType.Change | SwDocInfoSubType.SubDate,
  "DocInfo.PrintDateTime": SwDocInfoSubType.Print | SwDocInfoSubType.SubDate,
  "DocInfo.EditTime": SwDocInfoSubType.Edit | SwDocInfoSubType.SubTime,
  "DocInfo.Custom": SwDocInfoSubType.Custom,
} as const;

/** Converts an owned string from the native document properties service. @param value - Owned result. @returns Text. */
function readDocInfoString(value: OUString): string {
  try {
    return text(value);
  } finally {
    value.dispose();
  }
}

/** Converts the custom property through Writer's original UNO service. @param value - Borrowed value. @returns Presentation text. */
function convertCustomProperty(value: Any): string {
  const converter = Converter.create(getProcessComponentContext() as Reference<XComponentContext>);
  try {
    const converted = converter.operatorStar().convertToSimpleType(value, TypeClass.STRING);
    const string = new OUString();
    try {
      converted.extract(string, "OUString");
      return text(string);
    } finally {
      string.dispose();
      converted.dispose();
    }
  } finally {
    converter.dispose();
  }
}

/** System field type that expands metadata through its actual document owner. */
export class SwDocInfoFieldType extends SwValueFieldType {
  /** Expands the original property identified by the subtype. @param subtype - Native subtype and flags. @param format - Document number format. @param language - Field language. @param name - Custom property name. @returns Property presentation. */
  public Expand(subtype: number, format = 0, language = LANGUAGE_SYSTEM, name = ""): string {
    const properties = this.GetDoc().documentProperties.GetDocumentProperties();
    switch (subtype & SwDocInfoSubType.LowerMask) {
      case SwDocInfoSubType.Title:
        return readDocInfoString(properties.getTitle());
      case SwDocInfoSubType.Subject:
        return readDocInfoString(properties.getSubject());
      case SwDocInfoSubType.Comment:
        return readDocInfoString(properties.getDescription());
      case SwDocInfoSubType.DocNo:
        return String(properties.getEditingCycles());
      case SwDocInfoSubType.Edit: {
        const duration = properties.getEditingDuration();
        if (format) return this.ExpandValue(duration / Number(Time.secondPerDay), format, language);
        const seconds = duration % 60;
        return this.FormatClock(
          new Time(Math.trunc(duration / 3600), Math.trunc((duration % 3600) / 60), seconds),
          false,
          seconds > 0,
          language,
        );
      }
      case SwDocInfoSubType.Custom:
        return this.ReadCustomProperty(name, convertCustomProperty) ?? "";
      case SwDocInfoSubType.Keys: {
        const keywords = properties.getKeywords();
        try {
          const values: string[] = [];
          for (let index = 0; index < keywords.getLength(); index++) {
            const value = OUString.unacquired(
              keywords.operatorIndex(index) as unknown as rtl_uStringSlot,
            );
            values.push(text(value));
          }
          return values.join(", ");
        } finally {
          keywords.dispose();
        }
      }
      case SwDocInfoSubType.Create:
        return this.ExpandStamp(
          subtype,
          new DateTime(properties.getCreationDate()),
          format,
          language,
          /** Reads the author stored in document properties. @returns Author text. */ () =>
            properties.getAuthor(),
        );
      case SwDocInfoSubType.Change:
        return this.ExpandStamp(
          subtype,
          new DateTime(properties.getModificationDate()),
          format,
          language,
          /** Reads the last editor stored in document properties. @returns Last editor text. */ () =>
            properties.getModifiedBy(),
        );
      case SwDocInfoSubType.Print:
        return this.ExpandStamp(
          subtype,
          new DateTime(properties.getPrintDate()),
          format,
          language,
          /** Reads the last print operator stored in document properties. @returns Print operator text. */ () =>
            properties.getPrintedBy(),
        );
      default:
        return "";
    }
  }

  /** Updates a live field from its typed property. @param name - Custom property name. @param format - Document format. @param language - Field language. @returns Updated presentation when a value is available. */
  public ExpandCustom(
    name: string,
    format: number,
    language = LANGUAGE_SYSTEM,
  ): string | undefined {
    return this.ReadCustomProperty(
      name,
      /** Expands a UNO date or time from the custom document property. @param value - UNO property value. @returns Formatted field text. */ (
        value,
      ) => {
        const date = new UnoDate();
        if (value.extract(date, cppu_detail_getUnoType_Date))
          return this.ExpandValue(this.DateToDays(date), format, language);
        const stamp = new UnoDateTime();
        if (value.extract(stamp, cppu_detail_getUnoType_DateTime))
          return this.ExpandValue(
            this.DateToDays(stamp) + new Time(stamp).GetTimeInDays(),
            format,
            language,
          );
        const duration = new Duration();
        if (value.extract(duration, cppu_detail_getUnoType_Duration)) {
          const components = [
            duration.Years,
            duration.Months,
            duration.Days,
            duration.Hours,
            duration.Minutes,
            duration.Seconds,
          ];
          return (
            (duration.Negative ? "-" : "+") +
            STR_DURATION_FORMAT.replace(
              /%([1-6])/gu,
              /** Substitutes an indexed date component into the field pattern. @param _ - Matched placeholder. @param index - One-based component index. @returns Formatted component text. */ (
                _,
                index: string,
              ) => String(components[Number(index) - 1]),
            )
          );
        }
        return convertCustomProperty(value);
      },
    );
  }

  /** Resolves the actual UNO document property, retaining the caller's cache on a missing or unavailable value. @param name - Authored field name. @param present - Property conversion. @returns Presentation, if available. */
  private ReadCustomProperty(name: string, present: (value: Any) => string): string | undefined {
    const key = unicode(name);
    try {
      const bag = this.GetDoc()
        .documentProperties.GetDocumentProperties()
        .getUserDefinedProperties();
      try {
        const set = new Reference<XPropertySet>(bag, UNO_QUERY_THROW, XPropertySet.static_type);
        try {
          const info = set.operatorStar().getPropertySetInfo();
          try {
            if (!info.operatorStar().hasPropertyByName(key)) return undefined;
          } finally {
            info.dispose();
          }
          const value = set.operatorStar().getPropertyValue(key);
          try {
            return value.hasValue() ? present(value) : undefined;
          } finally {
            value.dispose();
          }
        } finally {
          set.dispose();
        }
      } finally {
        bag.dispose();
      }
    } catch (error) {
      if (!(error instanceof Exception)) throw error;
      return undefined;
    } finally {
      key.dispose();
    }
  }

  /** Returns the native day count relative to the document formatter's null date. @param value - UNO calendar fields. @returns Serial day. */
  private DateToDays(value: UnoDate | UnoDateTime): number {
    return (
      new ToolsDate(value.Day, value.Month, value.Year).GetAsNormalizedDays() -
      this.GetDoc().GetNumberFormatter().GetNullDate().GetAsNormalizedDays()
    );
  }

  /** Expands a valid timestamp or its author according to the original subtype. @param subtype - Native flags. @param stamp - Calendar value. @param format - Number format. @param language - Field language. @param author - Owned author property. @returns Field text. */
  private ExpandStamp(
    subtype: number,
    stamp: DateTime,
    format: number,
    language: number,
    author: () => OUString,
  ): string {
    if (!stamp.IsValidAndGregorian()) return "";
    const display = subtype & SwDocInfoSubType.SubMask;
    if (display === SwDocInfoSubType.SubAuthor) return readDocInfoString(author());
    if (!display) return "";
    if (format)
      return this.ExpandValue(SwDateTimeField.GetDateTime(this.GetDoc(), stamp), format, language);
    return this.FormatClock(stamp, display === SwDocInfoSubType.SubDate, false, language);
  }

  /** Formats a date or a clock with the original locale owner. @param time - Native calendar or clock. @param date - Whether to show the date. @param seconds - Whether to include clock seconds. @param language - Field language. @returns Date or time presentation. */
  private FormatClock(
    time: DateTime | Time,
    date: boolean,
    seconds: boolean,
    language: number,
  ): string {
    const locale = convertLanguageToLocale(language, false);
    try {
      const data = new LocaleDataWrapper(locale);
      try {
        return readDocInfoString(
          date && time instanceof DateTime ? data.getDate(time) : data.getTime(time, seconds),
        );
      } finally {
        data.dispose();
      }
    } finally {
      locale.dispose();
    }
  }
}

/** Native text document-information field and its expansion state. */
export class SwDocInfoField implements SwField<SwDocInfoField> {
  private content: string;
  private automaticLanguage = true;

  /** Initializes the original expansion from document properties. @param type - System field type. @param subtype - Native subtype and flags. @param content - Stored presentation. @param format - Document number-format key. @param name - Custom property name. @returns The initialized SwDocInfoField instance. */
  public constructor(
    private readonly type: SwDocInfoFieldType,
    private subtype: number,
    content?: string,
    private format = 0,
    private name = "",
  ) {
    this.content = content ?? type.Expand(subtype, format, LANGUAGE_SYSTEM, name);
  }

  /** Borrows the original system field type. @returns Field type. */
  public GetTyp(): SwDocInfoFieldType {
    return this.type;
  }

  /** Reads the original subtype including its fixed flag. @returns Native subtype and flags. */
  public GetSubType(): number {
    return this.subtype;
  }

  /** Reads whether the native field retains its authored presentation. @returns Fixed flag. */
  public IsFixed(): boolean {
    return Boolean(this.subtype & (SwDocInfoSubType.SubFixed | SwDocInfoSubType.SubSoftFixed));
  }

  /** Applies the native subtype flags to the current field. @param subtype - Current mode, including transient flags. @returns Nothing. */
  public SetSubType(subtype: number): void {
    this.subtype = subtype;
  }

  /** Reads the original number-format key. @returns Document format. */
  public GetFormat(): number {
    return this.format;
  }

  /** Updates the format inherited from the native value field. @param format - Document format. @returns Nothing. */
  public SetFormat(format: number): void {
    this.format = format;
  }

  /** Resolves the native document-information subtype or custom property name. @returns Field code. */
  public GetFieldName(): string {
    const kind = this.subtype & SwDocInfoSubType.LowerMask;
    const subtypes = [
      "Title",
      "Subject",
      "Keywords",
      "Comments",
      "Created",
      "Modified",
      "Last printed",
      "Revision number",
      "Total editing time",
    ];
    const name = kind === SwDocInfoSubType.Custom ? this.name : (subtypes[kind] ?? "");
    return `DocInformation:${name}${this.IsFixed() ? " (fixed)" : ""}`;
  }

  /** Returns the native custom property name. @returns Name. */
  public GetName(): string {
    return this.name;
  }

  /** Sets the custom property referred to by the field. @param name - Custom property name. @returns Nothing. */
  public SetName(name: string): void {
    this.name = name;
  }

  /** Reads whether the field follows automatic language selection. @returns Native flag. */
  public IsAutomaticLanguage(): boolean {
    return this.automaticLanguage;
  }

  /** Sets the native automatic language flag. @param automatic - Whether language follows the field context. @returns Nothing. */
  public SetAutomaticLanguage(automatic: boolean): void {
    this.automaticLanguage = automatic;
  }

  /** Updates the native stored presentation. @param content - Current presentation. @returns Nothing. */
  public SetExpansion(content: string): void {
    this.content = content;
  }

  /** Expands live metadata and retains the presentation of fixed fields. @returns Current text. */
  public Expand(): string {
    if (!this.IsFixed() && this.type.GetDoc().documentProperties.GetPendingXml() === undefined) {
      this.content =
        (this.subtype & SwDocInfoSubType.LowerMask) === SwDocInfoSubType.Custom
          ? (this.type.ExpandCustom(this.name, this.format) ?? this.content)
          : this.type.Expand(this.subtype, this.format);
    }
    return this.content;
  }

  /** Copies field and stored expansion. @returns Copy for the same owner. */
  public Copy(): SwDocInfoField {
    return this.CopyWithType(this.type, this.format);
  }

  /** Copies the field into its destination's original system field type. @param document - Destination model. @returns Detached copy. */
  public CopyToDocument(document: SwDoc): SwDocInfoField {
    if (document === this.type.GetDoc()) return this.Copy();
    return this.CopyWithType(
      document.getIDocumentFieldsAccess().GetDocInfoFieldType(),
      this.type.CopyFormatToDocument(this.format, document),
    );
  }

  /** Releases field-specific state. @returns Nothing. */
  public Dispose(): void {}

  /** Copies native state after choosing the destination type and format. @param type - Destination system type. @param format - Destination format. @returns Detached field. */
  private CopyWithType(type: SwDocInfoFieldType, format: number): SwDocInfoField {
    const result = new SwDocInfoField(type, this.subtype, this.content, format, this.name);
    result.SetAutomaticLanguage(this.automaticLanguage);
    return result;
  }
}
