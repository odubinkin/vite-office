/** @fileoverview Native vertical row operations over real column stores and canonical formatting. */
import { assert, expect, it } from "vitest";
import { ScAddress } from "../../../inc/address";
import { ScMergeAttr, ScMF, type ScMergeFlagAttr } from "../../../inc/attrib";
import { ScDocument } from "../../../inc/document";
import { ScFormulaCell } from "../../../inc/formulacell";
import { ScPostIt } from "../../../inc/postit";
import { ATTR_MERGE_FLAG } from "../../../inc/scitems";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAttrArray } from "./attarray";

/** Returns actual inherited flags. @param attrs - Real owner. @param row - Queried row. @returns Flags. */
function flags(attrs: ScAttrArray, row: number): number {
  return (attrs.GetPattern(row)?.GetItem(ATTR_MERGE_FLAG) as ScMergeFlagAttr).GetValue();
}

it("extends predecessor runs on insert and fills the first rows with the default pattern", /** Follows native attribute inheritance and tdf#140027. @returns Nothing. */ () => {
  const doc = new ScDocument();
  const attrs = new ScAttrArray(0, 0, doc);
  attrs.ApplyFlags(0, 1, ScMF.Scenario | ScMF.Auto);
  attrs.InsertRow(2, 2);
  expect(flags(attrs, 1)).toBe(ScMF.Scenario | ScMF.Auto);
  expect(flags(attrs, 2)).toBe(ScMF.Scenario);
  expect(flags(attrs, 3)).toBe(ScMF.Scenario);
  expect(flags(attrs, 4)).toBe(ScMF.NONE);
  attrs.InsertRow(0, 1);
  expect(flags(attrs, 0)).toBe(ScMF.NONE);
  expect(attrs.GetPattern(0)).toBe(doc.getCellAttributeHelper().getDefaultCellAttribute());
  expect(flags(attrs, 1)).toBe(ScMF.Scenario | ScMF.Auto);
  expect(flags(attrs, 3)).toBe(ScMF.Scenario);
  attrs.Dispose();
});

it("keeps the original merge anchor without copying it into the inserted row", /** Exercises the inherited merge-item reset on the real column. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Data"));
  const column = doc.FetchTable(0)?.FetchColumn(0);
  assert(column);
  doc.ApplyAttr(0, 2, 0, new ScMergeAttr(2, 1));
  column.InsertRow(3, 1);
  expect(column.IsMerged(2)).toBe(true);
  expect(column.IsMerged(3)).toBe(false);
});

it("joins canonical formatting runs on deletion and clears overlap, but keeps surviving scenario flags in the tail", /** Covers the run seam and original last-run handling. @returns Nothing. */ () => {
  const doc = new ScDocument(),
    max = doc.MaxRow();
  const attrs = new ScAttrArray(0, 0, doc);
  attrs.ApplyFlags(0, 1, ScMF.Scenario);
  attrs.ApplyFlags(4, 5, ScMF.Scenario);
  attrs.ApplyFlags(max - 2, max, ScMF.Scenario | ScMF.Ver | ScMF.Auto);
  attrs.DeleteRow(2, 2);
  const first: [number] = [0],
    last: [number] = [0];
  expect(attrs.GetPatternRange(first, last, 2)).toBe(attrs.GetPattern(0));
  expect([first[0], last[0]]).toEqual([0, 3]);
  expect(flags(attrs, max - 2)).toBe(ScMF.Scenario | ScMF.Ver | ScMF.Auto);
  expect(flags(attrs, max - 1)).toBe(ScMF.Scenario);
  expect(flags(attrs, max)).toBe(ScMF.Scenario);
  attrs.Dispose();
});

it("moves cell, text, note and broadcaster stores over the same insertion and deletion", /** Exercises column storage ownership with the broadcaster of an independent formula. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Data"));
  const address = new ScAddress(0, 3, 0),
    note = new ScPostIt(false, "Attached");
  doc.SetValue(address, 17);
  doc.SetNote(address, note);
  const listener = new ScFormulaCell(doc, new ScAddress(1, 0, 0), unicode("=A4"), doc.GetGrammar());
  listener.StartListeningTo(doc);
  const column = doc.FetchTable(0)?.FetchColumn(0);
  assert(column);
  const broadcaster = column.GetBroadcaster(3),
    text = column.GetCellTextAttr(3);
  assert(broadcaster);
  assert(text);

  column.InsertRow(2, 2);
  expect(column.GetValue(5)).toBe(17);
  expect(column.GetCellTextAttr(3)).toBeNull();
  expect(column.GetCellNote(3)).toBeNull();
  expect(column.GetBroadcaster(3)).toBeNull();
  expect(column.GetCellTextAttr(5)).toBe(text);
  expect(column.GetCellNote(5)).toBe(note);
  expect(column.GetBroadcaster(5)).toBe(broadcaster);

  column.DeleteRow(2, 2);
  expect(column.GetValue(3)).toBe(17);
  expect(column.GetCellTextAttr(3)).toBe(text);
  expect(column.GetCellNote(3)).toBe(note);
  expect(column.GetBroadcaster(3)).toBe(broadcaster);
  expect(column.GetCellStore().size()).toBe(doc.GetMaxRowCount());
  expect(column.GetCellAttrStore().size()).toBe(doc.GetMaxRowCount());
  listener.EndListeningTo(doc);
});

it("updates formula positions and reports the joined deletion boundary", /** Covers the column storage and grouping portion of native testFormulaRefUpdate. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Data"));
  const before = new ScAddress(2, 0, 0),
    after = new ScAddress(2, 2, 0);
  const upper = new ScFormulaCell(doc, before, unicode("=1"), doc.GetGrammar());
  const lower = new ScFormulaCell(doc, after, unicode("=1"), doc.GetGrammar());
  doc.SetFormulaCell(before, upper);
  doc.SetFormulaCell(after, lower);
  const column = doc.FetchTable(0)?.FetchColumn(2);
  assert(column);
  doc.SetAutoCalc(true);
  const joined: ScAddress[] = [];
  column.DeleteRow(1, 1, joined);
  expect(lower.aPos.Row()).toBe(1);
  expect(column.GetFormulaCell(1)).toBe(lower);
  expect(column.GetFormulaCell(2)).toBeNull();
  expect(lower.GetCellGroup()).toBe(upper.GetCellGroup());
  expect(upper.GetCellGroup()?.mnLength).toBe(2);
  expect(joined).toEqual([new ScAddress(2, 1, 0)]);
  expect(doc.GetAutoCalc()).toBe(true);
});

it("shifts notes when cell storage is already empty below the deletion", /** Exercises the early return after note storage has shifted. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Data"));
  const last = doc.MaxRow(),
    note = new ScPostIt(false, "End marker");
  doc.SetNote(new ScAddress(0, last, 0), note);
  const column = doc.FetchTable(0)?.FetchColumn(0);
  assert(column);
  column.DeleteRow(last - 1, 1);
  expect(column.GetCellNotesMaxRow()).toBe(last - 1);
  expect(column.GetCellNote(last - 1)).toBe(note);
  expect(column.GetCellNote(last)).toBeNull();
});
