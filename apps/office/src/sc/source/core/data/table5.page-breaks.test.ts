/** @fileoverview Original Calc row and column page-break contracts and source pagination. */
import { readFileSync } from "node:fs";
import { assert, expect, it } from "vitest";
import { Size } from "../../../../tools/inc/gen";
import { ScAddress, ScRange } from "../../../inc/address";
import { SetPageScale } from "./stlsheet";
import { ScDocShell } from "../../ui/docshell/docsh";
import { readOdsDocument } from "../../filter/xml/xmlwrap";
import { ScPrintFunc } from "../../ui/view/printfun";

it("ports the upstream sheet get and remove page-break contract", /** Exercises original manual and computed boundary flags for both worksheet axes. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  const doc = shell.GetDocument();
  const table = doc.FetchTable(0);
  assert(table);
  try {
    const area = new ScRange(0, 0, 0, 5, 8, 0);
    table.AddPrintRange(area);
    table.SetPageSize(new Size(1000, 1000));
    table.SetRowHeightOnly(0, 8, 200);
    for (let col = 0; col <= 5; col++) table.SetColWidth(col, 450);
    table.SetColBreak(1, false, true);
    table.SetRowBreak(3, false, true);
    table.UpdatePageBreaks();

    const columns = new Set<number>();
    const rows = new Set<number>();
    table.GetAllColBreaks(columns, true, true);
    table.GetAllRowBreaks(rows, true, true);
    expect([...columns]).toEqual([1, 3, 5, 6]);
    expect([...rows]).toEqual([3, 8, 9]);
    expect(table.HasColManualBreak(1)).toBe(true);
    expect(table.HasRowManualBreak(3)).toBe(true);

    table.RemoveManualBreaks();
    table.UpdatePageBreaks();
    table.GetAllColBreaks(columns, true, true);
    table.GetAllRowBreaks(rows, true, true);
    expect([...columns]).toEqual([2, 4, 6]);
    expect([...rows]).toEqual([5, 9]);
    expect(table.HasManualBreaks()).toBe(false);
    table.ShowRows(2, 2, false);
    table.UpdatePageBreaks();
    table.GetAllRowBreaks(rows, true, false);
    expect([...rows]).toEqual([6, 9]);
  } finally {
    shell.Close();
  }
});

it("reserves repeated visible geometry and ignores manual breaks only in the configured fit axis", /** Verifies hidden geometry and forced-break changes against original tables. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  const doc = shell.GetDocument();
  const table = doc.FetchTable(0);
  assert(table);
  try {
    const items = doc.GetStyleSheetPool()?.GetPageStyle(table.GetPageStyle())?.GetItemSet();
    assert(items);
    SetPageScale(items, 100, 0, 1, 0);
    const area = new ScRange(0, 0, 0, 5, 7, 0);
    table.AddPrintRange(area);
    table.SetPageSize(new Size(1000, 1000));
    table.SetRepeatArea(0, 0, 0, 0);
    for (let col = 0; col <= 5; col++) table.SetColWidth(col, 450);
    table.SetRowHeightOnly(0, 7, 200);
    table.ShowCol(1, false);
    table.ShowRows(1, 1, false);
    table.SetColBreak(1, false, true);
    table.SetRowBreak(3, false, true);
    table.UpdatePageBreaks();
    const columns = new Set<number>();
    const rows = new Set<number>();
    table.GetAllColBreaks(columns, true, false);
    table.GetAllRowBreaks(rows, true, false);
    expect([...columns]).toEqual([3, 4, 5, 6]);
    expect([...rows]).toEqual([3, 7, 8]);
    expect(table.HasColManualBreak(1)).toBe(true);
    table.UpdatePageBreaks(undefined, true);
    expect(table.HasColPageBreak(1)).toBe(true);
  } finally {
    shell.Close();
  }
});

it("counts native preview ranges in order and keeps the original range-only equality", /** Exercises page numbering and the source equality comparison. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  const table = shell.GetDocument().FetchTable(0);
  assert(table);
  try {
    table.AddPrintRange(new ScRange(0, 0, 0, 4, 16, 0));
    table.AddPrintRange(new ScRange(5, 18, 0, 7, 20, 0));
    const before = new ScPrintFunc(table).GetPageBreakData();
    const [first, second] = before.GetRanges();
    assert(first && second);
    expect(first.GetPageNumber(0, 0)).toBe(1);
    expect(second.GetPageNumber(0, 0)).toBe(1 + first.columns.length * first.rows.length);
    table.SetColBreak(3, false, true);
    const after = new ScPrintFunc(table).GetPageBreakData();
    expect(after.GetRanges()[0]?.columns).not.toEqual(first.columns);
    expect(after.equals(before)).toBe(true);
  } finally {
    shell.Close();
  }
});

it("ports the pinned ScTableSheetObj original worksheet page-break queries", /** Applies the original boundary assertions to the unchanged native fixture. @returns Completion. */ async () => {
  const document = await readOdsDocument(
    new Uint8Array(
      readFileSync(
        "../../vendor/libreoffice-reference/sc/qa/extras/testdocuments/ScTableSheetObj.ods",
      ),
    ),
  );
  try {
    const table = document.FetchTable(0);
    assert(table);
    const rows = new Set<number>();
    const columns = new Set<number>();
    new ScPrintFunc(table).UpdatePages();
    table.GetAllRowBreaks(rows, true, true);
    table.GetAllColBreaks(columns, true, true);
    expect(rows.size).toBeGreaterThan(0);
    expect(columns.size).toBeGreaterThan(0);
    table.RemoveManualBreaks();
    table.UpdatePageBreaks();
    table.GetAllRowBreaks(rows, true, true);
    table.GetAllColBreaks(columns, true, true);
    expect(
      [...rows].filter(
        /** Counts source rows still flagged as manual. @param row - Native index. @returns Whether manual. */
        (row) => table.HasRowManualBreak(row),
      ),
    ).toEqual([]);
    expect(
      [...columns].filter(
        /** Counts source columns still flagged as manual. @param col - Native index. @returns Whether manual. */
        (col) => table.HasColManualBreak(col),
      ),
    ).toEqual([]);
  } finally {
    document.Dispose();
  }
});

it("crops an intentionally near-whole print column using the original 966-row allowance", /** Exercises the printable bounds of a large explicit range without emitting blank pages. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  const document = shell.GetDocument();
  const table = document.FetchTable(0);
  assert(table);
  try {
    document.SetValue(new ScAddress(2, 14, 0), 1);
    table.AddPrintRange(new ScRange(2, 0, 0, 2, 1200, 0));
    const [area] = new ScPrintFunc(table).GetPageBreakData().GetRanges();
    assert(area);
    expect(area.range.aEnd.Row()).toBe(14);
    expect(area.rows).toEqual([14]);
  } finally {
    shell.Close();
  }
});

it("retains an existing terminal automatic row break for multiple print ranges", /** Pins the native cleanup endpoint at MaxRow minus one. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  const doc = shell.GetDocument();
  const table = doc.FetchTable(0);
  assert(table);
  try {
    table.SetPageSize(new Size(1000, 1000));
    table.AddPrintRange(new ScRange(0, 0, 0, 3, 8, 0));
    table.AddPrintRange(new ScRange(5, 10, 0, 8, 20, 0));
    table.SetRowBreak(4, true, false);
    table.SetRowBreak(doc.MaxRow(), true, false);
    table.UpdatePageBreaks();
    expect(table.HasRowPageBreak(4)).toBe(false);
    expect(table.HasRowPageBreak(doc.MaxRow())).toBe(true);
  } finally {
    shell.Close();
  }
});
