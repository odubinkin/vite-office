/** @fileoverview Applies native Writer section-format deletion through the active shell. */
import type { SwSectionNode } from "../../core/docnode/ndsect";
import {
  FindVisibleOutsideSection,
  GetSectionFlags,
  MakeSectionLayoutItems,
  type SectionLayoutChanges,
} from "../../core/docnode/ndsect-update";
import { SwUndoDelSection, SwUndoUpdateSection } from "../../core/undo/unsect";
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

/** Represented authored fields of the native section data update. */
export interface SectionPropertyChanges {
  readonly name?: string;
  readonly hidden?: boolean;
  readonly condition?: string;
  readonly protected?: boolean;
  readonly layout?: SectionLayoutChanges;
}

/** Updates one connected section in native history. @param shell - Editing shell. @param region - Original section. @param changes - Authored properties in the request. @returns Whether a value changed. */
export function UpdateSection(
  shell: SectionEditShell,
  region: SwSectionNode,
  changes: SectionPropertyChanges,
): boolean {
  const doc = shell.GetDoc();
  const section = region.GetSection();
  if (
    shell.GetViewOptions().IsReadonly() ||
    doc.GetNodes().indexOfOrUndefined(region) === undefined ||
    (changes.protected !== undefined &&
      section.IsProtect() &&
      section.GetSectionData().password.length !== 0) ||
    changes.name === ""
  )
    return false;
  const previous = GetSectionFlags(region);
  const name =
    changes.name !== undefined && changes.name !== previous.name
      ? doc.GetUniqueSectionName(changes.name)
      : previous.name;
  const condition = changes.condition ?? previous.condition;
  const requestedHidden = changes.hidden ?? previous.hidden;
  const visibilityChanged = changes.hidden !== undefined || changes.condition !== undefined;
  const hidden =
    requestedHidden && (!visibilityChanged || FindVisibleOutsideSection(region) !== undefined);
  const protectedFlag = changes.protected ?? previous.protected;
  const condHidden = !visibilityChanged
    ? previous.condHidden
    : !hidden ||
      !condition ||
      doc.getIDocumentFieldsAccess().CalculateSectionCondition(region.GetIndex(), condition);
  const items = changes.layout && MakeSectionLayoutItems(region, changes.layout);
  try {
    if (
      !items?.Count() &&
      name === previous.name &&
      condition === previous.condition &&
      condHidden === previous.condHidden &&
      hidden === previous.hidden &&
      protectedFlag === previous.protected
    )
      return false;
    return shell.ApplyAction(
      new SwUndoUpdateSection(
        region,
        { name, condition, hidden, condHidden, protected: protectedFlag },
        items,
      ),
    );
  } finally {
    items?.Dispose();
  }
}
