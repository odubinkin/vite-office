/** @fileoverview DomainMapper_Impl redline parameters and XRedline operations for represented text changes. */
import { Any } from "../../../../cppu/inc/com/sun/star/uno/Any";
import { getNamespacedToken } from "../../../../oox/source/token/namespacemap";
import { cppu_detail_getUnoType_DateTime } from "../../../../offapi/com/sun/star/util/DateTime";
import { PropertyState } from "../../../../udkapi/com/sun/star/beans/PropertyState";
import { PropertyValue } from "../../../../udkapi/com/sun/star/beans/PropertyValue";
import { SwPaM } from "../../core/crsr/pam";
import { SwXTextRange } from "../../core/unocore/unoobj2";
import { NumberingPropertySequence } from "../../core/unocore/unosett-properties";
import type { SwXText } from "../../core/unocore/unotext";
import {
  resolveReturnedReference,
  type Id,
  type Sprm,
  type Value,
} from "../inc/dmapper/resourcemodel";
import { NS_ooxml as N } from "../inc/ooxml/resourceids";
import { ConvertDateStringToDateTime } from "./ConversionHelper";
import { getPropertyName, PropertyIds as P } from "./PropertyIds";
import { RedlineParams } from "./PropertyMap";
import type { DomainMapper } from "./DomainMapper";
import { ContextType } from "./DomainMapper_Impl";
import { cppu_detail_getUnoType_PropertyValue } from "../../../../udkapi/com/sun/star/beans/PropertyValue";

const insertToken = getNamespacedToken("doc:ins");
const deleteToken = getNamespacedToken("doc:del");
const formatToken = getNamespacedToken("doc:mod");
const paragraphFormatToken = getNamespacedToken("doc:ParagraphFormat");

/** Owns the native active run stack and pending paragraph marker for the current text stream. */
export class DomainMapperRedlines {
  private readonly m_aRedlines: RedlineParams[] = [];
  private m_pParaMarkerRedline: RedlineParams | undefined;
  private m_currentRedline: RedlineParams | undefined;
  private m_runFormatRedline: RedlineParams | undefined;
  private m_paragraphFormatRedline: RedlineParams | undefined;
  private m_previousRedline: RedlineParams | undefined;
  private paragraphHasText = false;

  /** Dispatches original tracked-content and run-format modifiers. @param mapper - Native mapper and context owner. @param modifier - Source SPRM. @returns Whether the modifier belongs to this owner. */
  HandleRedline(mapper: DomainMapper, modifier: Sprm): boolean {
    const id = modifier.getId();
    if ((id === N.LN_CT_RPrChange_rPr || id === N.LN_CT_PPrChange_pPr) && this.m_currentRedline) {
      const context =
        id === N.LN_CT_PPrChange_pPr
          ? ContextType.CONTEXT_PARAGRAPH
          : ContextType.CONTEXT_CHARACTER;
      const currentStyle = mapper.impl.GetCurrentParaStyleName();
      const previous = mapper.impl.PushProperties(context);
      try {
        resolveReturnedReference(modifier.getProps(), mapper);
        const values = previous.GetPropertyValues();
        const sequence = new NumberingPropertySequence(
          {
            /** Finds an original property at its logical byte address. @param offset - Native offset. @returns Borrowed property. */
            get: (offset) => values[offset / 48],
          },
          values.length,
        );
        try {
          this.m_currentRedline.m_aRevertProperties.assign(sequence);
        } finally {
          sequence.dispose();
        }
      } finally {
        mapper.impl.PopProperties(context);
        if (context === ContextType.CONTEXT_PARAGRAPH)
          mapper.impl.SetCurrentParaStyleName(currentStyle);
      }
      return true;
    }
    if (id === N.LN_endtrackchange) {
      const previous = this.m_aRedlines.pop();
      if (!previous) throw new Error("OOXML endtrackchange has no starting redline");
      previous.dispose();
      return true;
    }
    const formatting = id === N.LN_EG_RPrContent_rPrChange;
    const markerFormatting = id === N.LN_CT_ParaRPr_rPrChange;
    const paragraphFormatting = id === N.LN_CT_PPr_pPrChange;
    if (
      !formatting &&
      !markerFormatting &&
      !paragraphFormatting &&
      id !== N.LN_trackchange &&
      id !== N.LN_paratrackchange
    )
      return false;
    const current = new RedlineParams();
    if (formatting || markerFormatting) current.m_nToken = formatToken;
    if (paragraphFormatting) current.m_nToken = paragraphFormatToken;
    this.m_currentRedline = current;
    try {
      resolveReturnedReference(modifier.getProps(), {
        /** Collects the metadata of the current revision. @param id - Native attribute. @param value - Typed value. @returns Nothing. */
        attribute: (id, value) => this.attribute(id, value),
        /** Reads previous formatting through the normal mapper property routes. @param nested - Native revision property. @returns Nothing. */
        sprm: (nested) => mapper.sprm(nested),
      });
      if (
        !formatting &&
        !markerFormatting &&
        !paragraphFormatting &&
        current.m_nToken !== insertToken &&
        current.m_nToken !== deleteToken
      )
        throw new Error(`Unsupported OOXML text redline token: ${current.m_nToken}`);
    } catch (error) {
      current.dispose();
      throw error;
    } finally {
      this.m_currentRedline = undefined;
    }
    if (formatting) {
      this.EndCharacterGroup();
      this.m_runFormatRedline = current;
    } else if (markerFormatting) {
      this.m_previousRedline?.dispose();
      this.m_previousRedline = current;
    } else if (paragraphFormatting) {
      this.m_previousRedline?.dispose();
      this.m_previousRedline = undefined;
      this.m_paragraphFormatRedline?.dispose();
      this.m_paragraphFormatRedline = current;
    } else if (id === N.LN_paratrackchange) {
      this.m_pParaMarkerRedline?.dispose();
      this.m_pParaMarkerRedline = current;
    } else this.m_aRedlines.push(current);
    return true;
  }

