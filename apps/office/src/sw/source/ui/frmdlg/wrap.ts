/** @fileoverview Implements the Writer Wrap tab's native input, control state and item-set exchange. */
import { SvxIndentValue, SvxLRSpaceItem } from "../../../../editeng/inc/lrspitem";
import { SvxULSpaceItem } from "../../../../editeng/inc/ulspitem";
import type { SvxOpaqueItem } from "../../../../editeng/inc/opaqitem";
import { HoriOrientation as H } from "../../../../offapi/com/sun/star/text/HoriOrientation";
import { RelOrientation as R } from "../../../../offapi/com/sun/star/text/RelOrientation";
import { WrapTextMode as W } from "../../../../offapi/com/sun/star/text/WrapTextMode";
import { SfxItemSet } from "../../../../svl/inc/itemset";
import type { SfxPoolItem } from "../../../../svl/inc/poolitem";
import { RndStdIds as A } from "../../../../svx/inc/swframetypes";
import type { SwFormatFollowTextFlow } from "../../../inc/fmtfollowtextflow";
import type { SwFormatFrameSize } from "../../../inc/fmtfsize";
import type { SwFormatHoriOrient, SwFormatVertOrient } from "../../../inc/fmtornt";
import type { SwFormatSurround } from "../../../inc/fmtsrnd";
import type { SwFormatWrapInfluenceOnObjPos } from "../../../inc/fmtwrapinfluenceonobjpos";
import {
  RES_FOLLOW_TEXT_FLOW,
  RES_FRM_SIZE,
  RES_HORI_ORIENT,
  RES_VERT_ORIENT,
  RES_LR_SPACE,
  RES_OPAQUE,
  RES_SURROUND,
  RES_UL_SPACE,
  RES_WRAP_INFLUENCE_ON_OBJPOS,
} from "../../../inc/hintids";
import type { SwFlyFrameFormat } from "../../core/layout/atrfrm";
import { CalcFlyRelativeSize } from "../../core/layout/fly";
import type { WriterPageDescriptorValue } from "../../core/layout/pagedesc";

/** Native wrap exchange and selected-anchor facts supplied by the editing shell. */
export interface SwWrapPageInput {
  readonly attributes: SfxItemSet;
  readonly anchor: A;
  readonly horizontal: number;
  readonly relation: number;
  readonly graphic: boolean;
  readonly htmlMode: boolean;
  readonly maxHorizontal: number;
  readonly maxVertical: number;
}

/** Spacing control identities from wrappage.ui. */
export type SwWrapSpacing = "left" | "right" | "top" | "bottom";

/** Live values of the native controls, distinct from the formatting items they edit. */
export interface SwWrapPageValues {
  readonly mode: W;
  readonly anchorOnly: boolean;
  readonly transparent: boolean;
  readonly contour: boolean;
  readonly outside: boolean;
  readonly overlap: boolean;
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly bottom: number;
}

const wrapItems = [
  RES_LR_SPACE,
  RES_UL_SPACE,
  RES_OPAQUE,
  RES_SURROUND,
  RES_WRAP_INFLUENCE_ON_OBJPOS,
] as const;
const ranges = wrapItems.map(
  /** Admits each native Wrap attribute. @param which - Native item key. @returns The fixed item range. */
  (which) => [which, which] as const,
);

/** Copies the effective Wrap items from the original selected object. @param format - Retained fly format. @param graphic - Whether the Picture dialog owns this selection. @param page - Resolved anchor page geometry. @returns Native page input. */
export function CreateWrapPageInput(
  format: SwFlyFrameFormat,
  graphic: boolean,
  page: WriterPageDescriptorValue,
): SwWrapPageInput {
  return CreateWrapPageInputFromSet(
    format.GetAttrSet(),
    format.GetAnchor().GetAnchorId(),
    graphic,
    format.GetDoc().GetDocumentSettingManager().get("HTML_MODE"),
    page,
  );
}

