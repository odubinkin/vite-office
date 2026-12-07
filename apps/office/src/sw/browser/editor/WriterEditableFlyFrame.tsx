/** @fileoverview Browser paint boundary for native content-anchored Writer text fly frames. */
import { SdrTextVertAdjust as A } from "../../../svx/inc/sdtaitm";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { HoriOrientation } from "../../../offapi/com/sun/star/text/HoriOrientation";
import { WrapTextMode } from "../../../offapi/com/sun/star/text/WrapTextMode";
import { RndStdIds } from "../../../svx/inc/swframetypes";
import { SwRect } from "../../inc/swrect";
import { GetObjRectWithSpaces } from "../../source/core/layout/anchoredobject";
import { SwFrameSize } from "../../inc/fmtfsize";
import type { BoundTextFrame } from "../../source/core/layout/flycnt";
import { CalcFlyRelativeSize } from "../../source/core/layout/fly";
import type { WriterPageDescriptorValue } from "../../source/core/layout/pagedesc";
import { CalcRelPosX } from "../../source/core/objectpositioning/anchoredobjectposition";
import { SvxBoxItemLine } from "../../../editeng/source/items/frmitems";
import { SwTableNode } from "../../source/core/docnode/node";
import type { WriterParagraphProjection } from "../presentation/writer-view-projection";
import { graphicVerticalAlign, useFlyVerticalPosition } from "./writer-fly-position";
import { WriterEditableParagraph } from "./WriterEditableParagraph";
import { browserFrameWritingMode, writerFlyBorderStyle } from "./frame-decoration";
import { writerFrameBackgroundStyle } from "./page-background";
import type { SwTableFrame } from "../../source/core/layout/newfrm";
import { WriterEditableTable } from "./WriterEditableTable";
import { useWriterFlyLineExclusion, type WriterFlyLineAnchor } from "./writer-fly-line-measurement";

