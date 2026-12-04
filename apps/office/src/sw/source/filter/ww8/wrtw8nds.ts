/** @fileoverview Native MSWord text snippets, frame direction and paragraph numbering from wrtw8nds.cxx. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
/** MSWord attribute iterator text extraction; script/bidi iteration remains on its separate producer frontier. */
export class SwWW8AttrIter {
  /** Finds the format revision of the separator of an empty paragraph. @param node - Original paragraph. @returns Native format metadata when covered. */
  public GetEmptyRunRedline(node: SwTextNode) {
    if (node.Len() !== 0) return undefined;
    const index = node.GetIndex();
    return node
      .GetDoc()
      .GetIDocumentRedlineAccess()
      .GetRedlineTable()
      .entries()
      .find(
        /** Selects the run formatting that covers the end-of-paragraph character. @param range - Actual change. @returns Whether it crosses the separator. */ (
          range,
        ) =>
          range.GetRedlineData().GetType() === RedlineType.Format &&
          range.Start().GetNodeIndex() <= index &&
          index < range.End().GetNodeIndex(),
      )
      ?.GetRedlineData();
  }
  /** Locates the first paragraph-format change starting at this node. @param node - Original paragraph. @returns Native prior-format metadata. */
  public GetParagraphLevelRedline(node: SwTextNode) {
    return node
      .GetDoc()
      .GetIDocumentRedlineAccess()
      .GetRedlineTable()
      .entries()
      .find(
        /** Selects only paragraph-format revisions from the original range table. @param range - Native entry. @returns Whether it starts on this node. */ (
          range,
        ) =>
          range.Start().GetNode() === node &&
          range.GetRedlineData().GetType() === RedlineType.ParagraphFormat,
      )
      ?.GetRedlineData();
  }
  /** Splits a native run at tracked-range boundaries for this paragraph. @param node - Original paragraph. @returns Original range offsets and metadata. */
  public Redlines(node: SwTextNode) {
    return node
      .GetDoc()
      .GetIDocumentRedlineAccess()
      .GetRedlineTable()
      .entries()
      .flatMap(
        /** Clips an actual document redline to the current paragraph. @param entry - Existing change. @returns Run interval or an empty list. */ (
          entry,
        ) => {
          if (entry.GetRedlineData().GetType() === RedlineType.ParagraphFormat) return [];
          const interval = entry.CalcStartEnd(node);
          return interval
            ? [{ start: interval[0], end: interval[1], data: entry.GetRedlineData() }]
            : [];
        },
      );
  }
  /** Original code-unit slice, control substitutions and content-control marker removal. RES_CHRATR_CASEMAP is not represented by the current Writer item pool, so the source title-case branch is not admitted here. @param text - Original node text. @param start - Native UTF16 offset. @param length - Native UTF16 length. @returns Export snippet. */
  public GetSnippet(text: string, start: number, length: number): string {
    if (!length) return "";
    return text
      .slice(start, start + length)
      .replaceAll("\n", "\v")
      .replaceAll("\u2011", "\u001e")
      .replaceAll("\u00ad", "\u001f")
      .replaceAll("\u0001", "");
  }
}

