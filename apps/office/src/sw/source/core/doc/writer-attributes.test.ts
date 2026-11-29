/** @fileoverview Verifies Writer's document-owned pool, style collections, paragraph item sets, numbering rules, and current snapshots. */
import { RES_TXTFMTCOLL } from "../../../inc/hintids";
import { createTabs } from "../../../../../test/tab-item-fixtures";
import { SvxLineSpaceRule } from "../../../../editeng/inc/svxenum";

import { FontItalic, FontWeight } from "../../../../tools/inc/fontenum";
import { SvxIndentValue } from "../../../../editeng/inc/lrspitem";
import { createWriterNumFormat, getWriterNumFormatKind, SwNumRule } from "./number";
import { describe, expect, it } from "vitest";
import { encodeSfxItemSet, encodeSfxPoolItem } from "../../../browser/filter/xml/item-codec";
import {
  decodeWriterDocument,
  decodeWriterDocument as normalizeWriterParagraphFormatting,
  encodeWriterDocument,
  encodeWriterDocument as serializeWriterDocument,
} from "../../../browser/filter/xml/writer-document-codec";
import { projectWriterTextRuns } from "../txtnode/ndtxt";
import { createWriterTextFragment } from "../../filter/basflt/writer-transfer";
import { applyWriterParagraphList, projectWriterParagraphList } from "./list";
import { SvxAdjust, SvxAdjustItem } from "../../../../editeng/inc/adjustitem";
import { SvxTabStopItem, SvxTabStop, SvxTabAdjust } from "../../../../editeng/inc/tstpitem";
import { SvxLineSpacingItem } from "../../../../editeng/inc/lspcitem";
import { SvxTextLeftMarginItem, SvxULSpaceItem } from "../../../../editeng/source/items/frmitems";
import {
  FontLineStyle,
  SvxFontItem,
  SvxPostureItem,
  SvxUnderlineItem,
  SvxWeightItem,
} from "../../../../editeng/source/items/textitem";
import { SfxItemSet, SfxItemState } from "../../../../svl/source/items/itemset";
import { SfxItemPool } from "../../../../svl/source/items/itempool";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SfxInt16Item } from "../../../../svl/source/items/intitem";
import { SfxStringItem } from "../../../../svl/source/items/stritem";
import {
  RES_PARATR_ADJUST,
  RES_MARGIN_TEXTLEFT,
  RES_PARATR_LINESPACING,
  RES_PARATR_TABSTOP,
  RES_UL_SPACE,
  RES_CHRATR_POSTURE,
  RES_CHRATR_UNDERLINE,
  RES_CHRATR_WEIGHT,
  RES_PARATR_LIST_ID,
  RES_PARATR_LIST_ISCOUNTED,
  RES_PARATR_LIST_ISRESTART,
  RES_PARATR_LIST_LEVEL,
  RES_PARATR_LIST_RESTARTVALUE,
  RES_PARATR_NUMRULE,
  RES_CHRATR_FONT,
  WRITER_TEXT_NODE_WHICH_RANGES,
} from "../../../inc/hintids";
import { SwFormat } from "../attr/format";
import { SwAttrSet } from "../attr/swatrset";
import { SwContentNode } from "../docnode/node";
import type { SwStartNode } from "../docnode/node";
import type { SwNodes } from "../docnode/nodes";
import { SwNumRuleItem } from "../para/paratr";
import { SwFormatColl } from "./fmtcol";
import { createWriterNumRule } from "./DocumentListsManager";
import { createSwFormatAutoFormat, SwFormatAutoFormat, SwTextAttrEnd } from "../txtnode/txatbase";
import { SwpHints } from "../txtnode/ndhints";
import { createWriterDocument, SwDoc, type SwDoc as WriterDocument } from "./doc";
import { FontFamily, FontPitch } from "../../../../tools/inc/fontenum";
import { RTL_TEXTENCODING_DONTKNOW } from "../../../../sal/inc/rtl/textenc";
/** Creates one canonical Writer fixture. @param id - Document identity. @returns Writer graph. */
function createFixture(id = "writer-attrs"): WriterDocument {
  void id;
  return createWriterDocument();
}

/** Returns a deferred operation for rejection assertions. @param operation - Operation under test. @returns Same operation. */
function throwing(operation: () => unknown): () => unknown {
  return operation;
}

/** Test-only content node registered in a non-text format collection. */
class GenericContentNode extends SwContentNode {
  /** Creates a generic content node. @param nodes - Owning node array. @param section - Content section. @param format - Generic format collection. @returns Nothing. */
  public constructor(nodes: SwNodes, section: SwStartNode, format: SwFormatColl) {
    super(nodes, section, format);
  }

  /** Returns its empty test content length. @returns Zero. */
  public Len(): number {
    return 0;
  }
}

