/** @fileoverview Bounding area consumed by Writer text wrapping around an anchored object. */
import { SwRect, type ReadonlySwRect } from "../../../inc/swrect";
import type { SwFlyFrameFormat } from "./atrfrm";

/** Adds native text distances to the already transformed object area. @param format - Original anchored fly format. @param bounds - Laid out object area. @param origin - Page origin in the same coordinates as bounds. @returns Object area including wrap distances. */
export function GetObjRectWithSpaces(
  format: SwFlyFrameFormat,
  bounds: ReadonlySwRect,
  origin: Readonly<{ x: number; y: number }>,
): SwRect {
  const horizontal = format.GetLRSpace();
  const vertical = format.GetULSpace();
  const area = new SwRect(bounds);
  area.Left(Math.max(origin.x, area.Left() - horizontal.ResolveLeft()));
  area.Top(Math.max(origin.y, area.Top() - vertical.GetUpper()));
  area.Width(area.Width() + horizontal.ResolveRight());
  area.Height(area.Height() + vertical.GetLower());
  return area;
}
