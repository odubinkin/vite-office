/** @fileoverview Original Calc Goal Seek dialog and solve transport slots. */
import type { SfxRequest } from "../../../../sfx2/source/control/request";
import { SCITEM_SOLVEDATA, ScSolveItem } from "../app/uiitems.solve";

export const SID_SOLVE = 26106;
export const SID_OPENDLG_SOLVE = 26153;

/** Reads the original typed solve data from its native Sfx item. @param request - Solve request. @returns Matching request item. */
export function GetSolveItem(request: SfxRequest): ScSolveItem | undefined {
  return request.GetArgs().find(
    /** Finds the actual native solve message item. @param item - Argument. @returns Whether this is the solve data. */
    (item): item is ScSolveItem => item instanceof ScSolveItem && item.Which() === SCITEM_SOLVEDATA,
  );
}
