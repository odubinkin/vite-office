/** @fileoverview Source positioning arithmetic for the horizontal paged Writer text fly. */
import { VertOrientation as V } from "../../../../offapi/com/sun/star/text/VertOrientation";
import { HoriOrientation as H } from "../../../../offapi/com/sun/star/text/HoriOrientation";
import { RelOrientation as R } from "../../../../offapi/com/sun/star/text/RelOrientation";
import { WrapTextMode } from "../../../../offapi/com/sun/star/text/WrapTextMode";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import type { SwFlyFrameFormat } from "../layout/atrfrm";
import type { WriterPageDescriptorValue } from "../layout/pagedesc";

/** Horizontal anchor and alignment extent in native twips. */
export interface SwFlyHoriEnvironment {
  readonly availableWidth: number;
  readonly page: WriterPageDescriptorValue;
  readonly physicalPageNumber: number;
  readonly paragraphLeft: number;
  readonly paragraphRight: number;
  readonly rightToLeft: boolean;
}

/** Mirrors the horizontal reference at an even physical page. @param relation - Authored alignment reference. @returns Effective reference for this occurrence. */
function ToggleHoriAlign(relation: number): number {
  switch (relation) {
    case R.PAGE_LEFT:
      return R.PAGE_RIGHT;
    case R.PAGE_RIGHT:
      return R.PAGE_LEFT;
    case R.FRAME_LEFT:
      return R.FRAME_RIGHT;
    case R.FRAME_RIGHT:
      return R.FRAME_LEFT;
    default:
      return relation;
  }
}

/** Computes native manual/center/right/left offsets using the represented page and paragraph alignments. @param format - Actual fly format. @param width - Resolved native width. @param environment - Native anchor's alignment extent. @returns Left position and resolved orientation. */
export function CalcRelPosX(
  format: SwFlyFrameFormat,
  width: number,
  environment: SwFlyHoriEnvironment,
): { readonly left: number; readonly orientation: number } {
  const item = format.GetHoriOrient();
  const toggle = item.IsPosToggle() && environment.physicalPageNumber % 2 === 0;
  let orientation = item.GetHoriOrient();
  if (toggle && orientation === H.LEFT) orientation = H.RIGHT;
  else if (toggle && orientation === H.RIGHT) orientation = H.LEFT;
  const originalRelation = item.GetRelationOrient();
  const relation = toggle ? ToggleHoriAlign(originalRelation) : originalRelation;
  const anchor = format.GetAnchor();
  const atPage = anchor.GetAnchorId() === RndStdIds.FLY_AT_PAGE && anchor.GetPageNum() > 0;
  const { page, paragraphLeft, paragraphRight, availableWidth } = environment;
  const anchorPageStart = atPage ? 0 : page.leftMargin;
  const frameWidth = atPage ? page.width : availableWidth;
  const frameLeft = atPage ? page.leftMargin : paragraphLeft;
  const frameRight = atPage ? page.rightMargin : paragraphRight;
  let offset = 0;
  let alignmentWidth = frameWidth;
  switch (relation) {
    case R.PAGE_LEFT:
      offset = -anchorPageStart;
      alignmentWidth = page.leftMargin;
      break;
    case R.PAGE_RIGHT:
      offset = page.width - page.rightMargin - anchorPageStart;
      alignmentWidth = page.rightMargin;
      break;
    case R.FRAME_LEFT:
      alignmentWidth = frameLeft;
      break;
    case R.FRAME_RIGHT:
      offset = frameWidth - frameRight;
      alignmentWidth = frameRight;
      break;
    case R.PAGE_FRAME:
      offset = -anchorPageStart;
      alignmentWidth = page.width;
      break;
    case R.PAGE_PRINT_AREA:
      offset = page.leftMargin - anchorPageStart;
      alignmentWidth = page.width - page.leftMargin - page.rightMargin;
      break;
    case R.PRINT_AREA:
      offset = frameLeft;
      alignmentWidth = frameWidth - frameLeft - frameRight;
      break;
  }
  const spacing = format.GetLRSpace();
  if (orientation === H.NONE)
    offset +=
      toggle || (!item.IsPosToggle() && environment.rightToLeft)
        ? alignmentWidth - width - item.GetPos()
        : item.GetPos();
  else if (orientation === H.CENTER)
    offset += Math.trunc(alignmentWidth / 2) - Math.trunc(width / 2);
  else if (orientation === H.RIGHT) offset += alignmentWidth - width - spacing.ResolveRight();
  else offset += spacing.ResolveLeft();
  return { left: atPage ? Math.max(0, offset) : offset, orientation };
}

