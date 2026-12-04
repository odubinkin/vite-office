/** @fileoverview Core Calc horizontal strip regressions over genuine document, table and column owners. */
import { assert, expect, it } from "vitest";
import { SvxBrushItem } from "../../../../editeng/inc/brushitem";
import { COL_BLUE } from "../../../../tools/inc/color";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScCondFormatEntry, ScConditionalFormat, ScConditionMode } from "../../../inc/conditio";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { STD_COL_WIDTH, InsertDeleteFlags } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import { ScPostIt } from "../../../inc/postit";
import { ScPatternAttr } from "../../../inc/patattr";
import { ATTR_BACKGROUND } from "../../../inc/scitems";
import { ScRangeList } from "../../../inc/rangelst";
import { ScRangeData } from "../tool/rangenam";

/** Builds the actual source workbook with its original sheet names. @param names - Ordered sheet names. @returns Live workbook. */
function workbook(...names: string[]): ScDocument {
  const doc = new ScDocument();
  for (const [tab, name] of names.entries()) doc.InsertTab(tab, unicode(name));
  doc.SetAutoCalc(true);
  return doc;
}

/** Reads a real moved formula with the actual document grammar. @param doc - Workbook. @param at - Stored position. @returns Formula text. */
function formula(doc: ScDocument, at: ScAddress): string {
  const cell = doc.GetFormulaCell(at);
  assert(cell);
  return text(cell.GetFormula(doc.GetGrammar()));
}

it("ports testFormulaRefUpdateInsertColumns from its real cells and names", /** Exercises original absolute names, same-row semantics and listening after a real whole-column shift. @returns Nothing. */ () => {
  const doc = workbook("Formula");
  try {
    doc.SetExpandRefs(false);
    for (let row = 0; row < 3; ++row) doc.SetValue(new ScAddress(1, row, 0), row + 1);
    const definition = new ScAddress(0, 1, 0);
    const names = [
      ["RowRelativeRange", "$Formula.$B2"],
      ["EntireColumn", "$B:$B"],
      ["EntireRow", "$2:$2"],
    ] as const;
    const owner = doc.GetRangeName();
    assert(owner);
    for (const [name, symbol] of names) {
      const data = new ScRangeData(doc, name, definition);
      data.CompileRangeData(symbol, doc.GetGrammar());
      expect(owner.insert(data)).toBe(true);
    }
    for (const [col, row, value] of [
      [1, 3, "=SUM(B1:B3)"],
      [2, 1, "=RowRelativeRange"],
      [2, 2, "=SUM(EntireColumn)"],
      [2, 3, "=SUM(EntireRow)"],
    ] as const)
      doc.SetFormula(new ScAddress(col, row, 0), unicode(value), doc.GetGrammar());
    expect(doc.GetValue(new ScAddress(1, 3, 0))).toBe(6);
    expect(doc.InsertCol(new ScRange(0, 0, 0, 1, doc.MaxRow(), 0))).toBe(true);
    const origin = new ScAddress(3, 3, 0);
    expect(formula(doc, origin)).toBe("=SUM(D1:D3)");
    expect(doc.GetValue(origin)).toBe(6);
    expect(doc.GetValue(new ScAddress(4, 1, 0))).toBe(2);
    expect(doc.GetValue(new ScAddress(4, 2, 0))).toBe(12);
    expect(doc.GetValue(new ScAddress(4, 3, 0))).toBe(4);
    doc.SetValue(new ScAddress(3, 0, 0), 4);
    expect(doc.GetValue(origin)).toBe(9);
  } finally {
    doc.Dispose();
  }
});

it("ports testFormulaRefUpdateDeleteAndShiftLeft with a sparse reference undo document", /** Tests moved SUM tokens, listening and the unshifted reference snapshot. @returns Nothing. */ () => {
  const doc = workbook("Test");
  const undo = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
  try {
    for (let col = 2; col <= 6; ++col) doc.SetValue(new ScAddress(col, 0, 0), col - 1);
    const old = new ScAddress(7, 0, 0),
      current = new ScAddress(5, 0, 0);
    doc.SetFormula(old, unicode("=SUM(C1:G1)"), doc.GetGrammar());
    expect(doc.GetValue(old)).toBe(15);
    undo.InitUndo(doc, 0, 0);
    doc.DeleteCol(0, 0, doc.MaxRow(), 0, 3, 2, undo);
    expect(formula(undo, old)).toBe("=SUM(C1:G1)");
    expect(formula(doc, current)).toBe("=SUM(C1:E1)");
    expect(doc.GetValue(current)).toBe(10);
    doc.SetValue(new ScAddress(4, 0, 0), 10);
    expect(doc.GetValue(current)).toBe(15);
  } finally {
    undo.Dispose();
    doc.Dispose();
  }
});