describe("Writer attribute ownership" /** Groups SwAttrPool, SwAttrSet, and format inheritance tests. @returns Nothing; Vitest registers tests. */, function defineWriterAttributeTests(): void {
  it("owns pool defaults and resolves collection inheritance through lazy node deltas" /** Verifies the canonical SwDoc → style → content-node item path. @returns Nothing; assertions inspect ownership and state. */, function resolvesWriterAttributes(): void {
    const writer = createFixture();
    const pool = writer.GetAttrPool();
    const font = new SvxFontItem(
      FontFamily.FAMILY_DONTKNOW,
      "Noto Serif",
      "",
      FontPitch.PITCH_DONTKNOW,
      RTL_TEXTENCODING_DONTKNOW,
      RES_CHRATR_FONT,
    );
    expect(font.GetFamilyName()).toBe("Noto Serif");
    expect(font.Clone()).toEqual(font);
    expect(
      font.equals(
        new SvxFontItem(
          FontFamily.FAMILY_DONTKNOW,
          "Noto Serif",
          "",
          FontPitch.PITCH_DONTKNOW,
          RTL_TEXTENCODING_DONTKNOW,
          RES_CHRATR_FONT,
        ),
      ),
    ).toBe(true);
    expect(
      font.equals(
        new SvxFontItem(
          FontFamily.FAMILY_DONTKNOW,
          "Noto Sans",
          "",
          FontPitch.PITCH_DONTKNOW,
          RTL_TEXTENCODING_DONTKNOW,
          RES_CHRATR_FONT,
        ),
      ),
    ).toBe(false);
    expect(encodeSfxPoolItem(font)).toEqual({
      value: font.QueryValue(),
      which: RES_CHRATR_FONT,
    });
    expect(pool.CreateItem(encodeSfxPoolItem(font))).toEqual(font);
    expect(pool.CreateItem({ value: true, which: RES_PARATR_LIST_ISRESTART })).toEqual(
      new SfxBoolItem(RES_PARATR_LIST_ISRESTART, true),
    );
    expect(pool.CreateItem({ value: 6, which: RES_PARATR_LIST_RESTARTVALUE })).toEqual(
      new SfxInt16Item(RES_PARATR_LIST_RESTARTVALUE, 6),
    );
    expect(pool.CreateItem({ value: false, which: RES_PARATR_LIST_ISCOUNTED })).toEqual(
      new SfxBoolItem(RES_PARATR_LIST_ISCOUNTED, false),
    );
    expect(
      new SvxFontItem(
        FontFamily.FAMILY_DONTKNOW,
        " ",
        "",
        FontPitch.PITCH_DONTKNOW,
        RTL_TEXTENCODING_DONTKNOW,
        1,
      ).GetFamilyName(),
    ).toBe(" ");
    const defaultStyle = writer.GetDfltTextFormatColl();
    const heading = writer.GetTextFormatColl("heading-1");
    const headingBase = writer.GetTextFormatColl("heading");
    const textBody = writer.GetTextFormatColl("text-body");
    const node = writer.paragraphs[0];
    if (node === undefined) throw new Error("Writer fixture has no text node.");
    expect(pool.GetDoc()).toBe(writer);
    expect(writer.GetTextFormatColls()).toEqual([defaultStyle, headingBase, textBody, heading]);
    expect(writer.FindTextFormatColl("default")).toBe(defaultStyle);
    expect(writer.FindTextFormatColl("missing" as "default")).toBeUndefined();
    expect(
      throwing(
        /** Reads a missing style. @returns Missing style. */ () =>
          writer.GetTextFormatColl("missing" as "default"),
      ),
    ).toThrow("Unsupported SwTextFormatColl");
    expect(heading.DerivedFrom()).toBe(headingBase);
    expect(defaultStyle.IsAuto()).toBe(false);
    expect(node.GetFormatColl()).toBe(defaultStyle);
    expect(node.GetTextFormatColl()).toBe(defaultStyle);
    expect(node.GetSwAttrSet()).toBe(defaultStyle.GetAttrSet());
    expect(node.GetpSwAttrSet()).toBeUndefined();
    expect(node.HasSwAttrSet()).toBe(false);
    expect(node.GetParagraphAlignment()).toBe("left");
    expect(defaultStyle.SetFormatAttr(new SvxAdjustItem(SvxAdjust.Center, RES_PARATR_ADJUST))).toBe(
      true,
    );
    expect(defaultStyle.SetFormatAttr(new SvxAdjustItem(SvxAdjust.Center, RES_PARATR_ADJUST))).toBe(
      false,
    );
    expect(node.GetParagraphAlignment()).toBe("center");
    node.ChgFormatColl(heading);
    expect(node.GetNumRule()).toBe(writer.GetOutlineNumRule());
    expect(node.GetParagraphAlignment()).toBe("center");
    expect(node.SetAttr(new SvxAdjustItem(SvxAdjust.Right, RES_PARATR_ADJUST))).toBe(true);
    expect(node.SetAttr(new SvxAdjustItem(SvxAdjust.Right, RES_PARATR_ADJUST))).toBe(false);
    expect(node.HasSwAttrSet()).toBe(true);
    expect(node.GetpSwAttrSet()?.GetParent()).toBe(heading.GetAttrSet());
    expect(node.GetAttr(RES_PARATR_ADJUST)).toMatchObject({});
    expect(node.GetParagraphAlignment()).toBe("right");
    expect(node.ResetAttr(RES_PARATR_LIST_LEVEL)).toBe(true);
    expect(node.ResetAttr(RES_PARATR_ADJUST)).toBe(true);
    expect(node.HasSwAttrSet()).toBe(false);
    expect(node.GetParagraphAlignment()).toBe("center");
    expect(node.ResetAttr(RES_PARATR_ADJUST)).toBe(false);
    // Check empty direct-set ownership on an unnumbered paragraph.
    node.ChgFormatColl(headingBase);
    expect(node.ResetAllAttr()).toBe(0);
    expect(node.SetAttr(new SfxItemSet(pool, WRITER_TEXT_NODE_WHICH_RANGES))).toBe(false);
    expect(node.HasSwAttrSet()).toBe(true);
    expect(node.ResetAllAttr()).toBe(0);
    node.SetAttr(new SfxInt16Item(RES_PARATR_LIST_LEVEL, 4));
    expect(node.ResetAllAttr()).toBe(1);
    expect(node.HasSwAttrSet()).toBe(false);
  });

  it("restores Writer node and format inheritance when copying invalid default entries", /** Exercises SfxItemSet Put defaults through Writer attribute owners. @returns Nothing. */ () => {
    const writer = createFixture();
    const pool = writer.GetAttrPool();
    const parent = writer.GetDfltTextFormatColl();
    parent.SetFormatAttr(new SvxAdjustItem(SvxAdjust.Center, RES_PARATR_ADJUST));
    const format = new SwFormat(
      pool,
      "Direct",
      WRITER_TEXT_NODE_WHICH_RANGES,
      parent,
      RES_TXTFMTCOLL,
    );
    format.SetFormatAttr(new SvxAdjustItem(SvxAdjust.Right, RES_PARATR_ADJUST));
    const node = writer.paragraphs[0];
    if (node === undefined) throw new Error("Writer fixture paragraph is missing.");
    node.SetAttr(new SvxAdjustItem(SvxAdjust.Right, RES_PARATR_ADJUST));
    const source = new SfxItemSet(pool, WRITER_TEXT_NODE_WHICH_RANGES);
    source.InvalidateItem(RES_PARATR_ADJUST);
    expect(format.SetFormatAttrSet(source)).toBe(true);
    expect(format.GetAttrSet().GetAdjust().GetAdjust()).toBe(SvxAdjust.Center);
    expect(format.GetAttrSet().GetItemState(RES_PARATR_ADJUST, false)).toBe(SfxItemState.DEFAULT);
    expect(format.SetFormatAttrSet(source)).toBe(false);
    expect(node.SetAttr(source)).toBe(true);
    expect(node.GetParagraphAlignment()).toBe("center");
    expect(node.GetSwAttrSet().GetItemState(RES_PARATR_ADJUST, false)).toBe(SfxItemState.DEFAULT);
    expect(node.SetAttr(source)).toBe(false);
    expect(source.GetItemState(RES_PARATR_ADJUST, false)).toBe(SfxItemState.INVALID);
  });

  it("supports SwFormat mutation, derivation, cloning, and collection follow links" /** Covers format APIs and their ownership guards. @returns Nothing; assertions inspect direct deltas. */, function mutatesFormats(): void {
    const writer = createFixture();
    const pool = writer.GetAttrPool();
    const parent = writer.GetDfltTextFormatColl();
    const heading = writer.GetTextFormatColl("heading-1");
    const textBody = writer.GetTextFormatColl("text-body");
    const format = new SwFormat(
      pool,
      "Automatic",
      WRITER_TEXT_NODE_WHICH_RANGES,
      parent,
      RES_TXTFMTCOLL,
    );
    expect(format.GetName()).toBe("Automatic");
    format.SetFormatName("Changed");
    expect(format.GetName()).toBe("Changed");
    expect(format.DerivedFrom()).toBe(parent);
    expect(format.SetDerivedFrom(parent)).toBe(false);
    expect(format.SetDerivedFrom(undefined)).toBe(false);
    expect(format.DerivedFrom()).toBe(parent);
    expect(format.GetAttrSet().GetParent()).toBe(parent.GetAttrSet());
    expect(format.IsAuto()).toBe(true);
    format.SetAuto(false);
    expect(format.IsAuto()).toBe(false);
    expect(format.SetFormatAttr(new SvxAdjustItem(SvxAdjust.Block, RES_PARATR_ADJUST))).toBe(true);
    const source = new SfxItemSet(pool, WRITER_TEXT_NODE_WHICH_RANGES);
    source.Put(new SfxInt16Item(RES_PARATR_LIST_LEVEL, 3));
    expect(format.SetFormatAttrSet(source)).toBe(true);
    expect(format.SetFormatAttrSet(source)).toBe(false);
    expect(format.ResetFormatAttr(RES_PARATR_NUMRULE)).toBe(false);
    expect(format.ResetFormatAttr(RES_PARATR_ADJUST)).toBe(true);
    expect(format.ResetAllFormatAttr()).toBe(1);
    expect(format.ResetAllFormatAttr()).toBe(0);
    expect(
      throwing(
        /** Gives a format a blank name. @returns Nothing. */ () => format.SetFormatName(" "),
      ),
    ).not.toThrow();
    expect(format.GetName()).toBe(" ");
    expect(format.SetDerivedFrom(format)).toBe(false);
    expect(format.GetRegisteredIn()).toBe(parent);
    const other = createFixture("writer-other");
    expect(
      throwing(
        /** Derives across document pools. @returns Nothing. */ () =>
          format.SetDerivedFrom(other.GetDfltTextFormatColl()),
      ),
    ).toThrow("another pool");
    expect(heading.GetNextTextFormatColl()).toBe(textBody);
    heading.SetNextTextFormatColl(parent);
    expect(heading.GetNextTextFormatColl()).toBe(parent);
    expect(parent.DerivedFrom()).toBeUndefined();
    expect((heading.DerivedFrom() as SwFormatColl).GetName()).toBe("Heading");
  });

  it("preserves Writer subtype through polymorphic same-pool cloning", /** Matches SwAttrSet::Clone copy construction and empty construction. @returns Nothing. */ () => {
    const writer = createFixture();
    const pool = writer.GetAttrPool();
    const parent = new SwAttrSet(pool, WRITER_TEXT_NODE_WHICH_RANGES);
    parent.Put(new SvxAdjustItem(SvxAdjust.Center, RES_PARATR_ADJUST));
    const source = new SwAttrSet(pool, WRITER_TEXT_NODE_WHICH_RANGES, parent);
    source.Put(new SvxTextLeftMarginItem(SvxIndentValue.twips(-720), RES_MARGIN_TEXTLEFT));
    source.InvalidateItem(RES_CHRATR_UNDERLINE);
    source.DisableItem(RES_CHRATR_WEIGHT);
    const polymorphic: SfxItemSet = source;
    for (const itemSet of [source.Clone(), source.Clone(true, pool), polymorphic.Clone(true)]) {
      expect(itemSet).toBeInstanceOf(SwAttrSet);
      const clone = itemSet as SwAttrSet;
      expect(clone).not.toBe(source);
      expect(clone.GetPool()).toBe(pool);
      expect(clone.GetDoc()).toBe(writer);
      expect(clone.GetRanges()).toEqual(source.GetRanges());
      expect(clone.GetParent()).toBe(parent);
      expect(clone.GetAdjust().GetAdjust()).toBe(SvxAdjust.Center);
      expect(clone.Count()).toBe(3);
      expect(clone.GetItemState(RES_CHRATR_UNDERLINE, false)).toBe(SfxItemState.INVALID);
      expect(clone.GetItemState(RES_CHRATR_WEIGHT, false)).toBe(SfxItemState.DISABLED);
      expect(clone.GetItemIfSet(RES_MARGIN_TEXTLEFT, false)).not.toBe(
        source.GetItemIfSet(RES_MARGIN_TEXTLEFT, false),
      );
      clone.ClearItem(RES_CHRATR_UNDERLINE);
      clone.Put(new SvxTextLeftMarginItem(SvxIndentValue.twips(360), RES_MARGIN_TEXTLEFT));
      expect(source.GetItemState(RES_CHRATR_UNDERLINE, false)).toBe(SfxItemState.INVALID);
      expect((source.Get(RES_MARGIN_TEXTLEFT) as SvxTextLeftMarginItem).ResolveTextLeft()).toBe(
        -720,
      );
    }
    for (const itemSet of [source.Clone(false), polymorphic.Clone(false, pool)]) {
      expect(itemSet).toBeInstanceOf(SwAttrSet);
      const clone = itemSet as SwAttrSet;
      expect(clone.GetPool()).toBe(pool);
      expect(clone.GetDoc()).toBe(writer);
      expect(clone.GetRanges()).toEqual(source.GetRanges());
      expect(clone.GetParent()).toBeUndefined();
      expect(clone.Count()).toBe(0);
      expect(clone.GetAdjust().GetAdjust()).toBe(SvxAdjust.ParaStart);
      expect(clone.GetItemState(RES_CHRATR_UNDERLINE, false)).toBe(SfxItemState.DEFAULT);
      expect(clone.GetItemState(RES_CHRATR_WEIGHT, false)).toBe(SfxItemState.DEFAULT);
    }
    expect(source.Count()).toBe(3);
    expect(source.GetParent()).toBe(parent);
  });

  it("matches Writer and generic destination pool clone branches", /** Reproduces the pinned Writer destination iteration and generic SET-only clone. @returns Nothing. */ () => {
    const pool = createFixture().GetAttrPool();
    const parent = new SwAttrSet(pool, WRITER_TEXT_NODE_WHICH_RANGES);
    parent.Put(new SvxAdjustItem(SvxAdjust.Center, RES_PARATR_ADJUST));
    const source = new SwAttrSet(pool, WRITER_TEXT_NODE_WHICH_RANGES, parent);
    source.Put(new SvxTextLeftMarginItem(SvxIndentValue.twips(-720), RES_MARGIN_TEXTLEFT));
    source.InvalidateItem(RES_CHRATR_UNDERLINE);
    source.DisableItem(RES_CHRATR_WEIGHT);
    const writerDestination = createFixture();
    for (const includeItems of [true, false]) {
      const itemSet = source.Clone(includeItems, writerDestination.GetAttrPool());
      expect(itemSet).toBeInstanceOf(SwAttrSet);
      const clone = itemSet as SwAttrSet;
      expect(clone.GetPool()).toBe(writerDestination.GetAttrPool());
      expect(clone.GetDoc()).toBe(writerDestination);
      expect(clone.GetRanges()).toEqual(source.GetRanges());
      expect(clone.GetParent()).toBeUndefined();
      expect(clone.Count()).toBe(0);
      expect(clone.GetAdjust().GetAdjust()).toBe(SvxAdjust.ParaStart);
      expect((clone.Get(RES_MARGIN_TEXTLEFT) as SvxTextLeftMarginItem).ResolveTextLeft()).toBe(0);
      expect(clone.GetItemState(RES_CHRATR_UNDERLINE, false)).toBe(SfxItemState.DEFAULT);
      expect(clone.GetItemState(RES_CHRATR_WEIGHT, false)).toBe(SfxItemState.DEFAULT);
    }
    const genericPool = new SfxItemPool();
    for (const includeItems of [true, false]) {
      const clone = source.Clone(includeItems, genericPool);
      expect(clone).toBeInstanceOf(SfxItemSet);
      expect(clone).not.toBeInstanceOf(SwAttrSet);
      expect(clone.GetPool()).toBe(genericPool);
      expect(clone.GetRanges()).toEqual(source.GetRanges());
      expect(clone.GetParent()).toBeUndefined();
      expect(clone.Count()).toBe(includeItems ? 1 : 0);
      expect(clone.GetItemState(RES_CHRATR_UNDERLINE, false)).toBe(SfxItemState.DEFAULT);
      expect(clone.GetItemState(RES_CHRATR_WEIGHT, false)).toBe(SfxItemState.DEFAULT);
      expect(clone.GetItemIfSet(RES_PARATR_ADJUST)).toBeUndefined();
      if (includeItems) {
        expect((clone.Get(RES_MARGIN_TEXTLEFT) as SvxTextLeftMarginItem).ResolveTextLeft()).toBe(
          -720,
        );
        expect(clone.GetItemIfSet(RES_MARGIN_TEXTLEFT, false)).not.toBe(
          source.GetItemIfSet(RES_MARGIN_TEXTLEFT, false),
        );
        clone.Put(new SvxTextLeftMarginItem(SvxIndentValue.twips(360), RES_MARGIN_TEXTLEFT));
      }
    }
    expect(source.Count()).toBe(3);
    expect(source.GetParent()).toBe(parent);
    expect((source.Get(RES_MARGIN_TEXTLEFT) as SvxTextLeftMarginItem).ResolveTextLeft()).toBe(-720);
  });

  it("clones Writer attribute values independently and omits inheritance for empty clones", /** Matches SwAttrSet::CloneAsValue and its SfxItemSet copy constructor. @returns Nothing. */ () => {
    const pool = createFixture().GetAttrPool();
    const parent = new SwAttrSet(pool, WRITER_TEXT_NODE_WHICH_RANGES);
    parent.Put(new SvxAdjustItem(SvxAdjust.Center, RES_PARATR_ADJUST));
    const source = new SwAttrSet(pool, WRITER_TEXT_NODE_WHICH_RANGES, parent);
    source.Put(new SvxTextLeftMarginItem(SvxIndentValue.twips(-720), RES_MARGIN_TEXTLEFT));
    source.InvalidateItem(RES_CHRATR_UNDERLINE);
    source.DisableItem(RES_CHRATR_WEIGHT);
    const full = source.CloneAsValue();
    expect(full.GetParent()).toBe(parent);
    expect(full.GetAdjust().GetAdjust()).toBe(SvxAdjust.Center);
    expect(full.GetItemState(RES_CHRATR_UNDERLINE)).toBe(SfxItemState.INVALID);
    expect(full.GetItemState(RES_CHRATR_WEIGHT)).toBe(SfxItemState.DISABLED);
    expect(full.Count()).toBe(3);
    full.ClearItem(RES_CHRATR_UNDERLINE);
    full.Put(new SvxTextLeftMarginItem(SvxIndentValue.twips(360), RES_MARGIN_TEXTLEFT));
    expect(source.GetItemState(RES_CHRATR_UNDERLINE)).toBe(SfxItemState.INVALID);
    expect((source.Get(RES_MARGIN_TEXTLEFT) as SvxTextLeftMarginItem).ResolveTextLeft()).toBe(-720);
    const empty = source.CloneAsValue(false);
    expect(empty).toBeInstanceOf(SwAttrSet);
    expect(empty.GetPool()).toBe(pool);
    expect(empty.GetRanges()).toEqual(source.GetRanges());
    expect(empty.GetParent()).toBeUndefined();
    expect(empty.Count()).toBe(0);
    expect(empty.GetAdjust().GetAdjust()).toBe(SvxAdjust.ParaStart);
  });

  it("specializes SwAttrSet and guards content-node collection ownership" /** Covers Writer typed accessors, clones, and content-format type checks. @returns Nothing; assertions inspect subtype behavior. */, function specializesWriterSets(): void {
    const writer = createFixture();
    const pool = writer.GetAttrPool();
    const set = new SwAttrSet(pool, WRITER_TEXT_NODE_WHICH_RANGES);
    expect(set.GetPool()).toBe(pool);
    expect(set.GetDoc()).toBe(writer);
    expect(set.GetAdjust().GetAdjust()).toBe(SvxAdjust.ParaStart);
    expect(set.GetAdjust(false).GetAdjust()).toBe(SvxAdjust.ParaStart);
    expect(set.GetNumRule().GetValue()).toBe("");
    expect(set.GetNumRule(false).GetValue()).toBe("");
    const numRuleItem = new SwNumRuleItem("Rule");
    expect(numRuleItem.Clone()).toEqual(numRuleItem);
    expect(numRuleItem.equals(new SwNumRuleItem("Rule"))).toBe(true);
    expect(numRuleItem.equals(new SfxStringItem(RES_PARATR_NUMRULE, "Rule"))).toBe(false);
    expect(pool.CreateItem({ value: 1134, which: RES_MARGIN_TEXTLEFT })).toEqual(
      new SvxTextLeftMarginItem(SvxIndentValue.twips(1134), RES_MARGIN_TEXTLEFT),
    );
    set.Put(new SwNumRuleItem("Rule"));
    const populated = set.CloneAsValue();
    const empty = set.CloneAsValue(false);
    expect(populated).toBeInstanceOf(SwAttrSet);
    expect(encodeSfxItemSet(populated)).toEqual(encodeSfxItemSet(set));
    expect(empty.Count()).toBe(0);
    const genericFormat = new SwFormatColl(pool, "Generic");
    const genericNode = new GenericContentNode(
      writer.nodes,
      writer.nodes.GetEndOfContent().StartOfSectionNode(),
      genericFormat,
    );
    expect(
      throwing(
        /** Reads a text collection from a generic node. @returns Missing text style. */ () =>
          genericNode.GetTextFormatColl(),
      ),
    ).toThrow("not registered");
    expect(genericNode.ChgFormatColl(genericFormat)).toBe(genericFormat);
    const other = createFixture("writer-other-node");
    expect(
      throwing(
        /** Registers a foreign style on a node. @returns Prior style. */ () =>
          genericNode.ChgFormatColl(other.GetDfltTextFormatColl()),
      ),
    ).toThrow("another document");
    expect(
      throwing(
        /** Constructs a node with a foreign style. @returns Invalid node. */ () =>
          new GenericContentNode(
            writer.nodes,
            writer.nodes.GetEndOfContent().StartOfSectionNode(),
            other.GetDfltTextFormatColl(),
          ),
      ),
    ).toThrow("another document");
  });

  it("inherits pooled character items and stores only range deltas in auto formats" /** Verifies style-to-node-to-hint character lookup. @returns Nothing. */, function inheritsCharacterItems(): void {
    const writer = createFixture();
    const style = writer.GetDfltTextFormatColl();
    const node = writer.paragraphs[0];
    if (node === undefined) throw new Error("Writer fixture has no text node.");
    style.SetFormatAttr(new SvxWeightItem(FontWeight.WEIGHT_BOLD, RES_CHRATR_WEIGHT));
    style.SetFormatAttr(new SvxPostureItem(FontItalic.ITALIC_NORMAL, RES_CHRATR_POSTURE));
    style.SetFormatAttr(new SvxUnderlineItem(FontLineStyle.LINESTYLE_SINGLE, RES_CHRATR_UNDERLINE));
    expect(style.GetAttrSet().GetWeight().GetBoolValue()).toBe(true);
    expect(style.GetAttrSet().GetPosture().GetBoolValue()).toBe(true);
    expect(style.GetAttrSet().GetUnderline().GetBoolValue()).toBe(true);
    node.InsertText("ab", 0);
    expect(projectWriterTextRuns(node)).toEqual([
      { attributes: { bold: true, italic: true, underline: true }, text: "ab" },
    ]);
    expect(node.GetpSwpHints()).toBeUndefined();
    node.ReplaceRange(
      0,
      1,
      createWriterTextFragment(node, [
        { attributes: { bold: false, italic: false, underline: false }, text: "a" },
      ]),
    );
    expect(projectWriterTextRuns(node)).toEqual([
      {
        attributes: { bold: false, italic: false, underline: false, underlineStyle: 0 },
        text: "a",
      },
      { attributes: { bold: true, italic: true, underline: true }, text: "b" },
    ]);
    const format = node.GetpSwpHints()?.Get(0).format;
    expect(format).toBeInstanceOf(SwFormatAutoFormat);
    const handle = format instanceof SwFormatAutoFormat ? format.GetStyleHandle() : undefined;
    expect(handle?.Get(RES_CHRATR_WEIGHT)).toBeInstanceOf(SvxWeightItem);
    expect(handle?.Get(RES_CHRATR_POSTURE)).toBeInstanceOf(SvxPostureItem);
    expect(handle?.Get(RES_CHRATR_UNDERLINE)).toBeInstanceOf(SvxUnderlineItem);
    node.SetHyperlink(0, 1, { url: "https://example.test" });
    const restored = decodeWriterDocument(encodeWriterDocument(writer));
    expect(projectWriterTextRuns(restored.paragraphs[0])).toEqual(projectWriterTextRuns(node));
    expect(restored.paragraphs[0]?.GetpSwpHints()?.Get(0).format).not.toBe(
      node.GetpSwpHints()?.Get(0).format,
    );
    expect(
      /** Installs a hint beyond canonical text. @returns Invalid operation. */ () =>
        node.SetTextHints(
          new SwpHints(writer.GetAttrPool(), [
            new SwTextAttrEnd(
              createSwFormatAutoFormat(writer.GetAttrPool(), {
                bold: true,
                italic: false,
                underline: false,
              }),
              0,
              node.Len() + 1,
            ),
          ]),
        ),
    ).toThrow("outside the text node");
  });
});

