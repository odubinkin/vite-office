/** @fileoverview Native SVG path commands used by the OpenDocument contour importer. */
import type { B2DCubicBezier, B2DPoint } from "../curve/b2dcubicbezier";
import { unitEllipseSegments } from "./b2dpolygontools";

/** Linear or cubic directed edge in an SVG subpath. */
export type SvgContourEdge = readonly [start: B2DPoint, end: B2DPoint] | B2DCubicBezier;
/** Original subpath including the explicit SVG closure. */
export interface SvgContourSubpath {
  readonly start: B2DPoint;
  readonly edges: readonly SvgContourEdge[];
  readonly closed: boolean;
}

const widths = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7 } as const;
/** SVG drawing commands that take numeric operands. */
type Operation = keyof typeof widths;

/** Converts a quadratic segment to the same cubic used by B2DPolygon. @param start - Original vertex. @param control - Quadratic control. @param end - End point. @returns Cubic edge. */
function quadratic(start: B2DPoint, control: B2DPoint, end: B2DPoint): B2DCubicBezier {
  return [start, towardControl(start, control), towardControl(end, control), end];
}

/** Converts one quadratic handle to cubic coordinates. @param point - Adjacent endpoint. @param control - Quadratic handle. @returns Cubic handle. */
function towardControl([x, y]: B2DPoint, [u, v]: B2DPoint): B2DPoint {
  return [(x + 2 * u) / 3, (y + 2 * v) / 3];
}

/** Converts SVG elliptical arc parameters before the generic angle subdivision. @param from - Original vertex. @param to - Destination vertex. @param rx - Horizontal radius. @param ry - Vertical radius. @param degrees - Ellipse rotation. @param large - Large-arc flag. @param sweep - Sweep flag. @returns Directed cubic arc or linear fallback. */
function arc(
  from: B2DPoint,
  to: B2DPoint,
  rx: number,
  ry: number,
  degrees: number,
  large: number,
  sweep: number,
): SvgContourEdge[] {
  if (from[0] === to[0] && from[1] === to[1]) return [];
  if (rx === 0 || ry === 0) return [[from, to]];
  rx = Math.abs(rx);
  ry = Math.abs(ry);
  const phi = ((degrees % 360) * Math.PI) / 180;
  const cos = Math.cos(phi),
    sin = Math.sin(phi);
  const dx = (from[0] - to[0]) / 2,
    dy = (from[1] - to[1]) / 2;
  const x = cos * dx + sin * dy,
    y = -sin * dx + cos * dy;
  const scale = Math.hypot(x / rx, y / ry);
  let cx = 0,
    cy = 0;
  if (scale > 1) {
    const ratio = rx / ry;
    ry = Math.hypot(y, x / ratio);
    rx = ratio * ry;
  } else {
    const factor = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, 1 / (scale * scale) - 1));
    cx = factor * rx * (y / ry);
    cy = -factor * ry * (x / rx);
  }
  const full = 2 * Math.PI;
  let start = (full + Math.atan2((y - cy) / ry, (x - cx) / rx)) % full;
  let end = (full + Math.atan2((-y - cy) / ry, (-x - cx) / rx)) % full;
  if (!sweep) [start, end] = [end, start];
  if (end < start) end += full;
  const ox = (from[0] + to[0]) / 2,
    oy = (from[1] + to[1]) / 2;
  /** Rotates the unit segment into the original SVG coordinate system. @param p - Unit point. @returns Transformed point. */
  function place([u, v]: B2DPoint): B2DPoint {
    const px = u * rx + cx,
      py = v * ry + cy;
    return [ox + px * cos - py * sin, oy + px * sin + py * cos];
  }
  const geometry = unitEllipseSegments(start, end);
  if (!sweep) geometry.reverse();
  return geometry.map(
    /** Transforms and orients the cubic control points. @param segment - Unit segment. @param index - Segment index. @returns Directed original cubic. */
    ([a, u, v, b], index): B2DCubicBezier =>
      sweep
        ? [
            index === 0 ? from : place(a),
            place(u),
            place(v),
            index === geometry.length - 1 ? to : place(b),
          ]
        : [
            index === 0 ? from : place(b),
            place(v),
            place(u),
            index === geometry.length - 1 ? to : place(a),
          ],
  );
}

