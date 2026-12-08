/** @fileoverview Projects native Writer line exclusions into edge-attached browser floats. */
import { WrapTextMode } from "../../../offapi/com/sun/star/text/WrapTextMode";
import type { SwFrameContour } from "../../source/core/doc/notxtfrm";
import type { ReadonlySwRect } from "../../inc/swrect";
import type { SwFlyFrameFormat } from "../../source/core/layout/atrfrm";
import {
  AnchoredObjToRect,
  CreateTextFlyContourRanger,
  GetSurroundForTextWrap,
  GetTextFlyContourRanges,
  type SwTextFlyContext,
} from "../../source/core/text/txtfly";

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
  readonly shapeOutside?: string;
  readonly shapeMargin?: number;
}

/** A continuous run of device scan bands with the same text-facing edge. */
interface FloatBand {
  readonly edge: number;
  readonly start: number;
  end: number;
}
const twipsPerPixel = 15;

/** Emits CSS float coordinates from native twips. @param x - Local float coordinate. @param y - Local vertical coordinate. @returns CSS polygon vertex. */
function vertex(x: number, y: number): string {
  return `${x / twipsPerPixel}px ${y / twipsPerPixel}px`;
}

/** Projects the native intervals to the single text-facing boundary of a browser float. @param format - Original graphic format. @param contour - Transformed original rings. @param mode - Resolved surround. @param context - Current printable range. @param box - Local browser float geometry. @param offset - Float origin relative to the paragraph. @returns CSS shape with separated occupied bands when present. */
function rangeShape(
  format: SwFlyFrameFormat,
  contour: SwFrameContour,
  mode: WrapTextMode,
  context: SwTextFlyContext,
  { side, width, start, end }: WriterGraphicWrapFloat,
  offset: number,
): string | undefined {
  const ranger = CreateTextFlyContourRanger(format, contour);
  const left = side === "left";
  const base = left ? 0 : width;
  const bands: FloatBand[] = [];
  for (let top = start; top < end;) {
    const bottom = Math.min(end, (Math.floor(top / twipsPerPixel) + 1) * twipsPerPixel);
    const ranges = GetTextFlyContourRanges(ranger, [top, bottom], mode, context);
    const range = left ? ranges.at(-1) : ranges[0];
    const outer = range ? (left ? range[1] + 1 : range[0]) - offset : base;
    const edge = Math.max(0, Math.min(width, outer));
    const last = bands.at(-1);
    if (last?.edge === edge) last.end = bottom;
    else bands.push({ edge, start: top, end: bottom });
    top = bottom;
  }
  const first = bands.findIndex(
    /** Skips unoccupied leading bands. @param band - Native samples with equal width. @returns Whether any text is excluded. */
    (band) => band.edge !== base,
  );
  let last = bands.length - 1;
  while (last >= first && bands[last]?.edge === base) last--;
  const leading = bands[first];
  const trailing = bands[last];
  if (!leading || !trailing) return undefined;
  const points = [vertex(base, leading.start)];
  for (const band of bands.slice(first, last + 1))
    points.push(vertex(band.edge, band.start), vertex(band.edge, band.end));
  points.push(vertex(base, trailing.end));
  return `polygon(${points.join(", ")})`;
}

/** Maps an exclusion touching a print-area edge to a device float. @param format - Original fly. @param object - Transformed bounds including spaces. @param context - Text frame context. @param availableWidth - Width of the containing block. @param contour - Original projected contour rings, including an explicitly empty exclusion. @param availableHeight - Vertical device bound when supplied by page layout. @returns Device float or absence. */
export function ProjectGraphicWrapFloat(
  format: SwFlyFrameFormat,
  object: ReadonlySwRect,
  context: SwTextFlyContext,
  availableWidth: number,
  contour?: SwFrameContour,
  availableHeight = Infinity,
): WriterGraphicWrapFloat | undefined {
  if (contour?.length === 0) return undefined;
  const exclusion = AnchoredObjToRect(format, object, context);
  if (!exclusion) return undefined;
  const start = Math.max(0, exclusion.Top());
  const end = Math.min(availableHeight, exclusion.Top() + exclusion.Height());
  if (end <= start) return undefined;
  const mode = GetSurroundForTextWrap(format, object, context);
  const fromLeft = exclusion.Left() <= context.printLeft;
  const fromRight = exclusion.Right() >= context.printRight;
  if (!fromLeft && !fromRight) return undefined;
  const side = fromLeft && mode !== WrapTextMode.LEFT ? "left" : "right";
  const offset = side === "left" ? 0 : exclusion.Left();
  const width = side === "left" ? exclusion.Right() + 1 : availableWidth - offset;
  const box = { side, width, start, end } as const;
  if (!contour) return box;
  const horizontal = format.GetLRSpace();
  const vertical = format.GetULSpace();
  const spacing = vertical.GetUpper();
  const polygon = contour.length === 1 ? contour[0] : undefined;
  if (
    polygon &&
    spacing === vertical.GetLower() &&
    spacing === horizontal.ResolveLeft() &&
    spacing === horizontal.ResolveRight() &&
    !(fromLeft && fromRight)
  ) {
    const shapeOutside = `polygon(${polygon
      .map(
        /** Expresses the original contour within the browser float's local box. @param point - Transformed vertex in twips. @returns CSS vertex. */
        ([x, y]) => vertex(x - offset, y),
      )
      .join(", ")})`;
    return { ...box, shapeOutside, shapeMargin: spacing / twipsPerPixel };
  }
  const shapeOutside = rangeShape(format, contour, mode, context, box, offset);
  return shapeOutside ? { ...box, shapeOutside } : undefined;
}
