/** @fileoverview Native document row changes over actual formulas, broadcasting, geometry and worksheet stores. */
import { assert, expect, it } from "vitest";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { unicode, text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScCondFormatEntry, ScConditionMode, ScConditionalFormat } from "../../../inc/conditio";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { ScMarkData } from "../../../inc/markdata";
import { ScPostIt } from "../../../inc/postit";
import { ScRangeList } from "../../../inc/rangelst";
import { ScRangeData } from "../tool/rangenam";
import { ScOutlineTable } from "./olinetab";

/** Reads a live formula through its document's native grammar. @param doc - Actual workbook. @param at - Formula position. @returns Formula text. */
function formula(doc: ScDocument, at: ScAddress): string {
  const cell = doc.GetFormulaCell(at);
  assert(cell);
  return text(cell.GetFormula(doc.GetGrammar()));
}

it("ports testFormulaRefUpdateInsertRows through the actual document row operation", /** Moves values and references together in a full row and in a later partial column strip. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Formula"));
  for (let row = 1; row < 4; ++row) doc.SetValue(new ScAddress(1, row, 0), row);
  const original = new ScAddress(1, 4, 0);
  doc.SetFormula(original, unicode("=SUM(B2:B4)"), doc.GetGrammar());
  expect(doc.GetValue(original)).toBe(6);
  expect(doc.InsertRow(new ScRange(0, 0, 0, doc.MaxCol(), 1, 0))).toBe(true);
  const target = new ScAddress(1, 6, 0);
  expect(formula(doc, target)).toBe("=SUM(B4:B6)");
  expect(doc.GetValue(target)).toBe(6);
  expect(doc.InsertRow(new ScRange(1, 4, 0, 1, 4, 0))).toBe(true);
  const second = new ScAddress(1, 7, 0);
  expect(formula(doc, second)).toBe("=SUM(B4:B7)");
  expect(doc.GetValue(second)).toBe(6);
  doc.SetValue(new ScAddress(1, 4, 0), 7);
  expect(doc.GetValue(second)).toBe(13);
});

it("ports testFormulaRefUpdateDeleteAndShiftUp with original reference undo coordinates", /** Verifies that the surviving range is listening after the operation. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Test"));
  for (let row = 2; row <= 6; ++row) doc.SetValue(new ScAddress(0, row, 0), row - 1);
  const old = new ScAddress(0, 7, 0);
  doc.SetFormula(old, unicode("=SUM(A3:A7)"), doc.GetGrammar());
  expect(doc.GetValue(old)).toBe(15);

  const undo = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
  undo.InitUndo(doc, 0, 0);
  doc.DeleteRow(0, 0, doc.MaxCol(), 0, 3, 2, undo);
  const current = new ScAddress(0, 5, 0);
  expect(formula(undo, old)).toBe("=SUM(A3:A7)");
  expect(formula(doc, current)).toBe("=SUM(A3:A5)");
  expect(doc.GetValue(current)).toBe(10);
  doc.SetValue(new ScAddress(0, 4, 0), 7);
  expect(doc.GetValue(current)).toBe(12);
});

it("invalidates references to the last row and restores ordinary calculation state", /** Exercises the native virtual max-row-count shift. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Data"));
  const row = doc.MaxRow(),
    value = new ScAddress(0, row, 0);
  doc.SetValue(value, 8);
  const at = new ScAddress(1, 0, 0);
  doc.SetFormula(at, unicode(`=$A$${row + 1}`), doc.GetGrammar());
  expect(doc.GetValue(at)).toBe(8);
  doc.SetAutoCalc(true);
  doc.DeleteRow(new ScRange(value));
  expect(doc.GetFormulaCell(at)?.GetErrCode()).toBe(FormulaError.NoRef);
  expect(doc.GetValue(value)).toBe(0);
  expect(doc.GetAutoCalc()).toBe(true);
});

it("keeps marked-sheet chunks independent and tracks cells from other sheets", /** Runs a shared reference stage across two disjoint sheet selections. @returns Nothing. */ () => {
  const doc = new ScDocument();
  for (const [tab, name] of ["First", "Middle", "Last"].entries()) {
    doc.InsertTab(tab, unicode(name));
    doc.SetValue(new ScAddress(0, 2, tab), tab + 1);
  }
  const at = new ScAddress(2, 0, 1);
  doc.SetFormula(at, unicode("=First.A3+Last.A3"), doc.GetGrammar());
  expect(doc.GetValue(at)).toBe(4);
  const marks = new ScMarkData(doc.GetSheetLimits());
  marks.SetSelectedTabs([0, 2]);
  expect(doc.InsertRow(0, 1, 0, 1, 1, 1, null, marks)).toBe(true);
  expect(doc.GetValue(new ScAddress(0, 3, 0))).toBe(1);
  expect(doc.GetValue(new ScAddress(0, 2, 1))).toBe(2);
  expect(doc.GetValue(new ScAddress(0, 3, 2))).toBe(3);
  doc.SetValue(new ScAddress(0, 3, 0), 10);
  expect(doc.GetValue(at)).toBe(13);
  doc.DeleteRow(0, 1, 0, 1, 1, 1, null, null, marks);
  expect(doc.GetValue(new ScAddress(0, 2, 0))).toBe(10);
  expect(doc.GetValue(new ScAddress(0, 2, 1))).toBe(2);
  expect(doc.GetValue(new ScAddress(0, 2, 2))).toBe(3);
  doc.SetValue(new ScAddress(0, 2, 2), 9);
  expect(doc.GetValue(at)).toBe(19);
});

