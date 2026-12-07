/** @fileoverview Writer native frame properties and fly text cursor at the shared ODF SAX boundary. */
import type { SwNoTextContour } from "../../core/docnode/ndnotxt";
import type { OdfBitmapGeometry } from "../../../../xmloff/source/draw/fill-properties";
import { SvxPrintItem } from "../../../../editeng/inc/prntitem";
import { SdrTextVertAdjust, SdrTextVertAdjustItem } from "../../../../svx/inc/sdtaitm";
import { Graphic } from "../../../../vcl/source/gdi/graph";
import { Size } from "../../../../tools/inc/gen";
import { SvxOpaqueItem } from "../../../../editeng/inc/opaqitem";
import type { XMLGraphic, SvXMLGraphicHelper } from "../../../../xmloff/source/core/xmlgrhlp";
import { SvxFrameDirectionItem } from "../../../../editeng/inc/frmdiritem";
import { SvxFrameDirection } from "../../../../editeng/inc/frmdir";
import { aFrameFormatSetRange } from "../../core/bastyp/init";
import {
  getBitmapFillItem,
  getBitmapFillProperties,
  getFillProperties,
  type XMLBitmapStyleExport,
} from "./xmlexp-fill";
import type { XFillBitmapItem } from "../../../../svx/inc/xbtmpit";
import { importBoxProperties, putFrameFillProperties } from "./xmlimpit";
import { Any } from "../../../../cppu/inc/com/sun/star/uno/Any";
import { cppu_detail_getUnoType_ShadowFormat as shadowType } from "../../../../offapi/com/sun/star/table/ShadowFormat";
import { SvxShadowItem } from "../../../../editeng/source/items/frmitems.shadow";
import { exportBoxProperties, exportShadowFormat } from "./xmlexpit";
import type { SvxBoxItem } from "../../../../editeng/source/items/frmitems";
import { SwFormatFlySplit } from "../../../inc/formatflysplit";
import { SwFormatFollowTextFlow } from "../../../inc/fmtfollowtextflow";
import {
  RES_ANCHOR,
  RES_FRM_SIZE,
  RES_HORI_ORIENT,
  RES_SURROUND,
  RES_VERT_ORIENT,
  RES_FOLLOW_TEXT_FLOW,
  RES_OPAQUE,
  RES_PROTECT,
  RES_SHADOW,
  RES_PRINT,
  RES_TEXT_VERT_ADJUST,
  RES_WRAP_INFLUENCE_ON_OBJPOS,
} from "../../../inc/hintids";
import { SvxIndentValue, SvxLRSpaceItem } from "../../../../editeng/inc/lrspitem";
import { SvxULSpaceItem } from "../../../../editeng/inc/ulspitem";
import type { WrapTextMode } from "../../../../offapi/com/sun/star/text/WrapTextMode";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { SwFormatFrameSize, SwFrameSize } from "../../../inc/fmtfsize";
import { SwFormatHoriOrient, SwFormatVertOrient } from "../../../inc/fmtornt";
import { MINLAY } from "../../../inc/swtypes";
import { RES_BOX, RES_FRAMEDIR, RES_LR_SPACE, RES_UL_SPACE } from "../../../inc/hintids";
import { SwPoolFormatId } from "../../../inc/poolfmt";
import { SwGetPoolIdFromName } from "../../../inc/SwGetPoolIdFromName";
import { SwStyleNameMapper } from "../../core/doc/SwStyleNameMapper";
import { encodeStyleName } from "../../../../xmloff/source/core/xmluconv";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import type { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import type {
  XMLTextFrameAttributes,
  XMLTextFrameStyle,
} from "../../../../xmloff/source/text/XMLTextFrameContext";
import {
  exportTextFrameStyle,
  type XMLTextFrameExportSource,
} from "../../../../xmloff/source/text/XMLTextFrameExport";
import type { XMLTextExportBlock } from "../../../../xmloff/source/table/XMLTableExport";
import type { SwDoc } from "../../core/doc/doc";
import { SwTableNode, type SwStartNode } from "../../core/docnode/node";
import type { SwSectionBlock } from "../../core/docnode/nodes";
import type { SwTextNode } from "../../core/txtnode/ndtxt";
import type { XMLTextParagraphMarker } from "../../../../xmloff/source/text/txtparae";
import type { SwFlyFrameFormat, SwFrameFormat } from "../../core/layout/atrfrm";
import {
  GraphicCrop,
  cppu_detail_getUnoType_GraphicCrop,
} from "../../../../offapi/com/sun/star/text/GraphicCrop";
import { CONVERT_TWIPS } from "../../../../svl/inc/poolitem";
import { ReadEncodedRasterSize } from "../../../../vcl/source/graphic/impgraph-raster";
import { MirrorGraph, SwCropGrf, SwMirrorGrf, SwRotationGrf } from "../../core/graphic/grfatr";
import { RES_GRFATR_MIRRORGRF } from "../../../inc/hintids";
import type { BoundFlyFrame, BoundGraphicFrame, BoundTextFrames } from "../../core/layout/flycnt";
import { SwPosition } from "../../core/crsr/pam";
import { MakeFlySection } from "../../core/doc/doclay";
import type { SwXTextCursor } from "../../core/unocore/unoobj";
import { SwXText } from "../../core/unocore/unotext";

/** Creates native frame attributes from the original size and automatic style members, then opens its original XText cursor. @param parent - Enclosing paragraph cursor. @param value - Frame and textbox attributes. @param style - Resolved frame style. @param bitmap - Named fill item. @param namedStyle - Inherited named format. @returns New native frame cursor. */
export function importTextFrame(
  parent: SwXTextCursor,
  value: XMLTextFrameAttributes,
  style: XMLTextFrameStyle,
  bitmap?: XFillBitmapItem,
  namedStyle?: SwFrameFormat,
): SwXTextCursor {
  const doc = parent.GetDoc();
  const format = importFrame(parent, value, style, bitmap, undefined, namedStyle);
  const start = format.GetContent().GetContentIdx()?.GetNode();
  if (!start?.IsStartNode()) throw new Error("assert(Writer text frame section)");
  return new SwXText(doc, start).createTextCursor();
}

/** Inserts a native Writer graphic in the same frame attributes used by the text frame owner. @param parent - Actual text cursor. @param value - Source dimensions and anchor. @param style - Effective frame properties. @param graphic - Embedded package asset. @param bitmap - Named fill item. @param namedStyle - Inherited named format. @returns Borrowed contour setter for the inserted graphic. */
export function importGraphicFrame(
  parent: SwXTextCursor,
  value: XMLTextFrameAttributes,
  style: XMLTextFrameStyle,
  graphic: XMLGraphic,
  bitmap?: XFillBitmapItem,
  namedStyle?: SwFrameFormat,
): ((contour: SwNoTextContour) => void) | undefined {
  const format = importFrame(parent, value, style, bitmap, graphic, namedStyle);
  const start = format.GetContent().GetContentIdx()?.GetNode();
  const node = start
    ?.GetNodes()
    .at(start.GetIndex() + 1)
    .GetGrfNode();
  if (!node) return undefined;
  return /** Assigns the sibling contour to its native owner. @param contour - Imported contour. @returns Nothing. */ (
    contour,
  ) => node.SetContourAPI(contour);
}

/** Constructs a native anchored frame with the appropriate native content owner. @param parent - Enclosing paragraph cursor. @param value - Original frame attributes. @param style - Effective style. @param bitmap - Named fill item. @param graphic - Optional encoded image. @param namedStyle - Named parent format. @returns Registered fly frame. */
function importFrame(
  parent: SwXTextCursor,
  value: XMLTextFrameAttributes,
  style: XMLTextFrameStyle,
  bitmap?: XFillBitmapItem,
  graphic?: XMLGraphic,
  namedStyle?: SwFrameFormat,
): SwFlyFrameFormat {
  const doc = parent.GetDoc();
  const position = parent.GetPaM().GetPoint();
  const parentFly = value.anchor === "frame" ? position.GetNode().FindFlyStartNode() : null;
  const type = parentFly
    ? RndStdIds.FLY_AT_FLY
    : value.anchor === "as-char"
      ? RndStdIds.FLY_AS_CHAR
      : value.anchor === "char"
        ? RndStdIds.FLY_AT_CHAR
        : value.anchor === "page"
          ? RndStdIds.FLY_AT_PAGE
          : RndStdIds.FLY_AT_PARA;
  const set = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  try {
    const anchor = new SwFormatAnchor(
      type,
      type === RndStdIds.FLY_AT_PAGE ? value.pageNumber : undefined,
    );
    const flyPosition = parentFly ? new SwPosition(parentFly) : undefined;
    try {
      if (type !== RndStdIds.FLY_AT_PAGE) anchor.SetAnchor(flyPosition ?? position);
      set.Put(anchor);
    } finally {
      anchor.Dispose();
      flyPosition?.Dispose();
    }
    const defaults =
      namedStyle ??
      doc
        .getIDocumentStylePoolAccess()
        .GetFrameFormatFromPool(
          graphic === undefined ? SwPoolFormatId.FRM_FRAME : SwPoolFormatId.FRM_GRAPHIC,
        );
    if (!defaults) throw new Error("assert(Writer Frame format)");
    const size = putGraphicStyle(set, defaults, style, bitmap, value, !namedStyle);
    const embedded =
      graphic === undefined
        ? undefined
        : new Graphic(
            graphic.bytes,
            graphic.mediaType,
            GetOdfGraphicSize(graphic, size ?? defaults.GetFrameSize()),
          );
    if (size) set.Put(size, true);
    const format =
      embedded === undefined
        ? MakeFlySection(doc, type, position, set)
        : doc.GetDocumentContentOperationsManager().InsertGraphic(parent.GetPaM(), embedded, set);
    const start = embedded ? format.GetContent().GetContentIdx()?.GetNode() : undefined;
    const node = start
      ?.GetNodes()
      .at(start.GetIndex() + 1)
      .GetGrfNode();
    if (node && value.rotation) {
      const rotation = new SwRotationGrf(value.rotation);
      try {
        node.SetAttr(rotation);
      } finally {
        rotation.Dispose();
      }
    }
    if (node && style.crop) {
      const crop = new SwCropGrf();
      const value = new Any(style.crop, cppu_detail_getUnoType_GraphicCrop);
      try {
        if (crop.PutValue(value, CONVERT_TWIPS)) node.SetAttr(crop);
      } finally {
        value.dispose();
        crop.Dispose();
      }
    }
    if (node && style.mirror) {
      const { even, odd, vertical } = style.mirror;
      const mirror = new SwMirrorGrf(
        (odd ? MirrorGraph.Vertical : 0) | (vertical ? MirrorGraph.Horizontal : 0),
        odd !== even,
      );
      try {
        node.SetAttr(mirror);
      } finally {
        mirror.Dispose();
      }
    }
    if (namedStyle) format.SetDerivedFrom(namedStyle);
    if (value.name && !doc.GetSpzFrameFormats().FindFormatByName(value.name))
      format.SetFormatName(value.name);
    return format;
  } finally {
    set.Dispose();
  }
}

/** Resolves intrinsic raster dimensions independently of the authored ODF frame. @param graphic - Encoded image. @param frame - Fallback for formats without header dimensions. @returns Preferred raster extent in twips. */
function GetOdfGraphicSize(graphic: XMLGraphic, frame: SwFormatFrameSize): Size {
  const pixels = ReadEncodedRasterSize(graphic.bytes, graphic.mediaType);
  if (pixels.Width() && pixels.Height()) return new Size(pixels.Width() * 15, pixels.Height() * 15);
  return new Size(frame.GetWidth(), frame.GetHeight());
}

/** Merges the actual graphic properties in inheritance order. @param chain - Original automatic style chain. @param inherited - Effective named graphic node properties. @returns Combined direct frame props. */
export function resolveTextFrameStyleProperties(
  chain: readonly XMLTextFrameStyle[],
  inherited?: Pick<XMLTextFrameStyle, "mirror" | "crop">,
): XMLTextFrameStyle {
  const style: XMLTextFrameStyle = Object.fromEntries(
    chain.flatMap(
      /** Retains only the actual style deltas, allowing parent properties to survive. @param entry - Current style. @returns Defined values. */
      (entry) =>
        Object.entries(entry).filter(
          /** Omits unauthored values. @param pair - Property tuple. @returns Whether present. */
          ([, value]) => value !== undefined,
        ),
    ),
  );
  const bitmapGeometry: OdfBitmapGeometry = {};
  for (const entry of chain) Object.assign(bitmapGeometry, entry.bitmapGeometry);
  return {
    ...style,
    mirror: style.mirror ?? inherited?.mirror,
    crop: style.crop ?? inherited?.crop,
    ...(Object.keys(bitmapGeometry).length ? { bitmapGeometry } : {}),
  };
}

/** Maps the original graphic-property fields to pooled items for either named or automatic styles. @param set - Destination native format attributes. @param defaults - Effective parent values. @param style - Direct source properties. @param bitmap - Named fill. @param value - Optional frame element. @param legacy - Supplies existing dimension defaults for frames without a resolved named parent. @returns Owned size, if authored. */
function putGraphicStyle(
  set: SfxItemSet,
  defaults: SwFrameFormat,
  style: XMLTextFrameStyle,
  bitmap?: XFillBitmapItem,
  value?: XMLTextFrameAttributes,
  legacy = false,
): SwFormatFrameSize | undefined {
  /** Transfers an independently owned import item. @param item - Parsed pooled item. @returns Nothing. */
  function put(item: SfxPoolItem): void {
    set.Put(item, true);
  }
  const horizontal = defaults.GetHoriOrient();
  const vertical = defaults.GetVertOrient();
  if (
    legacy ||
    value?.x !== undefined ||
    style.x !== undefined ||
    style.horizontal !== undefined ||
    style.horizontalRelation !== undefined
  )
    put(
      new SwFormatHoriOrient(
        value?.x ?? style.x ?? horizontal.GetPos(),
        style.horizontal ?? horizontal.GetHoriOrient(),
        style.horizontalRelation ?? horizontal.GetRelationOrient(),
        style.toggle ?? horizontal.IsPosToggle(),
      ),
    );
  if (
    legacy ||
    value?.y !== undefined ||
    style.y !== undefined ||
    style.vertical !== undefined ||
    style.verticalRelation !== undefined
  )
    put(
      new SwFormatVertOrient(
        value?.y ?? style.y ?? vertical.GetPos(),
        style.vertical ?? vertical.GetVertOrient(),
        style.verticalRelation ?? vertical.GetRelationOrient(),
      ),
    );
  if (style.print !== undefined) put(new SvxPrintItem(RES_PRINT, style.print));
  if (style.contentAlignment !== undefined)
    put(
      new SdrTextVertAdjustItem(style.contentAlignment as SdrTextVertAdjust, RES_TEXT_VERT_ADJUST),
    );
  if (
    style.wrap !== undefined ||
    style.anchorOnly !== undefined ||
    style.contour !== undefined ||
    style.contourOutside !== undefined
  ) {
    const surround = defaults.GetSurround().Clone();
    if (style.wrap !== undefined) surround.SetSurround(style.wrap as WrapTextMode);
    if (style.anchorOnly !== undefined) surround.SetAnchorOnly(style.anchorOnly);
    if (style.contour !== undefined) surround.SetContour(style.contour);
    if (style.contourOutside !== undefined) surround.SetOutside(style.contourOutside);
    put(surround);
  }
  if (style.marginLeft !== undefined || style.marginRight !== undefined) {
    const lr = new SvxLRSpaceItem(RES_LR_SPACE);
    lr.SetLeft(SvxIndentValue.twips(style.marginLeft ?? 0));
    lr.SetRight(SvxIndentValue.twips(style.marginRight ?? 0));
    put(lr);
  }
  if (style.marginTop !== undefined || style.marginBottom !== undefined)
    put(new SvxULSpaceItem(style.marginTop ?? 0, style.marginBottom ?? 0, RES_UL_SPACE));
  const box = importBoxProperties(style, RES_BOX);
  if (box !== undefined) put(box);
  if (style.protection) {
    const protection = defaults.GetProtect().Clone();
    protection.SetContentProtect(style.protection.content);
    protection.SetSizeProtect(style.protection.size);
    protection.SetPosProtect(style.protection.position);
    put(protection);
  }
  if (style.shadow) {
    const shadow = new SvxShadowItem(RES_SHADOW);
    const value = new Any(style.shadow, shadowType);
    try {
      if (shadow.PutValue(value, 0x80)) set.Put(shadow);
    } finally {
      value.dispose();
      shadow.Dispose();
    }
  }
  putFrameFillProperties(set, style, bitmap);
  if (value?.splitAllowed) put(new SwFormatFlySplit(true));
  if (style.followTextFlow !== undefined) put(new SwFormatFollowTextFlow(style.followTextFlow));
  if (style.allowOverlap !== undefined || style.wrapInfluence !== undefined) {
    const item = defaults.GetWrapInfluenceOnObjPos().Clone();
    if (style.allowOverlap !== undefined) item.SetAllowOverlap(style.allowOverlap);
    if (style.wrapInfluence !== undefined) item.SetWrapInfluenceOnObjPos(style.wrapInfluence);
    put(item);
  }
  if (style.writingMode !== undefined) {
    const direction = new SvxFrameDirectionItem(SvxFrameDirection.Environment, RES_FRAMEDIR);
    try {
      if (direction.PutValue(style.writingMode)) set.Put(direction);
    } finally {
      direction.Dispose();
    }
  }
  if (style.opaque !== undefined) put(new SvxOpaqueItem(RES_OPAQUE, style.opaque));
  const authored = value ?? style.frameSize;
  const hasSize =
    authored &&
    (authored.width !== undefined ||
      authored.height !== undefined ||
      authored.minimumWidth !== undefined ||
      authored.minimumHeight !== undefined ||
      authored.relativeWidth !== undefined ||
      authored.relativeHeight !== undefined);
  if (
    !legacy &&
    !hasSize &&
    style.relativeWidthRelation === undefined &&
    style.relativeHeightRelation === undefined
  )
    return undefined;
  const size = defaults.GetFrameSize().Clone();
  if (authored && (legacy || hasSize)) applyFrameSize(size, authored);
  if (style.relativeWidthRelation !== undefined)
    size.SetWidthPercentRelation(style.relativeWidthRelation);
  if (style.relativeHeightRelation !== undefined)
    size.SetHeightPercentRelation(style.relativeHeightRelation);
  return size;
}

/** Creates or updates the native named format declared in office:styles. @param doc - Writer document. @param name - UI display name. @param parent - Inherited native frame format. @param style - Direct graphic properties. @param bitmap - Resolved drawing bitmap. @returns Native named style owner. */
export function importNamedFrameStyle(
  doc: SwDoc,
  name: string,
  parent: SwFrameFormat,
  style: XMLTextFrameStyle,
  bitmap?: XFillBitmapItem,
): SwFrameFormat {
  const manager = doc.getIDocumentStylePoolAccess();
  const poolId = SwStyleNameMapper.GetPoolIdFromUIName(name, SwGetPoolIdFromName.FrmFmt);
  const format = manager.GetFrameFormatFromPool(poolId) ?? manager.MakeFrameFormat(name, parent);
  format.SetDerivedFrom(parent);
  format.SetAutoUpdateOnDirectFormat(style.autoUpdate ?? false);
  const set = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  try {
    const size = putGraphicStyle(set, parent, style, bitmap);
    if (size) set.Put(size, true);
    const anchors = {
      paragraph: RndStdIds.FLY_AT_PARA,
      char: RndStdIds.FLY_AT_CHAR,
      "as-char": RndStdIds.FLY_AS_CHAR,
      frame: RndStdIds.FLY_AT_FLY,
      page: RndStdIds.FLY_AT_PAGE,
    };
    if (style.anchor) set.Put(new SwFormatAnchor(anchors[style.anchor]), true);
    format.SetFormatAttrSet(set);
    return format;
  } finally {
    set.Dispose();
  }
}

/** Applies the consumed UNO size members in native descriptor order. @param size - Actual copied frame size. @param value - Original frame size attributes. @returns Nothing. */
function applyFrameSize(
  size: SwFormatFrameSize,
  value: NonNullable<XMLTextFrameStyle["frameSize"]>,
): void {
  const width = value.width ?? value.minimumWidth ?? 0;
  const height = value.height ?? value.minimumHeight ?? 0;
  const hasSize =
    width > 0 ||
    height > 0 ||
    value.minimumWidth !== undefined ||
    value.minimumHeight !== undefined ||
    value.relativeWidth !== undefined ||
    value.relativeHeight !== undefined;
  if (!hasSize) {
    size.SetWidth(567);
    size.SetHeight(567);
    return;
  }
  size.SetWidth(width > 0 ? Math.max(width, MINLAY) : size.GetWidth() || MINLAY);
  size.SetHeight(height > 0 ? Math.max(height, MINLAY) : size.GetHeight() || MINLAY);
  if (value.relativeWidth !== undefined) size.SetWidthPercent(value.relativeWidth);
  if (value.relativeHeight !== undefined) size.SetHeightPercent(value.relativeHeight);
  if (value.minimumWidth !== undefined || width > 0 || value.relativeWidth !== undefined)
    size.SetWidthSizeType(
      value.minimumWidth === undefined ? SwFrameSize.Fixed : SwFrameSize.Minimum,
    );
  if (value.minimumHeight !== undefined || height > 0 || value.relativeHeight !== undefined)
    size.SetHeightSizeType(
      value.minimumHeight === undefined ? SwFrameSize.Fixed : SwFrameSize.Minimum,
    );
}

/** Removes the cursor's empty import terminator when the text box already owns content. @param cursor - Native text frame cursor. @returns Nothing. */
export function endTextFrame(cursor: SwXTextCursor): void {
  const node = cursor.GetPaM().GetPoint().GetNode();
  const nodes = node.GetNodes();
  const content = nodes.GetSectionContent(node.StartOfSectionNode());
  if (node.GetTextNode()?.Len() === 0 && content.length > 1) {
    cursor.dispose();
    nodes.RemoveNode(node.GetIndex(), 1, true);
  }
}

/** Projects original native fly members for shared XML frame export. @param format - Actual native format. @param content - Already projected direct section content. @param bitmapStyles - Named bitmap catalogue. @param named - Whether exporting a named style rather than a fly. @returns Neutral frame element properties. */
export function exportTextFrame(
  format: SwFrameFormat,
  content: readonly XMLTextExportBlock[],
  bitmapStyles?: XMLBitmapStyleExport,
  named = false,
): XMLTextFrameExportSource {
  const size = format.GetFrameSize();
  const horizontal = format.GetHoriOrient();
  const vertical = format.GetVertOrient();
  const wrap = format.GetSurround();
  const protection = format.GetProtect();
  const items = format.GetAttrSet();
  const lr = items.GetItemIfSet(RES_LR_SPACE, false) as SvxLRSpaceItem | undefined;
  const ul = items.GetItemIfSet(RES_UL_SPACE, false) as SvxULSpaceItem | undefined;
  const widthType = size.GetWidthSizeType();
  const heightType = size.GetHeightSizeType();
  const relativeHeight = size.GetHeightPercent();
  const anchor = format.GetAnchor().GetAnchorId();
  const fill = getFillProperties(items);
  const bitmap = getBitmapFillItem(items);
  const image = bitmap && bitmapStyles?.registerBitmap(bitmap);
  const bitmapFill = getBitmapFillProperties(items, image?.name);
  const anchorName =
    anchor === RndStdIds.FLY_AT_PAGE
      ? "page"
      : anchor === RndStdIds.FLY_AT_FLY
        ? "frame"
        : anchor === RndStdIds.FLY_AS_CHAR
          ? "as-char"
          : anchor === RndStdIds.FLY_AT_CHAR
            ? "char"
            : "paragraph";
  const sizeProperties = {
    width: widthType === SwFrameSize.Fixed ? size.GetWidth() : undefined,
    minimumWidth:
      widthType === SwFrameSize.Fixed
        ? undefined
        : widthType === SwFrameSize.Variable
          ? 0
          : size.GetWidth(),
    height: heightType === SwFrameSize.Fixed || relativeHeight > 0 ? size.GetHeight() : undefined,
    minimumHeight:
      heightType === SwFrameSize.Fixed || relativeHeight > 0
        ? undefined
        : heightType === SwFrameSize.Variable
          ? 0
          : size.GetHeight(),
    relativeWidth: size.GetWidthPercent(),
    relativeHeight,
  };
  const doc = format.GetDoc();
  const parent = format.DerivedFrom();
  const parentStyle =
    parent && parent !== doc.GetDfltFrameFormat()
      ? encodeStyleName(
          SwStyleNameMapper.FillProgName(parent.GetName(), SwGetPoolIdFromName.FrmFmt),
        )
      : "";
  const directHorizontal = !named || !!items.GetItemIfSet(RES_HORI_ORIENT, false);
  const directVertical = !named || !!items.GetItemIfSet(RES_VERT_ORIENT, false);
  const directWrap = !named || !!items.GetItemIfSet(RES_SURROUND, false);
  return {
    name: format.GetName(),
    parentStyle,
    pageNumber: anchor === RndStdIds.FLY_AT_PAGE ? format.GetAnchor().GetPageNum() : undefined,
    anchor: anchorName,
    x: horizontal.GetPos(),
    y: vertical.GetPos(),
    ...sizeProperties,
    splitAllowed: format.GetFlySplit().GetValue(),
    ...(image === undefined
      ? {}
      : {
          backgroundImage: {
            href: image.href,
            ...(bitmapFill.bitmapMode === undefined ? {} : { mode: bitmapFill.bitmapMode }),
            ...(bitmapFill.bitmapGeometry?.point === undefined
              ? {}
              : { point: bitmapFill.bitmapGeometry.point }),
            ...(fill.fillTransparency === undefined ? {} : { transparency: fill.fillTransparency }),
          },
        }),
    style: {
      anchor: named && items.GetItemIfSet(RES_ANCHOR, false) ? anchorName : undefined,
      frameSize: named && items.GetItemIfSet(RES_FRM_SIZE, false) ? sizeProperties : undefined,
      ...fill,
      ...bitmapFill,
      ...exportBoxProperties(items.GetItemIfSet(RES_BOX, false) as SvxBoxItem | undefined),
      shadow: exportShadowFormat(items.GetItemIfSet(RES_SHADOW, false)),
      protection:
        items.GetItemIfSet(RES_PROTECT, false) === undefined
          ? undefined
          : {
              content: protection.IsContentProtected(),
              size: protection.IsSizeProtected(),
              position: protection.IsPosProtected(),
            },
      x: named && directHorizontal ? horizontal.GetPos() : undefined,
      y: named && directVertical ? vertical.GetPos() : undefined,
      horizontal: directHorizontal ? horizontal.GetHoriOrient() : undefined,
      horizontalRelation: directHorizontal ? horizontal.GetRelationOrient() : undefined,
      toggle: directHorizontal ? horizontal.IsPosToggle() : undefined,
      vertical: directVertical ? vertical.GetVertOrient() : undefined,
      print: items.GetItemIfSet(RES_PRINT, false) ? format.GetPrint().GetValue() : undefined,
      contentAlignment: items.GetItemIfSet(RES_TEXT_VERT_ADJUST, false)
        ? format.GetTextVertAdjust().GetValue()
        : undefined,
      verticalRelation: directVertical ? vertical.GetRelationOrient() : undefined,
      wrap: directWrap ? wrap.GetSurround() : undefined,
      anchorOnly: directWrap ? wrap.IsAnchorOnly() : undefined,
      contour: directWrap ? wrap.IsContour() : undefined,
      contourOutside: directWrap ? wrap.IsOutside() : undefined,
      opaque: items.GetItemIfSet(RES_OPAQUE, false) ? format.GetOpaque().GetValue() : undefined,
      writingMode: items.GetItemIfSet(RES_FRAMEDIR, false)
        ? format.GetFrameDir().QueryValue()
        : undefined,
      relativeWidthRelation: size.GetWidthPercentRelation(),
      relativeHeightRelation: size.GetHeightPercentRelation(),
      followTextFlow: items.GetItemIfSet(RES_FOLLOW_TEXT_FLOW, false)
        ? format.GetFollowTextFlow().GetValue()
        : undefined,
      allowOverlap: items.GetItemIfSet(RES_WRAP_INFLUENCE_ON_OBJPOS, false)
        ? format.GetWrapInfluenceOnObjPos().GetAllowOverlap()
        : undefined,
      wrapInfluence: items.GetItemIfSet(RES_WRAP_INFLUENCE_ON_OBJPOS, false)
        ? format.GetWrapInfluenceOnObjPos().GetWrapInfluenceOnObjPos()
        : undefined,
      marginLeft: lr?.ResolveLeft(),
      marginRight: lr?.ResolveRight(),
      marginTop: ul?.GetUpper(),
      marginBottom: ul?.GetLower(),
    },
    content,
  };
}

/** Exports native ordinary frame styles in the ODF graphic family. @param document - Actual Writer document. @param bitmapStyles - Shared graphic bitmap catalogue. @returns office:styles content. */
export function exportNamedFrameStyles(
  document: SwDoc,
  bitmapStyles: XMLBitmapStyleExport,
): string {
  const result: string[] = [];
  for (const format of document.GetFrameFormats()) {
    if (format === document.GetDfltFrameFormat() || format.IsAuto()) continue;
    const name = format.GetName();
    const programmatic = SwStyleNameMapper.FillProgName(name, SwGetPoolIdFromName.FrmFmt);
    const frame = exportTextFrame(format, [], bitmapStyles, true);
    result.push(
      exportTextFrameStyle(
        { ...frame, style: { ...frame.style, autoUpdate: format.IsAutoUpdateOnDirectFormat() } },
        encodeStyleName(programmatic),
        name,
        format.IsHidden(),
      ),
    );
  }
  return result.join("");
}

/** Package-aware bindings for the existing automatic graphic style exporter. */
export interface XMLBoundWriterFrames {
  readonly text: BoundTextFrames;
  readonly flyChildren: ReadonlyMap<SwStartNode, readonly BoundFlyFrame[]>;
  readonly bitmapStyles?: XMLBitmapStyleExport;
  readonly graphics?: ReadonlyMap<SwTextNode, readonly BoundGraphicFrame[]>;
  readonly graphicHelper?: SvXMLGraphicHelper;
  readonly exportNumberStyle?: (key: number, systemLanguage?: boolean) => string | undefined;
  readonly collectFieldMaster?: (family: "variable" | "user", name: string) => void;
}

/** Projects native frame portions at the original paragraph or character position. @param node - Native anchor paragraph. @param anchored - Actual bound frames. @param projectBlock - Projects direct text and table children. @returns XML frame portions. */
export function projectAnchoredTextFrames(
  node: SwTextNode,
  anchored: XMLBoundWriterFrames | undefined,
  projectBlock: (block: SwSectionBlock, frames: XMLBoundWriterFrames) => XMLTextExportBlock,
): XMLTextParagraphMarker[] {
  if (anchored === undefined) return [];
  const frames: readonly BoundFlyFrame[] = [
    ...(anchored.text.get(node) ?? []),
    ...(anchored.graphics?.get(node) ?? []),
  ];
  const markers: XMLTextParagraphMarker[] = [];
  for (const child of frames) {
    const frame = projectFrame(child, anchored, projectBlock);
    if (frame)
      markers.push({
        kind: "frame",
        frame,
        offset: child.format.GetAnchor().GetAnchorContentOffset(),
      });
  }
  return markers;
}

/** Projects the real XML text box or raster with its own frame-bound dependants. @param child - Original frame and content kind. @param anchored - Native document frame index. @param projectBlock - Original content projection. @returns Frame export source. */
export function projectFrame(
  child: BoundFlyFrame,
  anchored: XMLBoundWriterFrames,
  projectBlock: (block: SwSectionBlock, frames: XMLBoundWriterFrames) => XMLTextExportBlock,
): XMLTextFrameExportSource | undefined {
  const { format } = child;
  if ("graphic" in child) {
    if (!anchored.graphicHelper) return undefined;
    const picture = child.graphic.GetGraphic();
    const mediaType = picture.mediaType;
    const href = anchored.graphicHelper.saveGraphic({ bytes: picture.GetNativeData(), mediaType });
    const frame = exportTextFrame(format, [], anchored.bitmapStyles);
    const crop = new GraphicCrop();
    const cropValue = new Any();
    try {
      child.graphic.GetCropGrf().QueryValue(cropValue, CONVERT_TWIPS);
      cropValue.extract(crop, cppu_detail_getUnoType_GraphicCrop);
    } finally {
      cropValue.dispose();
    }
    const mirror = child.graphic.GetMirrorGrf();
    const reflected = {
      even: mirror.IsHorizontal(false),
      odd: mirror.IsHorizontal(true),
      vertical: mirror.IsVertical(),
    };
    const authored = child.graphic.GetpSwAttrSet()?.GetItemIfSet(RES_GRFATR_MIRRORGRF, false);
    return {
      ...frame,
      graphic: { href, mediaType, contour: child.graphic.GetContourAPI() },
      rotation: child.graphic.GetRotationGrf().GetValue(),
      style: {
        ...frame.style,
        opaque: format.GetOpaque().GetValue(),
        crop,
        ...(reflected.even || reflected.odd || reflected.vertical || authored
          ? { mirror: reflected }
          : {}),
      },
    };
  }
  const start = format.GetContent().GetContentIdx()?.GetNode();
  if (!start?.IsStartNode()) throw new Error("assert(Writer text fly section)");
  const content = start
    .GetNodes()
    .GetSectionBlocks(start)
    .map(
      /** Projects an original section child. @param block - Native text or structural node. @returns ODF content projection. */
      (block) => projectBlock(block, anchored),
    );
  const nested: XMLTextFrameExportSource[] = [];
  for (const original of anchored.flyChildren.get(start) ?? []) {
    const frame = projectFrame(original, anchored, projectBlock);
    if (frame) nested.push(frame);
  }
  return { ...exportTextFrame(format, content, anchored.bitmapStyles), frames: nested };
}

/** Enumerates the actual text paragraphs in one body or fly section. @param blocks - Direct section blocks. @returns Paragraphs used by the export pass. */
export function* sectionParagraphs(
  blocks: readonly (SwTextNode | SwTableNode)[],
): Generator<SwTextNode> {
  for (const block of blocks) {
    if (!(block instanceof SwTableNode)) yield block;
    else
      for (const row of block.GetTable().GetTabLines())
        for (const cell of row.GetTabBoxes()) yield* sectionParagraphs(cell.GetContentNodes());
  }
}

/** Visits body text followed by the bound text-frame content for automatic styles. @param document - Actual native model. @param anchored - Bound native frame sets. @returns Original text nodes. */
export function* getTextFrameExportParagraphs(
  document: SwDoc,
  anchored: XMLBoundWriterFrames,
): Generator<SwTextNode> {
  yield* sectionParagraphs(document.nodes.getBodyContent());
  for (const frames of anchored.text.values())
    for (const frame of frames) yield* sectionParagraphs(frame.content);
  for (const frames of anchored.flyChildren.values())
    for (const frame of frames) if ("content" in frame) yield* sectionParagraphs(frame.content);
}

/** Orders the original bookmark phases around floating frames and inline fly characters. @param left - First marker. @param right - Second marker. @param framed - Positions of floating frames. @returns Portion order. */
export function compareParagraphMarkers(
  left: XMLTextParagraphMarker,
  right: XMLTextParagraphMarker,
  framed: ReadonlySet<number>,
): number {
  if (left.offset !== right.offset) return left.offset - right.offset;
  const frameAtOffset = framed.has(left.offset);
  /** Returns the native phase of a zero-width portion. @param marker - Paragraph portion. @returns Phase order. */
  function phase(marker: XMLTextParagraphMarker): number {
    switch (marker.kind) {
      case "bookmark-end":
        return frameAtOffset ? (marker.collapsedAroundFrame ? 4 : 3) : 0;
      case "bookmark":
        return 1;
      case "bookmark-start":
        return frameAtOffset ? (marker.collapsedAroundFrame ? 0 : 1) : 2;
      case "frame":
        return marker.frame.anchor === "as-char" ? 6 : 2;
      case "soft-page-break":
        return 5;
      case "annotation":
        return marker.consumesMarker ? 6 : 2;
      case "index-mark-end":
      case "reference-mark-end":
      case "change-end":
        return 3;
      case "index-mark-start":
      case "reference-mark-start":
      case "change-start":
      case "change":
        return 4;
      case "line-break":
      case "annotation-end":
      case "index-mark":
      case "reference-mark":
      case "reference-field":
      case "doc-info-field":
      case "count-field":
      case "page-number-field":
      case "chapter-field":
      case "sequence-field":
      case "variable-field":
      case "placeholder-field":
      case "drop-down-field":
      case "hidden-text-field":
      case "hidden-paragraph-field":
      case "date-time-field":
        return 6;
    }
  }
  return phase(left) - phase(right);
}