/** Original Out_SwTextNode direction and numbering item-set preparation. The caller owns the returned set. @param node - Actual text node. @returns Native copied item set or no required copy. */
export function PrepareParagraphProperties(node: SwTextNode): SwAttrSet | undefined {
  const position = new SwPosition(node);
  let paragraphRTL: boolean;
  try {
    paragraphRTL = node.GetDoc().GetTextDirection(position) === SvxFrameDirection.Horizontal_RL_TB;
  } finally {
    position.Dispose();
  }
  const attributes = node.GetSwAttrSet();
  let set: SwAttrSet | undefined;
  const rule = node.GetNumRule();
  const numberLevel = node.IsNumbered() ? node.GetActualListLevel() : -1;
  if (numberLevel >= 0 && numberLevel < 10 && rule !== undefined) {
    const format = rule.GetNumFormat(numberLevel) ?? rule.Get(numberLevel);
    set = attributes.Clone(true) as SwAttrSet;
    const first = new SvxFirstLineIndentItem(
      set.Get(RES_MARGIN_FIRSTLINE) as SvxFirstLineIndentItem,
    );
    const left = new SvxTextLeftMarginItem(set.Get(RES_MARGIN_TEXTLEFT) as SvxTextLeftMarginItem);
    if (format.GetPositionAndSpaceMode() === "label-width-and-position") {
      left.SetTextLeft(SvxIndentValue.twips(left.ResolveTextLeft() + format.GetAbsLSpace()));
      if (node.IsCountedInList()) {
        const offset = paragraphRTL
          ? format.GetAbsLSpace() - format.GetFirstLineOffset()
          : GetWordFirstLineOffset(format);
        first.SetTextFirstLineOffset(
          SvxIndentValue.twips(first.ResolveTextFirstLineOffset() + offset),
        );
      }
    }
    if (!node.IsCountedInList()) set.ClearItem(RES_PARATR_NUMRULE);
    else if (set.GetItemIfSet(RES_PARATR_NUMRULE, false) === undefined) {
      set.Put(new SwNumRuleItem(rule.GetName()));
      if (format.GetPositionAndSpaceMode() === "label-alignment") {
        const indents = node.AreListLevelIndentsApplicable();
        if (indents & ListLevelIndents.FirstLine) set.Put(first);
        if (indents & ListLevelIndents.LeftMargin) set.Put(left);
      }
    }
    if (format.GetPositionAndSpaceMode() === "label-width-and-position") {
      set.Put(first);
      set.Put(left);
      const tabs = new SvxTabStopItem(set.Get(RES_PARATR_TABSTOP) as SvxTabStopItem);
      tabs.Insert(new SvxTabStop(format.GetAbsLSpace()));
      set.Put(tabs);
      MSWordExportBase.CorrectTabStopInSet(set, format.GetAbsLSpace());
    }
  }
  const direction = attributes.GetItem(RES_FRAMEDIR) as SvxFrameDirectionItem | undefined;
  if (
    (direction === undefined || direction.GetValue() === SvxFrameDirection.Environment) &&
    node.GetTextFormatColl().GetFrameDir().GetValue() === SvxFrameDirection.Environment
  ) {
    set ??= attributes.Clone(true) as SwAttrSet;
    set.Put(
      new SvxFrameDirectionItem(
        paragraphRTL ? SvxFrameDirection.Horizontal_RL_TB : SvxFrameDirection.Horizontal_LR_TB,
        RES_FRAMEDIR,
      ),
    );
    const adjust = attributes.GetItem(RES_PARATR_ADJUST) as SvxAdjustItem | undefined;
    if (adjust && (adjust.GetAdjust() === SvxAdjust.Left || adjust.GetAdjust() === SvxAdjust.Right))
      set.Put(adjust);
  }
  if (!node.IsCountedInList() && rule !== undefined) {
    set ??= attributes.Clone(true) as SwAttrSet;
    const firstItem = set.GetItemIfSet(RES_MARGIN_FIRSTLINE, true) as
      SvxFirstLineIndentItem | undefined;
    const leftItem = set.GetItemIfSet(RES_MARGIN_TEXTLEFT, true) as
      SvxTextLeftMarginItem | undefined;
    const first =
      firstItem === undefined
        ? new SvxFirstLineIndentItem(RES_MARGIN_FIRSTLINE)
        : new SvxFirstLineIndentItem(firstItem);
    const left =
      leftItem === undefined
        ? new SvxTextLeftMarginItem(SvxIndentValue.zero(), RES_MARGIN_TEXTLEFT)
        : new SvxTextLeftMarginItem(leftItem);
    const level = Math.max(0, Math.min(node.GetActualListLevel(), 9)),
      format = rule.Get(level);
    left.SetTextLeft(
      SvxIndentValue.twips(
        left.ResolveLeft(first, new SvxFontUnitMetrics()) +
          (format.GetPositionAndSpaceMode() === "label-width-and-position"
            ? format.GetAbsLSpace()
            : format.GetIndentAt()),
      ),
    );
    if (!paragraphRTL) first.SetTextFirstLineOffset(SvxIndentValue.zero());
    set.Put(first);
    set.Put(left);
    if (set.GetItemIfSet(RES_PARATR_NUMRULE, false) === undefined)
      set.Put(new SwNumRuleItem(rule.GetName()));
  }
  return set;
}
import { MsLangId } from "../../../../i18nlangtag/inc/mslangid";
import { GetFlyFrameDirection } from "../../core/doc/doclay";
import type { SwDoc } from "../../core/doc/doc";
import { SwContentNode } from "../../core/docnode/node";
import type { SwPageDesc } from "../../core/layout/pagedesc";
import type { SwFrameFormat } from "../../core/layout/atrfrm";
import { SwPosition } from "../../core/crsr/pam";
import { SvxFrameDirection } from "../../../../editeng/inc/frmdir";
import { SvxFrameDirectionItem } from "../../../../editeng/inc/frmdiritem";
import type { SvxAdjustItem } from "../../../../editeng/inc/adjustitem";
import { SvxAdjust } from "../../../../editeng/inc/svxenum";
import type { SwTextNode } from "../../core/txtnode/ndtxt";
import type { SwAttrSet } from "../../core/attr/swatrset";
import {
  SvxFirstLineIndentItem,
  SvxTextLeftMarginItem,
  SvxIndentValue,
  SvxFontUnitMetrics,
} from "../../../../editeng/inc/lrspitem";
import { SvxTabStop, SvxTabStopItem } from "../../../../editeng/inc/tstpitem";
import {
  RES_KEEP,
  RES_LAYOUT_SPLIT,
  RES_MARGIN_FIRSTLINE,
  RES_MARGIN_TEXTLEFT,
  RES_PARATR_NUMRULE,
  RES_PARATR_ADJUST,
  RES_FRAMEDIR,
  RES_PARATR_TABSTOP,
} from "../../../inc/hintids";
import { SwNumRuleItem, ListLevelIndents } from "../../core/para/paratr";
import { GetWordFirstLineOffset } from "./wrtw8num";

