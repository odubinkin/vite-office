/** @fileoverview Quick selection over Calc data rows. */
import { expect, it } from "vitest";
import { searchValidationList as search } from "./validation-list-search";
const rows = [
  { input: "Alpha" },
  { input: "Bison" },
  { input: "Bravo" },
  { input: "\u200bBeta" },
  { input: "Bravo" },
];
it("wraps across duplicate rows and skips formatting marks", /** Checks original row identity and repeated keys. @returns Nothing. */ () => {
  const first = search(rows, 2, "b", 10);
  expect(first?.index).toBe(3);
  const second = search(rows, 3, "b", 20, first);
  expect(second?.index).toBe(4);
  expect(search(rows, 4, "b", 30, second)?.index).toBe(1);
});
it("extends a prefix until timeout or mismatch and prefers a literal repeat", /** Exercises timeout boundary and the fallback order. @returns Nothing. */ () => {
  const first = search(rows, 0, "B", 100);
  expect(search(rows, 1, "r", 2599, first)?.index).toBe(2);
  expect(search(rows, 1, "r", 2600, first)).toBeUndefined();
  expect(search(rows, 1, "x", 101, first)).toBeUndefined();
  expect(search([...rows, { input: "BBC" }], 1, "B", 110, first)?.index).toBe(5);
});
it("matches native width and case variants without folding unrelated compatibility characters", /** Covers both directions and a voiced kana pair. @returns Nothing. */ () => {
  const values = [{ input: "Bravo" }, { input: "Ｂｉｓｏｎ" }, { input: "ｶﾞﾗｽ" }, { input: "①" }];
  const first = search(values, 0, "b", 0);
  expect(first?.index).toBe(1);
  expect(search(values, 1, "i", 10, first)?.index).toBe(1);
  expect(search(values, 1, "Ｂ", 20)?.index).toBe(0);
  expect(search(values, 1, "カ", 30)?.index).toBe(2);
  // FF9E maps to spacing 309B. Only combining 3099 composes with the preceding kana.
  expect(search(values, 1, "ガ", 31)).toBeUndefined();
  expect(search([{ input: "カ\u3099ラス" }], 0, "ガ", 32)?.index).toBe(0);
  expect(search(values, 0, "1", 40)).toBeUndefined();
});
