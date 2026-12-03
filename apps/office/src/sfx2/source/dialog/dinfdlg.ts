/** @fileoverview Native document information and description page drafts from sfx2/source/dialog/dinfdlg.cxx. */
import { Sequence } from "../../../cppu/inc/com/sun/star/uno/Sequence";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import type { rtl_uStringSlot } from "../../../sal/inc/rtl/ustring.h";
import { OUString } from "../../../sal/inc/rtl/ustring";
import { dateTimeToText } from "../doc/SfxDocumentMetaData.values";
import type { SfxDocumentMetaData } from "../doc/SfxDocumentMetaData";

const Names = Sequence.specialize<OUString>("OUString", 8);

/** Original DescriptionInfoPage field order and labels. */
export const descriptionFields = [
  ["Title", "Title"],
  ["Subject", "Subject"],
  ["Keywords", "Keywords"],
  ["Contributor", "Contributor"],
  ["Coverage", "Coverage"],
  ["Identifier", "Identifier"],
  ["Publisher", "Publisher"],
  ["Relation", "Relation"],
  ["Rights", "Rights"],
  ["Source", "Source"],
  ["Type", "Type"],
  ["Description", "Comments"],
] as const;
/** Description page property name. */
type DescriptionField = (typeof descriptionFields)[number][0];

const listFields = ["Keywords", "Contributor", "Publisher", "Relation"] as const;
/** Sequence-valued description property name. */
type ListField = (typeof listFields)[number];

/** Selects the original comma-separated metadata sequences. @param field - Description property. @returns Whether a sequence. */
function isList(field: DescriptionField): field is ListField {
  return listFields.some(
    /** Compares the original property names. @param name - Sequence name. @returns Whether equal. */
    (name) => name === field,
  );
}

/** Converts an owned native metadata string to display text. @param value - Owned value. @returns Display text. */
function read(value: OUString): string {
  try {
    return text(value);
  } finally {
    value.dispose();
  }
}

/** Draft for the General and Description pages. Writes occur only on acceptance. */
export class SfxDocumentInfoItem {
  readonly description = {} as Record<DescriptionField, string>;
  private readonly original = {} as Record<DescriptionField, string>;
  readonly general: ReadonlyArray<readonly [label: string, value: string]>;
  private resetUserData = false;

  /** Reads native metadata and available medium information. @param properties - Native metadata. @param medium - Visible identity and file details. @returns Document information draft. */
  constructor(
    private readonly properties: SfxDocumentMetaData,
    medium: ReadonlyArray<readonly [label: string, value: string]>,
  ) {
    for (const [field] of descriptionFields) {
      let value: string;
      if (isList(field)) {
        const sequence = properties[`get${field}`]();
        try {
          const parts: string[] = [];
          for (let index = 0; index < sequence.getLength(); index++) {
            parts.push(
              text(
                OUString.unacquired(sequence.operatorIndex(index) as unknown as rtl_uStringSlot),
              ),
            );
          }
          value = parts.join(", ");
        } finally {
          sequence.dispose();
        }
      } else value = read(properties[`get${field}`]());
      this.original[field] = this.description[field] = value;
    }
    this.general = [
      ...medium,
      [
        "Created",
        [read(dateTimeToText(properties.getCreationDate())), read(properties.getAuthor())]
          .filter(Boolean)
          .join(", "),
      ],
      [
        "Modified",
        [read(dateTimeToText(properties.getModificationDate())), read(properties.getModifiedBy())]
          .filter(Boolean)
          .join(", "),
      ],
      [
        "Last printed",
        [read(dateTimeToText(properties.getPrintDate())), read(properties.getPrintedBy())]
          .filter(Boolean)
          .join(", "),
      ],
      ["Total editing time", formatEditingTime(properties.getEditingDuration())],
      ["Revision number", String(properties.getEditingCycles())],
    ];
  }

  /** Reports whether the General page reset is staged. @returns Whether reset was requested. */
  IsUserDataReset(): boolean {
    return this.resetUserData;
  }

  /** Stages the General page reset. @returns Nothing. */
  ResetUserData(): void {
    this.resetUserData = true;
  }

  /** Updates one field in the Description page. @param field - Native property. @param value - Edited value. @returns Nothing. */
  SetDescription(field: DescriptionField, value: string): void {
    this.description[field] = value;
  }

  /** Applies edited description fields and the General page reset. @returns Whether metadata changed. */
  UpdateDocumentInfo(): boolean {
    let changed = this.resetUserData;
    if (this.resetUserData) {
      const author = new OUString();
      try {
        this.properties.resetUserData(author);
      } finally {
        author.dispose();
      }
    }
    for (const [field] of descriptionFields) {
      const value = this.description[field];
      if (value === this.original[field]) continue;
      changed = true;
      if (isList(field)) {
        const words = value.split(",").map(trimMetadataToken).filter(Boolean).map(unicode);
        const sequence = new Names(
          {
            /** Borrows a source sequence element. @param offset - Byte offset. @returns String address. */
            get(offset: number) {
              return words[offset / 8]?.getDataAddress();
            },
          },
          words.length,
        );
        try {
          this.properties[`set${field}`](sequence);
        } finally {
          sequence.dispose();
          for (const word of words) word.dispose();
        }
      } else {
        const native = unicode(value);
        try {
          this.properties[`set${field}`](native);
        } finally {
          native.dispose();
        }
      }
    }
    return changed;
  }
}

/** Trims the ASCII whitespace recognized by o3tl in the source comma splitter. @param value - Token. @returns Trimmed token. */
function trimMetadataToken(value: string): string {
  return value.replace(/^[\t\n\v\f\r ]+|[\t\n\v\f\r ]+$/g, "");
}

/** Displays elapsed editing time independently of the calendar. @param seconds - Native duration. @returns Elapsed hours, minutes and seconds. */
function formatEditingTime(seconds: number): string {
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map(formatEditingTimePart)
    .join(":");
}

/** Renders an editing time component. @param part - Component value. @returns Display text. */
function formatEditingTimePart(part: number): string {
  return String(part).padStart(2, "0");
}
