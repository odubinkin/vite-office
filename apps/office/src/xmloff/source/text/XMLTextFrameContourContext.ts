/** @fileoverview Original ODF text frame contour geometry exchange. */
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

/** Reads linear contour paths, including the relative commands emitted for multiple polygons. @param value - Original SVG path. @returns Original contours or absence. */
function readPath(value: string): XMLGraphicContour["polygons"] | undefined {
  const tokens = value.match(/[mMlLhHvVzZ]|[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/gu) ?? [];
  if (value.replace(/[mMlLhHvVzZ]|[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?|[\s,]/gu, ""))
    return undefined;
  const polygons: [number, number][][] = [];
  let points: [number, number][] | undefined;
  let current: [number, number] = [0, 0];
  let command = "";
  for (let i = 0; i < tokens.length;) {
    const token = tokens[i] ?? "";
    if (/^[a-z]$/iu.test(token)) {
      command = token;
      i++;
      if (command.toLowerCase() === "z") {
        if (!points?.length) return undefined;
        current = points[0] ?? current;
        command = "";
        continue;
      }
    }
    const operation = command.toLowerCase();
    const relative = command === operation;
    if (operation !== "m" && (!points || !operation)) return undefined;
    const first = Number(tokens[i++]);
    const second = operation === "h" || operation === "v" ? 0 : Number(tokens[i++]);
    if (!Number.isFinite(first) || !Number.isFinite(second)) return undefined;
    const x = operation === "v" ? current[0] : first + (relative ? current[0] : 0);
    const y =
      operation === "h"
        ? current[1]
        : (operation === "v" ? first : second) + (relative ? current[1] : 0);
    current = [x, y];
    if (operation === "m") {
      points = [];
      polygons.push(points);
      command = relative ? "l" : "L";
    }
    points?.push(current);
  }
  return polygons.length ? polygons : undefined;
}

/** Imports the native contour element with its original view box and metric. @param attrs - Original contour attributes. @param isPath - Whether the source is a path. @returns Contour or absence. */
export function importGraphicContour(
  attrs: FastAttributeList,
  isPath: boolean,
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
  let polygons: XMLGraphicContour["polygons"] | undefined;
  if (isPath) polygons = readPath(source);
  else {
    const values = readNumbers(source);
    if (!values || values.length % 2 !== 0) return undefined;
    const points: [number, number][] = [];
    for (let i = 0; i < values.length; i += 2) points.push([values[i] ?? 0, values[i + 1] ?? 0]);
    polygons = [points];
  }
  if (
    !polygons ||
    !polygons.every(
      /** Requires an original polygon area. @param ring - Contour vertices. @returns Whether three vertices exist. */
      (ring) => ring.length >= 3,
    )
  )
    return undefined;
  const viewBox = readNumbers(attrs.get(T.SVG_VIEW_BOX) ?? "");
  const [x = 0, y = 0, sourceWidth = 1000, sourceHeight = 1000] = viewBox ?? [];
  if (sourceWidth <= 0 || sourceHeight <= 0) return undefined;
  return {
    pixel,
    automatic,
    polygons: polygons.map(
      /** Converts an original polygon into native property coordinates. @param ring - Source contour. @returns Scaled points. */
      (ring) =>
        ring.map(
          /** Rounds a native point from the viewBox mapping. @param point - Source vertex. @returns Stored vertex. */
          ([px, py]): [number, number] => [
            Math.sign(px - x) * Math.round(Math.abs(((px - x) * width) / sourceWidth)),
            Math.sign(py - y) * Math.round(Math.abs(((py - y) * height) / sourceHeight)),
          ],
        ),
    ),
  };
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
    /** Writes one ring as original coordinate pairs. @param polygon - Contour ring. @returns Numeric pairs. */
    (polygon) =>
      polygon
        .map(
          /** Emits one native vertex. @param point - Coordinates in the contour metric. @returns SVG coordinate pair. */
          ([x, y]) => `${x},${y}`,
        )
        .join(" "),
  );
  return paths.length === 1
    ? `<draw:contour-polygon ${attrs} draw:points="${paths[0]}"/>`
    : `<draw:contour-path ${attrs} svg:d="${paths
        .map(
          /** Closes one original contour ring. @param polygon - Numeric path. @returns Closed path. */
          (polygon) => `M${polygon}Z`,
        )
        .join(" ")}"/>`;
}
