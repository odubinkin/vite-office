/** @fileoverview Projects SwTextShell::GetAttrState's combined indent item from Writer's three native paragraph attributes. */
import {
  SvxFirstLineIndentItem,
  SvxLRSpaceItem,
  SvxRightMarginItem,
  SvxTextLeftMarginItem,
} from "../../../../editeng/inc/lrspitem";
import { SID_ATTR_PARA_LRSPACE } from "../../../../editeng/inc/editids";
import { SfxBoolItem } from "../../../../svl/inc/eitem";
import { SfxInt16Item } from "../../../../svl/inc/intitem";
import type { SfxPoolItem } from "../../../../svl/inc/poolitem";
import type { SfxItemSet } from "../../../../svl/inc/itemset";
import { SvxIndentValue } from "../../../../editeng/inc/lrspitem";
import { SvxULSpaceItem } from "../../../../editeng/inc/ulspitem";
import { SvxLineSpaceRule } from "../../../../editeng/inc/svxenum";
import { SvxLineSpacingItem } from "../../../../editeng/inc/lspcitem";
import { SvxTabStopItem, SvxTabAdjust } from "../../../../editeng/inc/tstpitem";
import {
  SvxFormatSplitItem,
  SvxOrphansItem,
  SvxWidowsItem,
} from "../../../../editeng/source/items/paraitem.controls";
import { projectWriterLineSpacing } from "../../core/text/itrform2";
import { SwFormatPageDesc } from "../../core/attr/fmtpdsc";
import { SwFormatLineNumber } from "../../../inc/fmtline";
import {
  RES_LINENUMBER,
  RES_UL_SPACE,
  RES_PARATR_LINESPACING,
  RES_PARATR_TABSTOP,
  RES_BREAK,
  RES_PAGEDESC,
  RES_KEEP,
  RES_PARATR_SPLIT,
  RES_PARATR_ORPHANS,
  RES_PARATR_WIDOWS,
  RES_MARGIN_FIRSTLINE,
  RES_MARGIN_RIGHT,
  RES_MARGIN_TEXTLEFT,
} from "../../../inc/hintids";
import type { SwTextNode } from "../../core/txtnode/ndtxt";

/** Recombines source attributes without resolving relative units or losing percentages and automatic indentation. @param paragraph - Actual text node. @returns Independent slot item. */
export function createSwParagraphLRSpaceItem(paragraph: SwTextNode): SvxLRSpaceItem {
  const first = paragraph.GetAttr(RES_MARGIN_FIRSTLINE) as SvxFirstLineIndentItem,
    left = paragraph.GetAttr(RES_MARGIN_TEXTLEFT) as SvxTextLeftMarginItem,
    right = paragraph.GetAttr(RES_MARGIN_RIGHT) as SvxRightMarginItem,
    item = new SvxLRSpaceItem(SID_ATTR_PARA_LRSPACE);
  item.SetTextFirstLineOffset(first.GetTextFirstLineOffset(), first.GetPropTextFirstLineOffset());
  item.SetAutoFirst(first.IsAutoFirst());
  item.SetTextLeft(left.GetTextLeft(), left.GetPropLeft());
  item.SetRight(right.GetRight(), right.GetPropRight());
  return item;
}

/** Primitive values accepted by the supported Writer paragraph dialog. */
export interface WriterParagraphFormatValue {
  readonly upperPt: number;
  readonly lowerPt: number;
  readonly contextual: boolean;
  readonly lineMode: "proportional" | "fixed" | "minimum" | "leading";
  readonly lineValue: number;
  readonly tabStopsPt: readonly number[];
  readonly keepWithNext: boolean;
  readonly keepTogether?: boolean;
  readonly orphans?: number;
  readonly widows?: number;
  readonly breakBefore?: "auto" | "page";
  readonly breakAfter?: "auto" | "page";
  readonly firstLineIndentPt?: number;
  readonly autoTextIndent?: boolean;
  readonly pageStyleName?: string;
  readonly pageNumber?: number | "auto";
  readonly countLineNumbers: boolean;
}

/** Changes the scalar compatibility flag while retaining the paragraph's native start value. @param paragraph - Actual text node. @param count - Requested participation. @returns Native item. */
export function createParagraphLineCountItem(
  paragraph: SwTextNode,
  count: boolean,
): SwFormatLineNumber {
  const item = (paragraph.GetAttr(RES_LINENUMBER) as SwFormatLineNumber).Clone();
  item.SetCountLines(count);
  return item;
}

/** Resolves the paragraph page assignment only when one was submitted. @param value - Dialog page assignment. @returns Present native page item. */
export function createParagraphPageDescItems(
  value: WriterParagraphFormatValue,
): readonly SwFormatPageDesc[] {
  if (value.pageStyleName === undefined && value.pageNumber === undefined) return [];
  return [
    new SwFormatPageDesc(
      value.pageStyleName ?? "",
      value.pageNumber === "auto" ? undefined : value.pageNumber,
    ),
  ];
}

