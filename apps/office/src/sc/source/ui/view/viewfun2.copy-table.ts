/** @fileoverview Same-document sheet copying for the original tab-view Duplicate Sheet command. */
import { MAXTABCOUNT } from "../../../inc/address";
import { CopyTab } from "../../core/data/documen2.copy-tab";
import {
  CopyScenarioTabSettings,
  DeleteTabsWithReferences,
} from "../../core/data/documen2.scenario";
import { ScUndoCopyTab, type ScCopiedTab } from "../undo/undotab.copy";
import type { ScViewFunc } from "./viewfunc";

/** Tests the original document, change-tracking and sheet-count admission. @param view - Active native view. @returns Whether sheet duplication is available. */
export function CanDuplicateTable(view: ScViewFunc): boolean {
  const doc = view.GetViewData().GetDocument();
  return !doc.IsDocProtected() && !doc.GetChangeTrack() && doc.GetTableCount() < MAXTABCOUNT;
}

/** Copies selected sheets in source order after the active sheet and records one original Copy Sheet action. @param this - Native Calc view. @returns Whether worksheets were copied. */
export function DuplicateTable(this: ScViewFunc): boolean {
  if (!CanDuplicateTable(this)) return false;
  const data = this.GetViewData();
  const doc = data.GetDocument();
  const marks = data.GetMarkData();
  const destination = data.GetTabNumber() + 1;
  const sources: number[] = [];
  for (let tab = 0; tab < doc.GetTableCount(); tab++) {
    if (!marks.GetTableSelect(tab)) continue;
    sources.push(tab);
    while (doc.FetchTable(tab + 1)?.IsScenario() && !doc.IsVisible(tab + 1)) sources.push(++tab);
  }
  if (!sources.length) sources.push(data.GetTabNumber());
  if (doc.GetTableCount() + sources.length > MAXTABCOUNT) return false;
  const steps: ScCopiedTab[] = [];
  try {
    for (const original of sources) {
      const source = original < destination ? original : original + steps.length;
      const target = destination + steps.length;
      if (!CopyTab(doc, source, target)) return false;
      // The initial copy reads scenario settings at the pre-insertion index.
      CopyScenarioTabSettings(doc, source, target);
      steps.push({ source, target });
    }
  } finally {
    if (steps.length !== sources.length && steps.length)
      DeleteTabsWithReferences(
        doc,
        steps.map(
          /** Gets the inserted index to roll back. @param step - Completed copy. @returns Target tab. */
          (step) => step.target,
        ),
      );
  }
  for (const { source, target } of steps) data.CopyTab(source, target);
  this.SetTabNo(destination, true);
  const shell = this["shell"];
  const history = shell.GetUndoManager();
  if (history.GetMaxUndoActionCount() > 0) history.AddUndoAction(new ScUndoCopyTab(steps));
  shell.SetDocumentModified();
  return true;
}
