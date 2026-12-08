/** @fileoverview Original Calc page-break boundary admission, destination and print scaling checks. */
import { assert, expect, it } from "vitest";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { ScRange } from "../../../inc/address";
import { ATTR_PAGE_HEADERS } from "../../../inc/scitems";
import { SetPageScale } from "../../core/data/stlsheet";
import { ScDocShell } from "../docshell/docsh";
import { GetPrintZoom } from "../docshell/docsh4";
import { ScPageBreakData, ScPrintRangeData } from "../docshell/pagedata";
import { HitPageBreak, PagebreakMove, ScPageBreakDragMode as Mode } from "./gridwin2.page-break";
import { GetScaleData, PRINT_HEADER_HEIGHT } from "./printfun";

it("uses original edge tolerances, corner precedence and the previous printed page start", /** Checks the original HitPageBreak switch and mirrored device arithmetic. @returns Nothing. */ () => {
  const data = new ScPageBreakData();
  const area = new ScRange(1, 1, 0, 10, 10, 0);
  data.Append(new ScPrintRangeData(area, [3, 6, 10], [3, 6, 10]));
  const cell = { column: 7, row: 7, x: 4, y: 2, width: 70, height: 20 };
  expect(HitPageBreak(data, cell)).toMatchObject({ mode: Mode.RowBreak, index: 7, previous: 4 });
  expect(HitPageBreak(data, { ...cell, y: 3 })).toMatchObject({
    mode: Mode.ColumnBreak,
    index: 7,
    previous: 4,
  });
  expect(HitPageBreak(data, { ...cell, x: 5, y: 3 })).toBeUndefined();
  expect(HitPageBreak(data, { ...cell, x: 5, y: 3, rtl: true })).toMatchObject({
    mode: Mode.ColumnBreak,
    index: 7,
  });
  expect(HitPageBreak(data, { ...cell, column: 10, row: 10, x: 64, y: 16 })?.mode).toBe(
    Mode.BottomRight,
  );
  expect(HitPageBreak(data, { ...cell, column: 1, row: 1 })?.mode).toBe(Mode.TopLeft);
});

it("snaps at the original integer midpoint and exposes removal at and beyond the print edge", /** Checks original line versus range geometry and invalid destinations. @returns Nothing. */ () => {
  const source = new ScRange(1, 1, 0, 10, 10, 0);
  const hit = { mode: Mode.RowBreak, source, index: 7, previous: 4 };
  const point = { column: 8, row: 10, x: 32, y: 10, width: 65, height: 21 };
  const interior = PagebreakMove(hit, point);
  expect(interior).toMatchObject({ row: 10, hidden: false, toEnd: false, column: 8 });
  expect(interior.range.aStart.Row()).toBe(10);
  expect(interior.range.aEnd.Row()).toBe(9);
  expect(PagebreakMove(hit, { ...point, y: 11 })).toMatchObject({
    row: 11,
    hidden: false,
    toEnd: true,
  });
  expect(PagebreakMove(hit, { ...point, row: 11, y: 11 })).toMatchObject({
    row: 12,
    hidden: true,
    toEnd: false,
  });
  expect(PagebreakMove({ ...hit, mode: Mode.BottomRight }, { ...point, row: 0 }).hidden).toBe(true);
});

it("fits headings and repeated visible rows once, clears total-page fit and caps the reduction", /** Exercises native physical print size and the two-item page style update. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  const doc = shell.GetDocument();
  const table = doc.FetchTable(0);
  const items = doc.GetStyleSheetPool()?.GetPageStyle(doc.GetPageStyle(0))?.GetItemSet();
  assert(table && items);
  try {
    items.Put(new SfxBoolItem(ATTR_PAGE_HEADERS, true));
    SetPageScale(items, 100, 2, 0, 0);
    table.SetRepeatRowRange(new ScRange(0, 1, 0, 0, 3, 0));
    table.SetRowHeightOnly(1, 6, 5000);
    table.ShowRows(2, 2, false);
    const range = new ScRange(0, 2, 0, 0, 6, 0);
    expect(shell.AdjustPrintZoom(range)).toBe(true);
    expect(GetPrintZoom(shell, 0)).toEqual([0, 0]);
    shell.SetPrintZoom(0, 100, 0);
    const { size, header, footer } = GetScaleData(items);
    const expected = Math.trunc(
      (size.Height() * 100) / (5 * 5000 + PRINT_HEADER_HEIGHT + header + footer),
    );
    expect(shell.AdjustPrintZoom(range)).toBe(true);
    expect(GetPrintZoom(shell, 0)).toEqual([expected, 0]);
    expect(shell.AdjustPrintZoom(new ScRange(0, 0, 0, 0, 0, 0))).toBe(false);
    table.SetRowHeightOnly(8, 107, 6000);
    expect(shell.AdjustPrintZoom(new ScRange(0, 8, 0, 0, 107, 0))).toBe(true);
    expect(GetPrintZoom(shell, 0)).toEqual([10, 0]);
  } finally {
    shell.Close();
  }
});
