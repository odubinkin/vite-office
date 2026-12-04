/** @fileoverview Original Calc consolidation request handling from cellsh1.cxx. */
import type { SfxRequest } from "../../../../sfx2/source/control/request";
import { ScConsolidateParam } from "../../core/data/global2";
import { SCITEM_CONSOLIDATEDATA, ScConsolidateItem } from "../app/uiitems.consolidate";
import type { ScDocShell } from "../docshell/docsh";
import type { ScTabViewShell } from "../inc/tabvwsh";
import { Consolidate } from "./dbfunc3.consolidate";

export const SID_OPENDLG_CONSOLIDATE = 26150;
export const SID_CONSOLIDATE = 26348;

/** Executes the native Sfx item and retains the accepted request in the document. @param shell - Native shell. @param view - Active worksheet view. @param request - Original consolidation request. @returns Whether the request supplied the native item. */
export function ExecuteConsolidation(
  shell: ScDocShell,
  view: ScTabViewShell,
  request: SfxRequest,
): boolean {
  const item = request.GetArgs().find(
    /** Finds the original item in the command request. @param value - Typed argument. @returns Whether it is the consolidation data. */
    (value): value is ScConsolidateItem =>
      value.Which() === SCITEM_CONSOLIDATEDATA && value instanceof ScConsolidateItem,
  );
  if (!item) return false;
  const param = item.GetData();
  Consolidate(shell, view, param);
  shell.GetDocument().SetConsolidateDlgData(new ScConsolidateParam(param));
  request.Done();
  return true;
}
