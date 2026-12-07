/** @fileoverview The graphic branch of native Writer InsertLabel in doclay.cxx. */
import { SvxLRSpaceItem } from "../../../../editeng/inc/lrspitem";
import { SvxOpaqueItem } from "../../../../editeng/inc/opaqitem";
import { SvxULSpaceItem } from "../../../../editeng/inc/ulspitem";
import { SvxBoxItem } from "../../../../editeng/source/items/frmitems";
import { SvxShadowItem } from "../../../../editeng/source/items/frmitems.shadow";
import { HoriOrientation } from "../../../../offapi/com/sun/star/text/HoriOrientation";
import { VertOrientation } from "../../../../offapi/com/sun/star/text/VertOrientation";
import { WrapTextMode } from "../../../../offapi/com/sun/star/text/WrapTextMode";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { SwFormatContent } from "../../../inc/fmtcntnt";
import type { SwFormatFlyCnt } from "../../../inc/fmtflcnt";
import { SwFormatFrameSize, SwFrameSize } from "../../../inc/fmtfsize";
import { SwFormatHoriOrient, SwFormatVertOrient } from "../../../inc/fmtornt";
import { SwFormatSurround } from "../../../inc/fmtsrnd";
import {
  RES_ANCHOR,
  RES_BACKGROUND,
  RES_BOX,
  RES_HORI_ORIENT,
  RES_LR_SPACE,
  RES_OPAQUE,
  RES_PRINT,
  RES_PROTECT,
  RES_SHADOW,
  RES_SURROUND,
  RES_UL_SPACE,
  RES_VERT_ORIENT,
} from "../../../inc/hintids";
import { SwNodeRange } from "../../../inc/ndindex";
import { SwStartNodeType } from "../../../inc/ndtyp";
import { SwPoolFormatId } from "../../../inc/poolfmt";
import { SwPosition } from "../crsr/pam";
import type { SwFlyFrameFormat } from "../layout/atrfrm";
import type { SwTextNode } from "../txtnode/ndtxt";
import { InsertLabel, type SwLabelOptions } from "./doclay";

/** Retains native frame and attribute owners for the undo action. */
export interface SwCaptionFly {
  readonly format: SwFlyFrameFormat;
  readonly graphic: SwFlyFrameFormat;
  readonly label: SwTextNode;
  readonly oldItems: SfxItemSet;
  readonly newItems: SfxItemSet;
  readonly marker: SwFormatFlyCnt | undefined;
}

/** Gets the marker that stays in the original paragraph throughout graphic caption insertion. @param format - Anchored image. @returns Its original point item. */
export function GetCaptionFlyMarker(format: SwFlyFrameFormat): SwFormatFlyCnt | undefined {
  const anchor = format.GetAnchor();
  if (anchor.GetAnchorId() !== RndStdIds.FLY_AS_CHAR) return undefined;
  const marker = anchor
    .GetAnchorNode()
    ?.GetTextNode()
    ?.GetpSwpHints()
    ?.GetTextAttrForCharAt(anchor.GetAnchorContentOffset())
    ?.GetAttr();
  return marker?.GetFrameFormat() === format ? marker : undefined;
}

/** Inserts the caption fly at the original anchor and installs the graphic on its label paragraph. @param graphic - Original image format. @param options - Accepted caption. @returns A single graphic label operation. */
export function InsertGraphicLabel(
  graphic: SwFlyFrameFormat,
  options: SwLabelOptions,
): SwCaptionFly {
  const doc = graphic.GetDoc();
  const nodes = doc.GetNodes();
  const anchor = graphic.GetAnchor();
  const marker = GetCaptionFlyMarker(graphic);
  const style = doc.getIDocumentStylePoolAccess().GetFrameFormatFromPool(SwPoolFormatId.FRM_FRAME);
  if (!style) throw new Error("Writer caption requires the pooled Frame format.");
  const old = graphic.GetAttrSet();
  const end = nodes.GetEndOfAutotext();
  const label = InsertLabel(doc, end, options, false);
  const range = new SwNodeRange(label, end);
  try {
    nodes.SectionDown(range, SwStartNodeType.SwFlyStartNode);
  } finally {
    range.Dispose();
  }
  const format = doc.MakeFlyFrameFormat(doc.GetUniqueFrameName(), style);
  const outer = new SfxItemSet(doc.GetAttrPool(), format.GetAttrSet().GetRanges());
  const newItems = new SfxItemSet(doc.GetAttrPool(), old.GetRanges());
  const oldItems = new SfxItemSet(doc.GetAttrPool(), old.GetRanges());
  const labelPosition = new SwPosition(label);
  try {
    for (const which of [
      RES_PRINT,
      RES_OPAQUE,
      RES_PROTECT,
      RES_SURROUND,
      RES_VERT_ORIENT,
      RES_HORI_ORIENT,
      RES_LR_SPACE,
      RES_UL_SPACE,
      RES_BACKGROUND,
    ]) {
      const item = old.GetItemIfSet(which, false);
      if (item) outer.Put(item);
    }
    if (options.copyAttributes) {
      for (const which of [RES_BOX, RES_SHADOW]) {
        const item = old.GetItemIfSet(which, true);
        if (item) outer.Put(item);
        else if (style.GetAttrSet().GetItemIfSet(which, true))
          outer.Put(old.GetPool().GetUserOrPoolDefaultItem(which));
      }
    } else {
      outer.Put(new SvxBoxItem(RES_BOX), true);
      outer.Put(new SvxShadowItem(RES_SHADOW), true);
    }
    outer.Put(anchor);
    const outerSize = graphic.GetFrameSize().Clone();
    outerSize.SetHeightSizeType(SwFrameSize.Minimum);
    outer.Put(outerSize, true);
    outer.Put(new SwFormatContent(label.StartOfSectionNode()), true);
    format.SetFormatAttrSet(outer);

    const graphicAnchor = new SwFormatAnchor(RndStdIds.FLY_AT_PARA);
    graphicAnchor.SetAnchor(labelPosition);
    newItems.Put(graphicAnchor, true);
    newItems.Put(new SwFormatSurround(WrapTextMode.NONE), true);
    newItems.Put(new SvxOpaqueItem(RES_OPAQUE, true), true);
    newItems.Put(
      new SwFormatVertOrient(0, options.before ? VertOrientation.BOTTOM : VertOrientation.TOP),
      true,
    );
    newItems.Put(new SwFormatHoriOrient(0, HoriOrientation.CENTER), true);
    const imageSize = graphic.GetFrameSize().Clone();
    imageSize.SetWidthPercent(100);
    imageSize.SetHeightPercent(SwFormatFrameSize.SYNCED);
    newItems.Put(imageSize, true);
    newItems.Put(new SvxLRSpaceItem(RES_LR_SPACE), true);
    newItems.Put(new SvxULSpaceItem(RES_UL_SPACE), true);
    if (options.copyAttributes) {
      newItems.Put(new SvxBoxItem(RES_BOX), true);
      newItems.Put(new SvxShadowItem(RES_SHADOW), true);
    }
    for (const item of newItems.entries()) {
      const previous = old.GetItemIfSet(item.Which(), false);
      if (previous) oldItems.Put(previous);
    }
    oldItems.Put(anchor);
    marker?.SetFlyFormat(format);
    graphic.SetFormatAttrSet(newItems);
    newItems.ClearItem(RES_ANCHOR);
    return { format, graphic, label, oldItems, newItems, marker };
  } finally {
    outer.Dispose();
    labelPosition.Dispose();
  }
}
