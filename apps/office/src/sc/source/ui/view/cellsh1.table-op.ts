/** @fileoverview Original dialog and typed command identities for Calc calculation tables. */
import type { SfxRequest } from "../../../../sfx2/source/control/request";
import { ScTabOpItem } from "../app/uiitems.table-op";

export const SID_OPENDLG_TABOP = 26154;
export const SID_TABOP = 26346;

/** Reads the original slot argument by its Which identity. @param request - Source Sfx request. @returns Typed table parameters if supplied. */
export function GetTabOpItem(request: SfxRequest): ScTabOpItem | undefined {
  return request.GetArgs().find(
    /** Identifies the native slot's parameter. @param item - Sfx argument. @returns Whether it belongs to the table operation. */
    (item): item is ScTabOpItem => item instanceof ScTabOpItem && item.Which() === SID_TABOP,
  );
}
