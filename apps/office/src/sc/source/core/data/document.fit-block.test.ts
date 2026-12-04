/** @fileoverview Native external range resizing geometry and sheet admission. */
import { expect, it } from "vitest";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScDocument } from "../../../inc/document";
import { CanInsertCol, CanInsertRow, GetInsDelRanges } from "./document.fit-block";

/** Creates a normal Calc workbook for structural admission. @returns Actual workbook. */
function workbook(): ScDocument {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Sheet1"));
  return doc;
}

it("computes cross-axis growth and shrink rectangles at the native pre- or post-shift dimensions", /** Checks all four fit directions using one original anchor. @returns Nothing. */ () => {
  const original = new ScRange(2, 3, 0, 7, 8, 0);
  const down = GetInsDelRanges(original, new ScRange(2, 3, 0, 4, 10, 0));
  expect(down.insertRows?.GetVars()).toEqual([2, 9, 0, 4, 10, 0]);
  expect(down.deleteColumns?.GetVars()).toEqual([5, 3, 0, 7, 8, 0]);
  const right = GetInsDelRanges(original, new ScRange(2, 3, 0, 10, 5, 0));
  expect(right.insertColumns?.GetVars()).toEqual([8, 3, 0, 10, 5, 0]);
  expect(right.deleteRows?.GetVars()).toEqual([2, 6, 0, 7, 8, 0]);
  expect(GetInsDelRanges(original, original)).toEqual({});
});

it("keeps cells at worksheet edges from being pushed out and checks only the affected strip", /** Exercises native row and column admission with actual sparse columns. @returns Nothing. */ () => {
  const doc = workbook();
  try {
    const row = new ScRange(0, 2, 0, 0, 2, 0);
    const col = new ScRange(2, 0, 0, 2, 0, 0);
    doc.SetValue(new ScAddress(1, doc.MaxRow(), 0), 1);
    doc.SetValue(new ScAddress(doc.MaxCol(), 1, 0), 1);
    expect(CanInsertRow(doc, row)).toBe(true);
    expect(CanInsertCol(doc, col)).toBe(true);
    doc.SetValue(new ScAddress(0, doc.MaxRow(), 0), 1);
    doc.SetValue(new ScAddress(doc.MaxCol(), 0, 0), 1);
    expect(CanInsertRow(doc, row)).toBe(false);
    expect(CanInsertCol(doc, col)).toBe(false);
  } finally {
    doc.Dispose();
  }
});

it("rejects only merges crossing the structural strip and preserves the unchanged fast path", /** Uses genuine covered-cell attributes and a moved destination. @returns Nothing. */ () => {
  const doc = workbook();
  try {
    const before = new ScRange(1, 1, 0, 3, 3, 0);
    const next = new ScRange(1, 1, 0, 4, 3, 0);
    doc.DoMerge(4, 4, 5, 5, 0);
    expect(doc.CanFitBlock(before, next)).toBe(true);
    doc.RemoveMerge(4, 4, 0);
    doc.DoMerge(4, 3, 5, 4, 0);
    expect(doc.CanFitBlock(before, next)).toBe(false);
    expect(doc.CanFitBlock(before, before)).toBe(true);
  } finally {
    doc.Dispose();
  }
});
