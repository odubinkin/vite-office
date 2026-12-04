/** @fileoverview Native sort algorithm names mapped to their browser ICU equivalents. */

const collations = [
  ["alphanumeric", "Alphanumeric", undefined],
  ["dictionary", "Dictionary", "dict"],
  ["phonebook", "Phone book", "phonebk"],
  ["pinyin", "Pinyin", "pinyin"],
  ["radical", "Radical/Stroke", "unihan"],
  ["stroke", "Stroke", "stroke"],
  ["zhuyin", "Zhuyin", "zhuyin"],
  ["traditional", "Traditional", "trad"],
] as const;

/** Resolves a supported original or ODS collation value for the browser Intl host. @param algorithm - Original sort algorithm. @returns Equivalent Intl collation. */
export function GetSortCollation(algorithm: string): Intl.CollatorOptions["collation"] {
  const name =
    collations.find(
      /** Finds the exact original option. @param entry - Original algorithm entry. @returns Whether the names match. */
      ([id]) => id === algorithm,
    )?.[2] ?? (algorithm as NonNullable<Intl.CollatorOptions["collation"]>);
  return Intl.supportedValuesOf("collation").includes(name) ? name : undefined;
}

/** Returns source-named collation options supported by the selected locale. @param locale - Native resolved BCP47 locale. @returns Names and captions. */
export function GetSortCollations(locale: string): readonly (readonly [string, string])[] {
  return collations
    .filter(
      /** Admits a browser collation when the selected language honors it. @param entry - Collation option. @returns Whether it is supported. */
      ([, , collation]) =>
        !collation ||
        new Intl.Collator(locale, { collation }).resolvedOptions().collation === collation,
    )
    .map(
      /** Projects the original name and display caption. @param entry - Supported collation. @returns Algorithm option. */
      ([id, caption]) => [id, caption] as const,
    );
}