it("preserves row metadata, manual page breaks and note identity across vertical edits", /** Moves original metadata stores only on whole-row operations. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Data"));
  const table = doc.FetchTable(0);
  assert(table);
  table.SetRowHeightOnly(2, 2, 600);
  table.SetManualHeight(2, 2, true);
  table.SetRowHidden(3, 3, true);
  table.getFilterData().setRowFiltered(3, 3, true);
  table.SetRowBreak(3, false, true);
  const original = new ScAddress(1, 3, 0);
  const note = new ScPostIt(false, "Note");
  doc.SetNote(original, note);
  const outline = new ScOutlineTable();
  const group = outline.GetRowArray().Insert(2, 3);
  assert(group);
  table.SetOutlineTable(outline);
  expect(doc.InsertRow(new ScRange(0, 3, 0, doc.MaxCol(), 3, 0))).toBe(true);
  expect(table.GetRowHeight(3, false)).toBe(600);
  expect(table.RowHidden(3)).toBe(true);
  expect(table.getFilterData().rowFiltered(3)).toBe(true);
  expect(table.RowHidden(4)).toBe(true);
  expect(table.getFilterData().rowFiltered(4)).toBe(true);
  const breaks = new Set<number>();
  table.GetAllRowBreaks(breaks, false, true);
  expect(breaks).toEqual(new Set([4]));
  expect(doc.GetNote(new ScAddress(1, 4, 0))).toBe(note);
  expect(table.GetOutlineTable()?.GetRowArray().GetEntries(0)[0]?.end).toBe(4);

  doc.DeleteRow(new ScRange(0, 3, 0, doc.MaxCol(), 3, 0));
  expect(doc.GetNote(original)).toBe(note);
  expect(table.RowHidden(3)).toBe(true);
  breaks.clear();
  table.GetAllRowBreaks(breaks, false, true);
  expect(breaks).toEqual(new Set([3]));
  expect(table.GetOutlineTable()?.GetRowArray().GetEntries(0)[0]?.end).toBe(3);
});

it("adopts the predecessor's conditional format in testCondFormatInsertRow", /** The range owner inherits coverage in addition to moving actual cell patterns. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Test"));
  const table = doc.FetchTable(0);
  assert(table);
  const conditional = new ScConditionalFormat(1, doc);
  const area = new ScRange(0, 0, 0, 3, 3, 0);
  conditional.SetRange(new ScRangeList(area));
  conditional.AddEntry(
    new ScCondFormatEntry(
      ScConditionMode.Direct,
      ["=B2"],
      doc,
      area.aStart,
      doc.GetGrammar(),
      "Result",
    ),
  );
  doc.AddCondFormatData(conditional.GetRange(), 0, 1);
  table.GetCondFormList().InsertNew(conditional);
  expect(doc.InsertRow(0, 0, doc.MaxCol(), 0, 4, 2)).toBe(true);
  expect(conditional.GetRange().size()).toBe(1);
  expect(conditional.GetRange().at(0).GetVars()).toEqual([0, 0, 0, 3, 5, 0]);
});

it("rejects an insertion that would discard cells before mutating formula or row state", /** Checks native admission and restoration of calculation and broadcaster switches. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Data"));
  const end = new ScAddress(0, doc.MaxRow(), 0);
  doc.SetValue(end, 17);
  const at = new ScAddress(1, 2, 0);
  doc.SetFormula(at, unicode("=ROW()"), doc.GetGrammar());
  doc.SetAutoCalc(true);
  expect(doc.InsertRow(new ScRange(0, 0, 0, doc.MaxCol(), 0, 0))).toBe(false);
  expect(doc.GetValue(end)).toBe(17);
  expect(doc.GetValue(at)).toBe(3);
  expect(doc.GetAutoCalc()).toBe(true);
  expect(doc.IsDelayedDeletingBroadcasters()).toBe(false);
});

it("restarts a formula group that joins across the deleted rows", /** Verifies the document rebuilds listening for all surviving group members. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Data"));
  const source = new ScAddress(0, 0, 0);
  doc.SetValue(source, 5);
  const upper = new ScAddress(1, 1, 0),
    lower = new ScAddress(1, 3, 0);
  doc.SetFormula(upper, unicode("=SUM($A$1:$A$2)"), doc.GetGrammar());
  doc.SetFormula(lower, unicode("=SUM($A$1:$A$2)"), doc.GetGrammar());
  expect(doc.GetValue(upper)).toBe(5);
  expect(doc.GetValue(lower)).toBe(5);
  doc.DeleteRow(new ScRange(1, 2, 0, 1, 2, 0));
  const moved = new ScAddress(1, 2, 0);
  const first = doc.GetFormulaCell(upper),
    second = doc.GetFormulaCell(moved);
  assert(first && second);
  expect(first.GetSharedLength()).toBe(2);
  expect(first.GetCellGroup()).toBe(second.GetCellGroup());
  expect(second.NeedsListening()).toBe(false);
  doc.SetValue(source, 17);
  expect(doc.GetValue(upper)).toBe(17);
  expect(doc.GetValue(moved)).toBe(17);
});

it("keeps the hidden outline's shortened tail when the inverse insertion is at its end", /** Exercises the native outline undo flag edge recorded in CALC-1005. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Data"));
  const sheet = doc.FetchTable(0);
  assert(sheet);
  const outline = new ScOutlineTable();
  assert(outline.GetRowArray().Insert(2, 4, true));
  sheet.SetOutlineTable(outline);
  const undoOutline: [boolean] = [true];
  doc.DeleteRow(0, 0, doc.MaxCol(), 0, 4, 1, null, undoOutline);
  expect(undoOutline[0]).toBe(false);
  const group = sheet.GetOutlineTable()?.GetRowArray().GetEntries(0)[0];
  assert(group);
  expect(group.end).toBe(3);
  expect(doc.InsertRow(new ScRange(0, 4, 0, doc.MaxCol(), 4, 0))).toBe(true);
  expect(group.end).toBe(3);
});

it("preserves native reference updates when an explicit sheet mark selects no sheets", /** Uses a named reference to observe the native empty mark range recorded in CALC-1006. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Data"));
  const at = new ScAddress(0, 3, 0);
  doc.SetValue(at, 17);
  const name = new ScRangeData(doc, "StoredCell", new ScAddress());
  name.CompileRangeData("$A$4", doc.GetGrammar());
  assert(doc.GetRangeName()?.insert(name));
  const marks = new ScMarkData(doc.GetSheetLimits());
  expect(marks.GetSelectedTabs().size).toBe(0);
  expect(doc.InsertRow(0, 0, 0, 0, 1, 1, null, marks)).toBe(true);
  expect(doc.GetValue(at)).toBe(17);
  const adjusted = new ScRange();
  expect(name.IsValidReference(adjusted)).toBe(true);
  expect(adjusted.aStart.Row()).toBe(4);
});
