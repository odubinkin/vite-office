/** @fileoverview Default graphic sizing from SwWrtShell::InsertGraphic. */
import { SvxBoxItemLine } from "../../../../editeng/source/items/frmitems";
import { Length, toTwips } from "../../../../o3tl/inc/unit_conversion";
import { Size } from "../../../../tools/inc/gen";
import type { Graphic } from "../../../../vcl/source/gdi/graph";
import { SwPaM, SwPosition } from "../../core/crsr/pam";
import { isInProtectedTable } from "../../core/crsr/trvltbl";
import type { SwGrfNode } from "../../core/graphic/ndgrf";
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
  const dpi = shell.GetDoc().GetDocumentSettingManager().getImagePreferredDPI();
  const pixels = graphic.GetSizePixel();
  const preferred =
    dpi > 0
      ? new Size(
          Math.trunc(toTwips(pixels.Width() / dpi, Length.in)),
          Math.trunc(toTwips(pixels.Height() / dpi, Length.in)),
        )
      : graphic.GetPrefSize();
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

/** Resolves the selected graphic and the InsertGraphic slot's additional content-protection check. @param shell - Active editing shell. @param protectContents - Whether this slot checks content and parent protection. @returns Admitted original graphic node. */
export function GetGraphicReplacementTarget(
  shell: SwWrtShell,
  protectContents: boolean,
): SwGrfNode | undefined {
  const format = shell.GetSelectedFlyFrame();
  if (!format || shell.GetViewOptions().IsReadonly()) return undefined;
  if (protectContents) {
    if (format.GetProtect().IsContentProtected()) return undefined;
    const anchor = format.GetAnchor().GetAnchorNode();
    if (
      anchor &&
      (isInProtectedTable(anchor) || anchor.GetFlyFormat()?.GetProtect().IsContentProtected())
    )
      return undefined;
  }
  const start = format.GetContent().GetContentIdx()?.GetNode();
  return (
    start
      ?.GetNodes()
      .at(start.GetIndex() + 1)
      .GetGrfNode() ?? undefined
  );
}

/** Rereads the selected native graphic through the editing shell's action boundary. @param shell - Active editing shell. @param node - Captured graphic content. @param graphic - Replacement raster. @returns Whether reopened. */
export function ReReadGraphic(shell: SwWrtShell, node: SwGrfNode, graphic: Graphic): boolean {
  // The browser shell retains its text cursor when an object is selected.
  // Pass the selected graphic node as the effective SwEditShell::ReRead cursor.
  const position = new SwPosition(node);
  const range = new SwPaM(position);
  try {
    return shell.GetDoc().GetDocumentContentOperationsManager().ReRead(range, graphic);
  } finally {
    range.Dispose();
    position.Dispose();
  }
}
