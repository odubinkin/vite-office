/** @fileoverview Native paragraph FillPreview flattens actual owned/factory styles without materializing document state, dirtying the document or changing history. */
import { MapUnit } from "../../../../tools/inc/mapunit";
import { Size } from "../../../../tools/inc/gen";
import { setupStylePreviewFonts } from "../../../../svx/source/tbxctrls/tbcontrl.stylepreview";
import { afterEach, expect, it } from "vitest";
import { createWriterDocumentSession } from "../../../browser/composition/writer-module";
import {
  flattenSwFormatForPreview,
  getListStyleItemSet,
  getParagraphStyleItemSetForPreview,
  getStyleListPreviewItemSet,
  setListStyleItemSet,
} from "./docstyle";
import { SvxNumberFormat, SvxNumBulletItem } from "../../../../editeng/inc/numitem";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import {
  SvxFontHeightItem,
  SvxWeightItem,
  SvxFontItem,
} from "../../../../editeng/source/items/textitem";
import type { SwNumRuleItem } from "../../core/para/paratr";
import {
  RES_CHRATR_FONT,
  RES_CHRATR_FONTSIZE,
  RES_CHRATR_WEIGHT,
  RES_PARATR_NUMRULE,
} from "../../../inc/hintids";
import { FontWeight } from "../../../../tools/inc/fontenum";
import { Font } from "../../../../vcl/source/font/font";
import {
  setStylePreviewFontName,
  setStylePreviewFontStyle,
} from "../../../../svx/source/tbxctrls/tbcontrl.stylepreview";
import * as slot from "../../../../editeng/inc/editids";
const sessions: ReturnType<typeof createWriterDocumentSession>[] = [];
afterEach(
  /** Releases actual frame/document ownership. @returns Nothing. */ () => {
    for (const session of sessions.splice(0)) session.Close();
  },
);

/** Creates actual source owners, without a style provider facade. @returns Frame and document. */
function fixture() {
  const session = createWriterDocumentSession();
  sessions.push(session);
  return { ...session, document: session.docShell.GetDoc() };
}

it("supplies actual flattened Writer items to each native style preview font group", /** Crosses the actual document pool, temporary builtin resolution and SVX slot consumers. @returns Nothing. */ () => {
  const f = fixture(),
    doc = f.document;
  const before = [...doc.GetTextFormatColls()];
  const set = getParagraphStyleItemSetForPreview(doc, "heading-1");
  if (set === undefined) throw new Error("Expected the actual builtin preview item set.");
  for (const [fontSlot, postureSlot, weightSlot] of [
    [slot.SID_ATTR_CHAR_FONT, slot.SID_ATTR_CHAR_POSTURE, slot.SID_ATTR_CHAR_WEIGHT],
    [slot.SID_ATTR_CHAR_CJK_FONT, slot.SID_ATTR_CHAR_CJK_POSTURE, slot.SID_ATTR_CHAR_CJK_WEIGHT],
    [slot.SID_ATTR_CHAR_CTL_FONT, slot.SID_ATTR_CHAR_CTL_POSTURE, slot.SID_ATTR_CHAR_CTL_WEIGHT],
  ] as const) {
    const font = new Font();
    setStylePreviewFontStyle(set, postureSlot, weightSlot, font);
    expect(setStylePreviewFontName(set, fontSlot, font)).toBe(true);
    expect(font.GetFamilyName()).not.toBe("");
    expect(font.GetWeight()).toBe(FontWeight.WEIGHT_BOLD);
  }
  expect(doc.GetTextFormatColls()).toEqual(before);
  expect(doc.FindTextFormatColl("heading-1")).toBeUndefined();
});

