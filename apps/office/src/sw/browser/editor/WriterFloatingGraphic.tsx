/** @fileoverview Browser painting of a native anchored Writer graphic and its encoded raster. */
import { SwRect } from "../../inc/swrect";
import { GetGraphicFrameContour } from "../../source/core/doc/notxtfrm";
import { GetObjRectWithSpaces } from "../../source/core/layout/anchoredobject";
import { TransformFrameArea } from "../../source/core/layout/wsfrm";
import { ProjectGraphicWrapFloat, UsesGraphicFloatWrap } from "./writer-graphic-wrap";
import { useContext, useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { WriterGraphicCropHandles } from "./WriterGraphicCropHandles";
import { WriterGraphicCropContext } from "./writer-graphic-crop-context";
import type { GraphicCropValues } from "../../../svx/source/items/grfitem";
import type { SwMirrorGrf } from "../../source/core/graphic/grfatr";
import type { Graphic } from "../../../vcl/source/gdi/graph";
import { readBitmapContour } from "../../../vcl/browser/bitmap-contour-device";
import { graphicImageSource } from "../../../vcl/browser/graphic-image-source";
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
import {
  IsTextFlyAnchorFrame,
  type BoundFlyFrame,
  type BoundGraphicFrame,
  type BoundTextFrame,
} from "../../source/core/layout/flycnt";
import type { SwPageFrame } from "../../source/core/layout/newfrm";
import type { SwTextFrame } from "../../source/core/text/txtfrm";
import type { WriterPageDescriptorValue } from "../../source/core/layout/pagedesc";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";

import {
  useWriterFlyLineExclusion,
  type ReportWriterFlyLineExclusion,
  type WriterFlyLineAnchor,
} from "./writer-fly-line-measurement";

/** Paints native graphic children at their anchoring fragment and flow position. @param props - Original graphic list and layout owner. @returns Graphic paints. */
export function WriterAnchoredGraphics({
  frames,
  node,
  page,
  width,
  fragment,
  placement,
  reportLineExclusion,
}: Readonly<{
  frames: readonly BoundGraphicFrame[];
  node: SwTextNode;
  page: SwPageFrame;
  width: number;
  fragment?: SwTextFrame | undefined;
  placement?: "before" | "after" | undefined;
  reportLineExclusion?: ReportWriterFlyLineExclusion | undefined;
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
              lineAnchor={
                fragment && reportLineExclusion
                  ? { fragment, report: reportLineExclusion }
                  : undefined
              }
            />
          );
        },
      )}
    </>
  );
}

/** Paints objects in the original page or parent fly registration order. @param props - Ordered native objects and device placement. @returns Connected display surfaces. */
export function WriterPositionedFlies({
  frames,
  page,
  width,
  height,
  report,
  renderTextFrame,
}: Readonly<{
  frames: readonly BoundFlyFrame[] | undefined;
  page: SwPageFrame;
  width?: number | undefined;
  height?: number | undefined;
  report?: ReportWriterFlyLineExclusion | undefined;
  renderTextFrame: (frame: BoundTextFrame) => ReactNode;
}>): React.JSX.Element {
  return (
    <>
      {frames?.map(
        /** Paints the original registered object according to its content type. @param frame - Page or frame bound object. @returns Active device surface. */
        (frame) =>
          "graphic" in frame ? (
            <WriterPositionedGraphic
              key={frame.format.GetName()}
              frame={frame}
              page={page}
              width={width}
              height={height}
              report={report}
            />
          ) : (
            renderTextFrame(frame)
          ),
      )}
    </>
  );
}

