/** @fileoverview Graphic-node attribute application through Writer's original history boundary. */
import type { SfxPoolItem } from "../../../../svl/inc/poolitem";
import type { Degree10 } from "../../../../tools/inc/degree";
import { SwFlyFrameFormat } from "../layout/atrfrm";
import { SwUndo, type SwUndoRedoContext } from "../undo/undobj";
import { SwRotationGrf, type SwCropGrf, type SwMirrorGrf } from "./grfatr";
import type { SwGrfNode } from "./ndgrf";

/** Retains the graphic content's direct item across a native undo action. */
class SwUndoGraphicAttr extends SwUndo {
  /** Captures a graphic attribute change, including an inherited original state. @param node - Native graphical content. @param previousItem - Direct item or inherited state. @param nextItem - Accepted native item. @param comment - Native history description. @returns Nothing. */
  public constructor(
    private readonly node: SwGrfNode,
    private readonly previousItem: SfxPoolItem | undefined,
    private readonly nextItem: SfxPoolItem,
    comment: string,
  ) {
    super(comment);
  }

  /** Restores the former direct graphic item or clears it to inherit. @param context - Native history context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    if (this.previousItem) this.node.SetAttr(this.previousItem);
    else this.node.ResetAttr(this.nextItem.Which());
    this.SelectGraphic(context);
  }

  /** Reapplies the accepted graphic item. @param context - Native history context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    this.node.SetAttr(this.nextItem);
    this.SelectGraphic(context);
  }

  /** Restores the selection of the original graphic fly. @param context - Native history context. @returns Nothing. */
  private SelectGraphic(context: SwUndoRedoContext): void {
    const format = this.node.GetFlyFormat();
    if (format instanceof SwFlyFrameFormat) context.RestoreFlySelection?.(format);
  }

  /** Releases owned history items. @returns Nothing. */
  public override Dispose(): void {
    this.previousItem?.Dispose();
    this.nextItem.Dispose();
    super.Dispose();
  }
}

/** Applies the actual Writer graphic attribute and records history only for a visible delta. @param node - Native image node. @param mirror - Accepted native mirror item. @returns Whether changed. */
export function ApplyGraphicMirror(node: SwGrfNode, mirror: SwMirrorGrf): boolean {
  return ApplyGraphicAttr(node, mirror, "Image Flip");
}

/** Applies the graphic crop and retains it in native undo. @param node - Graphic node. @param crop - Accepted crop. @returns Whether changed. */
export function ApplyGraphicCrop(node: SwGrfNode, crop: SwCropGrf): boolean {
  return ApplyGraphicAttr(node, crop, "Image Crop");
}

/** Applies the original frame manager rotation update without changing authored frame dimensions. @param node - Graphic node. @param angle - Requested tenths of a degree. @returns Whether changed. */
export function SetGraphicRotation(node: SwGrfNode, angle: Degree10): boolean {
  const old = node.GetRotationGrf();
  if (old.GetValue() === angle) return false;
  const item = new SwRotationGrf(angle, old.GetUnrotatedSize());
  try {
    return ApplyGraphicAttr(node, item, "Image Rotation");
  } finally {
    item.Dispose();
  }
}

/** Applies the original graphic attribute through its document history owner. @param node - Graphic node. @param item - Accepted item. @param comment - History description. @returns Whether changed. */
function ApplyGraphicAttr(
  node: SwGrfNode,
  item: SwMirrorGrf | SwRotationGrf | SwCropGrf,
  comment: string,
): boolean {
  const which = item.Which();
  if (node.GetAttr(which).equals(item)) return false;
  const undo = node.GetDoc().GetUndoManager();
  const before = node.GetpSwAttrSet()?.GetItemIfSet(which, false);
  if (undo.DoesUndo())
    undo.AddUndoAction(
      new SwUndoGraphicAttr(node, before?.Clone() ?? undefined, item.Clone(), comment),
    );
  node.SetAttr(item);
  return true;
}
