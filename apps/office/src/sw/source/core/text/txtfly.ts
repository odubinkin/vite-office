/** @fileoverview Wrap mode and exclusion geometry of the original Writer text fly. */
import {
  TextRanger,
  type TextRange,
  type TextRangePolygon,
} from "../../../../editeng/source/misc/txtrange";
import { VertOrientation } from "../../../../offapi/com/sun/star/text/VertOrientation";
import { WrapTextMode } from "../../../../offapi/com/sun/star/text/WrapTextMode";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SwRect, type ReadonlySwRect } from "../../../inc/swrect";
import type { SwFlyFrameFormat } from "../layout/atrfrm";

const FRAME_MAX = 850;
const TEXT_MIN = 1134;
const TEXT_MIN_SMALL = 300;

/** Physical printable range and doc settings consulted by the active text master. */
export interface SwTextFlyContext {
  readonly printLeft: number;
  readonly printRight: number;
  readonly rightToLeft: boolean;
  readonly atAnchor: boolean;
  readonly smallWrap?: boolean;
}

/** Vertical geometry of an anchor-only fly in its formatted fragment's print coordinates. */
export interface SwTextFlyAnchorBounds {
  readonly fragmentStart: number;
  readonly top: number;
  readonly bottom: number;
}

/** Admits an anchor-only fly into the owning text frame's minimum bottom calculation. @param format - Original fly attributes. @param area - Object bounds including outer distances. @param fragmentStart - Source offset at the start of this occurrence. @returns Vertical geometry for native frame sizing. */
export function GetTextFlyAnchorBounds(
  format: SwFlyFrameFormat,
  area: ReadonlySwRect,
  fragmentStart: number,
): SwTextFlyAnchorBounds | undefined {
  if (
    !format.GetSurround().IsAnchorOnly() ||
    format.GetVertOrient().GetVertOrient() === VertOrientation.BOTTOM ||
    !area.HasArea()
  )
    return undefined;
  return { fragmentStart, top: area.Top(), bottom: area.Bottom() };
}

/** Resolves the native printable bottom contributed by an anchor-only fly. @param flies - Current device geometry of the text master's own flies. @param start - Formatted fragment start. @param lineBottom - Bottom edge of the active text lines. @param limit - Remaining extent of the upper print area. @returns Frame extent in twips including any fly clearance. */
export function CalcTextFlyBottomLine(
  flies: readonly SwTextFlyAnchorBounds[] | undefined,
  start: number,
  lineBottom: number,
  limit: number,
): number {
  let bottom = lineBottom;
  for (const fly of flies ?? []) {
    if (fly.fragmentStart === start && fly.top < lineBottom)
      bottom = Math.max(bottom, Math.min(fly.bottom, limit - 1) + 1);
  }
  return bottom;
}

/** Resolves the authored surround mode for this line, retaining the native ideal-wrap thresholds. @param format - Actual anchored object's format. @param object - Native object area including spaces. @param context - Active text master. @returns Effective wrapping mode. */
export function GetSurroundForTextWrap(
  format: SwFlyFrameFormat,
  object: ReadonlySwRect,
  context: SwTextFlyContext,
): WrapTextMode {
  const surround = format.GetSurround();
  const mode = surround.GetSurround();
  if (surround.IsAnchorOnly() && !context.atAnchor) {
    const anchor = format.GetAnchor().GetAnchorId();
    if (anchor === RndStdIds.FLY_AT_PARA || anchor === RndStdIds.FLY_AT_CHAR)
      return WrapTextMode.NONE;
  }
  if (mode === WrapTextMode.LEFT && context.rightToLeft) return WrapTextMode.RIGHT;
  if (mode === WrapTextMode.RIGHT && context.rightToLeft) return WrapTextMode.LEFT;
  if (mode !== WrapTextMode.DYNAMIC) return mode;

  const { printLeft, printRight } = context;
  if (object.Right() < printLeft || object.Left() > printRight) return WrapTextMode.PARALLEL;
  let left = object.Left() - printLeft;
  let right = printRight - object.Right();
  if (object.Right() - object.Left() > FRAME_MAX) {
    if (left < right) left = 0;
    else right = 0;
  }
  if (left === 0 && right === 0) return WrapTextMode.PARALLEL;
  const min = context.smallWrap ? TEXT_MIN_SMALL : TEXT_MIN;
  if (left >= min) return right >= min ? WrapTextMode.PARALLEL : WrapTextMode.LEFT;
  return right >= min ? WrapTextMode.RIGHT : WrapTextMode.NONE;
}