/** Builds Wrap input from effective native attributes, including a new frame's style. @param set - Effective attributes. @param anchor - Native anchor ID. @param graphic - Picture dialog mode. @param htmlMode - HTML document mode. @param page - Anchor page geometry. @returns Owned Wrap input. */
export function CreateWrapPageInputFromSet(
  set: SfxItemSet,
  anchor: A,
  graphic: boolean,
  htmlMode: boolean,
  page: WriterPageDescriptorValue,
): SwWrapPageInput {
  const attributes = new SfxItemSet(set.GetPool(), ranges);
  for (const which of wrapItems) attributes.Put(set.Get(which));
  const horizontal = set.Get(RES_HORI_ORIENT) as SwFormatHoriOrient;
  const vertical = set.Get(RES_VERT_ORIENT) as SwFormatVertOrient;
  const follow = set.Get(RES_FOLLOW_TEXT_FLOW) as SwFormatFollowTextFlow;
  const pageWidth = page.width - page.leftMargin - page.rightMargin;
  const pageHeight = page.height - page.topMargin - page.bottomMargin;
  const size = CalcFlyRelativeSize(
    set.Get(RES_FRM_SIZE) as SwFormatFrameSize,
    { width: pageWidth, height: pageHeight },
    page,
  );
  const horizontalExtent = horizontal.GetRelationOrient() === R.PAGE_FRAME ? page.width : pageWidth;
  const verticalExtent =
    vertical.GetRelationOrient() === R.PAGE_PRINT_AREA || follow.GetValue()
      ? pageHeight
      : page.height;
  return {
    attributes,
    anchor,
    horizontal: horizontal.GetHoriOrient(),
    relation: horizontal.GetRelationOrient(),
    graphic,
    htmlMode,
    maxHorizontal: Math.min(65535, Math.max(0, horizontalExtent - size.width)),
    maxVertical: Math.min(65535, Math.max(0, verticalExtent - size.height)),
  };
}

/** Returns native radio choices admitted by ActivatePage. @param input - Current anchor and mode environment. @param mode - Candidate wrap mode. @returns Whether available. */
export function IsWrapModeEnabled(input: SwWrapPageInput, mode: W): boolean {
  const { anchor, horizontal, relation, htmlMode } = input;
  if (!htmlMode) return anchor !== A.FLY_AS_CHAR;
  const paragraph = anchor === A.FLY_AT_PARA;
  const character = anchor === A.FLY_AT_CHAR;
  switch (mode) {
    case W.NONE:
      return paragraph;
    case W.LEFT:
      return paragraph || (character && horizontal === H.RIGHT && relation === R.PRINT_AREA);
    case W.RIGHT:
      return paragraph || (character && horizontal === H.LEFT && relation === R.PRINT_AREA);
    case W.THROUGH:
      return (
        horizontal !== H.RIGHT &&
        (paragraph || anchor === A.FLY_AT_PAGE || (character && relation !== R.PRINT_AREA))
      );
    default:
      return false;
  }
}

/** Reads the first-paragraph checkbox admission from the native wrap and anchor state. @param input - Current anchor context. @param mode - Current wrap choice. @returns Whether active. */
export function IsAnchorOnlyEnabled(input: SwWrapPageInput, mode: W): boolean {
  return (
    mode !== W.NONE &&
    (input.anchor === A.FLY_AT_PARA || input.anchor === A.FLY_AT_CHAR) &&
    (!input.htmlMode || input.horizontal === H.LEFT || input.horizontal === H.RIGHT)
  );
}

/** Resolves whether the graphic contour checkbox may affect the output item. @param input - Current frame kind and anchor. @param mode - Current wrap choice. @returns Whether active. */
export function IsContourEnabled(input: SwWrapPageInput, mode: W): boolean {
  return input.anchor !== A.FLY_AS_CHAR && mode !== W.NONE && mode !== W.THROUGH;
}

