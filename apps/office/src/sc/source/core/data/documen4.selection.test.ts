/** @fileoverview Selection aggregation acceptance ported from sc/qa/unit/ucalc.cxx. */
import { expect, it } from "vitest";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScSubTotalFunc as Func } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import { ScRangeList } from "../../../inc/rangelst";
import { ScDocument } from "./document";
import { GetSelectionFunction } from "./documen4.selection";

/** Creates a worksheet model with the supplied source sheet name. @param document - Test workbook. @param index - Sheet index. @returns Nothing. */
function insertSheet(document: ScDocument, index: number): void {
  const name = unicode(`Test${index}`);
  try {
    document.InsertTab(index, name);
  } finally {
    name.dispose();
  }
}

/** Writes a source literal or formula using the native string entry. @param document - Actual workbook. @param column - Column. @param row - Row. @param value - Input. @returns Nothing. */
function setString(document: ScDocument, column: number, row: number, value: string): void {
  const input = unicode(value);
  try {
    document.SetString(new ScAddress(column, row, 0), input);
  } finally {
    input.dispose();
  }
}

it("ports testSelectionFunction for disjoint selections, hidden rows, cursor and sheet groups", /** Checks source selection aggregation rather than the formula input UI. @returns Nothing. */ () => {
  const doc = new ScDocument();
  try {
    insertSheet(doc, 0);
    setString(doc, 1, 1, "=1");
    doc.SetValue(new ScAddress(1, 2, 0), 2);
    doc.SetValue(new ScAddress(1, 3, 0), 3);
    setString(doc, 1, 4, "A");
    setString(doc, 1, 5, "B");
    setString(doc, 1, 6, '="C"');
    setString(doc, 1, 7, "D");
    doc.SetValue(new ScAddress(3, 1, 0), 4);
    doc.SetValue(new ScAddress(3, 2, 0), 5);
    doc.SetValue(new ScAddress(3, 3, 0), 6);
    const rich = unicode("Rich\nText");
    try {
      doc.SetTextCell(new ScAddress(3, 4, 0), rich);
    } finally {
      rich.dispose();
    }
    setString(doc, 3, 5, "E");

    const ranges = new ScRangeList(new ScRange(1, 1, 0, 1, 7, 0));
    ranges.push_back(new ScRange(3, 1, 0, 3, 7, 0));
    const mark = new ScMarkData(doc.GetSheetLimits());
    mark.MarkFromRangeList(ranges, true);
    const funcs = [
      Func.AVE,
      Func.CNT2,
      Func.CNT,
      Func.MAX,
      Func.MIN,
      Func.SUM,
      Func.SELECTION_COUNT,
    ];
    /** Reads the represented functions in test fixture order. @param cursor - Active position. @param marks - Selection. @returns Results. */
    function read(cursor: ScAddress, marks: ScMarkData) {
      return funcs.map(
        /** Runs one source function. @param func - Status function. @returns Result. */
        (func) => GetSelectionFunction(doc, func, cursor, marks),
      );
    }
    expect(read(new ScAddress(), mark)).toEqual([3.5, 12, 6, 6, 1, 21, 14]);
    doc.FetchTable(0)?.SetRowHidden(3, 3, true);
    doc.FetchTable(0)?.SetRowHidden(5, 5, true);
    expect(read(new ScAddress(), mark)).toEqual([3, 8, 4, 5, 1, 12, 10]);
    const empty = new ScMarkData(doc.GetSheetLimits());
    expect(read(new ScAddress(3, 2, 0), empty)).toEqual([5, 1, 1, 5, 5, 5, 1]);
    expect(read(new ScAddress(1, 6, 0), empty)).toEqual([undefined, 1, 0, 0, 0, 0, 1]);

    insertSheet(doc, 1);
    insertSheet(doc, 2);
    for (let tab = 0; tab < 3; ++tab) {
      doc.SetValue(new ScAddress(1, 1, tab), 1 << (tab * 2));
      doc.SetValue(new ScAddress(2, 2, tab), 2 << (tab * 2));
    }
    const separate = new ScRangeList(new ScRange(1, 1, 0));
    separate.push_back(new ScRange(2, 2, 0));
    mark.MarkFromRangeList(separate, true);
    mark.SelectTable(2, true);
    expect(GetSelectionFunction(doc, Func.SUM, new ScAddress(), mark)).toBe(51);
  } finally {
    doc.Dispose();
  }
});
