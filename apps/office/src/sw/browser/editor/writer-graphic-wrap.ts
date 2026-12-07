/** @fileoverview Projects native Writer object exclusions into the browser's one-sided float areas. */
import { WrapTextMode } from "../../../offapi/com/sun/star/text/WrapTextMode";
import type { SwFrameContour } from "../../source/core/doc/notxtfrm";
import type { ReadonlySwRect } from "../../inc/swrect";
import type { SwFlyFrameFormat } from "../../source/core/layout/atrfrm";
import { AnchoredObjToRect, type SwTextFlyContext } from "../../source/core/text/txtfly";

/** Checks whether the authored mode can place adjacent text in a float flow. @param format - Native fly format. @returns Whether browser text flow is needed. */
export function UsesGraphicFloatWrap(format: SwFlyFrameFormat): boolean {
  const mode = format.GetSurround().GetSurround();
  return mode !== WrapTextMode.THROUGH && mode !== WrapTextMode.NONE;
}

/** Browser device dimensions of the admitted single-sided exclusion. */
export interface WriterGraphicWrapFloat {
  readonly side: "left" | "right";
  readonly width: number;
  readonly start: number;
  readonly end: number;
  readonly shapeOutside?: string;
  readonly shapeMargin?: number;
}

/** Maps an exclusion touching a print-area edge to a device float. @param format - Original fly. @param object - Transformed bounds including spaces. @param context - Text frame context. @param availableWidth - Width of the containing block. @param contour - Original projected contour rings, including an explicitly empty exclusion. @returns Device float or absence. */
export function ProjectGraphicWrapFloat(
  format: SwFlyFrameFormat,
  object: ReadonlySwRect,
  context: SwTextFlyContext,
  availableWidth: number,
  contour?: SwFrameContour,
): WriterGraphicWrapFloat | undefined {
  if (contour?.length === 0) return undefined;
  const exclusion = AnchoredObjToRect(format, object, context);
  if (!exclusion) return undefined;
  const start = Math.max(0, exclusion.Top());
  const end = exclusion.Top() + exclusion.Height();
  if (end <= start) return undefined;
  const fromLeft = exclusion.Left() <= context.printLeft;
  if (!fromLeft && exclusion.Right() < context.printRight) return undefined;
  const offset = fromLeft ? 0 : exclusion.Left();
  const width = fromLeft ? exclusion.Right() + 1 : availableWidth - offset;
  const side = fromLeft ? "left" : "right";
  const polygon = contour?.length === 1 ? contour[0] : undefined;
  if (!polygon || (fromLeft && exclusion.Right() >= context.printRight))
    return { side, width, start, end };

  const horizontal = format.GetLRSpace(),
    vertical = format.GetULSpace();
  const spacing = vertical.GetUpper();
  if (
    vertical.GetLower() !== spacing ||
    horizontal.ResolveLeft() !== spacing ||
    horizontal.ResolveRight() !== spacing
  )
    return { side, width, start, end };
  const shapeOutside = `polygon(${polygon
    .map(
      /** Expresses the original contour within the browser float's local box. @param point - Transformed vertex in twips. @returns CSS vertex. */
      ([x, y]) => `${(x - offset) / 15}px ${y / 15}px`,
    )
    .join(", ")})`;
  return { side, width, start, end, shapeOutside, shapeMargin: spacing / 15 };
}