  /** Ends the original character group and retains the last formatting change for an empty paragraph. @returns Nothing. */
  EndCharacterGroup(): void {
    const change = this.m_runFormatRedline;
    if (!change) return;
    if (this.paragraphHasText) change.dispose();
    else {
      this.m_previousRedline?.dispose();
      this.m_previousRedline = change;
    }
    this.m_runFormatRedline = undefined;
  }

  /** Stores author, date and original fast token on the change currently being read. @param id - Native attribute. @param value - Native value. @returns Nothing. */
  private attribute(id: Id, value: Value): void {
    const current = this.m_currentRedline;
    if (!current) return;
    if (id === N.LN_token) current.m_nToken = value.getInt();
    if (id !== N.LN_CT_TrackChange_author && id !== N.LN_CT_TrackChange_date) return;
    const string = value.getString();
    try {
      (id === N.LN_CT_TrackChange_author ? current.m_sAuthor : current.m_sDate).assign(string);
    } finally {
      string.dispose();
    }
  }

  /** Creates the original changes for a completed text portion and releases its temporary range. @param range - Owned range of inserted text. @returns Nothing. */
  CheckRedline(range: SwXTextRange): void {
    try {
      if (range.GetPaM().Start().compare(range.GetPaM().End()) === 0) return;
      if (
        this.m_paragraphFormatRedline &&
        (!this.paragraphHasText || (!this.m_runFormatRedline && this.m_aRedlines.length === 0))
      )
        this.CreateRedline(range, this.m_paragraphFormatRedline);
      this.paragraphHasText = true;
      for (const data of this.m_aRedlines) this.CreateRedline(range, data);
      if (this.m_runFormatRedline) this.CreateRedline(range, this.m_runFormatRedline);
    } finally {
      range.dispose();
    }
  }

  /** Applies the pending paragraph-mark change to the separator just appended by Writer. @param paragraph - Completed paragraph range. @param text - Active text owner. @returns Nothing. */
  CheckParaMarkerRedline(paragraph: SwXTextRange, text: SwXText): void {
    this.EndCharacterGroup();
    const paragraphFormat = this.m_paragraphFormatRedline;
    const previous = this.m_previousRedline;
    const emptyParagraph = !this.paragraphHasText;
    const emptyFormat = emptyParagraph ? (previous ?? paragraphFormat) : undefined;
    this.paragraphHasText = false;
    this.m_paragraphFormatRedline = undefined;
    this.m_previousRedline = undefined;
    const data = this.m_pParaMarkerRedline;
    this.m_pParaMarkerRedline = undefined;
    if (!data && !emptyFormat) {
      previous?.dispose();
      paragraphFormat?.dispose();
      return;
    }
    const end = text.getEnd();
    const cursor = new SwPaM(end.GetPaM().Start(), paragraph.GetPaM().End());
    const range = new SwXTextRange(cursor, text, false);
    try {
      if (cursor.Start().compare(cursor.End()) !== 0) {
        if (emptyFormat) this.CreateRedline(range, emptyFormat);
        if (data) this.CreateRedline(range, data);
      }
    } finally {
      range.dispose();
      cursor.Dispose();
      end.dispose();
      data?.dispose();
      previous?.dispose();
      paragraphFormat?.dispose();
    }
  }

  /** Calls XRedline with the original type and metadata properties. @param range - Live Writer range. @param data - Parsed native parameters. @returns Nothing. */
  private CreateRedline(range: SwXTextRange, data: RedlineParams): void {
    const type =
      data.m_nToken === formatToken
        ? "Format"
        : data.m_nToken === paragraphFormatToken
          ? "ParagraphFormat"
          : data.m_nToken === insertToken
            ? "Insert"
            : "Delete";
    const date = ConvertDateStringToDateTime(
      data.m_sDate.getStr().subarray(0, data.m_sDate.getLength()),
    );
    if (date.Year === 0 && date.Month === 0 && date.Day === 0) {
      date.Year = 1970;
      date.Month = 1;
      date.Day = 1;
    }
    const values = [
      [P.PROP_REDLINE_AUTHOR, new Any([data.m_sAuthor.pData], "OUString")],
      [P.PROP_REDLINE_DATE_TIME, new Any(date, cppu_detail_getUnoType_DateTime)],
      [
        P.PROP_REDLINE_REVERT_PROPERTIES,
        new Any(data.m_aRevertProperties.getAddress(), [
          "Sequence",
          cppu_detail_getUnoType_PropertyValue,
        ]),
      ],
    ] as const;
    const properties = values.map(
      /** Creates original native property values. @param value - Property ID and typed Any. @returns Owned property. */ ([
        id,
        value,
      ]) => new PropertyValue(getPropertyName(id), 0, value, PropertyState.DIRECT_VALUE),
    );
    try {
      range.makeRedline(type, properties);
    } finally {
      for (const property of properties) property.dispose();
      for (const [, value] of values) value.dispose();
    }
  }

  /** Discards unclosed source changes. @returns Nothing. */
  dispose(): void {
    this.EndCharacterGroup();
    this.m_previousRedline?.dispose();
    this.m_previousRedline = undefined;
    this.m_paragraphFormatRedline?.dispose();
    this.m_paragraphFormatRedline = undefined;
    this.m_pParaMarkerRedline?.dispose();
    this.m_pParaMarkerRedline = undefined;
    for (const data of this.m_aRedlines.splice(0)) data.dispose();
  }
}
