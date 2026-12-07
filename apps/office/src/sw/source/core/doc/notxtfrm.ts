/** @fileoverview Original graphic-frame crop and rotation projection for wrapping contours. */
import { Length, toTwips } from "../../../../o3tl/inc/unit_conversion";
import type { ReadonlySwRect } from "../../../inc/swrect";
import type { SwNoTextContour } from "../docnode/ndnotxt";
import type { SwGrfNode } from "../graphic/ndgrf";

/** Polygon rings in the active frame coordinate system. */
export type SwFrameContour = SwNoTextContour["polygons"];

/** Point coordinates in unrotated or transformed frame twips. */
type Point = readonly [x: number, y: number];

/** Clips one polygon against an axis-aligned edge of the original print clip. @param points - Current polygon. @param axis - Coordinate to clip. @param edge - Boundary coordinate. @param direction - Sign of the retained side. @returns Clipped polygon. */
function clipEdge(points: readonly Point[], axis: 0 | 1, edge: number, direction: -1 | 1): Point[] {
  const result: Point[] = [];
  let previous = points.at(-1);
  if (!previous) return result;
  for (const current of points) {
    const inside = (current[axis] - edge) * direction >= 0;
    const priorInside = (previous[axis] - edge) * direction >= 0;
    if (inside !== priorInside) {
      const fraction = (edge - previous[axis]) / (current[axis] - previous[axis]);
      const x = previous[0] + (current[0] - previous[0]) * fraction;
      const y = previous[1] + (current[1] - previous[1]) * fraction;
      result.push([x, y] as const);
    }
    if (inside) result.push(current);
    previous = current;
  }
  return result;
}

/** Rounds a native physical point. @param value - Device-independent coordinate. @returns Integer twips. */
function fround(value: number): number {
  return Math.sign(value) * Math.round(Math.abs(value));
}

/** Projects a native image contour through the original crop, image scale, mirrors and frame rotation. @param node - Graphic node. @param area - Untransformed printable image area. @param rightPage - Current page parity. @param center - Original outer frame rotation center. @returns Transformed contour rings. */
export function GetGraphicFrameContour(
  node: SwGrfNode,
  area: ReadonlySwRect,
  rightPage: boolean,
  center = area.Center(),
): SwFrameContour {
  const contour = node.GetContourAPI();
  const size = node.GetTwipSize();
  const width = size.Width(),
    height = size.Height();
  if (!contour?.polygons.length || !width || !height || !area.HasArea()) return [];

  const [left, right, top, bottom] = node.GetCropGrf().QueryValue();
  const mirror = node.GetMirrorGrf();
  const flipX = mirror.IsHorizontal(rightPage),
    flipY = mirror.IsVertical();
  const scaleX = area.Width() / Math.max(1, width - left - right);
  const scaleY = area.Height() / Math.max(1, height - top - bottom);
  const leftCrop = Math.trunc(-(flipX ? right : left) * scaleX);
  const rightCrop = Math.trunc(-(flipX ? left : right) * scaleX);
  const topCrop = Math.trunc(-(flipY ? bottom : top) * scaleY);
  const bottomCrop = Math.trunc(-(flipY ? top : bottom) * scaleY);
  const x = area.Left() + leftCrop,
    y = area.Top() + topCrop;
  const originalWidth = area.Width() - leftCrop - rightCrop;
  const originalHeight = area.Height() - topCrop - bottomCrop;
  const pixels = node.GetGraphic().GetSizePixel();
  const radians = (-node.GetRotationGrf().GetValue() * Math.PI) / 1800;
  const cos = Math.cos(radians),
    sin = Math.sin(radians);
  const projected: Point[][] = [];
  for (const polygon of contour.polygons) {
    const scaled = polygon.map(
      /** Scales a point from its native property metric to the unrotated frame. @param point - Original vertex. @returns Document vertex. */
      ([px, py]): Point => {
        const sourceX = contour.pixel
          ? (px * width) / (pixels.Width() || width / 15)
          : toTwips(px, Length.mm100);
        const sourceY = contour.pixel
          ? (py * height) / (pixels.Height() || height / 15)
          : toTwips(py, Length.mm100);
        const u = fround((sourceX * originalWidth) / width);
        const v = fround((sourceY * originalHeight) / height);
        return [x + (flipX ? originalWidth - 1 - u : u), y + (flipY ? originalHeight - 1 - v : v)];
      },
    );
    const leftClipped = clipEdge(scaled, 0, area.Left() + Math.max(0, leftCrop), 1);
    const rightClipped = clipEdge(leftClipped, 0, area.Right() - Math.max(0, rightCrop), -1);
    const topClipped = clipEdge(rightClipped, 1, area.Top() + Math.max(0, topCrop), 1);
    const clipped = clipEdge(topClipped, 1, area.Bottom() - Math.max(0, bottomCrop), -1);
    if (clipped.length < 3) continue;
    projected.push(
      clipped.map(
        /** Rotates the clipped polygon around the outer frame center. @param point - Unrotated document vertex. @returns Rotated vertex. */
        ([px, py]): Point => [
          fround(center.X() + (px - center.X()) * cos - (py - center.Y()) * sin),
          fround(center.Y() + (px - center.X()) * sin + (py - center.Y()) * cos),
        ],
      ),
    );
  }
  return projected;
}