describe("Writer numbering rules and snapshots" /** Groups document tables and current-schema tests. @returns Nothing; Vitest registers tests. */, function defineWriterPersistenceTests(): void {
  it("owns numbering rules and stores list properties as paragraph items" /** Verifies rule-table and RES_PARATR_* relationships. @returns Nothing; assertions inspect table and item state. */, function storesNumberingRules(): void {
    const writer = createFixture();
    const node = writer.paragraphs[0];
    if (node === undefined) throw new Error("Writer fixture has no text node.");
    const rule = createWriterNumRule("List 1", "numbered", "list-id-1");
    const stored = writer.AddNumRule(rule);
    expect(stored).toBe(rule);
    expect(stored.GetName()).toBe("List 1");
    expect(stored.GetKind()).toBe("numbered");
    expect(stored.GetDefaultListId()).toBe("list-id-1");
    expect(stored.clone()).not.toBe(stored);
    expect(stored.clone()).toMatchObject({});
    expect(stored.clone().GetDefaultListId()).toBe(stored.GetDefaultListId());
    expect(writer.FindNumRulePtr("List 1")).toBe(stored);
    expect(writer.FindNumRulePtr("missing")).toBeUndefined();
    expect(writer.GetNumRuleTable()).toEqual([writer.GetOutlineNumRule(), stored]);
    expect(writer.EnsureNumRule("List 1", "numbered")).toBe(stored);
    expect(
      throwing(
        /** Resolves an incompatible existing rule. @returns Invalid rule. */ () =>
          writer.EnsureNumRule("List 1", "bullet"),
      ),
    ).toThrow("different format");
    const duplicate = createWriterNumRule("List 1", "bullet");
    expect(writer.AddNumRule(duplicate)).toBe(duplicate);
    expect(writer.FindNumRulePtr("List 1")).toBe(duplicate);
    expect(writer.GetNumRuleTable()).toEqual([writer.GetOutlineNumRule(), stored, duplicate]);
    const configuredOutline = createWriterNumRule("Outline", "numbered");
    writer.GetOutlineNumRule().Assign(configuredOutline);
    applyWriterParagraphList(node, { kind: "numbered", level: 2, styleId: "Outline" });
    expect(projectWriterParagraphList(node)).toEqual({
      kind: "numbered",
      level: 2,
      styleId: "Outline",
    });
    expect(node.GetSwAttrSet().GetItemState(RES_PARATR_NUMRULE)).toBe(SfxItemState.SET);
    expect((node.GetAttr(RES_PARATR_LIST_ID) as SfxStringItem).GetValue()).toBe(
      writer.GetOutlineNumRule().GetDefaultListId(),
    );
    expect((node.GetAttr(RES_PARATR_LIST_LEVEL) as SfxInt16Item).GetValue()).toBe(2);
    applyWriterParagraphList(node, { kind: "none", level: 2, styleId: "Outline" });
    expect(projectWriterParagraphList(node)).toEqual({
      kind: "none",
      level: 2,
      styleId: "Outline",
    });
    applyWriterParagraphList(node, { kind: "none", level: 0 });
    expect(projectWriterParagraphList(node)).toEqual({ kind: "none", level: 0 });
    expect((node.GetAttr(RES_PARATR_NUMRULE) as SwNumRuleItem).GetValue()).toBe("");
    node.SetAttr(new SwNumRuleItem("Missing rule"));
    expect(projectWriterParagraphList(node)).toEqual({ kind: "none", level: 0 });
    applyWriterParagraphList(node, { kind: "numbered", level: 0, styleId: "Custom" });
    applyWriterParagraphList(node, { kind: "bullet", level: 0, styleId: "Custom" });
    const automaticRuleName = node.GetNumRuleName();
    expect(automaticRuleName).toBe("List 2");
    expect(writer.FindNumRulePtr(automaticRuleName)?.IsAutoRule()).toBe(true);
    node.SetListId("");
    expect(node.GetListId()).toBe(writer.FindNumRulePtr(automaticRuleName)?.GetDefaultListId());
    node.SetNumRule("");
    expect(node.GetListId()).toBe("");
    expect(node.GetListItemNumber()).toBeUndefined();
    node.SetListId("orphan");
    expect(node.GetListItemNumber()).toBeUndefined();
    for (const level of [-1, 0.5, 10])
      expect(
        /** Assigns an invalid list level. @returns Nothing. */ () => node.SetAttrListLevel(level),
      ).toThrow("outside 0-9");
    expect(
      throwing(
        /** Creates a blank rule name. @returns Invalid rule. */ () =>
          createWriterNumRule(" ", "bullet"),
      ),
    ).toThrow("must not be blank");
    expect(
      throwing(
        /** Creates a blank list identity. @returns Invalid rule. */ () =>
          createWriterNumRule("Rule", "bullet", " "),
      ),
    ).toThrow("must not be blank");
    expect(
      throwing(
        /** Creates an invalid rule kind. @returns Invalid rule. */ () =>
          createWriterNumRule("Rule", "none" as "bullet"),
      ),
    ).toThrow("bullet or numbered");
    const mixedFormats = Array.from(
      { length: 10 },
      /** Creates a per-level numbering format. @param _unused - Unused array slot. @param level - Zero-based level. @returns Numbering format. */
      (_unused, level) => createWriterNumFormat(level === 1 ? "bullet" : "numbered"),
    );
    const mixedRule = createWriterNumRule("Mixed", mixedFormats, "mixed-id");
    expect(getWriterNumFormatKind(mixedRule.Get(0))).toBe("numbered");
    expect(getWriterNumFormatKind(mixedRule.Get(1))).toBe("bullet");
    expect(
      throwing(
        /** Reads a format beyond Writer's level table. @returns Invalid format. */ () =>
          mixedRule.Get(10),
      ),
    ).toThrow("outside 0-9");
  });

  it("round-trips item-backed styles, direct attributes, and document rules" /** Verifies current snapshots preserve the canonical ownership graph. @returns Nothing; assertions inspect an independent clone. */, function roundTripsCurrentVersion(): void {
    const writer = createFixture();
    const node = writer.paragraphs[0];
    if (node === undefined) throw new Error("Writer fixture has no text node.");
    writer
      .GetDfltTextFormatColl()
      .SetFormatAttr(new SvxAdjustItem(SvxAdjust.Center, RES_PARATR_ADJUST));
    writer.GetTextFormatColl("heading-1").SetFormatName("Custom heading");
    node.ChgFormatColl(writer.GetTextFormatColl("heading-1"));
    node.SetParagraphAlignment("right");
    applyWriterParagraphList(node, { kind: "bullet", level: 1, styleId: "Bullets" });
    const snapshot = serializeWriterDocument(writer);
    expect(snapshot).toMatchObject({ swModelVersion: 17 });
    expect(snapshot.textNodes[0]).toMatchObject({
      formatCollId: "heading-1",
      hints: [],
      text: "",
    });
    expect(snapshot.textNodes[0]).not.toHaveProperty("alignment");
    const restored = normalizeWriterParagraphFormatting(snapshot);
    expect(restored).not.toBe(writer);
    expect(serializeWriterDocument(restored)).toEqual(snapshot);
    expect(restored.GetAttrPool()).not.toBe(writer.GetAttrPool());
    expect(restored.GetTextFormatColl("heading-1").GetName()).toBe("Custom heading");
    expect(restored.paragraphs[0]?.GetParagraphAlignment()).toBe("right");
    expect(restored.paragraphs[0]?.GetParagraphStyle()).toBe("heading-1");
    expect(
      projectWriterParagraphList(restored.paragraphs[0] as import("../txtnode/ndtxt").SwTextNode),
    ).toEqual({
      kind: "bullet",
      level: 1,
      styleId: "Bullets",
    });
    const copied = new SwDoc();
    copied.nodes.copyContentFrom(restored.nodes);
    expect(projectWriterTextRuns(copied.paragraphs[1])).toEqual(
      projectWriterTextRuns(restored.paragraphs[0]),
    );
    const copiedWithRule = new SwDoc();
    copiedWithRule.AddNumRule(restored.GetNumRuleTable()[0] as SwNumRule);
    copiedWithRule.nodes.copyContentFrom(restored.nodes);
    expect(
      projectWriterParagraphList(
        copiedWithRule.paragraphs[1] as import("../txtnode/ndtxt").SwTextNode,
      ),
    ).toEqual(
      projectWriterParagraphList(restored.paragraphs[0] as import("../txtnode/ndtxt").SwTextNode),
    );
  });

  it("persists contextual spacing and Writer line-spacing modes", /** Checks pooled item compatibility across snapshots. @returns Nothing. */ () => {
    const writer = createWriterDocument();
    const node = writer.paragraphs[0] as NonNullable<(typeof writer.paragraphs)[number]>;
    node.SetAttr(new SvxULSpaceItem(240, 120, RES_UL_SPACE, true));
    const authoredSpacing = lineSpacingFixture(360, RES_PARATR_LINESPACING, "fixed");
    authoredSpacing.SetInterLineSpace(72);
    authoredSpacing.SetPropLineSpace(175);
    node.SetAttr(authoredSpacing);
    node.SetAttr(
      createTabs(RES_PARATR_TABSTOP, [
        new SvxTabStop(720, SvxTabAdjust.Right),
        new SvxTabStop(1440, SvxTabAdjust.Decimal, ".", "."),
      ]),
    );
    const restored = decodeWriterDocument(encodeWriterDocument(writer))
      .paragraphs[0] as typeof node;
    expect(ulValues(restored.GetAttr(RES_UL_SPACE) as SvxULSpaceItem)).toEqual([240, 120, 1]);
    const spacing = restored.GetAttr(RES_PARATR_LINESPACING) as SvxLineSpacingItem;
    expect(spacing.GetLineSpaceRule()).toBe(SvxLineSpaceRule.Fix);
    expect(spacing.GetLineHeight()).toBe(360);
    expect(spacing.GetPropLineSpace()).toBe(175);
    expect(spacing.GetInterLineSpace()).toBe(72);
    expect(spacing.GetInterLineSpaceRule()).toBe(authoredSpacing.GetInterLineSpaceRule());
    expect(encodeSfxPoolItem(restored.GetAttr(RES_PARATR_TABSTOP) as SvxTabStopItem).value).toEqual(
      {
        defaultDistance: 0,
        stops: [
          { position: 720, adjustment: SvxTabAdjust.Right, decimal: ".", fill: " " },
          { position: 1440, adjustment: SvxTabAdjust.Decimal, decimal: ".", fill: "." },
        ],
      },
    );
    const pool = writer.GetAttrPool();
    expect(
      (pool.CreateItem({ which: RES_UL_SPACE, value: [240, 120] }) as SvxULSpaceItem).GetContext(),
    ).toBe(false);
    expect(
      (
        pool.CreateItem({ which: RES_PARATR_LINESPACING, value: 115 }) as SvxLineSpacingItem
      ).GetPropLineSpace(),
    ).toBe(115);
    expect(
      /** Rejects an invalid stored line mode. @returns Invalid item. */ () =>
        pool.CreateItem({ which: RES_PARATR_LINESPACING, value: [9, 100, 0] }),
    ).toThrow("Stored Writer line-spacing mode or value is invalid");
  });

  it("round-trips page descriptor identities, follow links, and document settings", /** Verifies the current canonical document schema. @returns Nothing. */ () => {
    const writer = createWriterDocument();
    const standard = writer.GetPageDesc();
    const first = writer.MakePageDesc("First Page", standard);
    writer.ChgPageDesc({ ...first.GetValue(), leftMargin: 720 }, first.GetName());
    first.SetFollow(standard);
    standard.SetFollow(first);
    writer.GetDocumentSettingManager().set("TAB_COMPAT", false);
    writer.GetDocumentSettingManager().set("PARA_SPACE_MAX", true);

    const snapshot = encodeWriterDocument(writer);
    expect(snapshot).toMatchObject({
      swModelVersion: 17,
      pageDescriptors: [
        { followName: "First Page", value: { name: "Standard" } },
        { followName: "Standard", value: { leftMargin: 720, name: "First Page" } },
      ],
    });
    const restored = decodeWriterDocument(snapshot);
    expect(restored.GetPageDescCnt()).toBe(2);
    expect(restored.GetPageDesc().GetFollow()).toBe(restored.FindPageDesc("First Page"));
    expect(restored.FindPageDesc("First Page")?.GetFollow()).toBe(restored.GetPageDesc());
    expect(restored.GetDocumentSettingManager().get("TAB_COMPAT")).toBe(false);
    expect(restored.GetDocumentSettingManager().get("PARA_SPACE_MAX")).toBe(true);
    expect(encodeWriterDocument(restored)).toEqual(snapshot);
  });

  it("rejects obsolete snapshot schemas instead of preserving pre-canonical models" /** Keeps the core contract limited to the current LO-shaped schema. @returns Nothing. */, function rejectsObsoleteSchemas(): void {
    for (const obsolete of [
      { document: {}, paragraphs: [] },
      { document: {}, swModelVersion: 1, textNodes: [] },
      { document: {}, numRules: [], swModelVersion: 2, textFormatCollections: [], textNodes: [] },
      {
        locale: "en-US",
        numRules: [],
        pageDescriptor: createWriterDocument().GetPageDesc().GetValue(),
        swModelVersion: 14,
        textFormatCollections: [],
        textNodes: [],
      },
    ])
      expect(
        throwing(
          /** Restores an obsolete saved-document schema. @returns Invalid document. */ () =>
            normalizeWriterParagraphFormatting(obsolete),
        ),
      ).toThrow("schema is unsupported");
  });
});

/** Observes unchanged native measure/context acceptance through explicit UNO members after removing the core browser tuple. @param item - Original native spacing or direct absence. @returns Native member values for historical acceptance. */
function ulValues(item: SvxULSpaceItem | undefined): readonly unknown[] | undefined {
  if (item === undefined) return undefined;
  const values = [item.QueryValue(3), item.QueryValue(4)];
  return item.QueryValue(7) === true ? [...values, 1] : values;
}

/** Creates a fixture through the actual native state setters. @param value - Active value. @param which - Identity. @param mode - Active rule. @returns Native item. */
function lineSpacingFixture(
  value: number,
  which: number,
  mode: "proportional" | "fixed" | "minimum" | "leading" = "proportional",
): SvxLineSpacingItem {
  const item = new SvxLineSpacingItem(200, which);
  if (mode === "proportional") item.SetPropLineSpace(value);
  else if (mode === "leading") item.SetInterLineSpace(value);
  else {
    item.SetLineHeight(value);
    if (mode === "fixed") item.SetLineSpaceRule(SvxLineSpaceRule.Fix);
  }
  return item;
}
