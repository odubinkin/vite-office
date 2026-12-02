/** @fileoverview Pinned testUnicodeNotationToggle regressions and notation scanner boundaries. */
import { expect, it } from "vitest";
import { ToggleUnicodeCodepoint } from "./unicode";

/** Exercises the native backward scanner with its replacement range. @param input - Original text before the caret. @returns Text after conversion. */
function toggle(input: string): string {
  const state = new ToggleUnicodeCodepoint();
  let cursor = input.length;
  while (cursor && state.AllowMoreInput(input.charCodeAt(cursor - 1))) cursor--;
  const replacement = state.ReplacementString();
  const length = state.StringToReplace().length;
  return input.slice(0, input.length - length) + replacement;
}

it.each([
  ["uU+002b", "u+"],
  ["u+", "uU+002b"],
  ["xyzU+4faeU+e0101", "xyz\u{4fae}\u{e0101}"],
  ["xyz\u{4fae}\u{e0101}", "xyzU+4faeU+e0101"],
  ["e\u0300006E", "e\u0300n"],
  ["U+0300", "\u0300"],
  ["\u0300", "U+0300"],
])(
  "matches the source regression from %j to %j",
  /** Exercises each native Writer fixture in the shared scanner. @param input - Source text. @param expected - Expected result. @returns Nothing. */ (
    input,
    expected,
  ) => {
    expect(toggle(input)).toBe(expected);
  },
);

it.each([
  ["u+1f600", "😀"],
  ["😀", "U+1f600"],
  ["U+0001U+0041", "U+0001A"],
  ["U+d800", "\ud800"],
  ["\ud800", "U+d800"],
  ["U+0041U+110000", "U+0041U+11000U+0030"],
  ["e\u093e", "U+0065U+093e"],
  ["\t", "\t"],
  ["", ""],
])(
  "matches the scanner boundary from %j to %j",
  /** Checks valid, invalid and unsupported reverse input. @param input - Source text. @param expected - Expected result. @returns Nothing. */ (
    input,
    expected,
  ) => {
    expect(toggle(input)).toBe(expected);
  },
);