it("ports testFormulaRefUpdateDeleteAndShiftLeft2 over two shared COUNT columns", /** Ensures invalidated shared ranges remain in moved formulas. @returns Nothing. */ () => {
  const doc = workbook("Test");
  try {
    for (let row = 0; row < 4; ++row) {
      doc.SetValue(new ScAddress(0, row, 0), row + 1);
      doc.SetFormula(new ScAddress(1, row, 0), unicode("=COUNT($A$1:$A$4)"), doc.GetGrammar());
      doc.SetFormula(new ScAddress(2, row, 0), unicode(`=COUNT(A${row + 1})`), doc.GetGrammar());
    }
    expect(doc.GetValue(new ScAddress(1, 0, 0))).toBe(4);
    expect(doc.GetValue(new ScAddress(2, 0, 0))).toBe(1);
    doc.DeleteCol(0, 0, doc.MaxRow(), 0, 0, 1);
    for (let row = 0; row < 4; ++row)
      for (let col = 0; col < 2; ++col)
        expect(doc.GetFormulaCell(new ScAddress(col, row, 0))?.GetErrCode()).toBe(
          FormulaError.NoRef,
        );
  } finally {
    doc.Dispose();
  }
});

it("ports testInsertColumnsWithFormulaCells and testNoteDeleteCol against live owners", /** Checks block ownership, real formulas, and disposal of notes belonging to deleted columns. @returns Nothing. */ () => {
  const doc = workbook("Tab1");
  try {
    const table = doc.FetchTable(0);
    assert(table);
    for (const col of [2, 4, 6])
      doc.SetFormula(new ScAddress(col, 2, 0), unicode("=1"), doc.GetGrammar());
    const firstNote = new ScAddress(2, 1, 0),
      note = new ScPostIt(false, "Hello");
    doc.SetNote(firstNote, note);
    expect(doc.InsertCol(0, 0, doc.MaxRow(), 0, 0, 2)).toBe(true);
    for (const col of [4, 6, 8]) {
      expect(table.FetchColumn(col)?.HasFormulaCell()).toBe(true);
      expect(doc.GetFormulaCell(new ScAddress(col, 2, 0))?.aPos.Col()).toBe(col);
    }
    expect(table.FetchColumn(2)?.HasFormulaCell()).toBe(false);
    expect(doc.GetNote(new ScAddress(4, 1, 0))).toBe(note);
    doc.DeleteCol(0, 0, doc.MaxRow(), 0, 4, 1);
    expect(doc.GetNote(new ScAddress(4, 1, 0))).toBeNull();
    expect(table.FetchColumn(5)?.HasFormulaCell()).toBe(true);
  } finally {
    doc.Dispose();
  }
});

it("moves only the selected rows, including note identity and shared-formula listeners", /** Exercises the real owned mdds transfer in both directions. @returns Nothing. */ () => {
  const doc = workbook("Test");
  try {
    const note = new ScPostIt(false, "Middle");
    for (let row = 0; row < 5; ++row) {
      doc.SetValue(new ScAddress(0, row, 0), row + 1);
      doc.SetFormula(
        new ScAddress(1, row, 0),
        unicode(`=SUM(A${row + 1}:A${row + 1})`),
        doc.GetGrammar(),
      );
    }
    const at = new ScAddress(1, 2, 0);
    const cell = doc.GetFormulaCell(at);
    doc.SetNote(at, note);
    expect(doc.InsertCol(new ScRange(1, 1, 0, 1, 3, 0))).toBe(true);
    const shifted = new ScAddress(2, 2, 0);
    expect(doc.GetFormulaCell(shifted)).toBe(cell);
    expect(doc.GetFormulaCell(shifted)?.aPos.equals(shifted)).toBe(true);
    expect(doc.GetNote(shifted)).toBe(note);
    expect(doc.GetFormulaCell(at)).toBeNull();
    expect(doc.GetValue(new ScAddress(1, 0, 0))).toBe(1);
    expect(doc.GetValue(new ScAddress(1, 4, 0))).toBe(5);
    doc.SetValue(new ScAddress(0, 2, 0), 14);
    expect(doc.GetValue(shifted)).toBe(14);
    doc.DeleteCol(new ScRange(1, 1, 0, 1, 3, 0));
    expect(doc.GetFormulaCell(at)).toBe(cell);
    expect(doc.GetNote(at)).toBe(note);
    doc.SetValue(new ScAddress(0, 2, 0), 8);
    expect(doc.GetValue(at)).toBe(8);
  } finally {
    doc.Dispose();
  }
});

