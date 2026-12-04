/** @fileoverview Applies native Writer section-format deletion through the active shell. */
import type { SwSectionNode } from "../../core/docnode/ndsect";
import { SwUndoDelSection } from "../../core/undo/unsect";
import type { SwWrtShell } from "./wrtsh1";

/** Shell ownership needed for named section removal. */
type SectionEditShell = Pick<SwWrtShell, "GetDoc" | "GetViewOptions" | "ApplyAction">;

/** Removes the connected section formats in one undo transaction, retaining their text and tables. @param shell - Active Writer shell. @param sections - Native section owners selected for removal. @param group - Optional group label for a multi-section request. @returns Whether any section was removed. */
export function DeleteSectionFormats(
  shell: SectionEditShell,
  sections: readonly SwSectionNode[],
  group?: string,
): boolean {
  if (sections.length === 0 || shell.GetViewOptions().IsReadonly()) return false;
  const doc = shell.GetDoc();
  const undo = doc.GetUndoManager();
  return doc.RunModelTransaction(
    /** Applies the native per-section undo action against the current node indices. @returns Whether connected content changed. */
    () => {
      if (group) undo.StartUndo(group);
      let changed = false;
      try {
        for (const section of sections) {
          if (
            section.GetNodes() !== doc.GetNodes() ||
            doc.GetNodes().indexOfOrUndefined(section) === undefined
          )
            continue;
          shell.ApplyAction(new SwUndoDelSection(section));
          changed = true;
        }
        return changed;
      } finally {
        if (group) undo.EndUndo();
      }
    },
  );
}

/** Implements the native DeleteSections prefix filter over connected section formats. @param shell - Active Writer text shell owner. @param prefix - Original optional SectionNamePrefix argument. @returns Whether any matching section was removed. */
export function DeleteSections(shell: SectionEditShell, prefix: string): boolean {
  const sections: SwSectionNode[] = [];
  for (const node of shell.GetDoc().GetNodes().entries()) {
    const section = node.GetSectionNode();
    if (section?.GetSection().GetFormat().GetName().startsWith(prefix)) sections.push(section);
  }
  return DeleteSectionFormats(shell, sections, "Delete Sections");
}
