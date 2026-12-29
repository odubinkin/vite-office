/** @fileoverview Ports upstream ucalc data-area fixtures to the typed cell store. */
import { expect, it } from "vitest";
import { SvxBrushItem } from "../../../../editeng/inc/brushitem";
import { COL_BLACK } from "../../../../tools/inc/color";
import { ATTR_BACKGROUND } from "../../../inc/scitems";
import { ScAddress } from "../../../inc/address";
import { ScDocument } from "../../../inc/document";
import type { ScTable } from "../../../inc/table";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";

/** Creates the native fixture sheet with numeric contents. @param data - Occupancy matrix. @returns Document and sheet. */
function fixture(data: number[][]): { doc: ScDocument; table: ScTable } {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Test1"));
  for (const [row, values] of data.entries())
    for (const [col, occupied] of values.entries())
      if (occupied) doc.SetValue(new ScAddress(col, row, 0), 1);
  return { doc, table: doc.FetchTable(0) as ScTable };
}

it("ports testFindAreaPosVertical with the original hidden row and sparse endpoints", /** Verifies upstream vertical runs, gaps, and limits. @returns Nothing. */ () => {
  const { doc, table } = fixture([
    [0, 1, 1],
    [1, 0, 1],
    [1, 1, 1],
    [0, 1, 1],
    [1, 1, 1],
    [1, 0, 1],
    [1, 1, 1],
  ]);
  table.SetRowHidden(4, 4, true);
  for (const [start, end] of [
    [0, 1],
    [1, 2],
    [2, 5],
    [5, 6],
    [6, doc.MaxRow()],
  ] as const)
    expect(table.FindAreaPos(0, start, false, 1)).toBe(end);
  expect(table.FindAreaPos(1, 2, false, 1)).toBe(3);
  expect(table.FindAreaPos(1, 3, false, 1)).toBe(6);
  expect(table.FindAreaPos(2, 6, false, -1)).toBe(0);
});

it("ports testFindAreaPosColRight with the original hidden column and unallocated limit", /** Verifies upstream horizontal runs, gaps, and limits. @returns Nothing. */ () => {
  const { doc, table } = fixture([
    [0, 1, 1, 0, 1, 1, 1],
    [0, 0, 1, 1, 1, 0, 1],
  ]);
  table.SetColHidden(4, 4, true);
  for (const [start, end] of [
    [0, 1],
    [1, 2],
    [2, 5],
    [5, 6],
    [6, doc.MaxCol()],
  ] as const)
    expect(table.FindAreaPos(start, 0, true, 1)).toBe(end);
  expect(table.FindAreaPos(2, 1, true, 1)).toBe(3);
  expect(table.FindAreaPos(3, 1, true, 1)).toBe(6);
  expect(table.FindAreaPos(doc.MaxCol(), 1, true, -1)).toBe(6);
});

it("ports the print-area cases from testAreasWithNotes and excludes hidden columns", /** Verifies native note defaults with empty and mixed content. @returns Nothing. */ () => {
  const { doc, table } = fixture([]);
  const col: [number] = [0],
    row: [number] = [0];
  doc.GetOrCreateNote(new ScAddress(1, 5, 0));
  doc.GetOrCreateNote(new ScAddress(2, 2, 0));
  expect(doc.GetPrintArea(0, col, row)).toBe(true);
  expect([col[0], row[0]]).toEqual([2, 5]);
  expect(doc.GetPrintArea(0, col, row, false)).toBe(false);
  doc.SetValue(new ScAddress(0, 3, 0), 1);
  doc.SetValue(new ScAddress(3, 3, 0), 1);
  expect(doc.GetPrintArea(0, col, row)).toBe(true);
  expect([col[0], row[0]]).toEqual([3, 5]);
  expect(doc.GetPrintArea(0, col, row, false)).toBe(true);
  expect([col[0], row[0]]).toEqual([3, 3]);
  table.SetColHidden(3, 3, true);
  expect(doc.GetPrintArea(0, col, row)).toBe(true);
  expect([col[0], row[0]]).toEqual([2, 5]);
});

it("includes visible formatting before the native trailing-format cutoff", /** Verifies that a short empty formatted area contributes until a long equal run terminates the scan. @returns Nothing. */ () => {
  const { doc, table } = fixture([[1]]);
  const col: [number] = [0],
    row: [number] = [0];
  const background = new SvxBrushItem(COL_BLACK, ATTR_BACKGROUND);
  table.ApplyAttr(4, 5, background);
  table.ApplyAttr(6, 100, background);
  expect(doc.GetPrintArea(0, col, row)).toBe(true);
  expect([col[0], row[0]]).toEqual([4, 5]);
});

it("checks the clamped cell when a hidden run reaches the sheet edge", /** Exercises all four directions with occupied and empty limits. @returns Nothing. */ () => {
  const { doc, table } = fixture([]);
  for (const horizontal of [true, false]) {
    const max = horizontal ? doc.MaxCol() : doc.MaxRow();
    for (const step of [-1, 1] as const) {
      const edge = step < 0 ? 0 : max;
      const inner = edge - step * 3;
      const start = inner - step;
      const first = Math.min(edge, edge - step);
      const last = Math.max(edge, edge - step);
      if (horizontal) table.SetColHidden(first, last, true);
      else table.SetRowHidden(first, last, true);
      /** Keeps the perpendicular coordinate outside hidden edge runs. @param index - Coordinate under test. @returns Address. */
      function at(index: number): ScAddress {
        return horizontal ? new ScAddress(index, 10, 0) : new ScAddress(10, index, 0);
      }
      /** Reads the boundary from the start of the data run. @returns Moving coordinate. */
      function scan(): number {
        return table.FindAreaPos(at(start).Col(), at(start).Row(), horizontal, step);
      }
      for (const index of [start, inner, inner + step]) doc.SetValue(at(index), 1);
      expect(scan()).toBe(inner + step);
      doc.SetValue(at(edge), 1);
      expect(scan()).toBe(edge);
    }
  }
});
