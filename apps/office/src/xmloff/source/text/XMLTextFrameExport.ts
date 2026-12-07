/** @fileoverview Native Writer text-frame element and graphic style export from txtparae.cxx. */
import { WrapTextMode } from "../../../offapi/com/sun/star/text/WrapTextMode";
import { exportGraphicContour, type XMLGraphicContour } from "./XMLTextFrameContourContext";
import { exportGraphicClip } from "../style/XMLClipPropertyHandler";
import { exportGraphicRotation } from "../draw/xexptran";
import { exportStyleAutoUpdate, exportStyleHidden } from "../style/styleexp";
import { exportBitmapFillProperties, exportFillProperties } from "../draw/fill-properties";
import { Converter } from "../../../sax/source/tools/converter";
import { FillStyle } from "../../../offapi/com/sun/star/drawing/FillStyle";
import {
  exportBackgroundImage,
  type OdfBackgroundImageExport,
} from "../style/XMLBackgroundImageExport";
import { HoriOrientation } from "../../../offapi/com/sun/star/text/HoriOrientation";
import { VertOrientation } from "../../../offapi/com/sun/star/text/VertOrientation";
import type { XMLTextExportBlock } from "../table/XMLTableExport";
import { escapeXml, exportOdfLength } from "./txtparae";
import { XMLShadowPropHdl } from "../style/shadwhdl";
import { exportWritingDirection } from "../style/prhdlfac";
import { exportGraphicMirror, exportTextConstant } from "./txtprhdl";
import type { XMLTextFrameAttributes, XMLTextFrameStyle } from "./XMLTextFrameContext";

/** Neutral text-frame properties supplied by Writer at an actual paragraph anchor. */
export interface XMLTextFrameExportSource extends Omit<XMLTextFrameAttributes, "styleName"> {
  readonly parentStyle: string;
  readonly style: XMLTextFrameStyle;
  readonly backgroundImage?: OdfBackgroundImageExport;
  readonly graphic?: {
    readonly href: string;
    readonly mediaType: string;
    readonly contour?: XMLGraphicContour | undefined;
  };
  readonly content: readonly XMLTextExportBlock[];
  readonly frames?: readonly XMLTextFrameExportSource[];
}

/** Formats one optional XML attribute after lexical conversion. @param name - Qualified name. @param value - Converted value. @returns Attribute text. */
function attribute(name: string, value: string | undefined): string {
  return value === undefined ? "" : ` ${name}="${escapeXml(value)}"`;
}

/** Formats a represented physical frame measure. @param name - Qualified name. @param value - Twip measure. @returns Attribute text. */
function length(name: string, value: number | undefined): string {
  return attribute(name, value === undefined ? undefined : exportOdfLength(value));
}

/** Emits the original relative size lexical value. @param value - Native byte field. @returns Percentage, scale or absent. */
function percent(value: number | undefined): string | undefined {
  return value === undefined || value === 0 ? undefined : value === 255 ? "scale" : `${value}%`;
}

