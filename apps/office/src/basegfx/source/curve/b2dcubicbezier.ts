/** @fileoverview Native adaptive angle subdivision of a basegfx cubic Bézier. */

/** Double-precision basegfx point. */
export type B2DPoint = readonly [x: number, y: number];
/** Original cubic segment in start, outgoing control, incoming control and end order. */
export type B2DCubicBezier = readonly [B2DPoint, B2DPoint, B2DPoint, B2DPoint];

const angleLimit = (2.25 * Math.PI) / 180;
const epsilon = 1e-9;

/** Computes the vector between two points. @param end - Target point. @param start - Original point. @returns Vector. */
function subtract([x, y]: B2DPoint, [u, v]: B2DPoint): B2DPoint {
  return [x - u, y - v];
}

/** Checks the zero-vector condition. @param vector - Candidate vector. @returns Whether both components are zero in basegfx precision. */
function zero([x, y]: B2DPoint): boolean {
  return Math.abs(x) <= epsilon && Math.abs(y) <= epsilon;
}

/** Computes the midpoint of two control points. @param a - Earlier point. @param b - Later point. @returns Midpoint. */
function midpoint([ax, ay]: B2DPoint, [bx, by]: B2DPoint): B2DPoint {
  return [(ax + bx) / 2, (ay + by) / 2];
}

/** Splits one cubic at one half using De Casteljau's construction. @param cubic - Original cubic. @returns Left and right halves. */
function split([a, u, v, b]: B2DCubicBezier): readonly [B2DCubicBezier, B2DCubicBezier] {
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

/** Tests the native opposing tangent angle condition. @param left - Tangent from the start. @param right - Tangent from the end. @param limit - Angle tolerance. @returns Whether no further split is needed. */
function flat([dx, dy]: B2DPoint, [ex, ey]: B2DPoint, limit: number): boolean {
  return Math.abs(Math.atan2(dx * ey - dy * ex, dx * ex + dy * ey)) > Math.PI - limit;
}

/** Identifies a linear cubic whose controls are collinear and stay within the chord. @param cubic - Original edge. @returns Whether it can be reduced to a straight segment. */
function trivial([a, u, v, b]: B2DCubicBezier): boolean {
  const [dx, dy] = subtract(b, a);
  if (zero([dx, dy])) return zero(subtract(u, a)) && zero(subtract(v, b));
  /** Tests one control point against the segment. @param point - Control point. @returns Whether it lies on the chord. */
  function onChord(point: B2DPoint): boolean {
    const [x, y] = subtract(point, a);
    const t = Math.abs(dx) > Math.abs(dy) ? x / dx : y / dy;
    return t >= 0 && t <= 1 && Math.abs(dx * y - dy * x) <= epsilon;
  }
  return onChord(u) && onChord(v);
}

/** Appends the native recursive subdivision with relaxed child angle bounds. @param path - Output points. @param cubic - Segment to flatten. @param limit - Current angle bound. @param depth - Remaining recursion depth. @returns Nothing. */
function appendSubdivision(
  path: B2DPoint[],
  cubic: B2DCubicBezier,
  limit: number,
  depth: number,
): void {
  const [a, u, v, b] = cubic;
  const left = subtract(u, a);
  const right = subtract(v, b);
  if (
    !depth ||
    flat(zero(left) ? subtract(v, a) : left, zero(right) ? subtract(u, b) : right, limit)
  ) {
    path.push(b);
    return;
  }
  const [first, second] = split(cubic);
  appendSubdivision(path, first, limit * 1.6, depth - 1);
  appendSubdivision(path, second, limit * 1.6, depth - 1);
}

/** Subdivides a native cubic using the default basegfx angle bound. @param cubic - Original edge. @returns All output points after the start. */
export function adaptiveSubdivideCubic(cubic: B2DCubicBezier): B2DPoint[] {
  const [a, u, v, b] = cubic;
  if (trivial(cubic)) return [b];
  const [left, right] = split(cubic);
  const leftTangent = zero(subtract(u, a)) ? subtract(left[2], left[1]) : subtract(left[1], a);
  const rightTangent = zero(subtract(v, b)) ? subtract(right[1], right[2]) : subtract(right[2], b);
  const flatLeft = flat(leftTangent, subtract(left[2], left[3]), angleLimit);
  const flatRight = flat(subtract(right[1], right[0]), rightTangent, angleLimit);
  if (flatLeft && flatRight) return [b];
  const path: B2DPoint[] = [];
  if (flatLeft) path.push(left[3]);
  else appendSubdivision(path, left, angleLimit, 8);
  if (flatRight) path.push(b);
  else appendSubdivision(path, right, angleLimit, 8);
  return path;
}