/** Projects the exclusion of one anchored object against the current text area. @param format - Actual fly format. @param object - Native bounds plus spaces. @param context - Paragraph print and anchor context. @returns Excluded printable portion or no interaction. */
export function AnchoredObjToRect(
  format: SwFlyFrameFormat,
  object: ReadonlySwRect,
  context: SwTextFlyContext,
): SwRect | undefined {
  if (!object.HasArea()) return undefined;
  const mode = GetSurroundForTextWrap(format, object, context);
  if (mode === WrapTextMode.THROUGH) return undefined;
  const { printLeft, printRight } = context;
  const extendsLeft = mode === WrapTextMode.RIGHT;
  const extendsRight = mode === WrapTextMode.LEFT;
  if (object.Right() < printLeft || object.Left() > printRight) return undefined;
  const left =
    mode === WrapTextMode.NONE || extendsLeft ? printLeft : Math.max(printLeft, object.Left());
  const right =
    mode === WrapTextMode.NONE || extendsRight ? printRight : Math.min(printRight, object.Right());
  if (left > right) return undefined;
  return new SwRect(left, object.Top(), right - left + 1, object.Height());
}

/** Creates the original outer TextRanger with the fly's four spacing values. @param format - Contour fly's original format. @param polygons - Geometry in text-frame coordinates. @param vertical - Active text direction. @returns Native line-band range owner. */
export function CreateTextFlyContourRanger(
  format: SwFlyFrameFormat,
  polygons: TextRangePolygon,
  vertical = false,
): TextRanger {
  const horizontal = format.GetLRSpace();
  const verticalSpace = format.GetULSpace();
  return new TextRanger(
    polygons,
    {
      left: horizontal.ResolveLeft() & 0xffff,
      right: horizontal.ResolveRight() & 0xffff,
      upper: verticalSpace.GetUpper() & 0xffff,
      lower: verticalSpace.GetLower() & 0xffff,
    },
    format.GetSurround().IsOutside(),
    vertical,
  );
}

/** Resolves the native contour intervals and applies one object's surround to the printable range. @param ranger - Native contour geometry. @param band - Active line band. @param mode - Resolved surround mode. @param context - Printable edges. @returns Ordered excluded intervals in inclusive text coordinates. */
export function GetTextFlyContourRanges(
  ranger: TextRanger,
  band: TextRange,
  mode: WrapTextMode,
  context: SwTextFlyContext,
): readonly TextRange[] {
  return ApplyTextFlySurround(ranger.GetTextRanges(band), mode, context);
}

/** Applies Writer's wrap side to the actual original line exclusions. @param original - Native inclusive intervals. @param mode - Resolved surround. @param context - Printable edges for the text line. @returns Printable exclusion intervals. */
function ApplyTextFlySurround(
  original: readonly TextRange[],
  mode: WrapTextMode,
  context: SwTextFlyContext,
): readonly TextRange[] {
  if (mode === WrapTextMode.THROUGH) return [];
  const { printLeft, printRight } = context;
  const ranges = original.filter(
    /** Admits contours that overlap the current printable area. @param range - Native interval. @returns Whether it affects this line. */
    ([left, right]) => right >= printLeft && left <= printRight,
  );
  const first = ranges[0];
  const last = ranges.at(-1);
  if (!first || !last) return [];
  if (mode === WrapTextMode.NONE) return [[printLeft, printRight]];
  if (mode === WrapTextMode.LEFT) return [[Math.max(printLeft, first[0]), printRight]];
  if (mode === WrapTextMode.RIGHT) return [[printLeft, Math.min(printRight, last[1])]];
  return ranges.map(
    /** Clips the original interval to the active object's printable surface. @param range - Native exclusion. @returns Printable exclusion. */
    ([left, right]) => [Math.max(printLeft, left), Math.min(printRight, right)],
  );
}

/** Resolved geometry of one anchored object participating in a text line. */
export interface SwTextFlyLineObject {
  readonly bounds: ReadonlySwRect;
  readonly mode: WrapTextMode;
  readonly ranger?: TextRanger | undefined;
}

/** Returns usable text spans in reading order around the anchored objects. @param context - Native line's printable area. @param band - Active line's cross-axis extent. @param objects - Original wrap geometry. @returns Half-open physical text spans. */
export function GetTextFlyLineSpans(
  context: SwTextFlyContext,
  [top, bottom]: TextRange,
  objects: readonly SwTextFlyLineObject[],
): readonly TextRange[] {
  const blocked: TextRange[] = [];
  for (const { bounds, mode, ranger } of objects) {
    if (bounds.Top() >= bottom || bounds.Bottom() < top || !bounds.HasArea()) continue;
    const ranges = ranger
      ? GetTextFlyContourRanges(ranger, [top, bottom], mode, context)
      : ApplyTextFlySurround([[bounds.Left(), bounds.Right()]], mode, context);
    blocked.push(...ranges);
  }
  blocked.sort(
    /** Consumes the same physical ordering used by the text-fly lookup. @param a - Prior interval. @param b - Following interval. @returns Physical comparison. */
    ([a], [b]) => a - b,
  );
  const spans: TextRange[] = [];
  let current = context.printLeft;
  for (const [start, end] of blocked) {
    if (start > current) spans.push([current, start]);
    current = Math.max(current, end + 1);
  }
  if (current <= context.printRight) spans.push([current, context.printRight + 1]);
  return context.rightToLeft ? spans.reverse() : spans;
}
