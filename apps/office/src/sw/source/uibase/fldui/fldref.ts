/** @fileoverview The represented SwFieldRefPage target lists and format choices. */
import { RefFieldFormat } from "../../../inc/reffld";
import { ReferencesSubtype } from "../../../inc/reffldsubtype";
import type { SwGetRefFieldData } from "../../core/fields/reffld";
import type { SwDoc } from "../../core/doc/doc";
import { GetTextNodeExpandedText } from "../../core/txtnode/ndtxt-hints";
import { SwFieldTypesEnum, type SwInsertFieldData } from "./fldmgr";

/** Native GetRef edit parameters with the sequence selected in the dialog, if any. */
export type SwReferenceFieldEditData = Pick<
  SwGetRefFieldData,
  "name" | "source" | "format" | "sequenceNumber"
> &
  Readonly<{ selectedSequence?: boolean }>;

/** Identity and visible label for one target within a reference source. */
export interface SwFieldReferenceTarget {
  readonly id: string;
  readonly label: string;
}

/** A native reference source and its current selection list. */
export interface SwFieldReferenceSource {
  readonly id: string;
  readonly label: string;
  readonly source:
    ReferencesSubtype.SetRefAttr | ReferencesSubtype.Bookmark | ReferencesSubtype.SequenceField;
  readonly targets: readonly SwFieldReferenceTarget[];
  readonly sequenceName?: string;
  readonly set?: true;
}

const namedFormats: readonly (readonly [RefFieldFormat, string])[] = [
  [RefFieldFormat.Page, "Page number (unstyled)"],
  [RefFieldFormat.Chapter, "Chapter"],
  [RefFieldFormat.Content, "Referenced text"],
  [RefFieldFormat.AsPageStyle, "Page number (styled)"],
];

const sequenceFormats: typeof namedFormats = [
  ...namedFormats,
  [RefFieldFormat.CategoryAndNumber, "Category and Number"],
  [RefFieldFormat.CaptionText, "Caption Text"],
  [RefFieldFormat.Numbering, "Number"],
];

/** Returns the supported native refer-using choices in resource order. @param source - Current page type. @returns Original reference format identities. */
export function GetReferenceFormats(source: SwFieldReferenceSource): typeof namedFormats {
  if (source.set) return [];
  return source.source === ReferencesSubtype.SequenceField ? sequenceFormats : namedFormats;
}

/** Reads live native reference marks, bookmarks and caption sequence instances. @param document - Active Writer document. @param locale - Application collation locale. @returns Current type and selection lists. */
export function GetReferenceSources(
  document: SwDoc,
  locale: string,
): readonly SwFieldReferenceSource[] {
  const ordinary = new Intl.Collator(locale, { sensitivity: "accent" });
  const caseSensitive = new Intl.Collator(locale);
  /** Orders the captions as the native sequence list. @param left - First caption. @param right - Second caption. @returns Comparison. */
  function compare(left: string, right: string): number {
    const leftNumber = /^(\d+)(?: |$)/u.exec(left);
    const rightNumber = /^(\d+)(?: |$)/u.exec(right);
    if (!leftNumber || !rightNumber) return ordinary.compare(left, right);
    const first = Number(leftNumber[1]);
    const second = Number(rightNumber[1]);
    return (
      first - second ||
      caseSensitive.compare(left.slice(leftNumber[0].length), right.slice(rightNumber[0].length))
    );
  }
  const marks: SwFieldReferenceTarget[] = [];
  const sequences = new Map<string, SwFieldReferenceTarget[]>();
  for (const entry of document.GetNodes().entries()) {
    const node = entry.GetTextNode();
    const hints = node?.GetpSwpHints();
    if (!node || !hints) continue;
    for (const hint of hints.GetReferenceMarks()) {
      const name = hint.GetAttr().GetRefName();
      marks.push({ id: name, label: name });
    }
    for (const hint of hints.GetSequenceFields()) {
      const field = hint.GetAttr().GetField();
      const name = field.GetTyp().GetName();
      const targets = sequences.get(name) ?? [];
      const text = GetTextNodeExpandedText(node, 0, node.Len());
      let label = "";
      for (const character of text) label += character < " " ? " " : character;
      if (
        targets.some(
          /** Retains the first caption with the same native list label. @param item - Existing entry. @returns Whether equivalent. */ (
            item,
          ) => compare(item.label, label) === 0,
        )
      )
        continue;
      targets.push({ id: String(field.GetSeqNumber()), label });
      sequences.set(name, targets);
    }
  }
  const bookmarks = document
    .GetIDocumentMarkAccess()
    .GetBookmarks()
    .map(
      /** Names a bookmark from the document mark manager. @param mark - Bookmark. @returns Reference target. */ (
        mark,
      ) => {
        const name = mark.GetName();
        return { id: name, label: name };
      },
    );
  return [
    {
      id: "set",
      label: "Set Reference",
      source: ReferencesSubtype.SetRefAttr,
      targets: marks,
      set: true,
    },
    {
      id: "reference",
      label: "Insert Reference",
      source: ReferencesSubtype.SetRefAttr,
      targets: marks,
    },
    { id: "bookmark", label: "Bookmarks", source: ReferencesSubtype.Bookmark, targets: bookmarks },
    ...Array.from(
      sequences,
      /** Appends a category identified by its native sequence master. @param sequence - Category and targets. @returns Reference source. */ ([
        name,
        targets,
      ]): SwFieldReferenceSource => ({
        id: `sequence:${name}`,
        label: name,
        source: ReferencesSubtype.SequenceField,
        sequenceName: name,
        targets: targets.sort(
          /** Orders captions by the displayed list entry. @param left - First target. @param right - Second target. @returns Comparison. */ (
            left,
            right,
          ) => compare(left.label, right.label),
        ),
      }),
    ),
  ];
}

