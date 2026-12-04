/** @fileoverview Executes native Navigator mutations for named sections and reference marks. */
import { FindVisibleOutsideSection, GetSectionFlags } from "../../core/docnode/ndsect-update";
import type { SwSectionNode } from "../../core/docnode/ndsect";
import { SwUndoResetRefMark } from "../../core/undo/unattr.refmark";
import { SwUndoUpdateSection } from "../../core/undo/unsect";
import type { SwWrtShell } from "../wrtsh/wrtsh1";
import type { SwNavigatorTarget } from "./content-members";

/** The two check items bound to native section properties. */
export type SectionFlag = "hidden" | "protected";

/** Applies an admitted section check item and records its native undo action. @param shell - Active editing shell. @param region - Original named section. @param flag - Native check item. @returns Whether its property changed. */
export function ToggleSectionFlag(
  shell: SwWrtShell,
  region: SwSectionNode,
  flag: SectionFlag,
): boolean {
  if (shell.GetViewOptions().IsReadonly()) return false;
  const section = region.GetSection();
  const data = section.GetSectionData();
  const previous = GetSectionFlags(region);
  if (flag === "protected") {
    if (section.IsProtect() && data.password.length) return false;
    return shell.ApplyAction(
      new SwUndoUpdateSection(region, {
        ...previous,
        protected: !section.IsProtect(),
      }),
    );
  }
  const hidden = !(data.hidden && data.condHidden);
  const outside = hidden ? FindVisibleOutsideSection(region) : undefined;
  if (hidden && !outside) return false;
  const condHidden =
    !hidden ||
    !data.condition ||
    shell
      .GetDoc()
      .getIDocumentFieldsAccess()
      .CalculateSectionCondition(region.GetIndex(), data.condition);
  if (data.hidden === hidden && data.condHidden === condHidden) return false;
  return shell.ApplyAction(new SwUndoUpdateSection(region, { ...previous, hidden, condHidden }));
}

/** Removes attached reference marks with their original reset history in one operation. @param shell - Active editing shell. @param targets - Native reference row snapshot. @param all - Whether the whole category is being deleted. @returns Whether any reference was removed. */
export function DeleteReferences(
  shell: SwWrtShell,
  targets: readonly SwNavigatorTarget[],
  all: boolean,
): boolean {
  if (shell.GetViewOptions().IsReadonly() || targets.length === 0) return false;
  const doc = shell.GetDoc();
  const undo = doc.GetUndoManager();
  return shell.RunNotificationTransaction(
    /** Keeps changes to reference text, fields and history in one transaction. @returns Whether a mark was deleted. */
    () =>
      doc.RunModelTransaction(
        /** Resolves current hints after each earlier point deletion has adjusted their offsets. @returns Whether a mark was deleted. */
        () => {
          if (all) undo.StartUndo("Delete References");
          try {
            let changed = false;
            for (const target of targets) {
              const hint = doc.GetRefMark(target.title)?.GetTextRefMark();
              const node = hint?.GetTextNode();
              if (!hint || !node) continue;
              const caret = shell.CreateCollapsedCursorState(node, hint.GetStart());
              try {
                const action = new SwUndoResetRefMark(hint, caret);
                if (all) {
                  shell.ApplyAction(
                    action,
                    false,
                    /** Removes a category member without a navigation step. @param context - Existing Writer history context. @returns Nothing. */
                    (context) => action.Apply(context, false),
                  );
                } else {
                  shell.ApplyAction(action);
                }
                changed = true;
              } finally {
                caret.pendingCharacterItems.Dispose();
              }
            }
            if (all && changed) doc.getIDocumentFieldsAccess().UpdateRefFields();
            return changed;
          } finally {
            if (all) undo.EndUndo();
          }
        },
      ),
  );
}
