/** @fileoverview Native Detective scan across sparse full-sheet attribute runs. */
import { expect, it } from "vitest";
import { FormulaGrammar } from "../../../../formula/inc/grammar";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { SfxUInt32Item } from "../../../../svl/inc/intitem";
import { ScAddress } from "../../../inc/address";
import { ATTR_VALIDDATA } from "../../../inc/scitems";
import { ScConditionMode } from "../data/conditio.entry";
import { ScDocument } from "../data/document";
import { ScValidationData, ScValidationMode } from "../data/validat";
import { MarkInvalid, SC_DET_MAXCIRCLE } from "./detfunc";

it("counts covered and empty invalid cells toward the native Detective limit without allocating columns", /** Exercises the source mark scan over one native pattern run. @returns Nothing. */ () => {
  const doc = new ScDocument();
  const sheetName = unicode("Sheet1");
  const position = new ScAddress(0, 0, 0);
  try {
    doc.InsertTab(0, sheetName);
    const table = doc.FetchTable(0);
    if (!table) throw new Error("Missing worksheet.");
    table.SetMergedCells(0, 0, 0, 1);
    const rule = new ScValidationData(
      ScValidationMode.Whole,
      ScConditionMode.Equal,
      ["5"],
      doc,
      position,
      FormulaGrammar.Grammar.GRAM_NATIVE,
    );
    rule.SetIgnoreBlank(false);
    const item = new SfxUInt32Item(ATTR_VALIDDATA, doc.AddValidationEntry(rule));
    try {
      for (let row = 0; row <= SC_DET_MAXCIRCLE; row++) doc.ApplyAttr(0, row, 0, item);
      const columns = table.GetAllocatedColumnsCount();
      const result = MarkInvalid(doc, 0);
      expect(result.count).toBe(SC_DET_MAXCIRCLE);
      expect(result.overflow).toBe(true);
      expect(result.circles).toHaveLength(SC_DET_MAXCIRCLE - 1);
      expect(result.circles[0]).toEqual({ column: 0, row: 0 });
      expect(result.circles[1]).toEqual({ column: 0, row: 2 });
      expect(table.GetAllocatedColumnsCount()).toBe(columns);
    } finally {
      item.Dispose();
      rule.Dispose();
    }
  } finally {
    sheetName.dispose();
    doc.Dispose();
  }
});
