/** @fileoverview ScCsvGrid split transitions for fixed-width imports. */
import { expect, it } from "vitest";
import { insertSplit, moveSplit, removeSplit } from "./csv-splits";
import { SC_COL_STANDARD, SC_COL_TEXT, SC_COL_SKIP } from "../../source/ui/dbgui/asciiopt";

const left = { start: 0, type: SC_COL_STANDARD, selected: false };
const middle = { start: 3, type: SC_COL_TEXT, selected: true };
const right = { start: 6, type: SC_COL_SKIP, selected: true };
const columns = [left, middle, right];

it("inherits the source type and extends only an interior selection", /** Checks insertion inside and beyond a selected range. @returns Nothing. */ () => {
  expect(insertSplit(columns, 4)).toEqual([left, middle, { ...middle, start: 4 }, right]);
  expect(insertSplit(columns, 7)).toEqual([...columns, { ...right, start: 7, selected: false }]);
  expect(insertSplit(columns, 3)).toBe(columns);
});
it("merges selected columns into the left type and discards obsolete types", /** Checks removal and a fresh insertion at the same offset. @returns Nothing. */ () => {
  const merged = removeSplit(columns, 3);
  expect(merged).toEqual([{ ...left, selected: true }, right]);
  expect(insertSplit(merged, 3)).toEqual([
    { ...left, selected: true },
    { ...middle, type: SC_COL_STANDARD },
    right,
  ]);
  expect(removeSplit(columns, 0)).toBe(columns);
});
it("moves within neighbors and reconstructs columns when crossing another split", /** Checks local movement, crossing and collision without mutating the original snapshot. @returns Nothing. */ () => {
  expect(moveSplit(columns, 3, 5)).toEqual([left, { ...middle, start: 5 }, right]);
  expect(moveSplit(columns, 3, 6)).toEqual([{ ...left, selected: true }, right]);
  expect(moveSplit(columns, 3, 7)).toEqual([
    { ...left, selected: true },
    right,
    { ...right, start: 7, selected: false },
  ]);
  expect(columns[1]).toEqual({ start: 3, type: SC_COL_TEXT, selected: true });
});
