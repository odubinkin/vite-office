/** @fileoverview Custom property drafts for the native Sfx document information notebook. */
import { Any } from "../../../cppu/inc/com/sun/star/uno/Any";
import { Reference, UNO_QUERY_THROW } from "../../../cppu/inc/com/sun/star/uno/Reference";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { OUString } from "../../../sal/inc/rtl/ustring";
import type { rtl_uStringSlot } from "../../../sal/inc/rtl/ustring.h";
import { REMOVABLE } from "../../../udkapi/com/sun/star/beans/PropertyAttribute";
import { XPropertySet } from "../../../udkapi/com/sun/star/beans/XPropertySet";
import { parseUserDefinedProperty } from "../doc/SfxDocumentMetaData.dom";
import { disposeAttrVector, propsToStrings } from "../doc/SfxDocumentMetaData.values";
import type { SfxDocumentMetaData } from "../doc/SfxDocumentMetaData";

/** Original Custom Properties types, using the metadata owner's lexical forms. */
export const customPropertyTypes = [
  ["string", "Text"],
  ["datetime", "DateTime"],
  ["date", "Date"],
  ["time", "Duration"],
  ["float", "Number"],
  ["boolean", "Yes or no"],
] as const;

/** Original name suggestions from sfx2/inc/dinfdlg.hrc. */
export const customPropertyNames = [
  "Checked by",
  "Client",
  "Date completed",
  "Department",
  "Destinations",
  "Disposition",
  "Division",
  "Document number",
  "Editor",
  "Email",
  "Forward to",
  "Group",
  "Info",
  "Language",
  "Mailstop",
  "Matter",
  "Office",
  "Owner",
  "Project",
  "Publisher",
  "Purpose",
  "Received from",
  "Recorded by",
  "Recorded date",
  "Reference",
  "Source",
  "Status",
  "Telephone number",
  "Typist",
  "URL",
] as const;

const byName = new Intl.Collator(undefined, { numeric: true });
/** ODF type spelling for the corresponding editable property. */
type PropertyKind = (typeof customPropertyTypes)[number][0];

/** Editable notebook row. The ID remains stable across renames. */
export interface CustomPropertyDraft {
  readonly id: number;
  name: string;
  kind: PropertyKind;
  value: string;
}

/** Parses an editable custom property through the same converters as metadata import. @param row - Draft row. @param output - Native Any. @returns Whether valid. */
function parse(row: CustomPropertyDraft, output: Any): boolean {
  const kind = unicode(row.kind === "datetime" ? "date" : row.kind),
    value = unicode(row.value);
  try {
    if (
      (row.kind === "date" && row.value.includes("T")) ||
      (row.kind === "datetime" && !row.value.includes("T"))
    )
      return false;
    return parseUserDefinedProperty(output, kind, value);
  } finally {
    kind.dispose();
    value.dispose();
  }
}

/** Tracks the edited rows and preserves native values and attributes on untouched properties. */
export class SfxCustomPropertiesPage {
  readonly rows: CustomPropertyDraft[] = [];
  private readonly original: CustomPropertyDraft[];
  private nextId = 0;