/** Printable reference geometry for vertical placement relative to an actual paragraph. */
export interface SwFlyVertEnvironment {
  readonly page: WriterPageDescriptorValue;
  readonly body: WriterPageDescriptorValue;
  readonly anchorTop: number;
  readonly anchorHeight: number;
  readonly anchorFixedSize?: boolean;
}

/** Identifies no-wrap paragraph floats positioned below their anchor's printable height. @param format - Original fly attributes. @returns Whether the object follows the paragraph. */
export function IsFlyBelowAnchor(format: SwFlyFrameFormat): boolean {
  const anchor = format.GetAnchor();
  const vertical = format.GetVertOrient();
  const relation = vertical.GetRelationOrient();
  return (
    anchor.GetAnchorId() !== RndStdIds.FLY_AT_FLY &&
    !(anchor.GetAnchorId() === RndStdIds.FLY_AT_PAGE && anchor.GetPageNum() > 0) &&
    vertical.GetVertOrient() === V.BOTTOM &&
    (relation === R.FRAME || relation === R.PRINT_AREA) &&
    format.GetSurround().GetSurround() === WrapTextMode.NONE
  );
}

/** Resolves the native vertical relation and alignment in the paragraph coordinate system. @param format - Actual fly format. @param height - Graphic height in twips. @param environment - Native page and paragraph bounds. @returns Relative top in twips. */
export function CalcRelPosY(
  format: SwFlyFrameFormat,
  height: number,
  environment: SwFlyVertEnvironment,
): number {
  const item = format.GetVertOrient();
  const relation = item.GetRelationOrient();
  const { page, body, anchorTop, anchorHeight } = environment;
  const anchor = format.GetAnchor();
  const atPage = anchor.GetAnchorId() === RndStdIds.FLY_AT_PAGE && anchor.GetPageNum() > 0;
  let start = anchorTop;
  let length = anchorHeight;
  switch (atPage && relation === R.PRINT_AREA ? R.PAGE_PRINT_AREA : relation) {
    case R.PAGE_FRAME:
    case R.PAGE_PRINT_AREA_TOP:
      start = 0;
      length = page.height;
      break;
    case R.PAGE_PRINT_AREA:
      start = body.topMargin;
      length = page.height - body.topMargin - body.bottomMargin;
      break;
    case R.PAGE_PRINT_AREA_BOTTOM:
      start = page.height - body.bottomMargin;
      length = body.bottomMargin;
      break;
    case R.TEXT_LINE:
      length = 0;
      break;
  }
  const offset = start - anchorTop;
  const spacing = format.GetULSpace();
  const upper = spacing.GetUpper();
  const lower = spacing.GetLower();
  const atLine = relation === R.TEXT_LINE;
  const atFly = format.GetAnchor().GetAnchorId() === RndStdIds.FLY_AT_FLY;
  const wrap = format.GetSurround().GetSurround();
  const stored = item.GetVertOrient();
  const orientation =
    atFly &&
    (stored === V.CENTER || stored === V.BOTTOM) &&
    wrap !== WrapTextMode.THROUGH &&
    !environment.anchorFixedSize
      ? V.TOP
      : stored;
  switch (orientation) {
    case V.CENTER:
      if (relation === R.PAGE_PRINT_AREA_TOP)
        return (
          Math.trunc(offset / 2) +
          Math.trunc((offset + body.topMargin) / 2) -
          Math.trunc(height / 2)
        );
      return offset + Math.trunc(length / 2) - Math.trunc(height / 2);
    case V.CHAR_CENTER:
    case V.LINE_CENTER:
      return offset + Math.trunc(length / 2) - Math.trunc(height / 2);
    case V.BOTTOM:
      if (relation === R.PAGE_PRINT_AREA_TOP) return offset + body.topMargin - height - lower;
      if (atLine || IsFlyBelowAnchor(format)) return offset + length + upper;
      return offset + length - height - lower;
    case V.CHAR_BOTTOM:
    case V.LINE_BOTTOM:
      return offset + length + upper;
    case V.NONE:
      return offset + (atLine || relation === R.CHAR ? -item.GetPos() : item.GetPos());
    case V.TOP:
    case V.LINE_TOP:
      return offset + (atLine ? -height - lower : upper);
    default:
      return offset;
  }
}