/** Projects the original paragraph controls from the effective selection or format items. @param get - Native item reader. @returns Formatting field values. */
export function readWriterParagraphFormat(
  get: (which: number) => SfxPoolItem,
): WriterParagraphFormatValue {
  const spacing = get(RES_UL_SPACE) as SvxULSpaceItem;
  const lineSpacing = get(RES_PARATR_LINESPACING) as SvxLineSpacingItem;
  const tabStops = get(RES_PARATR_TABSTOP) as SvxTabStopItem;
  const paragraphBreak = (get(RES_BREAK) as SfxInt16Item).GetValue();
  const firstLine = get(RES_MARGIN_FIRSTLINE) as SvxFirstLineIndentItem;
  const pageDesc = get(RES_PAGEDESC) as SwFormatPageDesc;
  const line = projectWriterLineSpacing(lineSpacing);
  return {
    upperPt: spacing.GetUpper() / 20,
    lowerPt: spacing.GetLower() / 20,
    contextual: spacing.GetContext(),
    lineMode: line.mode,
    lineValue: line.value,
    tabStopsPt: Array.from(
      { length: tabStops.Count() },
      /** Reads one original const tab. @param unused - Empty array slot. @param index - Native index. @returns Borrowed tab. */ (
        unused,
        index,
      ) => {
        void unused;
        return tabStops.At(index);
      },
    )
      .filter(
        /** Keeps authored stops. @param stop - Candidate tab. @returns Whether explicit. */ (
          stop,
        ) => stop.GetAdjustment() !== SvxTabAdjust.Default,
      )
      .map(
        /** Converts to points. @param stop - Explicit tab. @returns Point position. */ (stop) =>
          stop.GetTabPos() / 20,
      ),
    keepWithNext: (get(RES_KEEP) as SfxBoolItem).GetValue(),
    keepTogether: !(get(RES_PARATR_SPLIT) as SfxBoolItem).GetValue(),
    orphans: (get(RES_PARATR_ORPHANS) as SfxInt16Item).GetValue(),
    widows: (get(RES_PARATR_WIDOWS) as SfxInt16Item).GetValue(),
    breakBefore: paragraphBreak === 4 || paragraphBreak === 6 ? "page" : "auto",
    breakAfter: paragraphBreak === 5 || paragraphBreak === 6 ? "page" : "auto",
    firstLineIndentPt: firstLine.ResolveTextFirstLineOffset() / 20,
    autoTextIndent: firstLine.IsAutoFirst(),
    pageStyleName: pageDesc.GetPageDescName(),
    pageNumber: pageDesc.GetNumOffset() ?? "auto",
    countLineNumbers: (get(RES_LINENUMBER) as SwFormatLineNumber).IsCount(),
  };
}

/** Exchanges only controls edited after Reset, preserving the current style's inheritance and latent item fields. @param original - Current effective paragraph item set. @param before - Initial control state. @param after - Edited control state. @param output - Native items to apply. @returns Nothing. */
export function putParagraphStyleChanges(
  original: SfxItemSet,
  before: WriterParagraphFormatValue,
  after: WriterParagraphFormatValue,
  output: SfxItemSet,
): void {
  if (
    after.upperPt !== before.upperPt ||
    after.lowerPt !== before.lowerPt ||
    after.contextual !== before.contextual
  ) {
    const item = (original.Get(RES_UL_SPACE) as SvxULSpaceItem).Clone();
    if (after.upperPt !== before.upperPt) item.SetUpper(Math.round(after.upperPt * 20));
    if (after.lowerPt !== before.lowerPt) item.SetLower(Math.round(after.lowerPt * 20));
    item.SetContextValue(after.contextual);
    output.Put(item, true);
  }
  if (after.lineMode !== before.lineMode || after.lineValue !== before.lineValue) {
    const item = new SvxLineSpacingItem(200, RES_PARATR_LINESPACING);
    if (after.lineMode === "proportional") item.SetPropLineSpace(after.lineValue);
    else if (after.lineMode === "leading") item.SetInterLineSpace(after.lineValue);
    else {
      item.SetLineHeight(after.lineValue);
      if (after.lineMode === "fixed") item.SetLineSpaceRule(SvxLineSpaceRule.Fix);
    }
    output.Put(item, true);
  }
  if (
    after.firstLineIndentPt !== before.firstLineIndentPt ||
    after.autoTextIndent !== before.autoTextIndent
  ) {
    const item = (original.Get(RES_MARGIN_FIRSTLINE) as SvxFirstLineIndentItem).Clone();
    if (after.firstLineIndentPt !== before.firstLineIndentPt)
      item.SetTextFirstLineOffset(
        SvxIndentValue.twips(Math.round((after.firstLineIndentPt ?? 0) * 20)),
      );
    item.SetAutoFirst(after.autoTextIndent === true);
    output.Put(item, true);
  }
  if (after.keepWithNext !== before.keepWithNext)
    output.Put(new SfxBoolItem(RES_KEEP, after.keepWithNext), true);
  if (after.keepTogether !== before.keepTogether)
    output.Put(new SvxFormatSplitItem(!after.keepTogether, RES_PARATR_SPLIT), true);
  if (after.orphans !== before.orphans)
    output.Put(new SvxOrphansItem(after.orphans ?? 2, RES_PARATR_ORPHANS), true);
  if (after.widows !== before.widows)
    output.Put(new SvxWidowsItem(after.widows ?? 2, RES_PARATR_WIDOWS), true);
  if (after.breakBefore !== before.breakBefore || after.breakAfter !== before.breakAfter)
    output.Put(
      new SfxInt16Item(
        RES_BREAK,
        after.breakBefore === "page"
          ? after.breakAfter === "page"
            ? 6
            : 4
          : after.breakAfter === "page"
            ? 5
            : 0,
      ),
      true,
    );
  if (after.pageStyleName !== before.pageStyleName || after.pageNumber !== before.pageNumber)
    for (const item of createParagraphPageDescItems(after)) output.Put(item, true);
  if (after.countLineNumbers !== before.countLineNumbers) {
    const item = (original.Get(RES_LINENUMBER) as SwFormatLineNumber).Clone();
    item.SetCountLines(after.countLineNumbers);
    output.Put(item, true);
  }
}