/** Paints a graphic registered with the physical page or positioned inside another fly. @param props - Actual graphic geometry and owning page. @returns Native Graphic device. */
function WriterPositionedGraphic({
  frame,
  page,
  width = page.descriptor.width - page.descriptor.leftMargin - page.descriptor.rightMargin,
  height = page.descriptor.height - page.descriptor.topMargin - page.descriptor.bottomMargin,
  report,
}: Readonly<{
  frame: BoundGraphicFrame;
  page: SwPageFrame;
  width?: number | undefined;
  height?: number | undefined;
  report?: ReportWriterFlyLineExclusion | undefined;
}>): React.JSX.Element {
  return (
    <WriterFloatingGraphic
      frame={frame}
      page={page.descriptor}
      pageNumber={page.number}
      physicalPageNumber={page.physicalNumber ?? page.number}
      width={width}
      height={height}
      lineAnchor={report ? { fragment: undefined, report } : undefined}
    />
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
  lineAnchor,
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
  lineAnchor?: WriterFlyLineAnchor | undefined;
}>): React.JSX.Element {
  const paint = useRef<HTMLDivElement | null>(null);
  const { format, graphic } = frame;
  const size = CalcFlyRelativeSize(format.GetFrameSize(), { width, height }, page);
  const paragraphLeft = node?.GetParagraphTextLeftMargin() ?? 0;
  const paragraphRight = node?.GetParagraphRightMargin() ?? 0;
  const atPage = format.GetAnchor().GetAnchorId() === RndStdIds.FLY_AT_PAGE;
  const direction = node?.GetSwAttrSet().GetFrameDir().GetValue();
  const rightToLeft = direction === SvxFrameDirection.Horizontal_RL_TB;
  const horizontal =
    atPage ||
    rightToLeft ||
    direction === SvxFrameDirection.Horizontal_LR_TB ||
    direction === SvxFrameDirection.Environment ||
    direction === SvxFrameDirection.Unknown;
  const left = CalcRelPosX(format, size.width, {
    availableWidth: width,
    page,
    pageNumber,
    paragraphLeft,
    paragraphRight,
    rightToLeft,
  }).left;

  const top = useFlyVerticalPosition(paint, format, page, body, size.height, afterAnchor);

  const surround = format.GetSurround().GetSurround();
  const atFly = format.GetAnchor().GetAnchorId() === RndStdIds.FLY_AT_FLY;
  const image = graphic.GetGraphic();
  const wraps = !atFly && node !== undefined && UsesGraphicFloatWrap(format);
  const contourEnabled =
    (wraps || (atPage && UsesGraphicFloatWrap(format))) && format.GetSurround().IsContour();
  const pendingContour = graphic.GetContourAPI();
  const needsContour = contourEnabled && !graphic.HasContour() && !image.IsNone();
  useEffect(
    /** Resolves the original bitmap for layout and publishes it only while its native owner still requests it. @returns Cleanup for obsolete layouts. */
    () => {
      if (!needsContour) return;
      let current = true;
      void readBitmapContour(image).then(
        /** Applies the generated contour to the original graphic owner. @param polygon - Original raster envelope. @returns Nothing. */
        (polygon) => {
          if (
            current &&
            polygon &&
            format.GetSurround().IsContour() &&
            UsesGraphicFloatWrap(format) &&
            graphic.GetGraphic() === image &&
            graphic.GetContourAPI() === pendingContour &&
            graphic.GetNodes().indexOfOrUndefined(graphic) !== undefined
          ) {
            graphic.CreateContour(polygon);
          }
        },
      );
      return (
        /** Prevents asynchronous geometry from outliving the mounted layout. @returns Nothing. */
        () => {
          current = false;
        }
      );
    },
    [format, graphic, image, needsContour, pendingContour],
  );
  const reservesHeight = !atPage && !atFly && surround === WrapTextMode.NONE;
  const angle = graphic.GetRotationGrf().GetValue();
  const frameArea = new SwRect(left, top, size.width, size.height);
  const bounds = TransformFrameArea(frameArea, angle);
  const spacedBounds = GetObjRectWithSpaces(format, bounds, {
    x: atPage ? 0 : -page.leftMargin,
    y: atPage ? 0 : -Infinity,
  });
  const context = {
    printLeft: paragraphLeft,
    printRight: width - paragraphRight - 1,
    rightToLeft,
    atAnchor: true,
  };
  const contour =
    contourEnabled && graphic.HasContour()
      ? GetGraphicFrameContour(graphic, frameArea, physicalPageNumber % 2 !== 0)
      : undefined;
  const inlineFormatted = useWriterFlyLineExclusion(
    lineAnchor,
    format,
    spacedBounds,
    contour,
    context,
    horizontal,
    !atFly && !afterAnchor,
    paint,
    atPage,
  );
  const wrap =
    wraps && !inlineFormatted
      ? ProjectGraphicWrapFloat(format, spacedBounds, context, width, contour, height)
      : undefined;
  const reservesShape = wrap && wrap.width > 0;
  return (
    <div
      contentEditable={false}
      data-writer-graphic-fly={format.GetName()}
      data-writer-fly-anchor={format.GetAnchor().GetAnchorNode()?.GetIndex()}
      data-writer-fly-anchor-page={atPage ? format.GetAnchor().GetPageNum() : undefined}
      ref={paint}
      style={{
        height:
          reservesHeight && !inlineFormatted
            ? Math.max(0, spacedBounds.Top() + spacedBounds.Height()) / 15
            : 0,
        flexShrink: 0,
        position: atFly || atPage ? "absolute" : "relative",
        top: atFly || atPage ? 0 : undefined,
        left: atFly || atPage ? 0 : undefined,
        pointerEvents: "none",
      }}
    >
      {reservesShape && (
        <span
          aria-hidden="true"
          data-writer-graphic-wrap={wrap.side}
          style={{
            display: "block",
            float: wrap.side,
            width: wrap.width / 15,
            height: wrap.end / 15,
            shapeOutside: wrap.shapeOutside ?? `inset(${wrap.start / 15}px 0 0 0)`,
            shapeMargin: wrap.shapeMargin === undefined ? undefined : `${wrap.shapeMargin}px`,
          }}
        />
      )}
      <WriterGraphicRaster
        name={format.GetName()}
        image={image}
        crop={graphic.GetCropGrf().QueryValue()}
        angle={angle}
        mirror={graphic.GetMirrorGrf()}
        rightPage={physicalPageNumber % 2 !== 0}
        style={{
          position: "absolute",
          maxWidth: "none",
          top: top / 15,
          left: left / 15,
          width: size.width / 15,
          height: size.height / 15,
          transformOrigin: angle
            ? `${(frameArea.Center().X() - frameArea.Left()) / 15}px ${(frameArea.Center().Y() - frameArea.Top()) / 15}px`
            : undefined,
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
        angle={value.rotation}
        mirror={value.mirror}
        rightPage={physicalPageNumber % 2 !== 0}
        style={{
          display: "block",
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
  angle,
  mirror,
  rightPage,
}: Readonly<{
  name: string;
  image: Graphic;
  crop: GraphicCropValues;
  angle: number;
  mirror: SwMirrorGrf;
  rightPage: boolean;
  style: CSSProperties;
}>): React.JSX.Element {
  const active = useContext(WriterGraphicCropContext);
  const mode = active?.name === name ? "crop" : crop.some(Boolean) ? "clipped" : "plain";
  const raster = useRaster(image, mode);
  const [left, right, top, bottom] = crop;
  const mirrorX = mirror.IsHorizontal(rightPage);
  const mirrorY = mirror.IsVertical();
  const flip = mirrorX || mirrorY ? `scale(${mirrorX ? -1 : 1}, ${mirrorY ? -1 : 1})` : "";
  const rotate = angle ? `rotate(${-angle / 10}deg)` : "";
  const transform = [rotate, flip].filter(Boolean).join(" ") || undefined;
  if (mode === "plain")
    return <img alt={name} draggable={false} ref={raster} style={{ ...style, transform }} />;

  const size = image.GetPrefSize();
  const width = size.Width() || Number(style.width) * 15;
  const height = size.Height() || Number(style.height) * 15;
  const retainedWidth = Math.max(1, width - left - right);
  const retainedHeight = Math.max(1, height - top - bottom);
  if (mode === "crop" && active) {
    const frameWidth = Number(style.width) * 15;
    const frameHeight = Number(style.height) * 15;
    const original: CSSProperties = {
      position: "absolute",
      maxWidth: "none",
      width: ((width / retainedWidth) * frameWidth) / 15,
      height: ((height / retainedHeight) * frameHeight) / 15,
      left: ((-(mirrorX ? right : left) / retainedWidth) * frameWidth) / 15,
      top: ((-(mirrorY ? bottom : top) / retainedHeight) * frameHeight) / 15,
      transform: flip || undefined,
    };
    return (
      <WriterGraphicCropHandles
        style={style}
        angle={angle}
        rightPage={rightPage}
        apply={active.apply}
        sizeProtected={active.sizeProtected}
        paint={
          /** Paints the stable uncut image with the pending crop rectangle. @param rect - Unrotated crop bounds. @returns Crop preview. */
          (rect) => (
            <>
              <img
                alt=""
                aria-hidden="true"
                draggable={false}
                src={graphicImageSource(image)}
                style={{ ...original, opacity: 0.28, pointerEvents: "none" }}
              />
              <span
                style={{
                  position: "absolute",
                  overflow: "hidden",
                  left: rect.left / 15,
                  top: rect.top / 15,
                  width: rect.width / 15,
                  height: rect.height / 15,
                  outline: "1px solid",
                }}
              >
                <img
                  alt={name}
                  draggable={false}
                  ref={raster}
                  style={{
                    ...original,
                    left: Number(original.left) - rect.left / 15,
                    top: Number(original.top) - rect.top / 15,
                  }}
                />
              </span>
            </>
          )
        }
      />
    );
  }
  return (
    <span
      data-writer-cropped-graphic=""
      style={{ position: "relative", ...style, transform, overflow: "hidden" }}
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

/** Binds encoded graphic pixels to a browser device image. @param image - Native raster value. @param mode - Mounted paint branch. @returns Mounted browser raster reference. */
function useRaster(image: Graphic, mode: string) {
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
    [image, mode],
  );
  return raster;
}