it("moves whole-column widths, outline entries, visibility, filter state and manual breaks", /** Exercises original geometry owners and their inverse movement. @returns Nothing. */ () => {
  const doc = workbook("Test");
  try {
    const table = doc.FetchTable(0);
    assert(table);
    table.SetColWidth(2, 1880);
    table.SetColWidth(3, 2560);
    table.SetColHidden(3, 3, true);
    table.getFilterData().setColFiltered(3, 3, true);
    table.StartOutlineTable().GetColArray().Insert(3, 4, true);
    table.SetColBreak(3, false, true);
    expect(doc.InsertCol(0, 0, doc.MaxRow(), 0, 2, 2)).toBe(true);
    expect(
      [2, 3, 4, 5].map(
        /** Reads width independent of visibility. @param col - Worksheet column. @returns Width. */
        (col) => table.GetColWidth(col, false),
      ),
    ).toEqual([1880, 2560, 1880, 2560]);
    expect(table.ColHidden(5)).toBe(true);
    expect(table.getFilterData().columnFiltered(5)).toBe(true);
    expect(table.GetOutlineTable()?.GetColArray().GetEntries(0)[0]?.start).toBe(5);
    const breaks = new Set<number>();
    table.GetAllColBreaks(breaks, false, true);
    expect([...breaks]).toEqual([5]);
    doc.DeleteCol(0, 0, doc.MaxRow(), 0, 2, 2);
    breaks.clear();
    expect(table.GetColWidth(2, false)).toBe(1880);
    expect(table.ColHidden(3)).toBe(true);
    expect(table.getFilterData().columnFiltered(3)).toBe(true);
    table.GetAllColBreaks(breaks, false, true);
    expect([...breaks]).toEqual([3]);
  } finally {
    doc.Dispose();
  }
});

it("inherits the condition on adjacent inserted columns in testCondFormatInsertCol", /** Uses the native condition range and pattern flags. @returns Nothing. */ () => {
  const doc = workbook("Test");
  try {
    const table = doc.FetchTable(0);
    assert(table);
    const area = new ScRange(0, 0, 0, 3, 3, 0);
    const condition = new ScConditionalFormat(1, doc);
    condition.SetRange(new ScRangeList(area));
    condition.AddEntry(
      new ScCondFormatEntry(
        ScConditionMode.Direct,
        ["=B2"],
        doc,
        area.aStart,
        doc.GetGrammar(),
        "Result",
      ),
    );
    doc.AddCondFormatData(condition.GetRange(), 0, 1);
    table.GetCondFormList().InsertNew(condition);
    expect(doc.InsertCol(0, 0, doc.MaxRow(), 0, 4, 2)).toBe(true);
    expect(condition.GetRange().at(0).GetVars()).toEqual([0, 0, 0, 5, 3, 0]);
  } finally {
    doc.Dispose();
  }
});

it("retains the first reference chunk on disjoint selected sheets (CALC-1007)", /** Separates the native broadcast and reference loops from actual sheet ownership. @returns Nothing. */ () => {
  const doc = workbook("First", "Middle", "Last");
  try {
    for (const tab of [0, 1, 2]) doc.SetValue(new ScAddress(1, 0, tab), tab + 1);
    const at = new ScAddress(0, 1, 1);
    doc.SetFormula(at, unicode("=First.B1+Last.B1"), doc.GetGrammar());
    expect(doc.GetValue(at)).toBe(4);
    const marks = new ScMarkData(doc.GetSheetLimits());
    marks.SetSelectedTabs([0, 2]);
    expect(doc.InsertCol(0, 0, doc.MaxRow(), 0, 0, 1, null, marks)).toBe(true);
    expect(formula(doc, at)).toBe("=First.D1+Last.B1");
    expect(doc.GetValue(new ScAddress(2, 0, 0))).toBe(1);
    expect(doc.GetValue(new ScAddress(1, 0, 1))).toBe(2);
    expect(doc.GetValue(new ScAddress(2, 0, 2))).toBe(3);
  } finally {
    doc.Dispose();
  }
});

