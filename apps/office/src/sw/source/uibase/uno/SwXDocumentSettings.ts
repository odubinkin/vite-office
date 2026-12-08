/** @fileoverview Native Writer document setting properties consumed by RTF and browser ODF reopen. */
import { Any } from "../../../../cppu/inc/com/sun/star/uno/Any";
import { TypeClass } from "../../../../udkapi/com/sun/star/uno/TypeClass";
import type { OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import { PropertyValue } from "../../../../udkapi/com/sun/star/beans/PropertyValue";
import { PropertyState } from "../../../../udkapi/com/sun/star/beans/PropertyState";
import type { DocumentSettingId } from "../../core/doc/DocumentSettingManager";
import type { SwDoc } from "../../core/doc/doc";
import { scalar, text, unicode, unknown } from "../../core/unocore/unocrsrhelper";

const imagePreferredDPI = "ImagePreferredDPI";

const documentSettings = new Map<string, DocumentSettingId>([
  ["ApplyParagraphMarkFormatToNumbering", "APPLY_PARAGRAPH_MARK_FORMAT_TO_NUMBERING"],
  ["IgnoreTabsAndBlanksForLineCalculation", "IGNORE_TABS_AND_BLANKS_FOR_LINE_CALCULATION"],
  ["MsWordCompGridMetrics", "MS_WORD_COMP_GRID_METRICS"],
  ["TabsRelativeToIndent", "TABS_RELATIVE_TO_INDENT"],
  ["TabAtLeftIndentForParagraphsInList", "TAB_AT_LEFT_INDENT_FOR_PARA_IN_LIST"],
  ["AddExternalLeading", "ADD_EXT_LEADING"],
  ["DoNotJustifyLinesWithManualBreak", "DO_NOT_JUSTIFY_LINES_WITH_MANUAL_BREAK"],
  ["AddParaTableSpacing", "PARA_SPACE_MAX"],
  ["GutterAtTop", "GUTTER_AT_TOP"],
  ["TableRowKeep", "TABLE_ROW_KEEP"],
]);

/** Represented SwXDocumentSettings property owner backed by the actual document manager. */
export class SwXDocumentSettings {
  /** Borrows the existing document settings manager. @param document - Canonical document. @returns Settings owner. */
  constructor(private readonly document: SwDoc) {}

  /** Writes one original Writer document property. @param name - Native property name. @param value - Borrowed Any. @returns Nothing. */
  setPropertyValue(name: OUStringConstReference, value: Any): void {
    const property = text(name);
    if (property === imagePreferredDPI) {
      const dpi: [number] = [0];
      if (value.extract(dpi, "sal_uInt32"))
        this.document.GetDocumentSettingManager().setImagePreferredDPI(dpi[0]);
      return;
    }
    const id = documentSettings.get(property);
    if (id === undefined) unknown(property);
    this.document.GetDocumentSettingManager().set(id, scalar(value, "bool") as boolean);
  }

  /** Supplies the original represented configuration property vector. @returns Owned properties. */
  getConfigurationSettings(): PropertyValue[] {
    const settings = this.document.GetDocumentSettingManager();
    const result: PropertyValue[] = [];
    for (const key of [...documentSettings.keys(), imagePreferredDPI]) {
      const name = unicode(key);
      const id = documentSettings.get(key);
      const value =
        id === undefined
          ? new Any([settings.getImagePreferredDPI()], "sal_Int32")
          : new Any(settings.get(id));
      try {
        result.push(new PropertyValue(name, 0, value, PropertyState.DIRECT_VALUE));
      } finally {
        name.dispose();
        value.dispose();
      }
    }
    return result;
  }

  /** Applies supported typed configuration properties in input order. @param properties - Borrowed original vector. @returns Nothing. */
  setConfigurationSettings(properties: readonly PropertyValue[]): void {
    for (const property of properties) {
      const name = text(property.Name);
      if (
        name === imagePreferredDPI ||
        (property.Value.getValueTypeClass() === TypeClass.BOOLEAN && documentSettings.has(name))
      )
        this.setPropertyValue(property.Name, property.Value);
    }
  }
}
