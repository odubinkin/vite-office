/** @fileoverview Native grouped Copy Sheet history with live source sheet replay. */
import { CopyTab } from "../../core/data/documen2.copy-tab";
import {
  CopyScenarioTabSettings,
  DeleteTabsWithReferences,
} from "../../core/data/documen2.scenario";
import type { ScDocShell } from "../docshell/docsh";
import type { ScViewFunc } from "../view/viewfunc";
import { ScSimpleUndo } from "./undobase";

/** Original source and destination sheet indices at the time of copying. */
export interface ScCopiedTab {
  readonly source: number;
  readonly target: number;
}

/** Replays the original source sheets in their stable copy order. */
export class ScUndoCopyTab extends ScSimpleUndo {
  /** Records the group of inserted sheets. @param tabs - Native copy steps. @returns History action. */
  constructor(private readonly tabs: readonly ScCopiedTab[]) {
    super();
  }

  /** Removes the copied sheets in reverse, keeping surviving references current. @param shell - Active document. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    DeleteTabsWithReferences(
      shell.GetDocument(),
      this.tabs.map(
        /** Gets the inserted tab from its original copy step. @param tab - Recorded step. @returns Removed tab. */
        (tab) => tab.target,
      ),
    );
  }

  /** Copies the original worksheets again using the same native operation. @param shell - Active document. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    for (const { source, target } of this.tabs) {
      if (CopyTab(doc, source, target))
        CopyScenarioTabSettings(doc, source + Number(target <= source), target);
    }
  }

  /** Updates view positions and restores the first original sheet as upstream does on history navigation. @param view - Active Calc view. @param redo - Whether replaying the original copy steps. @returns Nothing. */
  RestoreView(view: ScViewFunc, redo: boolean): void {
    const data = view.GetViewData();
    if (redo) for (const { source, target } of this.tabs) data.MoveTab(source, target);
    else
      for (let i = this.tabs.length - 1; i >= 0; i--)
        data.UpdateScenarioTab((this.tabs[i] as ScCopiedTab).target, false);
    const first = this.tabs[0];
    if (first) view.SetTabNo(first.source, true);
  }

  /** Returns the original sheet history caption. @returns Caption. */
  override GetComment(): string {
    return "Copy Sheet";
  }
}