it("preserves the native terminal column admission and note swap (CALC-1008)", /** Covers last-column contents and notes through the original full-height movement. @returns Nothing. */ () => {
  const doc = workbook("Test");
  try {
    const at = new ScAddress(doc.MaxCol(), 0, 0);
    const first = doc.MaxCol() - 1;
    const note = new ScPostIt(false, "Terminal note");
    const table = doc.FetchTable(0);
    assert(table);
    table.SetColWidth(first, 1880);
    doc.SetNote(at, note);
    doc.SetValue(at, 23);
    expect(doc.InsertCol(0, 0, doc.MaxRow(), 0, first, 1)).toBe(false);
    expect(doc.GetNote(at)).toBe(note);
    doc.FetchTable(0)?.FetchColumn(at.Col())?.DeleteArea(0, 0, InsertDeleteFlags.VALUE);
    expect(doc.GetValue(at)).toBe(0);
    expect(doc.InsertCol(0, 0, doc.MaxRow(), 0, first, 1)).toBe(true);
    expect(doc.GetNote(new ScAddress(first, 0, 0))).toBe(note);
    expect(table.GetColWidth(first, false)).toBe(STD_COL_WIDTH);
    expect(table.GetColWidth(at.Col(), false)).toBe(1880);
    expect(doc.GetNote(at)).toBeNull();
  } finally {
    doc.Dispose();
  }
});

it("invalidates references to the terminal column on deletion", /** Checks native reference processing for the virtual incoming strip. @returns Nothing. */ () => {
  const doc = workbook("Test");
  try {
    const last = doc.MaxCol();
    const at = new ScAddress(0, 2, 0);
    doc.SetValue(new ScAddress(last, 0, 0), 23);
    doc.SetFormula(at, unicode("=$XFD$1"), doc.GetGrammar());
    expect(doc.GetValue(at)).toBe(23);
    doc.DeleteCol(0, 0, doc.MaxRow(), 0, last, 1);
    expect(doc.GetFormulaCell(at)?.GetErrCode()).toBe(FormulaError.NoRef);
    expect(doc.GetValue(new ScAddress(last, 0, 0))).toBe(0);
  } finally {
    doc.Dispose();
  }
});

it("ports testBackgroundColorDeleteColumn with the original sparse full-height attribute", /** Moves canonical attributes even on rows without cell values. @returns Nothing. */ () => {
  const doc = workbook("Table1");
  try {
    for (const [col, row, number] of [
      [1, 0, 1],
      [2, 1, 2],
      [3, 4, 3],
    ] as const)
      doc.SetValue(new ScAddress(col, row, 0), number);
    const pattern = new ScPatternAttr(doc.getCellAttributeHelper());
    try {
      pattern.ItemSetPut(new SvxBrushItem(COL_BLUE, ATTR_BACKGROUND));
      doc.ApplyPatternAreaTab(3, 0, 3, doc.MaxRow(), 0, pattern);
    } finally {
      pattern.Dispose();
    }
    doc.DeleteCol(new ScRange(9, 0, 0, 9, doc.MaxRow(), 0));
    const old = doc.GetPattern(new ScAddress(3, 1000, 0))?.GetItem(ATTR_BACKGROUND) as SvxBrushItem;
    expect(old.GetColor().equals(COL_BLUE)).toBe(true);
    doc.DeleteCol(new ScRange(1, 0, 0, 1, doc.MaxRow(), 0));
    const moved = doc
      .GetPattern(new ScAddress(2, 1000, 0))
      ?.GetItem(ATTR_BACKGROUND) as SvxBrushItem;
    expect(moved.GetColor().equals(COL_BLUE)).toBe(true);
  } finally {
    doc.Dispose();
  }
});

it("reuses the first reference interval during disjoint deletion as well (CALC-1007)", /** Exercises the original horizontal delete loop separately from insertion. @returns Nothing. */ () => {
  const doc = workbook("First", "Middle", "Last");
  try {
    for (const tab of [0, 1, 2]) doc.SetValue(new ScAddress(4, 0, tab), tab + 1);
    const at = new ScAddress(0, 1, 1);
    doc.SetFormula(at, unicode("=First.E1+Last.E1"), doc.GetGrammar());
    const marks = new ScMarkData(doc.GetSheetLimits());
    marks.SetSelectedTabs([0, 2]);
    doc.DeleteCol(0, 0, doc.MaxRow(), 0, 0, 1, null, null, marks);
    expect(formula(doc, at)).toBe("=First.C1+Last.E1");
    expect(doc.GetValue(new ScAddress(3, 0, 0))).toBe(1);
    expect(doc.GetValue(new ScAddress(4, 0, 1))).toBe(2);
    expect(doc.GetValue(new ScAddress(3, 0, 2))).toBe(3);
  } finally {
    doc.Dispose();
  }
});