/** Resets the page from original native model values. @param input - Borrowed Wrap page input. @returns Initial control values. */
export function ResetWrapPage(input: SwWrapPageInput): SwWrapPageValues {
  const set = input.attributes;
  const surround = set.Get(RES_SURROUND) as SwFormatSurround;
  const opaque = set.Get(RES_OPAQUE) as SvxOpaqueItem;
  const lr = set.Get(RES_LR_SPACE) as SvxLRSpaceItem;
  const ul = set.Get(RES_UL_SPACE) as SvxULSpaceItem;
  const overlap = set.Get(RES_WRAP_INFLUENCE_ON_OBJPOS) as SwFormatWrapInfluenceOnObjPos;
  const originalMode = surround.GetSurround();
  let mode = originalMode;
  if (input.htmlMode && !IsWrapModeEnabled(input, mode)) {
    const alternatives =
      mode === W.LEFT
        ? [W.RIGHT, W.THROUGH]
        : mode === W.RIGHT
          ? [W.LEFT, W.THROUGH]
          : mode === W.THROUGH
            ? [W.NONE]
            : mode === W.PARALLEL
              ? [W.THROUGH]
              : [W.THROUGH, W.LEFT, W.RIGHT];
    mode =
      alternatives.find(
        /** Preserves the Wrap tab's native fallback order. @param candidate - Possible replacement. @returns Whether admitted. */
        (candidate) => IsWrapModeEnabled(input, candidate),
      ) ?? mode;
  }
  return {
    mode,
    anchorOnly:
      (input.anchor === A.FLY_AT_PARA || input.anchor === A.FLY_AT_CHAR) &&
      originalMode !== W.NONE &&
      surround.IsAnchorOnly(),
    transparent: originalMode === W.THROUGH && !opaque.GetValue(),
    contour: surround.IsContour(),
    outside: surround.IsOutside(),
    overlap: overlap.GetAllowOverlap(),
    left: lr.ResolveLeft(),
    right: lr.ResolveRight(),
    top: ul.GetUpper(),
    bottom: ul.GetLower(),
  };
}

const oppositeSpacing = { left: "right", right: "left", top: "bottom", bottom: "top" } as const;

/** Moves the opposite spacing as in the native RangeModifyHdl. @param input - Original spacing bounds. @param draft - Current controls. @param side - Edited side. @param value - New twip measurement. @returns Updated spacing controls. */
export function ChangeWrapSpacing(
  input: SwWrapPageInput,
  draft: SwWrapPageValues,
  side: SwWrapSpacing,
  value: number,
): SwWrapPageValues {
  const max = side === "left" || side === "right" ? input.maxHorizontal : input.maxVertical;
  const spacing = Math.max(0, Math.min(max, value));
  const opposite = oppositeSpacing[side];
  return { ...draft, [side]: spacing, [opposite]: Math.min(draft[opposite], max - spacing) };
}

/** Builds changed original items, retaining unedited spacing axes and contour flags. @param input - Borrowed original items. @param draft - Accepted controls. @returns Owned native output item set. */
export function FillWrapItemSet(input: SwWrapPageInput, draft: SwWrapPageValues): SfxItemSet {
  const original = input.attributes;
  const initial = ResetWrapPage(input);
  const output = new SfxItemSet(original.GetPool(), ranges);

  /** Takes ownership of a complete changed formatting item. @param item - Temporary item. @returns Nothing. */
  function putChanged(item: SfxPoolItem): void {
    if (item.equals(original.Get(item.Which()))) item.Dispose();
    else output.Put(item, true);
  }

  const surround = (original.Get(RES_SURROUND) as SwFormatSurround).Clone();
  const opaque = (original.Get(RES_OPAQUE) as SvxOpaqueItem).Clone();
  const influence = (
    original.Get(RES_WRAP_INFLUENCE_ON_OBJPOS) as SwFormatWrapInfluenceOnObjPos
  ).Clone();
  const contour = draft.contour && IsContourEnabled(input, draft.mode);
  surround.SetSurround(draft.mode);
  surround.SetAnchorOnly(draft.anchorOnly);
  surround.SetContour(contour);
  if (contour) surround.SetOutside(draft.outside);
  opaque.SetValue(!(draft.mode === W.THROUGH && draft.transparent));
  influence.SetAllowOverlap(draft.overlap);
  putChanged(surround);
  putChanged(opaque);
  putChanged(influence);

  if (draft.left !== initial.left || draft.right !== initial.right) {
    const spacing = new SvxLRSpaceItem(RES_LR_SPACE);
    spacing.SetLeft(SvxIndentValue.twips(draft.left));
    spacing.SetRight(SvxIndentValue.twips(draft.right));
    putChanged(spacing);
  }
  if (draft.top !== initial.top || draft.bottom !== initial.bottom)
    putChanged(new SvxULSpaceItem(draft.top, draft.bottom, RES_UL_SPACE));
  return output;
}