/** Emits the consumed native graphic style properties. @param frame - Original properties. @param styleName - Encoded style name. @param displayName - Optional named style display label. @param hidden - Named style visibility. @returns ODF graphic style. */
export function exportTextFrameStyle(
  frame: XMLTextFrameExportSource,
  styleName: string,
  displayName?: string,
  hidden = false,
): string {
  const { style } = frame;
  const contour =
    style.wrap === WrapTextMode.NONE || style.wrap === WrapTextMode.THROUGH
      ? undefined
      : style.contour;
  const protection = style.protection;
  const protectedValues = protection
    ? [
        protection.content && "content",
        protection.size && "size",
        protection.position && "position",
      ]
        .filter(Boolean)
        .join(" ") || "none"
    : undefined;
  let values =
    attribute(
      "style:horizontal-pos",
      exportTextConstant(style.toggle ? "horizontalMirrored" : "horizontal", style.horizontal),
    ) +
    attribute(
      "style:horizontal-rel",
      exportTextConstant("horizontalRelation", style.horizontalRelation),
    ) +
    attribute("style:vertical-pos", exportTextConstant("vertical", style.vertical)) +
    attribute(
      "style:vertical-rel",
      exportTextConstant("verticalRelation", style.verticalRelation),
    ) +
    attribute("style:wrap", exportTextConstant("wrap", style.wrap)) +
    attribute("style:wrap-contour", contour === undefined ? undefined : String(contour)) +
    attribute(
      "style:wrap-contour-mode",
      !contour || style.contourOutside === undefined
        ? undefined
        : style.contourOutside
          ? "outside"
          : "full",
    ) +
    attribute("style:print-content", style.print?.toString()) +
    attribute(
      "draw:textarea-vertical-align",
      exportTextConstant("textVerticalAdjust", style.contentAlignment),
    ) +
    attribute(
      "style:run-through",
      style.opaque === undefined ? undefined : style.opaque ? "foreground" : "background",
    ) +
    attribute(
      "style:number-wrapped-paragraphs",
      style.anchorOnly === undefined ? undefined : style.anchorOnly ? "1" : "no-limit",
    ) +
    attribute("style:flow-with-text", style.followTextFlow?.toString()) +
    attribute("loext:allow-overlap", style.allowOverlap?.toString()) +
    attribute(
      "draw:wrap-influence-on-position",
      exportTextConstant("wrapInfluence", style.wrapInfluence),
    ) +
    attribute(
      "style:writing-mode",
      style.writingMode === undefined ? undefined : exportWritingDirection(style.writingMode),
    ) +
    attribute(
      "loext:rel-width-rel",
      frame.relativeWidth
        ? exportTextConstant("horizontalRelation", style.relativeWidthRelation)
        : undefined,
    ) +
    attribute(
      "loext:rel-height-rel",
      frame.relativeHeight
        ? exportTextConstant("verticalRelation", style.relativeHeightRelation)
        : undefined,
    ) +
    attribute("style:protect", protectedValues) +
    attribute(
      "style:shadow",
      style.shadow === undefined ? undefined : new XMLShadowPropHdl().exportXML(style.shadow),
    ) +
    length("fo:margin-left", style.marginLeft) +
    length("fo:margin-right", style.marginRight) +
    length("fo:margin-top", style.marginTop) +
    length("fo:margin-bottom", style.marginBottom);
  if (displayName !== undefined) {
    const size = style.frameSize;
    values +=
      attribute("text:anchor-type", style.anchor) +
      length("svg:x", style.horizontal === HoriOrientation.NONE ? style.x : undefined) +
      length("svg:y", style.vertical === VertOrientation.NONE ? style.y : undefined) +
      length("svg:width", size?.width) +
      length("svg:height", size?.height) +
      length("fo:min-width", size?.minimumWidth) +
      length("fo:min-height", size?.minimumHeight) +
      attribute("style:rel-width", percent(size?.relativeWidth)) +
      attribute("style:rel-height", percent(size?.relativeHeight));
  }
  for (const fill of exportFillProperties(style)) values += ` ${fill}`;
  for (const fill of exportBitmapFillProperties(style)) values += ` ${fill}`;
  if (style.fillStyle === FillStyle.SOLID && style.fillColor !== undefined) {
    const color: [string] = [""];
    Converter.convertColor(color, style.fillColor);
    values += attribute("fo:background-color", color[0]);
    if (style.fillTransparency)
      values += attribute("style:background-transparency", `${style.fillTransparency}%`);
  } else if (style.fillStyle === FillStyle.NONE || frame.backgroundImage?.transparency) {
    values += attribute("fo:background-color", "transparent");
  }
  for (const side of ["Top", "Bottom", "Left", "Right"] as const) {
    const suffix = side.toLowerCase();
    values +=
      length(`fo:padding-${suffix}`, style[`padding${side}`]) +
      attribute(`fo:border-${suffix}`, style[`border${side}`]) +
      attribute(`style:border-line-width-${suffix}`, style[`borderLineWidth${side}`]);
  }
  values += attribute("fo:clip", exportGraphicClip(style.crop));
  values += attribute("style:mirror", exportGraphicMirror(style.mirror));
  const parent = attribute("style:parent-style-name", frame.parentStyle || undefined);
  const properties = frame.backgroundImage
    ? `<style:graphic-properties${values}>${exportBackgroundImage(frame.backgroundImage)}</style:graphic-properties>`
    : `<style:graphic-properties${values}/>`;
  const display = attribute(
    "style:display-name",
    displayName !== styleName ? displayName : undefined,
  );
  return `<style:style style:name="${escapeXml(styleName)}" style:family="graphic"${parent}${display}${exportStyleHidden(hidden)}${exportStyleAutoUpdate(style.autoUpdate ?? false)}>${properties}</style:style>`;
}

/** Emits the original text frame and text box with already-exported native text and tables. @param frame - Actual frame properties. @param styleName - Automatic style name. @param content - Ordered text-box XML. @returns ODF frame element. */
export function exportTextFrameElement(
  frame: XMLTextFrameExportSource,
  styleName: string,
  content: string,
): string {
  const values =
    attribute("draw:name", frame.name || undefined) +
    attribute("text:anchor-type", frame.anchor) +
    attribute(
      "text:anchor-page-number",
      frame.anchor === "page" && frame.pageNumber ? String(frame.pageNumber) : undefined,
    ) +
    length("svg:x", frame.style.horizontal === HoriOrientation.NONE ? frame.x : undefined) +
    length("svg:y", frame.style.vertical === VertOrientation.NONE ? frame.y : undefined) +
    length("svg:width", frame.width) +
    length("svg:height", frame.height) +
    attribute("style:rel-width", percent(frame.relativeWidth)) +
    attribute("style:rel-height", percent(frame.relativeHeight)) +
    attribute("loext:may-break-between-pages", frame.splitAllowed ? "true" : undefined);
  if (frame.graphic) {
    const { href, mediaType } = frame.graphic;
    const x =
      frame.anchor !== "as-char" && frame.style.horizontal === HoriOrientation.NONE
        ? (frame.x ?? 0)
        : 0;
    const y = frame.style.vertical === VertOrientation.NONE ? (frame.y ?? 0) : 0;
    const transform = exportGraphicRotation(
      frame.rotation ?? 0,
      x + (frame.width ?? 0) / 2,
      y + (frame.height ?? 0) / 2,
    );
    return `<draw:frame draw:style-name="${styleName}"${values}${attribute("draw:transform", transform)}><draw:image xlink:href="${escapeXml(href)}" xlink:type="simple" xlink:show="embed" xlink:actuate="onLoad" draw:mime-type="${escapeXml(mediaType)}"/>${exportGraphicContour(frame.graphic.contour)}</draw:frame>`;
  }
  const minimum =
    length("fo:min-height", frame.minimumHeight) + length("fo:min-width", frame.minimumWidth);
  return `<draw:frame draw:style-name="${styleName}"${values}><draw:text-box${minimum}>${content}</draw:text-box></draw:frame>`;
}
