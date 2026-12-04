/** @fileoverview Source-derived scenarios for the structural formula phase on actual Calc columns. */
import { assert, expect, it, vi } from "vitest";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { UpdateRefMode } from "../../../inc/global";
import { EndListeningContext, StartListeningContext } from "../../../inc/listenercontext";
import { RefUpdateContext } from "../../../inc/refupdatecontext";
import { ScSingleRefToken } from "../../../inc/token";
import { unicode, text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScFormulaCell } from "./formulacell";
import { ScChangeTrack } from "../tool/chgtrack";

/** Adds an actual relative or range formula using the native token owner. @param doc - Document. @param col - Column. @param row - Row. @param source - Formula input. @returns Adopted cell. */
function putFormula(doc: ScDocument, col: number, row: number, source: string): ScFormulaCell {
  const pos = new ScAddress(col, row, 0);
  const cell = new ScFormulaCell(doc, pos, unicode(source), doc.GetGrammar());
  doc.SetFormulaCell(pos, cell);
  return cell;
}

/** Reads the formula with the actual document grammar. @param cell - Actual cell. @returns Formula source. */
function formula(cell: ScFormulaCell): string {
  return text(cell.GetFormula(cell.GetDocument().GetGrammar()));
}

/** Creates an original shifted range, excluding removed rows. @param doc - Actual document. @param left - First column. @param right - Last column. @param row - First shifted row. @param delta - Signed row offset. @returns Native context. */
function shiftRows(
  doc: ScDocument,
  left: number,
  right: number,
  row: number,
  delta: number,
): RefUpdateContext {
  const context = new RefUpdateContext(doc);
  context.meMode = UpdateRefMode.URM_INSDEL;
  context.maRange.assign(new ScRange(left, row, 0, right, doc.MaxRow(), 0));
  context.mnRowDelta = delta;
  return context;
}

