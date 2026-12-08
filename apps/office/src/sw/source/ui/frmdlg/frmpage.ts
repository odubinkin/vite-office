/** @fileoverview Pooled exchange for the represented Writer Frame Position and Size and Options pages. */
import type { GraphicCropPageInput } from "../../../../cui/source/tabpages/grfpage";
import type { Graphic } from "../../../../vcl/source/gdi/graph";
import type { SwMirrorGrf } from "../../core/graphic/grfatr";
import { SvxPrintItem } from "../../../../editeng/inc/prntitem";
import { SdrTextVertAdjust, SdrTextVertAdjustItem } from "../../../../svx/inc/sdtaitm";
import type { SvxFrameDirection } from "../../../../editeng/inc/frmdir";
import type { SvxFrameDirectionItem } from "../../../../editeng/inc/frmdiritem";
import type { SvxProtectItem } from "../../../../editeng/source/items/frmitems";
import type { SfxItemSet } from "../../../../svl/inc/itemset";
import type { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { RelOrientation as R } from "../../../../offapi/com/sun/star/text/RelOrientation";
import { HoriOrientation as H } from "../../../../offapi/com/sun/star/text/HoriOrientation";
import { VertOrientation as V } from "../../../../offapi/com/sun/star/text/VertOrientation";
import { SwFormatFollowTextFlow } from "../../../inc/fmtfollowtextflow";
import { SwFormatFlySplit } from "../../../inc/formatflysplit";
import type { SwFormatFrameSize, SwFrameSize } from "../../../inc/fmtfsize";
import type { SwFormatHoriOrient, SwFormatVertOrient } from "../../../inc/fmtornt";
import {
  RES_FLY_SPLIT,
  RES_FOLLOW_TEXT_FLOW,
  RES_FRAMEDIR,
  RES_FRM_SIZE,
  RES_HORI_ORIENT,
  RES_PROTECT,
  RES_PRINT,
  RES_TEXT_VERT_ADJUST,
  RES_VERT_ORIENT,
} from "../../../inc/hintids";
import { GetFlySingleTable } from "../../core/layout/flycnt";
import type { SwFlyFrameFormat } from "../../core/layout/atrfrm";
import type { WriterPageDescriptorValue } from "../../core/layout/pagedesc";
import { CreateWrapPageInputFromSet, type SwWrapPageInput } from "./wrap";

/** Effective native format and layout context captured by the issuing shell. */
export interface SwFramePageInput {
  readonly graphic?: Readonly<{
    image: Graphic;
    mirror: SwMirrorGrf;
    rotation: number;
    crop: GraphicCropPageInput;
  }>;

  readonly attributes: SfxItemSet;
  readonly frameName: string;
  readonly wrap: SwWrapPageInput;
  readonly anchor: RndStdIds;
  readonly canAnchorToFrame: boolean;
  readonly showFlySplit: boolean;
  readonly maxWidth: number;
  readonly maxHeight: number;
  readonly printWidth: number;
  readonly printHeight: number;
}

/** Editable represented controls from the native type and options pages. */
export interface SwFramePageValues {
  readonly anchor: RndStdIds;
  readonly frameName: string;
  readonly print: boolean;
  readonly contentAlignment: SdrTextVertAdjust;
  readonly width: number;
  readonly height: number;
  readonly widthType: SwFrameSize;
  readonly heightType: SwFrameSize;
  readonly widthPercent: number;
  readonly heightPercent: number;
  readonly widthPercentRelation: number;
  readonly heightPercentRelation: number;
  readonly horizontal: number;
  readonly vertical: number;
  readonly horizontalRelation: number;
  readonly verticalRelation: number;
  readonly horizontalPosition: number;
  readonly verticalPosition: number;
  readonly mirror: boolean;
  readonly flySplit: boolean;
  readonly followTextFlow: boolean;
  readonly protectContent: boolean;
  readonly protectPosition: boolean;
  readonly protectSize: boolean;
  readonly direction: SvxFrameDirection;
}

/** Copies the actual format while retaining its native defaults loader. @param format - Original selected fly. @param page - Original anchor page. @param canAnchorToFrame - Whether the layout admits a containing fly. @param graphic - Whether the Image dialog owns the fly. @param keepScale - Native image crop view preference. @returns Owned page input. */
export function CreateFramePageInput(
  format: SwFlyFrameFormat,
  page: WriterPageDescriptorValue,
  canAnchorToFrame: boolean,
  graphic = false,
  keepScale = true,
): SwFramePageInput {
  const start = graphic ? format.GetContent().GetContentIdx()?.GetNode() : undefined;
  const node = start
    ?.GetNodes()
    .at(start.GetIndex() + 1)
    .GetGrfNode();
  const inherent = node?.GetTwipSize();
  return {
    ...CreateFramePageInputFromSet(
      format.GetAttrSet(),
      format.GetAnchor().GetAnchorId(),
      page,
      canAnchorToFrame,
      format.GetDoc().GetDocumentSettingManager().get("HTML_MODE"),
      GetFlySingleTable(format) !== undefined,
      format.GetName(),
      graphic,
    ),
    ...(node && inherent
      ? {
          graphic: {
            image: node.GetGraphic(),
            mirror: node.GetMirrorGrf(),
            rotation: node.GetRotationGrf().GetValue(),
            crop: {
              crop: node.GetCropGrf().QueryValue(),
              original: [inherent.Width(), inherent.Height()],
              paper: [page.width, page.height],
              keepScale,
            },
          },
        }
      : {}),
  };
}

/** Builds the shared dialog input from frame items and anchor context. @param set - Effective native attributes. @param anchor - Dialog anchor selection. @param page - Original anchor page. @param canAnchorToFrame - Whether a containing fly exists. @param htmlMode - HTML document mode. @param showFlySplit - Whether the frame contains or will receive only one table. @param frameName - Current or proposed name. @param graphic - Whether to use Image Wrap behavior. @returns Owned page input. */
export function CreateFramePageInputFromSet(
  set: SfxItemSet,
  anchor: RndStdIds,
  page: WriterPageDescriptorValue,
  canAnchorToFrame: boolean,
  htmlMode: boolean,
  showFlySplit = false,
  frameName = "",
  graphic = false,
): SwFramePageInput {
  return {
    attributes: set.Clone(),
    frameName,
    wrap: CreateWrapPageInputFromSet(set, anchor, graphic, htmlMode, page),
    anchor,
    canAnchorToFrame,
    showFlySplit,
    maxWidth: page.width,
    maxHeight: page.height,
    printWidth: page.width - page.leftMargin - page.rightMargin,
    printHeight: page.height - page.topMargin - page.bottomMargin,
  };
}

/** Returns the source page relation entries in their declared order. @param horizontal - Whether the horizontal axis is edited. @param htmlMode - Whether the document uses the HTML map. @returns Original relation IDs. */
export function GetPageFrameRelations(horizontal: boolean, htmlMode: boolean): readonly number[] {
  if (htmlMode) return [R.PAGE_FRAME];
  return horizontal
    ? [R.PAGE_LEFT, R.PAGE_RIGHT, R.PAGE_FRAME, R.PAGE_PRINT_AREA]
    : [R.PAGE_FRAME, R.PAGE_PRINT_AREA];
}

/** Remaps the dialog controls to the upstream page-anchor reference boxes. @param input - Original frame context. @param values - Existing control state. @param anchor - Requested native anchor category. @returns Updated control values. */
export function ChangeFramePageAnchor(
  input: SwFramePageInput,
  values: SwFramePageValues,
  anchor: RndStdIds,
): SwFramePageValues {
  if (anchor !== RndStdIds.FLY_AT_PAGE) return { ...values, anchor };
  const htmlMode = input.wrap.htmlMode;
  /** Resolves compatibility names and falls back to the entire page. @param relation - Existing relation. @param horizontal - Whether page margins are allowed. @returns Native page reference. */
  function relationForPage(relation: number, horizontal: boolean): number {
    const mapped = relation === R.PRINT_AREA ? R.PAGE_PRINT_AREA : relation;
    return GetPageFrameRelations(horizontal, htmlMode).includes(mapped) ? mapped : R.PAGE_FRAME;
  }
  return {
    ...values,
    anchor,
    horizontal: htmlMode ? H.NONE : values.horizontal,
    vertical:
      htmlMode ||
      (values.vertical !== V.TOP && values.vertical !== V.BOTTOM && values.vertical !== V.CENTER)
        ? V.NONE
        : values.vertical,
    horizontalRelation: relationForPage(values.horizontalRelation, true),
    verticalRelation: relationForPage(values.verticalRelation, false),
  };
}

/** Loads the represented controls from effective native pooled attributes. @param input - Borrowed original values. @returns Frame controls. */
export function ResetFramePage(input: SwFramePageInput): SwFramePageValues {
  const set = input.attributes;
  const size = set.Get(RES_FRM_SIZE) as SwFormatFrameSize;
  const horizontal = set.Get(RES_HORI_ORIENT) as SwFormatHoriOrient;
  const vertical = set.Get(RES_VERT_ORIENT) as SwFormatVertOrient;
  const protection = set.Get(RES_PROTECT) as SvxProtectItem;
  const alignment = (set.Get(RES_TEXT_VERT_ADJUST) as SdrTextVertAdjustItem).GetValue();
  const values: SwFramePageValues = {
    frameName: input.frameName,
    print: (set.Get(RES_PRINT) as SvxPrintItem).GetValue(),
    contentAlignment: alignment === SdrTextVertAdjust.BLOCK ? SdrTextVertAdjust.CENTER : alignment,
    anchor: input.anchor,
    width: size.GetWidth(),
    height: size.GetHeight(),
    widthType: size.GetWidthSizeType(),
    heightType: size.GetHeightSizeType(),
    widthPercent: size.GetWidthPercent(),
    heightPercent: size.GetHeightPercent(),
    widthPercentRelation: size.GetWidthPercentRelation(),
    heightPercentRelation: size.GetHeightPercentRelation(),
    horizontal: horizontal.GetHoriOrient(),
    vertical: vertical.GetVertOrient(),
    horizontalRelation: horizontal.GetRelationOrient(),
    verticalRelation: vertical.GetRelationOrient(),
    horizontalPosition: horizontal.GetPos(),
    verticalPosition: vertical.GetPos(),
    mirror: horizontal.IsPosToggle(),
    flySplit: (set.Get(RES_FLY_SPLIT) as SwFormatFlySplit).GetValue(),
    followTextFlow: (set.Get(RES_FOLLOW_TEXT_FLOW) as SwFormatFollowTextFlow).GetValue(),
    protectContent: protection.IsContentProtected(),
    protectPosition: protection.IsPosProtected(),
    protectSize: protection.IsSizeProtected(),
    direction: (set.Get(RES_FRAMEDIR) as SvxFrameDirectionItem).GetValue(),
  };
  return ChangeFramePageAnchor(input, values, input.anchor);
}

/** Emits changed pooled attributes, retaining members represented by other pages or format callers. @param input - Original page values. @param values - Edited type and options fields. @param output - Shared tab dialog output. @returns Nothing. */
export function FillFramePageItemSet(
  input: SwFramePageInput,
  values: SwFramePageValues,
  output: SfxItemSet,
): void {
  const set = input.attributes;
  /** Transfers only different original items. @param item - Edited clone. @returns Nothing. */
  function put(item: SfxPoolItem): void {
    try {
      if (!set.Get(item.Which()).equals(item)) output.Put(item);
    } finally {
      item.Dispose();
    }
  }
  const size = (set.Get(RES_FRM_SIZE) as SwFormatFrameSize).Clone();
  size.SetWidth(values.width);
  size.SetHeight(values.height);
  size.SetWidthSizeType(values.widthType);
  size.SetHeightSizeType(values.heightType);
  size.SetWidthPercent(values.widthPercent);
  size.SetHeightPercent(values.heightPercent);
  size.SetWidthPercentRelation(values.widthPercentRelation);
  size.SetHeightPercentRelation(values.heightPercentRelation);
  put(size);
  const horizontal = (set.Get(RES_HORI_ORIENT) as SwFormatHoriOrient).Clone();
  const vertical = (set.Get(RES_VERT_ORIENT) as SwFormatVertOrient).Clone();
  const original = ResetFramePage(input);
  if (
    values.anchor !== original.anchor ||
    values.horizontal !== original.horizontal ||
    values.horizontalRelation !== original.horizontalRelation ||
    values.horizontalPosition !== original.horizontalPosition ||
    values.mirror !== original.mirror
  ) {
    horizontal.SetHoriOrient(values.horizontal);
    horizontal.SetRelationOrient(values.horizontalRelation);
    horizontal.SetPos(values.horizontalPosition);
    horizontal.SetPosToggle(values.mirror);
  }
  if (
    values.anchor !== original.anchor ||
    values.vertical !== original.vertical ||
    values.verticalRelation !== original.verticalRelation ||
    values.verticalPosition !== original.verticalPosition
  ) {
    vertical.SetVertOrient(values.vertical);
    vertical.SetRelationOrient(values.verticalRelation);
    vertical.SetPos(values.verticalPosition);
  }
  put(horizontal);
  put(vertical);
  if (!input.wrap.htmlMode) put(new SvxPrintItem(RES_PRINT, values.print));
  if (values.contentAlignment !== original.contentAlignment)
    put(new SdrTextVertAdjustItem(values.contentAlignment, RES_TEXT_VERT_ADJUST));
  if (input.showFlySplit) put(new SwFormatFlySplit(values.flySplit));
  if (!input.wrap.htmlMode && values.followTextFlow !== original.followTextFlow)
    put(new SwFormatFollowTextFlow(values.followTextFlow));
  const protection = (set.Get(RES_PROTECT) as SvxProtectItem).Clone();
  protection.SetContentProtect(values.protectContent);
  protection.SetPosProtect(values.protectPosition);
  protection.SetSizeProtect(values.protectSize);
  put(protection);
  const direction = (set.Get(RES_FRAMEDIR) as SvxFrameDirectionItem).Clone();
  direction.SetValue(values.direction);
  put(direction);
}