it("copies existing parent sets root-first and keeps child overrides independent", /** Verifies real SwFormat inheritance and actual pooled item copies. @returns Nothing. */ () => {
  const f = fixture(),
    doc = f.document;
  const parent = doc.MakeTextFormatColl("Parent", doc.GetDfltTextFormatColl(), "parent");
  parent.SetFormatAttr(new SvxFontHeightItem(400, 100, RES_CHRATR_FONTSIZE));
  parent.SetFormatAttr(new SvxWeightItem(FontWeight.WEIGHT_BOLD, RES_CHRATR_WEIGHT));
  const child = doc.MakeTextFormatColl("Child", parent, "child");
  child.SetFormatAttr(new SvxFontHeightItem(600, 100, RES_CHRATR_FONTSIZE));
  const before = [...doc.GetTextFormatColls()];
  const revision = doc.GetDocumentStateManager().GetModelRevision();
  const preview = getParagraphStyleItemSetForPreview(doc, "child");
  expect(preview?.GetParent()).toBeUndefined();
  expect(preview?.GetPool()).toBe(doc.GetAttrPool());
  expect((preview?.Get(RES_CHRATR_FONTSIZE) as SvxFontHeightItem).GetHeight()).toBe(600);
  expect((preview?.Get(RES_CHRATR_WEIGHT) as SvxWeightItem).GetWeight()).toBe(
    FontWeight.WEIGHT_BOLD,
  );
  expect((preview?.Get(RES_CHRATR_FONT) as SvxFontItem).GetFamilyName()).toBe(
    (doc.GetDfltTextFormatColl().GetAttrSet().Get(RES_CHRATR_FONT) as SvxFontItem).GetFamilyName(),
  );
  preview?.Put(new SvxWeightItem(FontWeight.WEIGHT_NORMAL, RES_CHRATR_WEIGHT));
  expect((child.GetAttrSet().Get(RES_CHRATR_WEIGHT) as SvxWeightItem).GetWeight()).toBe(
    FontWeight.WEIGHT_BOLD,
  );
  expect((parent.GetAttrSet().Get(RES_CHRATR_WEIGHT) as SvxWeightItem).GetWeight()).toBe(
    FontWeight.WEIGHT_BOLD,
  );
  expect(doc.GetTextFormatColls()).toEqual(before);
  expect(doc.GetDocumentStateManager().GetModelRevision()).toBe(revision);
});

it("temporarily resolves unused builtin ancestry and follow styles without publishing edits", /** Checks clean document state and stable native table identity after actual pool construction. @returns Nothing. */ () => {
  const f = fixture(),
    doc = f.document;
  expect(doc.FindTextFormatColl("heading-1")).toBeUndefined();
  const before = [...doc.GetTextFormatColls()];
  const revision = doc.GetDocumentStateManager().GetModelRevision();
  const modified = f.docShell.IsModified();
  const undo = doc.GetUndoManager(),
    undoCount = undo.GetUndoActionCount(),
    redoCount = undo.GetRedoActionCount();
  const outline = doc.GetOutlineNumRule();
  const outlineClients = outline.GetParagraphStyleListSize();
  const preview = getParagraphStyleItemSetForPreview(doc, "heading-1");
  expect((preview?.Get(RES_CHRATR_FONTSIZE) as SvxFontHeightItem).GetHeight()).toBe(360);
  expect((preview?.Get(RES_CHRATR_WEIGHT) as SvxWeightItem).GetWeight()).toBe(
    FontWeight.WEIGHT_BOLD,
  );
  expect((preview?.Get(RES_PARATR_NUMRULE) as SwNumRuleItem).GetValue()).toBe(outline.GetName());
  expect(outline.GetParagraphStyleListSize()).toBe(outlineClients);
  expect(preview?.GetParent()).toBeUndefined();
  expect(doc.FindTextFormatColl("heading-1")).toBeUndefined();
  expect(doc.GetTextFormatColls()).toEqual(before);
  expect(doc.GetDocumentStateManager().GetModelRevision()).toBe(revision);
  expect(f.docShell.IsModified()).toBe(modified);
  expect([undo.GetUndoActionCount(), undo.GetRedoActionCount(), undo.DoesUndo()]).toEqual([
    undoCount,
    redoCount,
    true,
  ]);
  // The flattened data remains usable after every temporary style has been destroyed.
  expect((preview?.Get(RES_CHRATR_FONT) as SvxFontItem).GetFamilyName()).not.toBe("");
});

it("preserves actual pending redo and an already disabled recording flag", /** Uses real Writer history and repeats the pool preview operation. @returns Nothing. */ () => {
  const f = fixture(),
    doc = f.document,
    shell = f.view.GetWrtShell();
  shell.Insert("Real history");
  shell.Undo();
  const undo = doc.GetUndoManager();
  const before = [undo.GetUndoActionCount(), undo.GetRedoActionCount()];
  expect(before[1]).toBeGreaterThan(0);
  undo.DoUndo(false);
  expect(getParagraphStyleItemSetForPreview(doc, "heading-4")).toBeDefined();
  expect(getParagraphStyleItemSetForPreview(doc, "heading-4")).toBeDefined();
  expect(undo.DoesUndo()).toBe(false);
  expect([undo.GetUndoActionCount(), undo.GetRedoActionCount()]).toEqual(before);
  undo.DoUndo(true);
  shell.Redo();
  expect(shell.GetActiveParagraph().GetText()).toBe("Real history");
});

it("returns no preview for an unknown identity and flattens the actual root without a synthetic parent", /** Covers the native unknown-style lookup and real root format. @returns Nothing. */ () => {
  const f = fixture(),
    doc = f.document;
  const before = [...doc.GetTextFormatColls()];
  expect(getParagraphStyleItemSetForPreview(doc, "Absent style")).toBeUndefined();
  const root = flattenSwFormatForPreview(doc.GetDfltTextFormatColl());
  expect(root.GetParent()).toBeUndefined();
  expect(root.GetPool()).toBe(doc.GetAttrPool());
  expect(doc.GetTextFormatColls()).toEqual(before);
});

