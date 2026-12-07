/** @fileoverview Projects native Writer object exclusions into the browser's one-sided float areas. */
import { WrapTextMode } from "../../../offapi/com/sun/star/text/WrapTextMode";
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
}

/** Maps an exclusion touching a print-area edge to a device float. @param format - Original fly. @param object - Transformed bounds including spaces. @param context - Text frame context. @param availableWidth - Width of the containing block. @returns Device float or absence. */
export function ProjectGraphicWrapFloat(
  format: SwFlyFrameFormat,
  object: ReadonlySwRect,
  context: SwTextFlyContext,
  availableWidth: number,
): WriterGraphicWrapFloat | undefined {
  const exclusion = AnchoredObjToRect(format, object, context);
  if (!exclusion) return undefined;
  const start = Math.max(0, exclusion.Top());
  const end = exclusion.Top() + exclusion.Height();
  if (end <= start) return undefined;
  if (exclusion.Left() <= context.printLeft)
    return { side: "left", width: exclusion.Right() + 1, start, end };
  if (exclusion.Right() >= context.printRight)
    return { side: "right", width: availableWidth - exclusion.Left(), start, end };
  return undefined;
}
