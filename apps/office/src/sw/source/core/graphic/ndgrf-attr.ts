/** @fileoverview Graphic-node attribute application through Writer's original history boundary. */
import { RES_GRFATR_MIRRORGRF } from "../../../inc/hintids";
import { SwFlyFrameFormat } from "../layout/atrfrm";
import { SwUndo, type SwUndoRedoContext } from "../undo/undobj";
import type { SwMirrorGrf } from "./grfatr";
import type { SwGrfNode } from "./ndgrf";

/** Retains the graphic content's direct item across a native undo action. */
class SwUndoGraphicMirror extends SwUndo {
  /** Captures a mirror attribute change, including an inherited original state. @param node - Native graphical content. @param previousItem - Direct item or inherited state. @param nextItem - Accepted native item. @returns Nothing. */
  public constructor(
    private readonly node: SwGrfNode,
    private readonly previousItem: SwMirrorGrf | undefined,
    private readonly nextItem: SwMirrorGrf,
  ) {
    super("Image Flip");
  }

  /** Restores the former direct mirror item or clears it to inherit. @param context - Native history context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    if (this.previousItem) this.node.SetAttr(this.previousItem);
    else this.node.ResetAttr(RES_GRFATR_MIRRORGRF);
    this.SelectGraphic(context);
  }

  /** Reapplies the accepted graphic mirror item. @param context - Native history context. @returns Nothing. */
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
  if (node.GetMirrorGrf().equals(mirror)) return false;
  const doc = node.GetDoc();
  const undo = doc.GetUndoManager();
  const before = node.GetpSwAttrSet()?.GetItemIfSet(RES_GRFATR_MIRRORGRF, false) as
    SwMirrorGrf | undefined;
  if (undo.DoesUndo())
    undo.AddUndoAction(new SwUndoGraphicMirror(node, before?.Clone(), mirror.Clone()));
  node.SetAttr(mirror);
  return true;
}
