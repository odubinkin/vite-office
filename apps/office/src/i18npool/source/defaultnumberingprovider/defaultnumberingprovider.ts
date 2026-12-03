/** @fileoverview Numbering identifiers and formatting from LibreOffice's DefaultNumberingProvider. */

import * as N from "../../../offapi/com/sun/star/style/NumberingType";
import { LANGUAGE_SYSTEM } from "../../../i18nlangtag/inc/lang";
import { LanguageTag } from "../../../i18nlangtag/source/languagetag/languagetag.value";
import { unicode, text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { NativeNumberSupplierService } from "../nativenumber/nativenumbersupplier";

const decimalZeroWidths = new Map<number, number>([
  [N.ARABIC_ZERO, 2],
  [N.ARABIC_ZERO3, 3],
  [N.ARABIC_ZERO4, 4],
  [N.ARABIC_ZERO5, 5],
]);

/** Formats a decimal-zero type using its native minimum width. @param type - UNO numbering type. @param value - Positive numbering value. @returns Marker or undefined for other families. */
export function formatArabicZero(type: number, value: number): string | undefined {
  const width = decimalZeroWidths.get(type);
  return width === undefined ? undefined : String(value).padStart(width, "0");
}

const supportedTypes = new Map<string, number>([
  ["1st", N.TEXT_NUMBER],
  ["One", N.TEXT_CARDINAL],
  ["First", N.TEXT_ORDINAL],
  ["١, ٢, ٣, ...", N.NUMBER_ARABIC_INDIC],
  ["۱, ۲, ۳, ...", N.NUMBER_EAST_ARABIC_INDIC],
  ["१, २, ३, ...", N.NUMBER_INDIC_DEVANAGARI],
  ["क, ख, ग, ...", N.CHARS_NEPALI],
]);
for (const type of decimalZeroWidths.keys()) {
  const samples = [1, 2, 3].map(
    /** Formats one number in the source identifier. @param value - Sample value. @returns Decimal marker. */
    (value) => formatArabicZero(type, value),
  );
  const identifier = samples.join(", ") + ", ...";
  supportedTypes.set(identifier, type);
}

/** Returns the provider identifier for a supported extended numbering type. @param type - UNO numbering type. @returns Identifier or an empty string. */
export function getNumberingIdentifier(type: number): string {
  for (const [identifier, candidate] of supportedTypes) if (candidate === type) return identifier;
  return "";
}

/** Looks up an extended numbering identifier. @param identifier - Provider identifier. @returns UNO type when supported. */
export function findNumberingType(identifier: string): number | undefined {
  return supportedTypes.get(identifier);
}

const romanSymbols = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
] as const;

/** Formats the locale-independent Roman and Latin numbering types. @param type - Native UNO numbering type. @param value - Positive numbering value. @returns Marker or undefined for other types. */
export function formatLatinNumber(type: number, value: number): string | undefined {
  if (type === N.ROMAN_UPPER || type === N.ROMAN_LOWER) {
    let output = "";
    for (const [magnitude, symbol] of romanSymbols) {
      output += symbol.repeat(Math.floor(value / magnitude));
      value %= magnitude;
    }
    return type === N.ROMAN_LOWER ? output.toLowerCase() : output;
  }
  switch (type) {
    case N.CHARS_UPPER_LETTER_N:
    case N.CHARS_LOWER_LETTER_N: {
      const base = type === N.CHARS_UPPER_LETTER_N ? 65 : 97;
      return String.fromCharCode(base + ((value - 1) % 26)).repeat(Math.ceil(value / 26));
    }
    case N.CHARS_UPPER_LETTER:
    case N.CHARS_LOWER_LETTER: {
      const base = type === N.CHARS_UPPER_LETTER ? 65 : 97;
      let output = "";
      while (value > 0) {
        value--;
        output = String.fromCharCode(base + (value % 26)) + output;
        value = Math.floor(value / 26);
      }
      return output;
    }
    default:
      return undefined;
  }
}

const devanagariAlphabet = "कखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसह";

const nativeDigitLocales = new Map<number, string>([
  [N.NUMBER_ARABIC_INDIC, "ar"],
  [N.NUMBER_EAST_ARABIC_INDIC, "fa"],
  [N.NUMBER_INDIC_DEVANAGARI, "hi"],
]);

let nativeNumbers: NativeNumberSupplierService | undefined;

const spelloutModifiers = new Map<number, string>([
  [N.TEXT_NUMBER, "capitalize ordinal-number"],
  [N.TEXT_CARDINAL, "capitalize"],
  [N.TEXT_ORDINAL, "capitalize ordinal"],
]);

/** Formats the original Devanagari letter series and NativeNumberSupplier requests. @param type - UNO numbering type. @param value - Positive number. @param locale - BCP 47 locale for the spelled number. @returns Native text or undefined for other families. */
export function formatNativeNumbering(
  type: number,
  value: number,
  locale?: string,
): string | undefined {
  if (type === N.CHARS_NEPALI) {
    let output = "";
    while (value > 0) {
      value--;
      output = devanagariAlphabet[value % devanagariAlphabet.length] + output;
      value = Math.floor(value / devanagariAlphabet.length);
    }
    return output;
  }
  const digitLocale = nativeDigitLocales.get(type);
  const modifiers = spelloutModifiers.get(type);
  if (digitLocale === undefined && modifiers === undefined) return undefined;

  const selectedLocale = digitLocale ?? locale;
  const tag = selectedLocale === undefined ? undefined : unicode(selectedLocale);
  const input = unicode(String(value));
  const supplier = (nativeNumbers ??= new NativeNumberSupplierService());
  const language = LanguageTag.convertToLocale(tag ?? LANGUAGE_SYSTEM);
  const parameters = unicode(modifiers ?? "");
  try {
    const result =
      modifiers === undefined
        ? supplier.getNativeNumberString(input, language, 1)
        : supplier.getNativeNumberStringParams(input, language, 12, parameters);
    try {
      return text(result);
    } finally {
      result.dispose();
    }
  } finally {
    parameters.dispose();
    language.dispose();
    input.dispose();
    tag?.dispose();
  }
}
