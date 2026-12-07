/** @fileoverview Original ODF text frame contour geometry exchange. */
import {
  adaptiveSubdivideCubic,
  type B2DPoint,
} from "../../../basegfx/source/curve/b2dcubicbezier";
import {
  importFromSvgD,
  type SvgContourSubpath,
} from "../../../basegfx/source/polygon/b2dsvgpolypolygon";
import type { FastAttributeList } from "../core/xmlimp";
import { XMLToken as T } from "../core/xmltoken";
import { SvXMLUnitConverter } from "../core/xmluconv";

/** Original contour points and the pixel and automatic flags exposed by a text frame. */
export interface XMLGraphicContour {
  readonly polygons: readonly (readonly (readonly [x: number, y: number])[])[];
  readonly pixel: boolean;
  readonly automatic: boolean;
}

const numberPattern = /[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/gu;
const mm100 = new SvXMLUnitConverter("mm100");

/** Reads a list of SVG coordinates. @param value - Authored list. @returns Coordinates or absence. */
function readNumbers(value: string): number[] | undefined {
  if (value.replace(numberPattern, "").replace(/[\s,]/gu, "")) return undefined;
  const values = (value.match(numberPattern) ?? []).map(Number);
  return values.every(Number.isFinite) ? values : undefined;
}

/** Converts a native SVG subpath to the Writer point-sequence property after transforming its controls. @param path - Original SVG geometry. @param place - View box transformation. @returns Flattened polygon in the property metric. */
function pathPoints(path: SvgContourSubpath, place: (point: B2DPoint) => B2DPoint): B2DPoint[] {
  const first = place(path.start);
  const result = [first];
  for (const edge of path.edges) {
    if (edge.length === 2) result.push(place(edge[1]));
    else
      result.push(
        ...adaptiveSubdivideCubic([place(edge[0]), place(edge[1]), place(edge[2]), place(edge[3])]),
      );
  }
  const last = result.at(-1);
  if (
    path.closed &&
    last &&
    (Math.abs(first[0] - last[0]) > 1e-9 || Math.abs(first[1] - last[1]) > 1e-9)
  )
    result.push(first);
  return result;
}

/** Rounds one property point after subdivision. @param point - Device-independent vertex. @returns Original integer point. */
function roundPoint([x, y]: B2DPoint): B2DPoint {
  return [Math.sign(x) * Math.round(Math.abs(x)) || 0, Math.sign(y) * Math.round(Math.abs(y)) || 0];
}

/** Omits a duplicated closing vertex in the SVG representation. @param ring - Original property points. @returns SVG vertices and the native closure marker. */
function contourVertices(ring: readonly B2DPoint[]): {
  readonly points: readonly B2DPoint[];
  readonly closed: boolean;
} {
  const first = ring[0],
    last = ring.at(-1);
  const closed =
    !!first && !!last && ring.length > 1 && first[0] === last[0] && first[1] === last[1];
  return { points: closed ? ring.slice(0, -1) : ring, closed };
}

/** Imports the native contour element with its original view box and metric. @param attrs - Original contour attributes. @param isPath - Whether the source is a path. @param legacyOrigin - Historical relative origin after close. @returns Contour or absence. */
export function importGraphicContour(
  attrs: FastAttributeList,
  isPath: boolean,
  legacyOrigin = false,
): XMLGraphicContour | undefined {
  const source = attrs.get(isPath ? T.SVG_PATH_D : T.DRAW_POINTS);
  const widthAttr = attrs.get(T.SVG_WIDTH);
  const heightAttr = attrs.get(T.SVG_HEIGHT);
  if (!source || !widthAttr || !heightAttr) return undefined;
  const pixel = widthAttr.endsWith("px");
  if (pixel !== heightAttr.endsWith("px")) return undefined;
  const width = pixel ? Number(widthAttr.slice(0, -2)) : mm100.convertMeasureToCore(widthAttr);
  const height = pixel ? Number(heightAttr.slice(0, -2)) : mm100.convertMeasureToCore(heightAttr);
  if (
    !width ||
    !height ||
    width <= 0 ||
    height <= 0 ||
    !Number.isFinite(width) ||
    !Number.isFinite(height)
  )
    return undefined;
  const automatic = attrs.get(T.DRAW_RECREATE_ON_EDIT) === "true";
  if (automatic) return { polygons: [], automatic, pixel };
  const viewBox = readNumbers(attrs.get(T.SVG_VIEW_BOX) ?? "");
  const [x = 0, y = 0, sourceWidth = 1000, sourceHeight = 1000] = viewBox ?? [];
  if (sourceWidth <= 0 || sourceHeight <= 0) return undefined;
  const sx = width / sourceWidth;
  const sy = height / sourceHeight;
  /** Converts original vertices and controls into the property metric. @param point - Source view-box point. @returns Scaled point. */
  function place([px, py]: B2DPoint): B2DPoint {
    return [(px - x) * sx, (py - y) * sy];
  }
  let polygons: XMLGraphicContour["polygons"];
  if (isPath) {
    const paths = importFromSvgD(source, legacyOrigin);
    if (!paths?.length) return undefined;
    polygons = paths.map(
      /** Resolves the native point sequence after transforming curves. @param path - Original subpath. @returns Property vertices. */
      (path) => pathPoints(path, place).map(roundPoint),
    );
  } else {
    const values = readNumbers(source);
    if (!values || values.length % 2 !== 0) return undefined;
    const points: B2DPoint[] = [];
    for (let i = 0; i < values.length; i += 2)
      points.push(roundPoint(place([values[i] ?? 0, values[i + 1] ?? 0])));
    polygons = [points];
  }
  return polygons.every(
    /** Checks the supported property polygon and its integer coordinates. @param ring - Candidate. @returns Whether transferable. */
    (ring) =>
      ring.length >= 3 &&
      ring.every(
        /** Checks one point after metric conversion. @param point - Candidate. @returns Whether finite and integral. */
        ([px, py]) => Number.isSafeInteger(px) && Number.isSafeInteger(py),
      ),
  )
    ? { pixel, automatic, polygons }
    : undefined;
}

/** Writes authored contour geometry as polygon or linear paths using its native unit. @param contour - Original native contour. @returns ODF contour element. */
export function exportGraphicContour(contour: XMLGraphicContour | undefined): string {
  if (!contour?.polygons.length) return "";
  let left = Infinity,
    top = Infinity,
    right = -Infinity,
    bottom = -Infinity;
  for (const polygon of contour.polygons)
    for (const [x, y] of polygon) {
      left = Math.min(left, x);
      top = Math.min(top, y);
      right = Math.max(right, x);
      bottom = Math.max(bottom, y);
    }
  const width = right - left,
    height = bottom - top;
  if (width <= 0 || height <= 0) return "";
  const unit =
    /** Formats physical or pixel dimensions. @param size - Original extent. @returns ODF measure. */ (
      size: number,
    ): string => (contour.pixel ? `${size}px` : mm100.convertMeasureToXML(size));
  const attrs = `svg:width="${unit(width)}" svg:height="${unit(height)}" svg:viewBox="0 0 ${width} ${height}" draw:recreate-on-edit="${contour.automatic}"`;
  const paths = contour.polygons.map(
    /** Writes a point sequence in native order and keeps the explicit close separately. @param polygon - Contour ring. @returns Original SVG path data. */
    (polygon) => {
      const { points, closed } = contourVertices(polygon);
      return {
        closed,
        values: points
          .map(
            /** Emits one original coordinate pair. @param point - Property point. @returns SVG coordinate pair. */
            ([x, y]) => `${x},${y}`,
          )
          .join(" "),
      };
    },
  );
  return paths.length === 1
    ? `<draw:contour-polygon ${attrs} draw:points="${paths[0]?.values}"/>`
    : `<draw:contour-path ${attrs} svg:d="${paths
        .map(
          /** Writes the original subpath and preserves its explicit close. @param path - Original SVG data. @returns SVG subpath. */
          ({ values, closed }) => `M${values}${closed ? "Z" : ""}`,
        )
        .join(" ")}"/>`;
}
