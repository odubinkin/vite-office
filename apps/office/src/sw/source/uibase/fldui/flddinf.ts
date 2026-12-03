/** @fileoverview Document information field page exchange and UNO property choices. */
import { Reference, UNO_QUERY_THROW } from "../../../../cppu/inc/com/sun/star/uno/Reference";
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { cppu_detail_getUnoType_Date } from "../../../../offapi/com/sun/star/util/Date";
import { cppu_detail_getUnoType_DateTime } from "../../../../offapi/com/sun/star/util/DateTime";
import { cppu_detail_getUnoType_Time } from "../../../../offapi/com/sun/star/util/Time";
import { Property } from "../../../../udkapi/com/sun/star/beans/Property";
import { XPropertySet } from "../../../../udkapi/com/sun/star/beans/XPropertySet";
import type { SwDoc } from "../../core/doc/doc";
import { SwDocInfoField, SwDocInfoSubType } from "../../core/fields/docufld";

/** Number-format categories available for document information fields. */
export type SwDocInfoFormatKind = "date" | "time" | "datetime";

/** Native parameters exchanged with the document information page. */
export type SwDocInfoFieldEditData = Readonly<{
  subtype: number;
  format: number;
  name: string;
  automaticLanguage?: boolean;
}>;

/** One custom document property and its available number format category. */
type CustomProperty = Readonly<{ name: string; formatKind?: SwDocInfoFormatKind }>;

/** Enumerates the original UNO property descriptions. @param document - Current field document. @returns Property names and formatting categories. */
export function GetDocInfoCustomProperties(document: SwDoc): CustomProperty[] {
  const properties = document.documentProperties;
  if (!properties.HasDocumentProperties() || properties.GetPendingXml() !== undefined) return [];
  const bag = properties.GetDocumentProperties().getUserDefinedProperties();
  try {
    const set = new Reference<XPropertySet>(bag, UNO_QUERY_THROW, XPropertySet.static_type);
    try {
      const info = set.operatorStar().getPropertySetInfo();
      try {
        const descriptors = info.operatorStar().getProperties();
        try {
          const result: CustomProperty[] = [];
          for (let index = 0; index < descriptors.getLength(); index++) {
            const { Name, Type } = Property.unacquired(
              descriptors.operatorIndex(index) as { get(offset: number): unknown },
            );
            const formatKind = Type.equals(cppu_detail_getUnoType_Date())
              ? "date"
              : Type.equals(cppu_detail_getUnoType_DateTime())
                ? "datetime"
                : Type.equals(cppu_detail_getUnoType_Time())
                  ? "time"
                  : undefined;
            result.push({ name: text(Name), ...(formatKind && { formatKind }) });
          }
          return result;
        } finally {
          descriptors.dispose();
        }
      } finally {
        info.dispose();
      }
    } finally {
      set.dispose();
    }
  } finally {
    bag.dispose();
  }
}

/** Reads the initial values shown by the original field page. @param field - Attached value. @returns Page parameters. */
export function GetDocInfoFieldEditData(field: SwDocInfoField): SwDocInfoFieldEditData {
  return {
    subtype: field.GetSubType(),
    format: field.GetFormat(),
    name: field.GetName(),
    automaticLanguage: field.IsAutomaticLanguage(),
  };
}

/** Applies the original page's change test to a detached copy. @param field - Attached field. @param edited - Submitted page parameters. @returns Replacement when the edit changes the original field. */
export function MakeDocInfoFieldEdit(
  field: SwDocInfoField,
  edited: SwDocInfoFieldEditData,
): SwDocInfoField | undefined {
  const original = GetDocInfoFieldEditData(field);
  const { subtype, format } = edited;
  const name = subtype === SwDocInfoSubType.Custom ? edited.name : original.name;
  if (
    (original.subtype & ~SwDocInfoSubType.SubSoftFixed) === subtype &&
    original.format === format &&
    original.name === name
  )
    return undefined;
  const result = field.Copy();
  if (subtype === SwDocInfoSubType.Custom) result.SetName(name);
  result.SetSubType(subtype);
  result.SetFormat(format);
  result.SetAutomaticLanguage(edited.automaticLanguage ?? field.IsAutomaticLanguage());
  return result;
}
