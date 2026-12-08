/** @fileoverview Measures the mounted paragraph and page for native vertical fly positioning. */
import { RndStdIds } from "../../../svx/inc/swframetypes";
import { VertOrientation } from "../../../offapi/com/sun/star/text/VertOrientation";
import { useLayoutEffect, useState, type RefObject } from "react";
import { CalcRelPosY } from "../../source/core/objectpositioning/anchoredobjectposition";
import { GetLayoutFlyAnchor } from "../../source/core/layout/frmtool";
import type { SwFlyFrameFormat } from "../../source/core/layout/atrfrm";
import type { WriterPageDescriptorValue } from "../../source/core/layout/pagedesc";

/** Resolves vertical placement from the actual DOM geometry without changing the native orientation item. @param element - Mounted fly or graphic wrapper. @param format - Connected native frame format. @param page - Current page. @param body - Current body geometry. @param graphicHeight - Fixed graphic height in twips, or use text frame device height. @param afterAnchor - Whether flow already placed the fly after the paragraph. @returns Vertical offset in twips. */
export function useFlyVerticalPosition(
  element: RefObject<HTMLDivElement | null>,
  format: SwFlyFrameFormat,
  page: WriterPageDescriptorValue,
  body: WriterPageDescriptorValue,
  graphicHeight?: number,
  afterAnchor = false,
): number {
  const [top, setTop] = useState(0);
  const anchorIndex = GetLayoutFlyAnchor(format.GetAnchor())?.node.GetIndex();
  const vertical = format.GetVertOrient();
  const surround = format.GetSurround();
  const spacing = format.GetULSpace();
  useLayoutEffect(
    /** Recalculates when geometry or the native attribute items change. @returns Geometry observer cleanup. */
    () => {
      const fly = element.current;
      const container = fly?.closest("[data-writer-page]");
      if (afterAnchor || !fly || !container || fly.hasAttribute("data-writer-inline-text-frame"))
        return;
      let sibling = fly.nextElementSibling;
      while (
        sibling?.hasAttribute("data-writer-fly-placement") ||
        sibling?.hasAttribute("data-writer-graphic-fly") ||
        sibling?.hasAttribute("data-writer-fly-frame")
      )
        sibling = sibling.nextElementSibling;
      const selector = `[data-writer-node-index="${anchorIndex}"]`;
      const atFly = format.GetAnchor().GetAnchorId() === RndStdIds.FLY_AT_FLY;
      const atPage = format.GetAnchor().GetAnchorId() === RndStdIds.FLY_AT_PAGE;
      const anchor = atFly
        ? fly.parentElement?.closest("[data-writer-fly-frame]")
        : sibling?.matches(selector)
          ? sibling
          : sibling?.querySelector(selector);

      /** Resolves the original placement relative to the unshifted fly origin. @returns Nothing. */
      function update(): void {
        if (!fly || !container) return;
        const bounds = fly.getBoundingClientRect();
        const isTextFrame = graphicHeight === undefined;
        if (atPage) {
          setTop(
            CalcRelPosY(format, graphicHeight ?? Math.round(bounds.height * 15), {
              page,
              body,
              anchorTop: 0,
              anchorHeight: page.height,
              anchorFixedSize: true,
            }),
          );
          return;
        }
        const shiftedBy = isTextFrame ? Number.parseFloat(fly.style.top || "0") : 0;
        const margin = isTextFrame ? spacing.GetUpper() : 0;
        const anchorBounds = anchor?.getBoundingClientRect();
        const offset = CalcRelPosY(format, graphicHeight ?? Math.round(bounds.height * 15), {
          page,
          body,
          anchorTop:
            Math.round(
              ((atFly && anchorBounds ? anchorBounds.top : bounds.top - shiftedBy) -
                container.getBoundingClientRect().top) *
                15,
            ) - margin,
          anchorHeight: Math.round((anchorBounds?.height ?? 0) * 15),
          anchorFixedSize: anchor?.hasAttribute("data-writer-fly-fixed-height") === true,
        });
        setTop(offset - margin);
      }
      update();
      const observer =
        typeof ResizeObserver === "function" ? new ResizeObserver(update) : undefined;
      observer?.observe(container);
      if (graphicHeight === undefined) observer?.observe(fly);
      if (anchor) observer?.observe(anchor);
      return /** Removes the native paint geometry observer. @returns Nothing. */ () =>
        observer?.disconnect();
    },
    [
      afterAnchor,
      anchorIndex,
      body,
      element,
      format,
      graphicHeight,
      page,
      spacing,
      surround,
      vertical,
    ],
  );
  return afterAnchor ? spacing.GetUpper() : top;
}

/** Maps native graphic orientations to the browser's inline alignment. @param orientation - Native orientation code. @param heightPt - Graphic extent. @returns CSS vertical alignment. */
export function graphicVerticalAlign(orientation: number, heightPt: number): string {
  switch (orientation) {
    case VertOrientation.LINE_TOP:
      return "top";
    case VertOrientation.LINE_BOTTOM:
      return "bottom";
    case VertOrientation.LINE_CENTER:
    case VertOrientation.CHAR_CENTER:
      return "middle";
    case VertOrientation.CHAR_TOP:
      return "text-top";
    case VertOrientation.CHAR_BOTTOM:
      return "text-bottom";
    case VertOrientation.CENTER:
      return `-${heightPt / 2}pt`;
    case VertOrientation.BOTTOM:
      return `-${heightPt}pt`;
    default:
      return "baseline";
  }
}