/** Reads one SVG path with native cubic controls and the historical post-close origin option. @param source - Original SVG path. @param legacyOrigin - Whether relative commands retain the pre-close current point. @returns Original subpaths or absence for incomplete input. */
export function importFromSvgD(
  source: string,
  legacyOrigin = false,
): SvgContourSubpath[] | undefined {
  const numberPattern = /[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/y;
  const spaces = /[\s,]*/y;
  const paths: SvgContourSubpath[] = [];
  let index = 0;
  let current: B2DPoint = [0, 0];
  let start: B2DPoint | undefined;
  let edges: SvgContourEdge[] = [];
  let command = "";

  /** Advances over separators ahead of the next operand or command. @returns Nothing. */
  function skip(): void {
    spaces.lastIndex = index;
    spaces.exec(source);
    index = spaces.lastIndex;
  }
  /** Records and resets the current subpath. @param closed - Whether explicitly closed. @returns Nothing. */
  function finish(closed: boolean): void {
    if (start) paths.push({ start, edges, closed });
    start = undefined;
    edges = [];
  }

  while (index < source.length) {
    skip();
    if (index === source.length) break;
    const next = source.charAt(index);
    if (/[a-z]/iu.test(next)) {
      command = next;
      index++;
      if (next === "z" || next === "Z") {
        if (start && !legacyOrigin) current = start;
        finish(true);
        command = "";
        continue;
      }
    }
    const op = command.toLowerCase() as Operation;
    if (!Object.hasOwn(widths, op)) return undefined;
    const values: number[] = [];
    for (let field = 0; field < widths[op]; field++) {
      skip();
      if (op === "a" && (field === 3 || field === 4)) {
        const flag = source.charAt(index++);
        if (flag !== "0" && flag !== "1") return undefined;
        values.push(Number(flag));
      } else {
        numberPattern.lastIndex = index;
        const match = numberPattern.exec(source);
        const number = Number(match?.[0]);
        if (!match || !Number.isFinite(number)) return undefined;
        values.push(number);
        index = numberPattern.lastIndex;
      }
    }
    const relative = op === command;
    const x = relative ? current[0] : 0,
      y = relative ? current[1] : 0;
    /** Resolves the next original SVG coordinate pair. @param at - Operand offset. @returns Device-independent point. */
    function point(at: number): B2DPoint {
      return [(values[at] ?? 0) + x, (values[at + 1] ?? 0) + y];
    }
    const end: B2DPoint =
      op === "h"
        ? [(values[0] ?? 0) + x, current[1]]
        : op === "v"
          ? [current[0], (values[0] ?? 0) + y]
          : point(values.length - 2);
    if (!end.every(Number.isFinite)) return undefined;
    if (op === "m") {
      finish(false);
      start = end;
      command = relative ? "l" : "L";
    } else {
      start ??= current;
      const previous = edges.at(-1);
      const control = previous?.length === 4 ? previous[2] : current;
      const reflected: B2DPoint = [2 * current[0] - control[0], 2 * current[1] - control[1]];
      switch (op) {
        case "c":
          edges.push([current, point(0), point(2), end]);
          break;
        case "s":
          edges.push([current, reflected, point(0), end]);
          break;
        case "q":
          edges.push(quadratic(current, point(0), end));
          break;
        case "t": {
          if (reflected[0] === current[0] && reflected[1] === current[1])
            edges.push([current, end]);
          else {
            const quadraticControl: B2DPoint = [
              (3 * reflected[0] - current[0]) / 2,
              (3 * reflected[1] - current[1]) / 2,
            ];
            edges.push([current, reflected, towardControl(end, quadraticControl), end]);
          }
          break;
        }
        case "a":
          edges.push(
            ...arc(
              current,
              end,
              values[0] ?? 0,
              values[1] ?? 0,
              values[2] ?? 0,
              values[3] ?? 0,
              values[4] ?? 0,
            ),
          );
          break;
        default:
          edges.push([current, end]);
      }
    }
    current = end;
  }
  finish(false);
  return paths;
}
