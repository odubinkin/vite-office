/** @fileoverview Browser painting of a native anchored Writer graphic and its encoded raster. */
import { useEffect, useRef, type CSSProperties } from "react";
import type { GraphicCropValues } from "../../../svx/source/items/grfitem";
import type { SwMirrorGrf } from "../../source/core/graphic/grfatr";
import type { Graphic } from "../../../vcl/source/gdi/graph";
import type { WriterInlineGraphicProjection } from "../presentation/writer-view-projection";
import { WrapTextMode } from "../../../offapi/com/sun/star/text/WrapTextMode";
import { RndStdIds } from "../../../svx/inc/swframetypes";
import { SvxFrameDirection } from "../../../editeng/inc/frmdir";
import { CalcFlyRelativeSize } from "../../source/core/layout/fly";
import {
  CalcRelPosX,
  IsFlyBelowAnchor,
} from "../../source/core/objectpositioning/anchoredobjectposition";
import { graphicVerticalAlign, useFlyVerticalPosition } from "./writer-fly-position";
import { IsTextFlyAnchorFrame, type BoundGraphicFrame } from "../../source/core/layout/flycnt";
import type { SwPageFrame } from "../../source/core/layout/newfrm";
import type { SwTextFrame } from "../../source/core/text/txtfrm";
import type { WriterPageDescriptorValue } from "../../source/core/layout/pagedesc";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";

/** Paints native graphic children at their anchoring fragment and flow position. @param props - Original graphic list and layout owner. @returns Graphic paints. */
export function WriterAnchoredGraphics({
  frames,
  node,
  page,
  width,
  fragment,
  placement,
}: Readonly<{
  frames: readonly BoundGraphicFrame[];
  node: SwTextNode;
  page: SwPageFrame;
  width: number;
  fragment?: SwTextFrame | undefined;
  placement?: "before" | "after" | undefined;
}>): React.JSX.Element {
  const height = page.descriptor.height - page.descriptor.topMargin - page.descriptor.bottomMargin;
  return (
    <>
      {frames.map(
        /** Paints an admitted graphic in the native paragraph flow. @param frame - Actual graphic owner. @returns Graphic or absence. */
        (frame) => {
          if (fragment && !IsTextFlyAnchorFrame(frame.format, fragment)) return null;
          if (placement && IsFlyBelowAnchor(frame.format) !== (placement === "after")) return null;
          return (
            <WriterFloatingGraphic
              key={frame.format.GetName()}
              frame={frame}
              afterAnchor={placement === "after"}
              node={node}
              page={page.descriptor}
              pageNumber={page.number}
              physicalPageNumber={page.physicalNumber ?? page.number}
              width={width}
              height={height}
            />
          );
        },
      )}
    </>
  );
}

/** Paints the native fly relative to its actual mounted anchor. @param props - Native geometry and image. @returns Raster paint DOM. */
export function WriterFloatingGraphic({
  frame,
  page,
  body = page,
  pageNumber,
  physicalPageNumber = pageNumber,
  width,
  height,
  node,
  afterAnchor = false,
}: Readonly<{
  frame: BoundGraphicFrame;
  page: WriterPageDescriptorValue;
  body?: WriterPageDescriptorValue;
  pageNumber: number;
  physicalPageNumber?: number;
  width: number;
  height: number;
  node?: SwTextNode;
  afterAnchor?: boolean;
}>): React.JSX.Element {
  const paint = useRef<HTMLDivElement | null>(null);
  const { format, graphic } = frame;
  const size = CalcFlyRelativeSize(format.GetFrameSize(), { width, height }, page);
  const left = CalcRelPosX(format, size.width, {
    availableWidth: width,
    page,
    pageNumber,
    paragraphLeft: node?.GetParagraphTextLeftMargin() ?? 0,
    paragraphRight: node?.GetParagraphRightMargin() ?? 0,
    rightToLeft:
      node?.GetSwAttrSet().GetFrameDir().GetValue() === SvxFrameDirection.Horizontal_RL_TB,
  }).left;

  const top = useFlyVerticalPosition(paint, format, page, body, size.height, afterAnchor);

  const surround = format.GetSurround().GetSurround();
  const atFly = format.GetAnchor().GetAnchorId() === RndStdIds.FLY_AT_FLY;
  const reservesHeight = !atFly && surround === WrapTextMode.NONE;
  return (
    <div
      contentEditable={false}
      data-writer-graphic-fly={format.GetName()}
      data-writer-fly-anchor={format.GetAnchor().GetAnchorNode()?.GetIndex()}
      ref={paint}
      style={{
        height: reservesHeight
          ? Math.max(0, top + size.height + format.GetULSpace().GetLower()) / 15
          : 0,
        flexShrink: 0,
        position: atFly ? "absolute" : "relative",
        top: atFly ? 0 : undefined,
        left: atFly ? 0 : undefined,
        pointerEvents: "none",
      }}
    >
      <WriterGraphicRaster
        name={format.GetName()}
        image={graphic.GetGraphic()}
        crop={graphic.GetCropGrf().QueryValue()}
        style={{
          position: "absolute",
          maxWidth: "none",
          top: top / 15,
          left: left / 15,
          transform: graphicTransform(
            graphic.GetMirrorGrf(),
            physicalPageNumber,
            graphic.GetRotationGrf().GetValue(),
          ),
          width: size.width / 15,
          height: size.height / 15,
          pointerEvents: "auto",
          zIndex: !reservesHeight && !format.GetOpaque().GetValue() ? -1 : 1,
        }}
      />
    </div>
  );
}

