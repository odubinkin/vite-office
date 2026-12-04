/** @fileoverview DomainMapper_Impl redline parameters and XRedline operations for represented text changes. */
import { Any } from "../../../../cppu/inc/com/sun/star/uno/Any";
import { getNamespacedToken } from "../../../../oox/source/token/namespacemap";
import { cppu_detail_getUnoType_DateTime } from "../../../../offapi/com/sun/star/util/DateTime";
import { PropertyState } from "../../../../udkapi/com/sun/star/beans/PropertyState";
import { PropertyValue } from "../../../../udkapi/com/sun/star/beans/PropertyValue";
import { SwPaM } from "../../core/crsr/pam";
import { SwXTextRange } from "../../core/unocore/unoobj2";
import type { SwXText } from "../../core/unocore/unotext";
import {
  resolveReturnedReference,
  type Id,
  type Properties,
  type Sprm,
  type Value,
} from "../inc/dmapper/resourcemodel";
import { NS_ooxml as N } from "../inc/ooxml/resourceids";
import { ConvertDateStringToDateTime } from "./ConversionHelper";
import { getPropertyName, PropertyIds as P } from "./PropertyIds";
import { RedlineParams } from "./PropertyMap";

const insertToken = getNamespacedToken("doc:ins");
const deleteToken = getNamespacedToken("doc:del");

/** Owns the native active run stack and pending paragraph marker for the current text stream. */
export class DomainMapperRedlines implements Properties {
  private readonly m_aRedlines: RedlineParams[] = [];
  private m_pParaMarkerRedline: RedlineParams | undefined;
  private m_currentRedline: RedlineParams | undefined;

  /** Handles the original start, paragraph marker, and end redline modifiers. @param modifier - Source SPRM. @returns Whether the modifier belongs to this owner. */
  sprm(modifier: Sprm): boolean {
    const id = modifier.getId();
    if (id === N.LN_endtrackchange) {
      const previous = this.m_aRedlines.pop();
      if (!previous) throw new Error("OOXML endtrackchange has no starting redline");
      previous.dispose();
      return true;
    }
    if (id !== N.LN_trackchange && id !== N.LN_paratrackchange) return false;
    const current = new RedlineParams();
    this.m_currentRedline = current;
    try {
      resolveReturnedReference(modifier.getProps(), this);
      if (current.m_nToken !== insertToken && current.m_nToken !== deleteToken)
        throw new Error(`Unsupported OOXML text redline token: ${current.m_nToken}`);
    } catch (error) {
      current.dispose();
      throw error;
    } finally {
      this.m_currentRedline = undefined;
    }
    if (id === N.LN_paratrackchange) {
      this.m_pParaMarkerRedline?.dispose();
      this.m_pParaMarkerRedline = current;
    } else this.m_aRedlines.push(current);
    return true;
  }

  /** Stores author, date and original fast token on the change currently being read. @param id - Native attribute. @param value - Native value. @returns Nothing. */
  attribute(id: Id, value: Value): void {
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
      for (const data of this.m_aRedlines) this.CreateRedline(range, data);
    } finally {
      range.dispose();
    }
  }

  /** Applies the pending paragraph-mark change to the separator just appended by Writer. @param paragraph - Completed paragraph range. @param text - Active text owner. @returns Nothing. */
  CheckParaMarkerRedline(paragraph: SwXTextRange, text: SwXText): void {
    const data = this.m_pParaMarkerRedline;
    if (!data) return;
    this.m_pParaMarkerRedline = undefined;
    const end = text.getEnd();
    const cursor = new SwPaM(end.GetPaM().Start(), paragraph.GetPaM().End());
    const range = new SwXTextRange(cursor, text, false);
    try {
      if (cursor.Start().compare(cursor.End()) !== 0) this.CreateRedline(range, data);
    } finally {
      range.dispose();
      cursor.Dispose();
      end.dispose();
      data.dispose();
    }
  }

  /** Calls XRedline with the original type and metadata properties. @param range - Live Writer range. @param data - Parsed native parameters. @returns Nothing. */
  private CreateRedline(range: SwXTextRange, data: RedlineParams): void {
    const type = data.m_nToken === insertToken ? "Insert" : "Delete";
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
    this.m_pParaMarkerRedline?.dispose();
    this.m_pParaMarkerRedline = undefined;
    for (const data of this.m_aRedlines.splice(0)) data.dispose();
  }
}
