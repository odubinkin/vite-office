/** @fileoverview Native subtotal formula rows, outlines and whole-row removal. */
import { expect, it } from "vitest";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress } from "../../../inc/address";
import { ScSubTotalFunc } from "../../../inc/global";
import { ScDocument } from "./document";
import { ScSubTotalParam } from "./subtotalparam";
import { DoSubTotals, RemoveSubTotals, TestRemoveSubTotals } from "./table3.subtotal";

/** Arranges the original formatted group and value cells. @returns Source workbook and native subtotal parameters. */
function data() {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Data"));
  const tab = doc.FetchTable(0);
  if (!tab) throw new Error("Missing source sheet");
  for (const [row, label] of ["Category", "A", "A", "B", "B"].entries()) {
    const value = unicode(label);
    doc.SetString(0, row, 0, value);
    value.dispose();
    if (row) doc.SetValue(new ScAddress(1, row, 0), row);
  }
  const param = new ScSubTotalParam();
  param.nCol2 = 1;
  param.nRow2 = 4;
  const group = param.aGroups[0];
  if (!group) throw new Error("Missing source subtotal group");
  group.bActive = true;
  group.nField = 0;
  group.SetSubtotals([[1, ScSubTotalFunc.SUM]]);
  return { doc, tab, param };
}

/** Reads the original generated result label. @param doc - Workbook. @param row - Label row. @returns Display string. */
function label(doc: ScDocument, row: number): string {
  const value = doc.GetString(0, row, 0);
  try {
    return text(value);
  } finally {
    value.dispose();
  }
}

it("generates original group and grand result rows, totals and outline entries", /** Checks formulas with real native row insertion and outside-range removal admission. @returns Nothing. */ () => {
  const { doc, tab, param } = data();
  try {
    expect(DoSubTotals(tab, 0, param)).toBe(true);
    expect(param.nRow2).toBe(7);
    expect(label(doc, 3)).toBe("A Sum");
    expect(label(doc, 6)).toBe("B Sum");
    expect(label(doc, 7)).toBe("Grand Sum");
    expect(doc.GetValue(new ScAddress(1, 3, 0))).toBe(3);
    expect(doc.GetValue(new ScAddress(1, 6, 0))).toBe(7);
    expect(doc.GetValue(new ScAddress(1, 7, 0))).toBe(10);
    expect(tab.GetOutlineTable()?.GetRowArray().GetDepth()).toBeGreaterThan(0);
    expect(TestRemoveSubTotals(tab, param)).toBe(false);
    doc.SetValue(new ScAddress(3, 3, 0), 99);
    expect(TestRemoveSubTotals(tab, param)).toBe(true);
    RemoveSubTotals(tab, 0, param);
    expect(param.nRow2).toBe(4);
    expect(doc.GetValue(new ScAddress(1, 3, 0))).toBe(3);
  } finally {
    doc.Dispose();
  }
});

it("places the grand and subgroup totals above values when requested", /** Verifies original above-summary row and formula positions. @returns Nothing. */ () => {
  const { doc, tab, param } = data();
  try {
    param.bSummaryBelow = false;
    expect(DoSubTotals(tab, 0, param)).toBe(true);
    expect(param.nRow2).toBe(7);
    expect(label(doc, 1)).toBe("Grand Sum");
    expect(label(doc, 2)).toBe("A Sum");
    expect(label(doc, 5)).toBe("B Sum");
    expect(doc.GetValue(new ScAddress(1, 1, 0))).toBe(10);
    expect(doc.GetValue(new ScAddress(1, 2, 0))).toBe(3);
    expect(doc.GetValue(new ScAddress(1, 5, 0))).toBe(7);
  } finally {
    doc.Dispose();
  }
});

it("sets group page breaks and excludes rows hidden by the database filter", /** Checks native row visibility and the actual generated aggregation. @returns Nothing. */ () => {
  const { doc, tab, param } = data();
  try {
    param.bPagebreak = true;
    tab.SetRowHidden(1, 2, true);
    tab.getFilterData().setRowFiltered(1, 2, true);
    expect(DoSubTotals(tab, 0, param)).toBe(true);
    expect(tab.getFilterData().rowFiltered(3)).toBe(true);
    expect(tab.getFilterData().rowFiltered(6)).toBe(false);
    expect(doc.GetValue(new ScAddress(1, 3, 0))).toBe(0);
    expect(doc.GetValue(new ScAddress(1, 7, 0))).toBe(7);
    const manual = new Set<number>();
    tab.GetAllRowBreaks(manual, false, true);
    expect([...manual]).toEqual([4]);
  } finally {
    doc.Dispose();
  }
});
