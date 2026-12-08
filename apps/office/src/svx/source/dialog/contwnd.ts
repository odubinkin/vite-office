/** @fileoverview Portable SVX ContourWindow path operations over original device geometry. */
import {
  adaptiveSubdivideCubic,
  type B2DPoint,
} from "../../../basegfx/source/curve/b2dcubicbezier";
import { unitEllipseSegments } from "../../../basegfx/source/polygon/b2dpolygontools";
import type {
  BitmapContourPoint,
  BitmapContourRect,
} from "../../../vcl/source/bitmap/bitmap-contour";
import type { SvxContourPolygon } from "./contdlg";

/** The marked point or marked contour ring. */
export type ContourMark = readonly [ring: number, vertex?: number];
/** Normalizes opposite workspace or shape corners. @param first - Anchor point. @param last - Current point. @returns Inclusive normalized rectangle. */
export function contourBounds(
  [x0, y0]: BitmapContourPoint,
  [x1, y1]: BitmapContourPoint,
): BitmapContourRect {
  return [Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1)];
}

/** Converts the drawn shape to the editor's path model. @param rect - Drawn bounds. @param ellipse - Whether to resolve an ellipse path. @returns Device vertices. */
export function contourShape(
  [left, top, right, bottom]: BitmapContourRect,
  ellipse: boolean,
): BitmapContourPoint[] {
  if (left === right || top === bottom) return [];
  if (!ellipse)
    return [
      [left, top],
      [right, top],
      [right, bottom],
      [left, bottom],
    ];
  return ellipseContour(left, top, right, bottom);
}

/** Returns all marked points with one ring replaced or removed. @param polygons - Compound path. @param mark - Selected ring. @param points - Replacement ring. @returns New compound path. */
export function replaceContourRing(
  polygons: SvxContourPolygon,
  [mark]: ContourMark,
  points: readonly BitmapContourPoint[],
): SvxContourPolygon {
  return [
    ...polygons.slice(0, mark),
    ...(points.length >= 3 ? [points] : []),
    ...polygons.slice(mark + 1),
  ];
}

/** Resolves the insertion edge that is nearest the chosen position. @param points - Selected ring. @param point - Pointer pixel. @returns Index after the nearest edge start. */
export function nearestContourEdge(
  points: readonly BitmapContourPoint[],
  [x, y]: BitmapContourPoint,
): number {
  let best = Infinity;
  let index = 0;
  for (let i = 0; i < points.length; i++) {
    const first = points[i];
    const last = points[(i + 1) % points.length];
    if (!first || !last) continue;
    const [ax, ay] = first,
      [bx, by] = last;
    const dx = bx - ax,
      dy = by - ay;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    const distance = (x - ax - t * dx) ** 2 + (y - ay - t * dy) ** 2;
    if (distance < best) {
      best = distance;
      index = i + 1;
    }
  }
  return index;
}

/** Removes a duplicated closing point when moving or inserting vertices. @param ring - Source ring. @returns Editable ring. */
export function openContourRing(
  ring: readonly BitmapContourPoint[],
): readonly BitmapContourPoint[] {
  const first = ring[0],
    last = ring.at(-1);
  return first && last && first[0] === last[0] && first[1] === last[1] ? ring.slice(0, -1) : ring;
}

/** Builds the native ellipse segments and applies the ContourWindow angle subdivision. @param left - Left bound. @param top - Top bound. @param right - Right bound. @param bottom - Bottom bound. @returns Flattened device polygon. */
function ellipseContour(
  left: number,
  top: number,
  right: number,
  bottom: number,
): BitmapContourPoint[] {
  const rx = (right - left) / 2;
  const ry = (bottom - top) / 2;
  const path: BitmapContourPoint[] = [[left + rx, bottom]];
  /** Scales an original unit circle point to the selected rectangle. @param point - Unit point. @returns Device point. */
  function place([x, y]: B2DPoint): B2DPoint {
    return [left + rx + rx * x, top + ry + ry * y];
  }
  for (const [a, u, v, b] of unitEllipseSegments(Math.PI / 2, (5 * Math.PI) / 2))
    path.push(...adaptiveSubdivideCubic([place(a), place(u), place(v), place(b)]));
  path.pop();
  return path.map(
    /** Stores the flattened vertices in device pixels. @param point - Original vertex. @returns Rounded coordinate. */
    ([x, y]) => [Math.round(x), Math.round(y)],
  );
}
