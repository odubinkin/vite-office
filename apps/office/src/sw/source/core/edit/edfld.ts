/** @fileoverview Writer field update action from native sw/source/core/edit/edfld.cxx. */
import { SwDocInfoField, SwDocInfoSubType } from "../fields/docufld";
import type { SwCursorShell } from "../crsr/trvltbl";

/** Updates the current single native field without replacing its text marker or selection. @param shell - Original editing cursor shell. @returns Whether a field was updated. */
export function UpdateOneField(shell: SwCursorShell): boolean {
  const hint = shell.GetTextFieldAtCursor();
  if (!hint) return false;
  const document = shell.GetDoc();
  return document.RunModelTransaction(
    /** Retains native ordering of a manual refresh and document modification. @returns Whether the attached field was updated. */ () => {
      const field = hint.GetAttr().GetField();
      if (field instanceof SwDocInfoField)
        field.SetSubType(field.GetSubType() & ~SwDocInfoSubType.SubSoftFixed);
      const changed = document
        .getIDocumentFieldsAccess()
        .UpdateField(hint, field, shell.GetLayout());
      if (changed) document.GetDocumentStateManager().SetModified();
      return changed;
    },
  );
}