  /** Reads removable custom properties using the owned UNO property set. @param properties - Active metadata. @returns Page draft. */
  constructor(private readonly properties: SfxDocumentMetaData) {
    const container = properties.getUserDefinedProperties();
    const set = new Reference<XPropertySet>(container, UNO_QUERY_THROW, XPropertySet.static_type);
    try {
      const [values, attributes] = propsToStrings(set),
        info = set.operatorStar().getPropertySetInfo();
      try {
        for (const [index, attrs] of attributes.entries()) {
          const nativeName = attrs[0]?.[1];
          if (!nativeName) continue;
          const property = info.operatorStar().getPropertyByName(nativeName);
          try {
            if (!(property.Attributes & REMOVABLE)) continue;
            const value = text(
              OUString.unacquired(values.operatorIndex(index) as unknown as rtl_uStringSlot),
            );
            const kind = (attrs[1] ? text(attrs[1][1]) : "string") as PropertyKind;
            this.rows.push({
              id: this.nextId++,
              name: text(nativeName),
              kind: kind === "date" && value.includes("T") ? "datetime" : kind,
              value,
            });
          } finally {
            property.dispose();
          }
        }
      } finally {
        info.dispose();
        values.dispose();
        disposeAttrVector(attributes);
      }
    } finally {
      set.dispose();
      container.dispose();
    }
    this.rows.sort(
      /** Matches the source natural ordering with the host's locale. @param first - Left row. @param second - Right row. @returns Sort order. */
      (first, second) => byName.compare(first.name, second.name),
    );
    this.original = this.rows.map(
      /** Saves the original rows for change detection. @param row - Imported row. @returns Original row. */
      (row) => ({ ...row }),
    );
  }

  /** Adds the original default text row. @returns Nothing. */
  Add(): void {
    this.rows.push({ id: this.nextId++, name: "", kind: "string", value: "" });
  }

  /** Updates the named row, preserving its stable identity. @param index - Row position. @param fields - Changed fields. @returns Nothing. */
  Update(
    index: number,
    fields: Partial<Pick<CustomPropertyDraft, "name" | "kind" | "value">>,
  ): void {
    const row = this.rows[index];
    if (row) this.rows[index] = { ...row, ...fields };
  }

  /** Removes a removable draft row. @param index - Row position. @returns Nothing. */
  Remove(index: number): void {
    this.rows.splice(index, 1);
  }

  /** Checks property names and typed values before any mutations. @returns Error or empty text. */
  Validate(): string {
    const names = new Set<string>();
    const container = this.properties.getUserDefinedProperties();
    const set = new Reference<XPropertySet>(container, UNO_QUERY_THROW, XPropertySet.static_type);
    const info = set.operatorStar().getPropertySetInfo();
    try {
      for (const row of this.rows) {
        if (!row.name) continue;
        const name = unicode(row.name);
        try {
          if (
            names.has(row.name) ||
            (info.operatorStar().hasPropertyByName(name) &&
              !this.original.some(
                /** Checks that the existing property is represented in the draft. @param old - Original row. @returns Same name. */
                (old) => old.name === row.name,
              ))
          )
            return `Property name already exists: ${row.name}`;
        } finally {
          name.dispose();
        }
        names.add(row.name);
        const value = new Any();
        try {
          if (!parse(row, value)) return `Invalid value for ${row.name}.`;
        } finally {
          value.dispose();
        }
      }
      return "";
    } finally {
      info.dispose();
      set.dispose();
      container.dispose();
    }
  }

  /** Applies changed and deleted rows without rewriting untouched imported types. @returns Whether the metadata changed. */
  Apply(): boolean {
    const remaining = new Map(
      this.rows.map(
        /** Indexes current rows by stable identity. @param row - Current row. @returns Key and row. */
        (row) => [row.id, row],
      ),
    );
    const container = this.properties.getUserDefinedProperties();
    let changed = false;
    try {
      for (const old of this.original) {
        const current = remaining.get(old.id);
        if (
          current &&
          current.name === old.name &&
          current.kind === old.kind &&
          current.value === old.value
        ) {
          remaining.delete(old.id);
          continue;
        }
        const name = unicode(old.name);
        try {
          container.operatorStar().removeProperty(name);
          changed = true;
        } finally {
          name.dispose();
        }
      }
      for (const row of remaining.values()) {
        if (!row.name) continue;
        const name = unicode(row.name),
          value = new Any();
        try {
          if (!parse(row, value)) throw new Error("Invalid custom property value.");
          container.operatorStar().addProperty(name, REMOVABLE, value);
          changed = true;
        } finally {
          value.dispose();
          name.dispose();
        }
      }
      return changed;
    } finally {
      container.dispose();
    }
  }
}
