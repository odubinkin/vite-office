/** @fileoverview Directional geometry contracts from ScViewData::CellsAtX and CellsAtY. */
import { expect, it } from "vitest";
import { ScDocument } from "../../../inc/document";
import type { ScTable } from "../../../inc/table";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScViewData } from "./viewdata";
import { CellsAt } from "./viewdata.page";

/** Creates a source sheet with known twenty-pixel geometry in both axes. @returns Document, sheet and view. */
function fixture() {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Sheet"));
  const table = doc.FetchTable(0) as ScTable;
  table.SetRowHeightOnly(0, doc.MaxRow(), 300);
  for (let col = 0; col < 10; ++col) table.SetColWidth(col, 300);
  return { doc, table, view: new ScViewData(doc) };
}

it("counts fully fitting cells in both directions across compressed hidden and resized spans", /** Checks source clipping and zero-pixel hidden axes. @returns Nothing. */ () => {
  const { table, view } = fixture();
  table.SetRowHidden(3, 3, true);
  table.SetRowHeightOnly(4, 4, 600);
  table.SetColHidden(3, 3, true);
  table.SetColWidth(4, 600);
  for (const axis of [true, false]) {
    expect(CellsAt(view, 2, 1, 99, axis)).toBe(4);
    expect(CellsAt(view, 2, 1, 100, axis)).toBe(5);
    expect(CellsAt(view, 7, -1, 100, axis)).toBe(5);
    expect(CellsAt(view, 0, -1, 100, axis)).toBe(0);
  }
});

it("preserves the source terminal-row correction for the first overflowing cell", /** Checks the vertical edge correction in the native range walk. @returns Nothing. */ () => {
  const { doc, table, view } = fixture();
  table.SetColWidth(doc.MaxCol(), 300);
  expect(CellsAt(view, doc.MaxRow(), 1, 5, false)).toBe(1);
  expect(CellsAt(view, doc.MaxCol(), 1, 5, true)).toBe(0);
  expect(CellsAt(view, 1, -1, 5, false)).toBe(1);
  expect(CellsAt(view, 1, -1, 5, true)).toBe(0);
});
