/** @fileoverview Keeps the original text position and field copies for Writer field update history. */
import { GetTextFieldAtPos, type SwTextFieldValue } from "../../../inc/txtfld";
import { SwUndo, type SwUndoRedoContext } from "./undobj";

/** Native field update history without replacement of the owning text hint. */
export class SwUndoFieldFromDoc extends SwUndo {
  private readonly oldField: SwTextFieldValue;
  private readonly newField: SwTextFieldValue;

  /** Saves the native field position and its previous and replacement values. @param nodeIndex - Model node index. @param offset - Field's position in its node. @param before - Old field. @param after - Source of the update. @returns Nothing. */
  public constructor(
    private readonly nodeIndex: number,
    private readonly offset: number,
    before: SwTextFieldValue,
    after: SwTextFieldValue,
  ) {
    super("Field");
    this.oldField = before.Copy();
    this.newField = after.Copy();
  }

  /** Reapplies the saved previous field through the document field manager. @param context - Writer history context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    this.ApplyField(context, this.oldField);
  }

  /** Reapplies the saved source field through the document field manager. @param context - Writer history context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    this.ApplyField(context, this.newField);
  }

  /** Restores the value of the actual marker at the saved position. @param context - Writer history context. @param field - Saved field value. @returns Nothing. */
  private ApplyField(context: SwUndoRedoContext, field: SwTextFieldValue): void {
    const document = context.GetDoc();
    const node = document.GetNodes().at(this.nodeIndex)?.GetTextNode();
    const hint = node && GetTextFieldAtPos(node, this.offset);
    if (hint)
      document
        .getIDocumentFieldsAccess()
        .UpdateField(hint, field, document.getIDocumentLayoutAccess().GetCurrentLayout());
  }

  /** Releases both copies retained by history. @returns Nothing. */
  public override Dispose(): void {
    this.oldField.Dispose();
    this.newField.Dispose();
    super.Dispose();
  }
}
