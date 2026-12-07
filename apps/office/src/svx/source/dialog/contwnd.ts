/** @fileoverview Portable SVX ContourWindow path operations over original device geometry. */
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

/** A cubic segment and its control points. */
type Cubic = readonly [
  BitmapContourPoint,
  BitmapContourPoint,
  BitmapContourPoint,
  BitmapContourPoint,
];

/** Computes the midpoint of two control points. @param a - Earlier point. @param b - Later point. @returns Midpoint. */
function midpoint([ax, ay]: BitmapContourPoint, [bx, by]: BitmapContourPoint): BitmapContourPoint {
  return [(ax + bx) / 2, (ay + by) / 2];
}

/** Splits one cubic at one half using the native De Casteljau construction. @param cubic - Original cubic. @returns Left and right halves. */
function split([a, u, v, b]: Cubic): readonly [Cubic, Cubic] {
  const l = midpoint(a, u);
  const m = midpoint(u, v);
  const r = midpoint(v, b);
  const lm = midpoint(l, m);
  const mr = midpoint(m, r);
  const center = midpoint(lm, mr);
  return [
    [a, l, lm, center],
    [center, mr, r, b],
  ];
}

/** Tests whether the chord already approximates its cubic by the native tangent angle bound. @param cubic - Original cubic. @param angle - Angle limit in radians. @returns Whether no further split is needed. */
function flat([a, u, v, b]: Cubic, angle: number): boolean {
  const dx = u[0] - a[0];
  const dy = u[1] - a[1];
  const ex = v[0] - b[0];
  const ey = v[1] - b[1];
  return Math.abs(Math.atan2(dx * ey - dy * ex, dx * ex + dy * ey)) > Math.PI - angle;
}

/** Appends the native adaptive subdivision of one ellipse segment. @param path - Current closed polygon. @param cubic - Segment to flatten. @param angle - Original tangent limit. @param depth - Remaining recursion depth. @returns Nothing. */
function appendCubic(path: BitmapContourPoint[], cubic: Cubic, angle: number, depth: number): void {
  if (!depth || flat(cubic, angle)) {
    path.push(cubic[3]);
    return;
  }
  const [left, right] = split(cubic);
  appendCubic(path, left, angle * 1.6, depth - 1);
  appendCubic(path, right, angle * 1.6, depth - 1);
}

/** Builds the native 12 cubic ellipse segments and applies the ContourWindow angle subdivision. @param left - Left bound. @param top - Top bound. @param right - Right bound. @param bottom - Bottom bound. @returns Flattened device polygon. */
function ellipseContour(
  left: number,
  top: number,
  right: number,
  bottom: number,
): BitmapContourPoint[] {
  const rx = (right - left) / 2;
  const ry = (bottom - top) / 2;
  const step = Math.PI / 6;
  const kappa = (4 / 3) * Math.tan(step / 4);
  const limit = (2.25 * Math.PI) / 180;
  const path: BitmapContourPoint[] = [[left + rx, bottom]];
  for (let i = 0; i < 12; i++) {
    const a = Math.PI / 2 + i * step;
    const b = a + step;
    const start: BitmapContourPoint = [left + rx + rx * Math.cos(a), top + ry + ry * Math.sin(a)];
    const end: BitmapContourPoint = [left + rx + rx * Math.cos(b), top + ry + ry * Math.sin(b)];
    const u: BitmapContourPoint = [
      start[0] - rx * kappa * Math.sin(a),
      start[1] + ry * kappa * Math.cos(a),
    ];
    const v: BitmapContourPoint = [
      end[0] + rx * kappa * Math.sin(b),
      end[1] - ry * kappa * Math.cos(b),
    ];
    const [first, second] = split([start, u, v, end]);
    if (flat(first, limit) && flat(second, limit)) path.push(end);
    else {
      appendCubic(path, first, limit, 8);
      appendCubic(path, second, limit, 8);
    }
  }
  path.pop();
  return path.map(
    /** Stores the flattened vertices in device pixels. @param point - Original vertex. @returns Rounded coordinate. */
    ([x, y]) => [Math.round(x), Math.round(y)],
  );
}
