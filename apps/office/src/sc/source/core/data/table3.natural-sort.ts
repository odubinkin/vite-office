/** @fileoverview Original Calc natural-sort string splitting and suffix comparison. */
import { u_charDigitValue } from "../../../../external/icu/source/common/unicode/uchar";
import { stringToDouble } from "../../../../sal/inc/rtl/math";

/** A native number token and its surrounding original strings. */
interface NumberPart {
  readonly prefix: string;
  readonly value: number;
  readonly suffix: string;
}

/** Finds the first Unicode digit and parses the native token at that position. @param source - Original string. @param decimal - Locale decimal unit. @param group - Locale grouping unit. @param integer - Whether to leave the decimal separator in the suffix. @returns Token and the original surrounding strings, when found. */
function SplitString(
  source: string,
  decimal: number,
  group: number,
  integer: boolean,
): NumberPart | undefined {
  const start = source.search(/\p{Nd}/u);
  if (start < 0) return;
  const units: number[] = [];
  const offsets: number[] = [start];
  let position = start;
  for (const character of source.slice(start)) {
    const code = character.codePointAt(0) ?? 0;
    const digit = u_charDigitValue(code);
    if (integer && code === decimal) break;
    units.push(digit < 0 ? code : 48 + digit);
    position += character.length;
    offsets.push(position);
  }
  const end: [number] = [0];
  const value = stringToDouble(Uint16Array.from(units), decimal, group, null, end);
  if (!end[0]) return;
  return {
    prefix: source.slice(0, start),
    value,
    suffix: source.slice(offsets[end[0]]),
  };
}

/** Compares matching prefix and number pairs, then continues with the original suffixes. @param first - First sort key. @param second - Second sort key. @param compare - Native locale or user list string comparator. @param decimal - Locale decimal unit. @param group - Locale grouping unit. @param integer - Whether decimal separators behave like ordinary characters. @returns Original comparison. */
export function CompareNatural(
  first: string,
  second: string,
  compare: (left: string, right: string) => number,
  decimal: number,
  group: number,
  integer: boolean,
): number {
  for (;;) {
    const a = SplitString(first, decimal, group, integer);
    const b = SplitString(second, decimal, group, integer);
    if (!a || !b) return compare(first, second);
    const prefix = compare(a.prefix, b.prefix);
    if (prefix) return prefix;
    if (a.value !== b.value) return Number(a.value > b.value) - Number(a.value < b.value);
    first = a.suffix;
    second = b.suffix;
  }
}
