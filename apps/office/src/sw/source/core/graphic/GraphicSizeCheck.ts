/** @fileoverview Writer's original graphic resolution checks over document graphic nodes. */
import { convert, Length } from "../../../../o3tl/inc/unit_conversion";
import type { SwDoc } from "../doc/doc";
import { SwFlyFrameFormat } from "../layout/atrfrm";

/** Source graphic resolution finding with its native navigable target. */
export interface GraphicSizeViolation {
  readonly format: SwFlyFrameFormat;
  readonly dpiX: number;
  readonly dpiY: number;
  readonly low: boolean;
}

/** Walks original document graphic nodes in order and applies the native DPI tolerances. @param document - Original Writer model. @returns Graphic violations. */
export function CheckGraphicSize(document: SwDoc): GraphicSizeViolation[] {
  const dpi = document.GetDocumentSettingManager().getImagePreferredDPI();
  if (dpi === 0) return [];
  const lowLimit = Math.trunc((100 / 110) * dpi);
  const highLimit = Math.trunc((100 / 50) * dpi);
  const result: GraphicSizeViolation[] = [];
  for (const node of document.GetNodes().entries()) {
    const graphic = node.GetGrfNode();
    if (!graphic) continue;
    const format = graphic.GetFlyFormat();
    if (!(format instanceof SwFlyFrameFormat)) continue;
    const pixels = graphic.GetGraphic().GetSizePixel();
    const frame = format.GetFrameSize();
    if (pixels.IsEmpty() || frame.GetWidth() <= 0 || frame.GetHeight() <= 0) continue;
    const dpiX = Math.trunc(pixels.Width() / convert(frame.GetWidth(), Length.twip, Length.in));
    const dpiY = Math.trunc(pixels.Height() / convert(frame.GetHeight(), Length.twip, Length.in));
    const low = dpiX < lowLimit || dpiY < lowLimit;
    if (low || dpiX > highLimit || dpiY > highLimit) result.push({ format, dpiX, dpiY, low });
  }
  return result;
}