/** Packages the page's name and selected sequence number into native parameters. @param source - Current reference source. @param name - Authored or selected name. @param target - Selection identity. @param format - Native format. @returns Field manager input. */
export function GetReferenceFieldData(
  source: SwFieldReferenceSource,
  name: string,
  target: string,
  format: RefFieldFormat,
): SwInsertFieldData {
  return source.set
    ? { type: SwFieldTypesEnum.SetRef, name }
    : {
        type: SwFieldTypesEnum.GetRef,
        name: source.sequenceName ?? name,
        subtype: source.source,
        content: source.sequenceName === undefined ? "" : target,
        format,
      };
}

/** Retains a deleted category so an attached sequence reference can still be edited. @param sources - Live types. @param field - Original reference parameters. @returns Available edit types. */
export function GetReferenceEditSources(
  sources: readonly SwFieldReferenceSource[],
  field: SwReferenceFieldEditData,
): readonly SwFieldReferenceSource[] {
  const available = sources.filter(
    /** Excludes the creation-only Set Reference type. @param source - Insertion type. @returns Whether editable. */ (
      source,
    ) => !source.set,
  );
  if (
    field.source === ReferencesSubtype.SequenceField &&
    !available.some(
      /** Locates the original category, including one with no visible targets. @param source - Current type. @returns Whether found. */ (
        source,
      ) => source.sequenceName === field.name,
    )
  )
    available.push({
      id: GetReferenceSourceId(field),
      label: field.name,
      sequenceName: field.name,
      source: field.source,
      targets: [],
    });
  return available;
}

/** Identifies the matching page type for one attached field. @param field - Original reference. @returns Source identity. */
export function GetReferenceSourceId(field: SwReferenceFieldEditData): string {
  if (field.source === ReferencesSubtype.SequenceField) return `sequence:${field.name}`;
  return field.source === ReferencesSubtype.Bookmark ? "bookmark" : "reference";
}

/** Supplies the native caption of a retained format even outside the insertion choices. @param format - Stored field format. @returns Original displayed format. */
export function GetReferenceFormatLabel(format: RefFieldFormat): string {
  switch (format) {
    case RefFieldFormat.UpDown:
      return "“Above”/“Below”";
    case RefFieldFormat.Number:
      return "Number";
    case RefFieldFormat.NumberNoContext:
      return "Number (no context)";
    case RefFieldFormat.NumberFullContext:
      return "Number (full context)";
    default:
      return (
        sequenceFormats.find(
          /** Finds the resource label for the stored format. @param option - Native format. @returns Whether matched. */ ([
            id,
          ]) => id === format,
        )?.[1] ?? ""
      );
  }
}