/** Paints one native fly and reuses the ordinary paragraph and table editing surfaces for its text section. @param props - Connected native frame, page and device inputs. @returns Editable browser frame. */
export function WriterEditableFlyFrame({
  fly,
  tableFrame,
  lineAnchor,
  page,
  physicalPageNumber,
  availableWidth,
  paragraphLeft,
  paragraphRight,
  rightToLeft,
  paragraphs,
  activeParagraphId,
  selectedBoxes,
  retainParagraphElement,
  renderAnchoredFrames,
  renderFlyChildren,
  inlineMarker,
  readOnly = false,
  measure = false,
}: Readonly<{
  fly: BoundTextFrame;
  tableFrame?: SwTableFrame | undefined;
  lineAnchor?: WriterFlyLineAnchor | undefined;
  page: WriterPageDescriptorValue;
  physicalPageNumber: number;
  availableWidth: number;
  paragraphLeft: number;
  paragraphRight: number;
  rightToLeft: boolean;
  paragraphs: ReadonlyMap<number, WriterParagraphProjection>;
  activeParagraphId: string;
  selectedBoxes?: readonly number[] | undefined;
  retainParagraphElement: (id: string, element: HTMLElement | null) => void;
  renderAnchoredFrames: (
    nodeIndex: number,
    width: number,
    placement?: "before" | "after",
  ) => ReactNode;
  renderFlyChildren?: (width: number, height: number) => ReactNode;
  inlineMarker?: string;
  readOnly?: boolean;
  measure?: boolean;
}>): React.JSX.Element {
  const { format, content } = fly;
  const paint = useRef<HTMLDivElement>(null);
  const placement = useRef<HTMLDivElement>(null);
  const [physicalSize, setPhysicalSize] = useState<{ width: number; height: number }>();
  const anchor = format.GetAnchor();
  const atPage = anchor.GetAnchorId() === RndStdIds.FLY_AT_PAGE;
  const fragment = lineAnchor?.fragment;
  const anchorParagraph = fragment && paragraphs.get(fragment.GetTextNodeFirst().GetIndex());
  const deviceWrap =
    lineAnchor !== undefined &&
    (atPage ||
      (fragment !== undefined &&
        !fragment.IsVertical() &&
        anchorParagraph?.list.kind === "none")) &&
    content.some(
      /** Keeps a table-only fly on the native table placement path. @param node - Original frame child. @returns Whether the fly contains a text paragraph. */
      (node) => node.IsTextNode(),
    );
  const paragraphPositioned = deviceWrap && !atPage;
  const top = useFlyVerticalPosition(
    paragraphPositioned ? placement : paint,
    format,
    page,
    page,
    deviceWrap ? (physicalSize?.height ?? 0) : undefined,
  );
  const size = format.GetFrameSize();
  const { width, height } = CalcFlyRelativeSize(
    size,
    { width: availableWidth, height: page.height - page.topMargin - page.bottomMargin },
    page,
  );
  const { left, orientation } = CalcRelPosX(
    format,
    deviceWrap ? (physicalSize?.width ?? width) : width,
    {
      availableWidth,
      page,
      physicalPageNumber,
      paragraphLeft,
      paragraphRight,
      rightToLeft,
    },
  );
  const surround = format.GetSurround().GetSurround();
  const transparentThrough = surround === WrapTextMode.THROUGH && !format.GetOpaque().GetValue();
  const lr = format.GetLRSpace(),
    ul = format.GetULSpace();
  const side =
    surround === WrapTextMode.RIGHT
      ? "left"
      : surround === WrapTextMode.LEFT
        ? "right"
        : surround !== WrapTextMode.NONE && orientation === HoriOrientation.LEFT
          ? "left"
          : surround !== WrapTextMode.NONE && orientation === HoriOrientation.RIGHT
            ? "right"
            : undefined;
  const heightType = size.GetHeightSizeType();
  const autoWidth = size.GetWidthSizeType() !== SwFrameSize.Fixed;
  const box = format.GetBox();
  const pad = {
    top: box.CalcLineSpace(SvxBoxItemLine.TOP, true),
    right: box.CalcLineSpace(SvxBoxItemLine.RIGHT, true),
    bottom: box.CalcLineSpace(SvxBoxItemLine.BOTTOM, true),
    left: box.CalcLineSpace(SvxBoxItemLine.LEFT, true),
  };
  const contentWidth = Math.max(0, width - pad.left - pad.right);
  const borders = writerFlyBorderStyle(format);
  const fill = writerFrameBackgroundStyle(format.GetAttrSet());
  const writing = browserFrameWritingMode(format);
  const alignment = format.GetTextVertAdjust().GetValue();
  const alignContent =
    alignment === A.CENTER ? "safe center" : alignment === A.BOTTOM ? "safe end" : undefined;
  const inline = inlineMarker !== undefined;
  const positioned = atPage || anchor.GetAnchorId() === RndStdIds.FLY_AT_FLY;
  const verticalOrientation = format.GetVertOrient().GetVertOrient();
  const protectedContent = format.GetProtect().IsContentProtected();
  useLayoutEffect(
    /** Sets the inline baseline from the actual shaped frame height. @returns Geometry observer cleanup. */
    () => {
      const element = paint.current;
      if (!inline || !element) return;
      /** Resolves native vertical orientation using the current line reservation. @returns Nothing. */
      function align(): void {
        if (element)
          element.style.verticalAlign = graphicVerticalAlign(
            verticalOrientation,
            element.getBoundingClientRect().height * 0.75,
          );
      }
      align();
      const observer = typeof ResizeObserver === "function" ? new ResizeObserver(align) : undefined;
      observer?.observe(element);
      return /** Releases the inline frame's device observation. @returns Nothing. */ () =>
        observer?.disconnect();
    },
    [inline, verticalOrientation],
  );
  useLayoutEffect(
    /** Publishes the physical border box as the text frame grows or shrinks. @returns Geometry observer cleanup. */
    () => {
      const element = paint.current;
      if (!deviceWrap || !element) return;
      /** Reads the same border box that is painted, including automatic width and height. @returns Nothing. */
      function update(): void {
        if (!element) return;
        const rect = element.getBoundingClientRect();
        const width = Math.round(rect.width * 15);
        const height = Math.round(rect.height * 15);
        setPhysicalSize(
          /** Reuses unchanged device geometry. @param previous - Previous border box. @returns Measured width and height. */
          (previous) =>
            previous?.width === width && previous.height === height ? previous : { width, height },
        );
      }
      update();
      const observer =
        typeof ResizeObserver === "function" ? new ResizeObserver(update) : undefined;
      observer?.observe(element);
      return /** Releases the text fly's border-box observation. @returns Nothing. */ () =>
        observer?.disconnect();
    },
    [deviceWrap, width, height],
  );
  const frameBounds = new SwRect(
    left,
    top,
    physicalSize?.width ?? width,
    physicalSize?.height ?? 0,
  );
  useWriterFlyLineExclusion(
    lineAnchor,
    format,
    GetObjRectWithSpaces(format, frameBounds, {
      x: atPage ? 0 : -page.leftMargin,
      y: atPage ? 0 : -Infinity,
    }),
    undefined,
    {
      printLeft: paragraphLeft,
      printRight: availableWidth - paragraphRight - 1,
      rightToLeft,
      atAnchor: true,
    },
    deviceWrap,
    deviceWrap && frameBounds.HasArea(),
    paragraphPositioned ? placement : paint,
    true,
  );
  const blocks = content.map(
    /** Mounts original direct text and tables in native section order. @param node - Actual section child. @param index - Child position. @returns Editable native child. */
    (node, index) => {
      if (node instanceof SwTableNode)
        return (
          <WriterEditableTable
            key={node.GetIndex()}
            table={node.GetTable()}
            nativeFrame={tableFrame?.nativeFrame}
            {...(tableFrame
              ? {
                  printArea: tableFrame.printArea,
                  firstRow: tableFrame.firstRow,
                  lastRow: tableFrame.lastRow,
                  repeatedHeaderRows: tableFrame.repeatedHeaderRows ?? 0,
                }
              : {})}
            availableWidth={contentWidth}
            paragraphs={paragraphs}
            activeParagraphId={activeParagraphId}
            retainParagraphElement={retainParagraphElement}
            selectedBoxes={selectedBoxes}
            renderAnchoredFrames={renderAnchoredFrames}
            readOnly={readOnly}
            measureNaturalRows={measure}
          />
        );
      const paragraph = paragraphs.get(node.GetIndex());
      if (!paragraph) throw new Error("Writer text fly paragraph has no connected projection.");
      if (paragraph.hiddenByParaField || paragraph.mergedContinuation) return null;
      return (
        <div key={paragraph.id}>
          {renderAnchoredFrames(node.GetIndex(), contentWidth, "before")}
          <WriterEditableParagraph
            index={index}
            isActive={activeParagraphId === paragraph.id}
            listMarker={paragraph.listMarker}
            paragraph={paragraph}
            retainElement={retainParagraphElement}
            inlineFrameWidth={contentWidth}
            readOnly={readOnly}
            protectedContent={protectedContent}
          />
          {renderAnchoredFrames(node.GetIndex(), contentWidth, "after")}
        </div>
      );
    },
  );
  const frame = (
    <div
      aria-label={format.GetName()}
      ref={paint}
      contentEditable={inline || protectedContent || readOnly ? false : undefined}
      data-writer-fly-frame={format.GetName()}
      data-writer-fly-no-print={format.GetPrint().GetValue() ? undefined : ""}
      data-writer-fly-follow={tableFrame && tableFrame.firstRow > 0 ? "" : undefined}
      data-writer-inline-text-frame={inline ? "" : undefined}
      data-writer-fly-fixed-height={
        !tableFrame && heightType === SwFrameSize.Fixed ? "" : undefined
      }
      data-writer-fly-anchor={anchor.GetAnchorNode()?.GetIndex()}
      data-writer-fly-anchor-page={atPage ? anchor.GetPageNum() : undefined}
      style={
        inline
          ? {
              display: "inline-block",
              position: "relative",
              boxSizing: "border-box",
              isolation: "isolate",
              ...writing,
              alignContent,
              whiteSpace: "normal",
              textIndent: 0,
              width: autoWidth
                ? "max-content"
                : (width + lr.ResolveLeft() + lr.ResolveRight()) / 15,
              minWidth: autoWidth ? width / 15 : undefined,
              maxWidth: autoWidth ? Math.max(width, availableWidth) / 15 : undefined,
              height:
                heightType === SwFrameSize.Fixed
                  ? (height + ul.GetUpper() + ul.GetLower()) / 15
                  : undefined,
              minHeight:
                heightType === SwFrameSize.Minimum
                  ? (height + ul.GetUpper() + ul.GetLower()) / 15
                  : undefined,
              padding: `${(ul.GetUpper() + pad.top) / 15}px ${(lr.ResolveRight() + pad.right) / 15}px ${(ul.GetLower() + pad.bottom) / 15}px ${(lr.ResolveLeft() + pad.left) / 15}px`,
            }
          : {
              display: "flow-root",
              boxSizing: "border-box",
              isolation: "isolate",
              ...writing,
              alignContent,
              padding: `${pad.top / 15}px ${pad.right / 15}px ${pad.bottom / 15}px ${pad.left / 15}px`,
              position: positioned || deviceWrap ? "absolute" : "relative",
              top: tableFrame ? undefined : top / 15,
              left: positioned || deviceWrap ? left / 15 : undefined,
              float: positioned || deviceWrap || tableFrame ? undefined : side,
              zIndex: deviceWrap ? (transparentThrough ? -1 : 1) : undefined,
              width: autoWidth ? "max-content" : width / 15,
              minWidth: autoWidth ? width / 15 : undefined,
              maxWidth: autoWidth ? Math.max(width, availableWidth) / 15 : undefined,
              height: !tableFrame && heightType === SwFrameSize.Fixed ? height / 15 : undefined,
              minHeight:
                !tableFrame && heightType === SwFrameSize.Minimum ? height / 15 : undefined,
              marginLeft:
                positioned || deviceWrap
                  ? undefined
                  : (side === "right" ? lr.ResolveLeft() : left) / 15,
              marginRight:
                atPage || deviceWrap
                  ? undefined
                  : (side === "right" ? availableWidth - left - width : lr.ResolveRight()) / 15,
              marginTop:
                atPage || deviceWrap
                  ? undefined
                  : (ul.GetUpper() + (tableFrame?.flyOffset ?? 0)) / 15,
              marginBottom: deviceWrap ? undefined : ul.GetLower() / 15,
            }
      }
    >
      <div
        aria-hidden="true"
        contentEditable={false}
        data-writer-fly-decoration=""
        style={{
          position: "absolute",
          inset: inline
            ? `${ul.GetUpper() / 15}px ${lr.ResolveRight() / 15}px ${ul.GetLower() / 15}px ${lr.ResolveLeft() / 15}px`
            : 0,
          zIndex: -1,
          pointerEvents: "none",
          ...borders,
        }}
      >
        {fill && <div data-writer-fly-background="" style={{ position: "absolute", ...fill }} />}
      </div>
      {inline ? (
        <>
          <span
            aria-hidden="true"
            data-writer-inline-fly-marker=""
            style={{ position: "absolute", fontSize: 0 }}
          >
            {inlineMarker}
          </span>
          <div
            data-writer-inline-fly-content=""
            contentEditable={!readOnly && !protectedContent}
            suppressContentEditableWarning
          >
            {renderFlyChildren?.(width, height)}
            {blocks}
          </div>
        </>
      ) : (
        <>
          {renderFlyChildren?.(width, height)}
          {blocks}
        </>
      )}
    </div>
  );
  return paragraphPositioned ? (
    <div data-writer-fly-placement="" ref={placement} style={{ position: "relative", height: 0 }}>
      {frame}
    </div>
  ) : (
    frame
  );
}
