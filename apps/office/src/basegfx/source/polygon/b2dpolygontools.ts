/** @fileoverview Native basegfx ellipse segments on the twelve unit-circle sectors. */
import type { B2DCubicBezier, B2DPoint } from "../curve/b2dcubicbezier";

const sector = Math.PI / 6;
const full = 2 * Math.PI;

/** Produces one cubic between angles in the same native circle sector. @param start - Starting angle. @param end - Ending angle. @returns Cubic with unit-radius controls. */
function circleSegment(start: number, end: number): B2DCubicBezier {
  const kappa = (4 / 3) * Math.tan((end - start) / 4);
  const a: B2DPoint = [Math.cos(start), Math.sin(start)];
  const b: B2DPoint = [Math.cos(end), Math.sin(end)];
  return [
    a,
    [a[0] - kappa * a[1], a[1] + kappa * a[0]],
    [b[0] + kappa * b[1], b[1] - kappa * b[0]],
    b,
  ];
}

/** Splits a counterclockwise unit ellipse interval into original circle sectors. @param start - Starting angle. @param end - Increasing end angle, possibly beyond one revolution. @returns Cubic segments. */
export function unitEllipseSegments(start: number, end: number): B2DCubicBezier[] {
  const result: B2DCubicBezier[] = [];
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start || end - start > full + 1e-9)
    return result;
  let current = start;
  for (let edge = Math.floor(start / sector) + 1; edge * sector < end - 1e-12; edge++) {
    const next = edge * sector;
    if (next > current + 1e-12) result.push(circleSegment(current, next));
    current = next;
  }
  if (end > current + 1e-12) result.push(circleSegment(current, end));
  return result;
}
