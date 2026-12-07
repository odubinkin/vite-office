/** @fileoverview Default graphic sizing from SwWrtShell::InsertGraphic. */
import { SvxBoxItemLine } from "../../../../editeng/source/items/frmitems";
import type { Graphic } from "../../../../vcl/source/gdi/graph";
import { MINFLY } from "../../../inc/swtypes";
import { GetGraphicDefaultSize } from "../../core/frmedt/fews";
import { getPageFrameShadowSpace, type SwFlyFrameFormat } from "../../core/layout/atrfrm";
import type { SwWrtShell } from "./wrtsh1";

/** Sizes the new frame using the natural image extent and native width-then-height fitting order. @param shell - Writer editing shell. @param format - Inserted native fly format. @param graphic - Raster with its original preferred size. @returns Nothing. */
export function SetGraphicDefaultSize(
  shell: SwWrtShell,
  format: SwFlyFrameFormat,
  graphic: Graphic,
): void {
  const bounds = GetGraphicDefaultSize(shell, format);
  const preferred = graphic.GetPrefSize();
  const box = format.GetBox();
  const shadow = getPageFrameShadowSpace(format);
  const naturalWidth =
    preferred.Width() +
    shadow.left +
    shadow.right +
    box.CalcLineSpace(SvxBoxItemLine.LEFT) +
    box.CalcLineSpace(SvxBoxItemLine.RIGHT);
  const naturalHeight =
    preferred.Height() +
    shadow.top +
    shadow.bottom +
    box.CalcLineSpace(SvxBoxItemLine.TOP) +
    box.CalcLineSpace(SvxBoxItemLine.BOTTOM);
  let width = naturalWidth;
  let height = naturalHeight;
  if (width > bounds.Width()) {
    width = bounds.Width();
    height = Number((BigInt(width) * BigInt(naturalHeight)) / BigInt(naturalWidth));
  }
  if (height > bounds.Height()) {
    height = bounds.Height();
    width = Number((BigInt(height) * BigInt(naturalWidth)) / BigInt(naturalHeight));
  }
  const size = format.GetFrameSize().Clone();
  try {
    size.SetWidth(Math.max(MINFLY, width));
    size.SetHeight(Math.max(MINFLY, height));
    format.SetFormatAttr(size);
  } finally {
    size.Dispose();
  }
}
