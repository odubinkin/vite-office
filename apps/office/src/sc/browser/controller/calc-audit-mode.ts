/** @fileoverview Connects the active auditing subshell and native grid click request to the browser Calc frame. */
import type { ScAddress } from "../../inc/address";
import {
  createCalcAuditingShell,
  SID_FILL_SELECT,
  SID_RANGE_COL,
  SID_RANGE_ROW,
} from "../../sdi/auditsh";
import type { ScAuditingShell } from "../../source/ui/view/auditsh";
import { SfxInt16Item, SfxInt32Item } from "../../../svl/source/items/intitem";
import { SfxCallMode } from "../../../sfx2/source/control/bindings";
import type { SfxShell } from "../../../sfx2/source/control/dispatch";
import { SfxRequest } from "../../../sfx2/source/control/request";
import type { SfxViewFrame } from "../../../sfx2/source/view/viewfrm";
import type { CalcViewController } from "./calc-view-controller";

/** Synchronizes the auditing subshell with the changing Calc document view. @param controller - Frame controller. @param frame - Active frame. @returns View subscription cleanup. */
export function connectCalcAuditingShell(
  controller: CalcViewController,
  frame: SfxViewFrame<CalcViewController>,
): () => void {
  const dispatcher = frame.GetDispatcher();
  let installed: { owner: ScAuditingShell; shell: SfxShell } | undefined;
  return controller.Subscribe(
    /** Mirrors the native optional Auditing shell above the active sheet shell. @returns Nothing. */ () => {
      const owner = controller.GetViewShell().GetAuditShell();
      if (owner === installed?.owner) return;
      if (installed) dispatcher.Pop(installed.shell);
      installed = owner
        ? { owner, shell: createCalcAuditingShell(owner, controller, frame.GetBindings()) }
        : undefined;
      if (installed) dispatcher.Push(installed.shell);
    },
  );
}

/** Borrows the active grid's native fill-mode pointer route. @param controller - Active view. @param frame - Dispatch frame. @returns Cell command in auditing mode. */
export function getCalcAuditCell(
  controller: CalcViewController,
  frame: SfxViewFrame<CalcViewController>,
): ((position: ScAddress) => void) | undefined {
  if (!controller.GetViewShell().IsAuditShell()) return undefined;
  return /** Sends the original SID_FILL_SELECT request. @param position - Hit-tested cell. @returns Nothing. */ (
    position,
  ) => {
    frame
      .GetDispatcher()
      .ExecuteRequest(
        new SfxRequest(
          SID_FILL_SELECT,
          [
            new SfxInt16Item(SID_RANGE_COL, position.Col()),
            new SfxInt32Item(SID_RANGE_ROW, position.Row()),
          ],
          SfxCallMode.SLOT | SfxCallMode.RECORD,
        ),
      );
  };
}
