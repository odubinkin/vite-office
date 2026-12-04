/** @fileoverview Native external range resizing geometry and sheet admission. */
import { assert, expect, it } from "vitest";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScDocument } from "../../../inc/document";
import { ScRangeData } from "../tool/rangenam";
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

it("grows both axes and moves neighbors within the original column and row strips", /** Verifies native insertion order and inverse shrink through actual cell stores. @returns Nothing. */ () => {
  const doc = workbook();
  try {
    const oldArea = new ScRange(1, 1, 0, 2, 2, 0);
    const newArea = new ScRange(1, 1, 0, 3, 3, 0);
    const oldCorner = new ScAddress(1, 1, 0);
    const right = new ScAddress(3, 1, 0);
    const down = new ScAddress(3, 3, 0);
    const outside = new ScAddress(4, 3, 0);
    doc.SetValue(oldCorner, 12);
    doc.SetValue(right, 13);
    doc.SetValue(down, 14);
    doc.SetValue(outside, 15);
    expect(doc.CanFitBlock(oldArea, newArea)).toBe(true);
    doc.FitBlock(oldArea, newArea);
    expect(doc.GetValue(oldCorner)).toBe(0);
    expect(doc.GetValue(right)).toBe(0);
    expect(doc.GetValue(new ScAddress(4, 1, 0))).toBe(13);
    expect(doc.GetValue(new ScAddress(3, 4, 0))).toBe(14);
    expect(doc.GetValue(outside)).toBe(15);
    doc.FitBlock(newArea, oldArea);
    expect(doc.GetValue(right)).toBe(13);
    expect(doc.GetValue(down)).toBe(14);
    expect(doc.GetValue(outside)).toBe(15);
  } finally {
    doc.Dispose();
  }
});

it("expands matching formulas and absolute workbook names while leaving the local definition narrow", /** Checks the original UpdateGrow routing and separate sheet name collection. @returns Nothing. */ () => {
  const doc = workbook();
  try {
    doc.InsertTab(1, unicode("Other"));
    const original = new ScRange(0, 0, 0, 1, 1, 0);
    const expanded = new ScRange(0, 0, 0, 2, 2, 0);
    const formula = new ScAddress(0, 0, 1);
    const nameFormula = new ScAddress(1, 0, 1);
    const workbookName = new ScRangeData(doc, "SourceExtent", original.aStart);
    const localName = new ScRangeData(doc, "LocalExtent", original.aStart);
    for (const name of [workbookName, localName])
      name.CompileRangeData("$Sheet1.$A$1:$B$2", doc.GetGrammar());
    expect(doc.GetRangeName()?.insert(workbookName)).toBe(true);
    expect(doc.GetRangeName(0)?.insert(localName)).toBe(true);
    doc.SetValue(new ScAddress(0, 0, 0), 12);
    doc.SetFormula(formula, unicode("=SUM(Sheet1.A1:B2)"), doc.GetGrammar());
    doc.SetFormula(nameFormula, unicode("=SUM(SourceExtent)"), doc.GetGrammar());
    doc.FitBlock(original, expanded, false);
    doc.SetValue(new ScAddress(2, 2, 0), 13);
    const direct = doc.GetFormulaCell(formula);
    assert(direct);
    expect(text(direct.GetFormula(doc.GetGrammar()))).toMatch(/C3/u);
    const resolved = new ScRange();
    expect(workbookName.IsReference(resolved)).toBe(true);
    expect(resolved.equals(expanded)).toBe(true);
    expect(localName.IsReference(resolved)).toBe(true);
    expect(resolved.equals(original)).toBe(true);
    expect(doc.GetValue(formula)).toBe(25);
    expect(doc.GetValue(nameFormula)).toBe(25);
  } finally {
    doc.Dispose();
  }
});
