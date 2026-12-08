/** @fileoverview Modeless SVX contour child and the original editing-object boundary. */
import type { BitmapContourPoint } from "../../../vcl/source/bitmap/bitmap-contour";
import type { Graphic } from "../../../vcl/source/gdi/graph";

/** Compound path in the original bitmap's device coordinates. */
export type SvxContourPolygon = readonly (readonly BitmapContourPoint[])[];

/** Original graphic snapshot supplied by the active editor. */
export interface SvxContourTarget<Object> {
  readonly editingObject: Object;
  readonly graphic: Graphic;
  readonly polygons: SvxContourPolygon;
}

/** One contour drawing model, independently editable before Apply. */
export interface SvxContourDraft<Object> extends SvxContourTarget<Object> {
  readonly changed: boolean;
  readonly generation: number;
  readonly graphicChanges: number;
  readonly undoGraphic?: Graphic | undefined;
  readonly redoGraphic?: Graphic | undefined;
}

/** Retains one modeless child window per active document view. */
export class SvxContourDlgChildWindow<Object> {
  private open = false;
  private generation = 0;
  private draft: SvxContourDraft<Object> | undefined;

  /** Connects the modeless child to its view's bindings. @param changed - Broadcast host notification. @returns Child owner. */
  constructor(private readonly changed: () => void) {}

  /** Returns the retained window state. @returns Whether visible. */
  IsOpen(): boolean {
    return this.open;
  }

  /** Returns the current editing object's drawing model. @returns Original draft. */
  GetDraft(): SvxContourDraft<Object> | undefined {
    return this.draft;
  }

  /** Shows or hides the modeless child. @param target - Currently admitted graphic. @returns Whether the window toggled. */
  Toggle(target: SvxContourTarget<Object> | undefined): boolean {
    if (this.open) {
      this.Close();
      return true;
    }
    if (!target) return false;
    this.open = true;
    this.Update(target);
    this.changed();
    return true;
  }

  /** Adopts a new editing object while retaining local edits for the same object. @param target - Newly selected graphic. @returns Whether the original graphic changed. */
  Update(target: SvxContourTarget<Object>): boolean {
    if (!this.open || this.draft?.editingObject === target.editingObject) return false;
    this.draft = { ...target, changed: false, generation: ++this.generation, graphicChanges: 0 };
    return true;
  }

  /** Closes the child and releases its working graphic. @returns Nothing. */
  Close(): void {
    if (!this.open) return;
    this.open = false;
    this.draft = undefined;
    this.changed();
  }

  /** Updates the child drawing model before dispatching Apply. @param draft - Current draft witness. @param polygons - Replacement path. @param changed - Whether the drawing model is marked changed. @returns Whether updated. */
  SetPolyPolygon(
    draft: SvxContourDraft<Object>,
    polygons: SvxContourPolygon,
    changed = true,
  ): boolean {
    if (this.draft !== draft) return false;
    this.draft = { ...draft, changed, polygons };
    this.changed();
    return true;
  }

  /** Records the graphic before a pipette mask operation. @param draft - Current draft witness. @param graphic - Newly masked bitmap. @returns Whether updated. */
  SetGraphic(draft: SvxContourDraft<Object>, graphic: Graphic): boolean {
    if (this.draft !== draft) return false;
    this.draft = {
      ...draft,
      changed: true,
      graphicChanges: draft.graphicChanges + 1,
      graphic,
      undoGraphic: draft.graphic,
      redoGraphic: undefined,
    };
    this.changed();
    return true;
  }

  /** Switches the single-level bitmap undo/redo buffers. @param draft - Current draft witness. @param redo - Whether to restore the following graphic. @returns Whether changed. */
  RestoreGraphic(draft: SvxContourDraft<Object>, redo: boolean): boolean {
    const graphic = redo ? draft.redoGraphic : draft.undoGraphic;
    if (!graphic || this.draft !== draft) return false;
    this.draft = {
      ...draft,
      graphic,
      changed: true,
      graphicChanges: redo ? draft.graphicChanges + 1 : Math.max(0, draft.graphicChanges - 1),
      undoGraphic: redo ? draft.graphic : undefined,
      redoGraphic: redo ? undefined : draft.graphic,
    };
    this.changed();
    return true;
  }

  /** Clears the drawing-modified state when Writer has consumed the payload. @param draft - Applied draft. @returns Nothing. */
  Applied(draft: SvxContourDraft<Object>): void {
    if (this.draft !== draft) return;
    this.draft = { ...draft, changed: false };
    this.changed();
  }
}
