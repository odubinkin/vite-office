/** @fileoverview Resolves inline Writer frames and their graphics for browser text layout. */
import type { BoundTextFrame } from "../../source/core/layout/flycnt";
import { SwFlyFrameFormat } from "../../source/core/layout/atrfrm";
import type { SwGrfNode } from "../../source/core/graphic/ndgrf";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";

/** Visual form of an as-character fly occupying one native text position. */
export interface WriterInlineGraphicProjection {
  readonly image: import("../../../vcl/source/gdi/graph").Graphic;
  readonly name: string;
  readonly rotation: number;
  readonly crop: ReturnType<SwGrfNode["GetCropGrf"]>;
  readonly mirror: ReturnType<SwGrfNode["GetMirrorGrf"]>;
  readonly width: number;
  readonly height: number;
  readonly left: number;
  readonly right: number;
  readonly upper: number;
  readonly lower: number;
  readonly vertOrient: number;
}

/** The drawn portions that occupy exactly one native marker. */
export interface WriterInlineFlyProjection {
  readonly inlineGraphic?: WriterInlineGraphicProjection;
  readonly inlineTextFrame?: BoundTextFrame;
}

/** Resolves an as-character text or graphic fly owned by the real marker. @param node - Anchor paragraph. @param start - Native UTF16 position. @returns One original inline portion or absence. */
export function projectInlineFly(
  node: SwTextNode,
  start: number,
): WriterInlineFlyProjection | undefined {
  const format = node.GetpSwpHints()?.GetTextAttrForCharAt(start)?.GetAttr().GetFrameFormat();
  const section = format?.GetContent().GetContentIdx()?.GetNode();
  if (!(format instanceof SwFlyFrameFormat) || !section?.IsStartNode()) return undefined;
  const nodes = node.GetNodes();
  const graphic = nodes.at(section.GetIndex() + 1).GetGrfNode();
  return graphic
    ? { inlineGraphic: projectInlineGraphic(format, graphic) }
    : { inlineTextFrame: { format, content: nodes.GetSectionContent(section) } };
}

/** Projects native raster metrics for one device portion. @param format - Actual fly format. @param graphic - Its graphic content. @returns Inline graphic projection. */
function projectInlineGraphic(
  format: SwFlyFrameFormat,
  graphic: SwGrfNode,
): WriterInlineGraphicProjection {
  const size = format.GetFrameSize();
  const horizontal = format.GetLRSpace();
  const vertical = format.GetULSpace();
  return Object.freeze({
    image: graphic.GetGraphic(),
    mirror: graphic.GetMirrorGrf(),
    rotation: graphic.GetRotationGrf().GetValue(),
    crop: graphic.GetCropGrf(),
    name: format.GetName(),
    width: size.GetWidth(),
    height: size.GetHeight(),
    left: horizontal.ResolveLeft(),
    right: horizontal.ResolveRight(),
    upper: vertical.GetUpper(),
    lower: vertical.GetLower(),
    vertOrient: format.GetVertOrient().GetVertOrient(),
  });
}