import type { SwFormatLayoutSplit } from "../../../inc/fmtlsplt";
import type { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { MSWordExportBase } from "./wrtww8";

/** Original current page master direction. @param document - Actual export document. @param page - Actual current descriptor if selected. @returns Native direction. */
export function GetCurrentPageDirection(document: SwDoc, page?: SwPageDesc): SvxFrameDirection {
  return (page ?? document.GetPageDesc(0)).GetMaster().GetFrameDir().GetValue();
}

/** Original paragraph/page/style defaults. Fly-shape output context remains unrepresented. @param owner - Actual export owner. @returns Native default direction. */
export function GetDefaultFrameDirection(owner: MSWordExportBase): SvxFrameDirection {
  let direction = SvxFrameDirection.Environment;
  if (owner.m_bOutPageDescs) direction = owner.GetCurrentPageDirection();
  else if (owner.m_pOutFormatNode instanceof SwContentNode) {
    const position = new SwPosition(owner.m_pOutFormatNode);
    try {
      direction = owner.m_rDoc.GetTextDirection(position);
    } finally {
      position.Dispose();
    }
  }
  if (direction !== SvxFrameDirection.Environment) return direction;
  // The browser's application data locale comes from the existing system-language binding.
  return MsLangId.isRightToLeft(MsLangId.getConfiguredSystemLanguage())
    ? SvxFrameDirection.Horizontal_RL_TB
    : SvxFrameDirection.Horizontal_LR_TB;
}

/** Original frame item and anchor-chain query with page master fallback. @param owner - Actual export owner. @param format - Actual frame format. @returns Native direction. */
export function TrueFrameDirection(
  owner: MSWordExportBase,
  format: SwFrameFormat,
): SvxFrameDirection {
  return GetFlyFrameDirection(format)?.GetValue() ?? owner.GetCurrentPageDirection();
}
import { RTL_TEXTENCODING_ASCII_US } from "../../../../sal/inc/rtl/textenc";
import { DecodeMechanism, EncodeMechanism, Part } from "../../../../tools/inc/urlobj";
import {
  appendUCS4,
  decode,
  decodeUnambiguous,
  getUTF32,
} from "../../../../tools/source/fsys/urlobj";

/** Original bookmark output URI encoding, with Unicode letters allowed. @param name - Writer bookmark. @returns Word spelling before length normalization. */
export function EncodeBookmarkName(name: string): string {
  const cursor = { text: name.replaceAll(" ", "_"), index: 0, end: name.length };
  let encoded = "";
  while (cursor.index < cursor.end)
    encoded += appendUCS4(
      getUTF32(cursor, EncodeMechanism.All, RTL_TEXTENCODING_ASCII_US),
      Part.PART_REL_SEGMENT_EXTRA,
      RTL_TEXTENCODING_ASCII_US,
      false,
    );
  return decodeUnambiguous(encoded);
}

/** Original bookmark reference decoding uses the ASCII URI charset. @param name - Reference spelling. @returns Writer bookmark lookup value. */
export function BookmarkToWriter(name: string): string {
  return decode(name, DecodeMechanism.Unambiguous, RTL_TEXTENCODING_ASCII_US);
}

/** Resolves the native keepNext emulation at the first paragraph in a non-complex table row. @param node - Actual paragraph. @returns Whether to override the paragraph's keep item. */
export function KeepTableRowWithNext(node: SwTextNode): boolean {
  const table = node.FindTableNode()?.GetTable();
  if (!table) return false;
  const items = table.GetFrameFormat().GetAttrSet();
  const keep = (items.Get(RES_KEEP) as SfxBoolItem).GetValue();
  if (!keep && (items.Get(RES_LAYOUT_SPLIT) as SwFormatLayoutSplit).GetValue()) return false;
  const box = node.GetTableBox();
  const line = box?.GetUpper();
  const start = box?.GetSttNd();
  if (!line || line.GetUpper() || line.GetTabBoxes()[0] !== box || !start) return false;
  if (node.GetIndex() !== start.GetIndex() + 1) return false;
  return keep || table.GetTabLines().at(-1) !== line;
}
