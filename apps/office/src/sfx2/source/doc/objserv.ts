/** @fileoverview SID_DOCINFO argument handling from pinned sfx2/source/doc/objserv.cxx. */
import { SequenceAsHashMap } from "../../../comphelper/source/misc/sequenceashashmap";
import type { Any } from "../../../cppu/inc/com/sun/star/uno/Any";
import { Reference, UNO_QUERY_THROW } from "../../../cppu/inc/com/sun/star/uno/Reference";
import { Sequence } from "../../../cppu/inc/com/sun/star/uno/Sequence";
import { OUString } from "../../../sal/inc/rtl/ustring";
import { unicode, text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { Property } from "../../../udkapi/com/sun/star/beans/Property";
import { REMOVABLE } from "../../../udkapi/com/sun/star/beans/PropertyAttribute";
import {
  PropertyValue,
  cppu_detail_getUnoType_PropertyValue,
} from "../../../udkapi/com/sun/star/beans/PropertyValue";
import { XPropertySet } from "../../../udkapi/com/sun/star/beans/XPropertySet";
import type { SfxDocumentMetaData } from "./SfxDocumentMetaData";

/** Numeric SID_DOCINFO from sfx2/sfxsids.hrc. */
export const SID_DOCINFO = 5535;
/** SDI UpdatedProperties argument WhichId. */
export const FN_PARAM_1 = 21160;
/** SDI FileSize argument WhichId. */
export const FN_PARAM_2 = 21161;
const PropertyValues = Sequence.specialize<PropertyValue>(cppu_detail_getUnoType_PropertyValue, 48);

/** Applies the native prefix-scoped custom properties update. @param properties - Active metadata. @param updated - Actual UNO Any containing a PropertyValue sequence. @returns Whether an existing or new property was affected. */
export function SetDocProperties(properties: SfxDocumentMetaData, updated: Any): boolean {
  const args = new PropertyValues(),
    values = new PropertyValues(),
    prefix = new OUString();
  try {
    if (!updated.extract(args.getAddress(), ["Sequence", cppu_detail_getUnoType_PropertyValue]))
      return false;
    const map = new SequenceAsHashMap(args, "PropertyValue");
    const prefixKey = unicode("NamePrefix"),
      valuesKey = unicode("UserDefinedProperties");
    try {
      map.find(prefixKey)?.[1].extract(prefix, "OUString");
      map
        .find(valuesKey)?.[1]
        .extract(values.getAddress(), ["Sequence", cppu_detail_getUnoType_PropertyValue]);
    } finally {
      map.dispose();
      prefixKey.dispose();
      valuesKey.dispose();
    }
    const container = properties.getUserDefinedProperties();
    let changed = false;
    try {
      if (!prefix.isEmpty()) {
        const set = new Reference<XPropertySet>(
          container,
          UNO_QUERY_THROW,
          XPropertySet.static_type,
        );
        try {
          const info = set.operatorStar().getPropertySetInfo();
          try {
            const entries = info.operatorStar().getProperties();
            try {
              const spelling = text(prefix);
              for (let index = 0; index < entries.getLength(); index++) {
                const entry = Property.unacquired(
                  entries.operatorIndex(index) as { get(offset: number): unknown },
                );
                if (entry.Attributes & REMOVABLE && text(entry.Name).startsWith(spelling)) {
                  container.operatorStar().removeProperty(entry.Name);
                  changed = true;
                }
              }
            } finally {
              entries.dispose();
            }
          } finally {
            info.dispose();
          }
        } finally {
          set.dispose();
        }
      }
      for (let index = 0; index < values.getLength(); index++) {
        const entry = PropertyValue.unacquired(
          values.operatorIndex(index) as { get(offset: number): unknown },
        );
        container.operatorStar().addProperty(entry.Name, REMOVABLE, entry.Value as Any);
        changed = true;
      }
      return changed;
    } finally {
      container.dispose();
    }
  } finally {
    args.dispose();
    prefix.dispose();
    values.dispose();
  }
}