it("ports the moved range-formula position and tokens of testFormulaRefUpdateInsertRows", /** Exercises the column reference pass before inserting rows in the original data store. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Formula"));
  for (let value = 1; value <= 3; ++value) doc.SetValue(new ScAddress(1, value, 0), value);
  const sum = putFormula(doc, 1, 4, "=SUM(B2:B4)");
  expect(sum.GetValue()).toBe(6);
  const column = doc.FetchTable(0)?.FetchColumn(1);
  assert(column);
  const context = shiftRows(doc, 0, doc.MaxCol(), 0, 2);
  expect(column.UpdateReference(context)).toBe(true);
  expect(column.GetFormulaCell(4)).toBe(sum);
  expect(sum.aPos.Row()).toBe(6);
  column.InsertRow(0, 2);
  expect(column.GetFormulaCell(6)).toBe(sum);
  expect(formula(sum)).toBe("=SUM(B4:B6)");
  expect(sum.GetValue()).toBe(6);
  const regroup: number[] = [];
  context.maRegroupCols.getColumns(0, regroup);
  expect(regroup).toEqual([1]);
});

it("ports deletion and the first undo snapshot of testFormulaRefUpdateDeleteAndShiftUp", /** Tests the native token snapshot and postponed dirty flag around the actual store deletion. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Test"));
  for (let index = 0; index < 5; ++index) doc.SetValue(new ScAddress(0, index + 2, 0), index + 1);
  const sum = putFormula(doc, 0, 7, "=SUM(A3:A7)");
  expect(sum.GetValue()).toBe(15);
  const undo = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
  undo.InitUndo(doc, 0, 0);
  const column = doc.FetchTable(0)?.FetchColumn(0);
  assert(column);
  expect(column.UpdateReference(shiftRows(doc, 0, doc.MaxCol(), 5, -2), undo)).toBe(true);
  const old = undo.GetFormulaCell(new ScAddress(0, 7, 0));
  assert(old);
  expect(formula(old)).toBe("=SUM(A3:A7)");
  expect(sum.IsPostponedDirty()).toBe(true);
  column.DeleteRow(3, 2);
  column.StartListeners(new StartListeningContext(doc), true);
  column.SetDirtyIfPostponed();
  expect(sum.IsPostponedDirty()).toBe(false);
  expect(sum.aPos.Row()).toBe(5);
  expect(formula(sum)).toBe("=SUM(A3:A5)");
  expect(sum.GetValue()).toBe(10);
});

it("splits shared references at the deleted and shifted row boundaries in an untouched column", /** Shared references that resolve to different regions need independent token arrays. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Test"));
  const formulas = [];
  for (let row = 1; row <= 6; ++row) formulas.push(putFormula(doc, 1, row, `=A${row + 1}`));
  const [before, removedFirst, removedLast, shifted] = formulas;
  assert(before && removedFirst && removedLast && shifted);
  expect(before.GetSharedLength()).toBe(6);
  const column = doc.FetchTable(0)?.FetchColumn(1);
  assert(column);
  const context = shiftRows(doc, 0, 0, 4, -2);
  expect(column.UpdateReference(context)).toBe(true);
  expect(before.IsShared()).toBe(false);
  expect(removedFirst.GetCellGroup()).toBe(removedLast.GetCellGroup());
  expect(removedFirst.GetSharedLength()).toBe(2);
  expect(shifted.GetSharedLength()).toBe(3);
  expect(shifted.GetSharedTopRow()).toBe(4);
  const deleted = [...removedFirst.GetCode().RPNTokens()][0] as ScSingleRefToken;
  expect(deleted.GetSingleRef().IsRowDeleted()).toBe(true);
  expect(formula(shifted)).toBe("=A3");
  const regroup: number[] = [];
  context.maRegroupCols.getColumns(0, regroup);
  expect(regroup).toEqual([1]);
});

it("isolates the insertion-edge expansion within a shared range formula group", /** Preserves the native expansion transition even where the formula column stays put. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Test"));
  doc.SetExpandRefs(true);
  const before = putFormula(doc, 1, 0, "=SUM(A1:A2)");
  const edge = putFormula(doc, 1, 1, "=SUM(A2:A3)");
  const across = putFormula(doc, 1, 2, "=SUM(A3:A4)");
  const after = putFormula(doc, 1, 3, "=SUM(A4:A5)");
  expect(before.GetSharedLength()).toBe(4);
  const column = doc.FetchTable(0)?.FetchColumn(1);
  assert(column);
  column.UpdateReference(shiftRows(doc, 0, 0, 3, 1));
  expect(formula(before)).toBe("=SUM(A1:A2)");
  expect(formula(edge)).toBe("=SUM(A2:A4)");
  expect(formula(across)).toBe("=SUM(A3:A5)");
  expect(formula(after)).toBe("=SUM(A4:A6)");
});

it("relocates an intact shared group, defers its listeners, and stores an independent undo group", /** Tests the native shared callback and original-coordinate batch snapshot. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Test"));
  const top = putFormula(doc, 1, 4, "=SUM($A$1:$A$2)");
  const tail = putFormula(doc, 1, 5, "=SUM($A$1:$A$2)");
  const column = doc.FetchTable(0)?.FetchColumn(1);
  assert(column);
  const undo = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
  undo.InitUndo(doc, 0, 0);
  expect(top.GetCellGroup()).toBe(tail.GetCellGroup());
  const ctx = shiftRows(doc, 1, 1, 3, 2);
  expect(column.UpdateReference(ctx, undo)).toBe(true);
  expect(top.aPos.Row()).toBe(6);
  expect(tail.aPos.Row()).toBe(7);
  expect(top.NeedsListening()).toBe(true);
  expect(tail.NeedsListening()).toBe(true);
  const savedTop = undo.GetFormulaCell(new ScAddress(1, 4, 0));
  const savedTail = undo.GetFormulaCell(new ScAddress(1, 5, 0));
  assert(savedTop && savedTail);
  expect(savedTop.GetCellGroup()).toBe(savedTail.GetCellGroup());
  expect(savedTop.GetSharedLength()).toBe(2);
  expect(savedTop.GetCode()).not.toBe(top.GetCode());
  column.InsertRow(3, 2);
  column.StartListeners(new StartListeningContext(doc), true);
  expect(column.GetFormulaCell(6)).toBe(top);
  expect(column.GetFormulaCell(7)).toBe(tail);
  expect(top.NeedsListening()).toBe(false);
  expect(savedTop.aPos.Row()).toBe(4);
});

it("keeps LibreOffice's inverse shift offset during listener teardown for a stationary group", /** Records the old-position behavior in CALC-1001. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Test"));
  const top = putFormula(doc, 1, 3, "=A4");
  putFormula(doc, 1, 4, "=A5");
  expect(top.IsSharedTop()).toBe(true);
  const column = doc.FetchTable(0)?.FetchColumn(1);
  assert(column);
  const ended = vi.spyOn(top, "EndListeningTo");
  expect(column.UpdateReference(shiftRows(doc, 0, 0, 2, 1))).toBe(true);
  expect(top.aPos.Row()).toBe(3);
  const end = ended.mock.calls.at(-1)?.[0];
  assert(end instanceof EndListeningContext);
  expect(end.getOldPosition(top.aPos).Row()).toBe(2);
  expect(top.NeedsListening()).toBe(true);
});

it("leaves listener restart to the document in the change-track deletion-undo scope", /** Only normal structural updates mark individual listeners for restart. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Test"));
  const track = new ScChangeTrack(doc);
  doc.SetChangeTrack(track);
  expect(track.IsInDeleteUndo()).toBe(false);
  track.SetInDeleteUndo(true);
  const cell = putFormula(doc, 1, 0, "=A4");
  const column = doc.FetchTable(0)?.FetchColumn(1);
  assert(column);
  const ended = vi.spyOn(cell, "EndListeningTo");
  expect(column.UpdateReference(shiftRows(doc, 0, 0, 2, 1))).toBe(true);
  expect(formula(cell)).toBe("=A5");
  expect(ended).toHaveBeenCalledOnce();
  expect(cell.NeedsListening()).toBe(false);
});

it("postpones position-sensitive formula recalculation until the cell store moves", /** Tests the original on-reference-move flag with a reference-free formula. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Test"));
  const row = putFormula(doc, 1, 2, "=ROW()");
  expect(row.GetValue()).toBe(3);
  row.GetCode().SetRecalcModeOnRefMove();
  const column = doc.FetchTable(0)?.FetchColumn(1);
  assert(column);
  expect(column.UpdateReference(shiftRows(doc, 1, 1, 1, 1))).toBe(true);
  expect(row.IsPostponedDirty()).toBe(true);
  column.InsertRow(1, 1);
  column.SetDirtyIfPostponed();
  expect(row.GetValue()).toBe(4);
});
