/** @fileoverview Native SwUndoResetAttr history for a removed Writer reference mark. */
import { DeleteFormatRefMark } from "../doc/doc.refmarks";
import { DestroyTextNodeAttribute } from "../txtnode/thints-insert";
import type { SwTextRefMark } from "../txtnode/atrref";
import { SwUndo, type SwUndoCursorState, type SwUndoRedoContext } from "./undobj";

/** Retains one attached mark's point or range and restores reference fields after replay. */
export class SwUndoResetRefMark extends SwUndo {
  private readonly name: string;
  private readonly nodeIndex: number;
  private readonly saved: SwTextRefMark;

  /** Captures native reference history before removing its attribute. @param hint - Original connected mark. @param cursor - Caret at the native reference position. @returns Reversible removal. */
  public constructor(hint: SwTextRefMark, cursor: SwUndoCursorState) {
    super("Reset Attributes", cursor, cursor);
    this.name = hint.GetAttr().GetRefName();
    this.nodeIndex = cursor.point.node.GetIndex();
    this.saved = hint.clone();
  }

  /** Releases the detached mark snapshot and cursor states. @returns Nothing. */
  public override Dispose(): void {
    DestroyTextNodeAttribute(this.saved);
    super.Dispose();
  }

  /** Restores the mark and its dummy character when it had a point anchor. @param context - Active Writer document. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const doc = context.GetDoc();
    const paragraph = doc.GetNodes().at(this.nodeIndex).GetTextNode();
    if (!paragraph?.InsertHint(this.saved.clone()))
      throw new Error("Writer could not restore the reference mark.");
    doc.getIDocumentFieldsAccess().UpdateRefFields();
  }

  /** Replays native deletion by the name retained in reference history. @param context - Active Writer document. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    this.Apply(context);
  }

  /** Removes the original native mark without setting the undo caret. @param context - Active Writer document. @param updateFields - Whether to refresh references now or defer to a group. @returns Nothing. */
  public Apply(context: SwUndoRedoContext, updateFields = true): void {
    const doc = context.GetDoc();
    const mark = doc.GetRefMark(this.name);
    if (!mark || !DeleteFormatRefMark(mark))
      throw new Error("Writer could not delete the reference mark.");
    if (updateFields) doc.getIDocumentFieldsAccess().UpdateRefFields();
  }
}