it("uses the actual Writer shell's twip unit with pool preview sizes without changing document state", /** Crosses the real shell,temporary native style pool and generic SetupEntry font projection. @returns Nothing. */ () => {
  const f = fixture();
  expect(f.docShell.GetMapUnit()).toBe(MapUnit.MapTwip);
  const before = f.docShell.GetDocumentState();
  const set = getParagraphStyleItemSetForPreview(f.document, "heading-1");
  if (set === undefined) throw new Error("Expected native heading style.");
  const result = setupStylePreviewFonts(
    set,
    {},
    f.docShell.GetMapUnit(),
    /** Supplies an explicit device conversion for the real source height. @param size - Native twip size. @param unit - Actual owner map unit. @returns Device pixels. */
    (size, unit) => {
      expect(unit).toBe(MapUnit.MapTwip);
      return new Size(0, size.Height() / 15);
    },
  );
  expect(result.latin?.GetFontHeight()).toBe(24);
  expect(result.latin?.GetWeight()).toBe(FontWeight.WEIGHT_BOLD);
  expect(result.asian?.GetFontHeight()).toBeGreaterThan(0);
  expect(result.complex?.GetFontHeight()).toBeGreaterThan(0);
  expect(f.docShell.GetDocumentState()).toEqual(before);
  expect(f.document.FindTextFormatColl("heading-1")).toBeUndefined();
});

it("edits a physical numbering style through its template item and keeps cancellation outside history", /** Checks native Pseudo GetItemSet and SetItemSet and the explicit invalid reset. @returns Nothing. */ () => {
  const { document } = fixture();
  expect(getListStyleItemSet(document, "Outline")).toBeUndefined();
  expect(getListStyleItemSet(document, "Absent list style")).toBeUndefined();

  const name = "Numbering 123";
  const input = getListStyleItemSet(document, name);
  const original = document.FindNumRulePtr(name);
  const item = input?.GetItemIfSet(slot.SID_ATTR_NUMBERING_RULE, false);
  if (!original || !input || !(item instanceof SvxNumBulletItem))
    throw new Error("Built-in numbering style failed to resolve.");

  const numberRule = item.GetNumRule();
  const level = new SvxNumberFormat(numberRule.GetLevel(0));
  level.SetStart(7);
  numberRule.SetLevel(0, level);
  expect(original.Get(0).GetStart()).toBe(1);
  const empty = new SfxItemSet(input.GetPool(), input.GetRanges());
  expect(setListStyleItemSet(document, name, empty)).toBe(false);
  expect(document.GetUndoManager().GetUndoActionCount()).toBe(0);
  expect(setListStyleItemSet(document, name, input)).toBe(true);
  expect(document.FindNumRulePtr(name)).toBe(original);
  expect(original.Get(0).GetStart()).toBe(7);
  expect(document.GetUndoManager().GetUndoActionCount()).toBe(1);

  empty.InvalidateItem(slot.SID_ATTR_NUMBERING_RULE);
  expect(setListStyleItemSet(document, name, empty)).toBe(true);
  expect(original.GetNumFormat(0)).toBeUndefined();
  expect(original.Get(0).GetStart()).toBe(1);
});

it("flattens the three supported sidebar preview families without keeping virtual styles", /** Verifies native owner counts, output sets, model revision and history across repeated paints. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  sessions.push(session);
  const shell = session.docShell;
  const doc = shell.GetDoc();
  const before = {
    paragraphs: [...doc.GetTextFormatColls()],
    characters: [...doc.GetCharFormats()],
    frames: [...doc.GetFrameFormats()],
    revision: doc.GetDocumentStateManager().GetModelRevision(),
  };
  for (const [family, style] of [
    [2, "Heading 4"],
    [1, "Emphasis"],
    [4, "Marginalia"],
  ] as const) {
    for (let paint = 0; paint < 2; paint++) {
      const items = getStyleListPreviewItemSet(doc, family, style);
      expect(items, style).toBeDefined();
      items?.Dispose();
    }
  }
  expect(getStyleListPreviewItemSet(doc, 8, "Default Page Style")).toBeUndefined();
  expect(getStyleListPreviewItemSet(doc, 16, "Numbering 123")).toBeUndefined();
  expect(doc.GetTextFormatColls()).toEqual(before.paragraphs);
  expect(doc.GetCharFormats()).toEqual(before.characters);
  expect([...doc.GetFrameFormats()]).toEqual(before.frames);
  expect(doc.GetDocumentStateManager().GetModelRevision()).toBe(before.revision);
  expect(doc.GetUndoManager().GetUndoActionCount()).toBe(0);
  expect(shell.GetDocumentState().isModified).toBe(false);
});