/** Paints one as-character graphic in the text line while retaining the native caret unit. @param props - Inline picture geometry. @returns Inline device portion. */
export function WriterInlineGraphic({
  value,
  marker,
  physicalPageNumber = 1,
}: Readonly<{
  value: WriterInlineGraphicProjection;
  marker: string;
  physicalPageNumber?: number;
}>): React.JSX.Element {
  return (
    <span
      contentEditable={false}
      data-writer-inline-graphic={value.name}
      style={{
        display: "inline-block",
        verticalAlign: graphicVerticalAlign(value.vertOrient, value.height / 20),
        position: "relative",
        padding: `${Math.max(0, value.upper) / 15}px ${Math.max(0, value.right) / 15}px ${Math.max(0, value.lower) / 15}px ${Math.max(0, value.left) / 15}px`,
      }}
    >
      <WriterGraphicRaster
        name={value.name}
        image={value.image}
        crop={value.crop.QueryValue()}
        style={{
          display: "block",
          transform: graphicTransform(value.mirror, physicalPageNumber, value.rotation),
          width: value.width / 15,
          height: value.height / 15,
          maxWidth: "none",
        }}
      />
      <span aria-hidden="true" style={{ fontSize: 0, position: "absolute" }}>
        {marker}
      </span>
    </span>
  );
}

/** Paints an image through its original frame clip. @param props - Raster, crop and applied frame geometry. @returns Drawable graphic. */
function WriterGraphicRaster({
  name,
  image,
  crop,
  style,
}: Readonly<{
  name: string;
  image: Graphic;
  crop: GraphicCropValues;
  style: CSSProperties;
}>): React.JSX.Element {
  const raster = useRaster(image);
  const [left, right, top, bottom] = crop;
  if (!left && !right && !top && !bottom)
    return <img alt={name} draggable={false} ref={raster} style={style} />;

  const size = image.GetPrefSize();
  const width = size.Width() || Number(style.width) * 15;
  const height = size.Height() || Number(style.height) * 15;
  const retainedWidth = Math.max(1, width - left - right);
  const retainedHeight = Math.max(1, height - top - bottom);
  return (
    <span
      data-writer-cropped-graphic=""
      style={{ position: "relative", ...style, overflow: "hidden" }}
    >
      <img
        alt={name}
        draggable={false}
        ref={raster}
        style={{
          position: "absolute",
          maxWidth: "none",
          width: `${(width / retainedWidth) * 100}%`,
          height: `${(height / retainedHeight) * 100}%`,
          left: `${(-left / retainedWidth) * 100}%`,
          top: `${(-top / retainedHeight) * 100}%`,
        }}
      />
    </span>
  );
}

/** Paints original rotation and native X/Y inversion around the unrotated frame center. @param mirror - Original item. @param page - Physical page number. @param angle - Graphic rotation in tenths. @returns Device raster transform. */
function graphicTransform(
  mirror: SwMirrorGrf | undefined,
  page: number,
  angle = 0,
): string | undefined {
  const x = mirror?.IsHorizontal(page % 2 !== 0) ? -1 : 1;
  const y = mirror?.IsVertical() ? -1 : 1;
  const rotate = angle ? `rotate(${-angle / 10}deg)` : "";
  const scale = x === 1 && y === 1 ? "" : `scale(${x}, ${y})`;
  return [rotate, scale].filter(Boolean).join(" ") || undefined;
}

/** Binds encoded graphic pixels to a browser device image. @param image - Native raster value. @returns Mounted browser raster reference. */
function useRaster(image: Graphic) {
  const raster = useRef<HTMLImageElement | null>(null);
  useEffect(
    /** Binds the original raster data at the browser device boundary. @returns Object URL cleanup. */
    () => {
      const target = raster.current;
      if (!target || typeof URL.createObjectURL !== "function") return;
      const bytes = Uint8Array.from(image.GetNativeData());
      const url = URL.createObjectURL(new Blob([bytes], { type: image.mediaType }));
      target.src = url;
      return /** Releases the browser image resource. @returns Nothing. */ () => {
        target.removeAttribute("src");
        URL.revokeObjectURL(url);
      };
    },
    [image],
  );
  return raster;
}
