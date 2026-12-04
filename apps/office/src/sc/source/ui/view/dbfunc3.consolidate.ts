/** @fileoverview Original ScDBFunc consolidation execution and destination navigation. */
import type { ScConsolidateParam } from "../../core/data/global2";
import type { ScDocShell } from "../docshell/docsh";
import type { ScTabViewShell } from "../inc/tabvwsh";

/** Runs the document consolidation and moves the active view to its destination. @param shell - Native shell. @param view - Active worksheet view. @param param - Original consolidation arguments. @returns Nothing. */
export function Consolidate(
  shell: ScDocShell,
  view: ScTabViewShell,
  param: Readonly<ScConsolidateParam>,
): void {
  shell.DoConsolidate(param);
  view.SetTabNo(param.nTab, true);
}
