/** @fileoverview Flip state of the original Writer SwGrfExtPage. */
import { convert } from "../../../../o3tl/inc/unit_conversion";
import { MirrorGraph, SwMirrorGrf } from "../../core/graphic/grfatr";

/** Flip controls exposed by the native image page. */
export interface SwGraphicMirrorDraft {
  readonly horizontal: boolean;
  readonly vertical: boolean;
  readonly pages: "all" | "left" | "right";
}

/** Maps the item onto checkboxes and the original page side choices. @param mirror - Original graphic item. @returns Initial controls. */
export function ResetGraphicMirror(mirror: SwMirrorGrf): SwGraphicMirrorDraft {
  const odd = mirror.IsHorizontal(true);
  return {
    horizontal: odd || mirror.IsGrfToggle(),
    vertical: mirror.IsVertical(),
    pages: mirror.IsGrfToggle() ? (odd ? "right" : "left") : "all",
  };
}

/** Stores the changed mirror controls with the original even-page toggle encoding. @param draft - Dialog checkbox and radio state. @returns Accepted item. */
export function FillGraphicMirror(draft: SwGraphicMirrorDraft): SwMirrorGrf {
  return new SwMirrorGrf(
    (draft.horizontal && draft.pages !== "left" ? MirrorGraph.Vertical : 0) |
      (draft.vertical ? MirrorGraph.Horizontal : 0),
    draft.pages !== "all",
  );
}

/** Converts the dial's hundredths of a degree to the native graphic item unit. @param angle - Native dial angle. @returns Rounded tenths of a degree. */
export function FillGraphicRotation(angle: number): number {
  return Number(convert(BigInt(angle % 36000), 1n, 10n));
}
