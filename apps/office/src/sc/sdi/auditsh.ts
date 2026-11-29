/** @fileoverview Original active Detective auditing SDI and its registered sheet popup. */
import type { SfxBindings } from "../../sfx2/source/control/bindings";
import { SfxInt16Item, SfxInt32Item } from "../../svl/source/items/intitem";
import type { SfxSlotDefinition } from "../../sfx2/source/control/msg";
import { SfxInterface } from "../../sfx2/source/control/objface";
import { createSfxShell } from "../../sfx2/source/control/shell";
import { ScAuditTool, type ScAuditingShell } from "../source/ui/view/auditsh";

/** Native SID_FILL_SELECT and its original PosX and PosY Which IDs. */
export const SID_FILL_SELECT = 26481;
export const SID_RANGE_COL = 26592;
export const SID_RANGE_ROW = 26591;

/** Active browser view operations borrowed by the auditing slots. */
interface ScAuditCommandTarget {
  MoveAuditCursor(col: number, row: number): void;
  SetAuditShell(active: boolean): void;
}

/** Invocation owner of the active auditing interface. */
interface ScAuditSlotContext {
  readonly audit: ScAuditingShell;
  readonly bindings: SfxBindings;
  readonly view: ScAuditCommandTarget;
}

const tools = [
  [ScAuditTool.AddPrecedent, ".uno:FillModeTracePredescessor", "Trace Precedent"],
  [ScAuditTool.DeletePrecedent, ".uno:FillModeRemovePredescessor", "Remove Precedent"],
  [ScAuditTool.AddDependent, ".uno:FillModeTraceSuccessor", "Trace Dependent"],
  [ScAuditTool.DeleteDependent, ".uno:FillModeRemoveSuccessor", "Remove Dependent"],
] as const;

const exits = [
  [26480, ".uno:FillModeEnd", "Exit Fill Mode"],
  [26557, ".uno:Cancel", "Cancel"],
] as const;

const auditingInterface = new SfxInterface<ScAuditSlotContext>([
  ...tools.map<SfxSlotDefinition<ScAuditSlotContext>>(
    /** Registers one upstream operation selector. @param item - Native slot data. @returns Bound operation. */
    ([slotId, commandUrl, label]) => ({
      slotId,
      commandUrl,
      label,
      /** Reads the active tool. @param context - Active subshell. @returns Checked state. */
      getState: ({ audit }) => ({ enabled: true, checked: audit.GetFunction() === slotId }),
      /** Switches the current tool. @param context - Active subshell. @returns Nothing. */
      execute: ({ audit, bindings }) => {
        audit.SetFunction(slotId);
        bindings.Invalidate(
          ...tools.map(
            /** Selectors whose native checked state changes. @param tool - Original slot data. @returns Command identity. */
            (tool) => tool[1],
          ),
        );
      },
    }),
  ),
  ...exits.map<SfxSlotDefinition<ScAuditSlotContext>>(
    /** Binds cancellation and explicit mode exit. @param item - Original slot. @returns Bound exit. */
    ([slotId, commandUrl, label]) => ({
      slotId,
      commandUrl,
      label,
      shortcuts: slotId === 26557 ? ["ESCAPE"] : [],
      /** Returns to the cell shell. @param context - Active view. @returns Nothing. */
      execute: ({ view }) => view.SetAuditShell(false),
    }),
  ),
  {
    slotId: SID_FILL_SELECT,
    commandUrl: ".uno:FillModeSelect",
    label: "Apply Fill Mode",
    /** Applies the selected operation at the native typed cell address. @param context - Active subshell and view. @param request - Native cell position request. @returns Nothing. */
    execute: ({ audit, view }, request) => {
      const column = request.GetArgs().find(
        /** Matches PosX. @param item - Request item. @returns Match. */
        (item) => item.Which() === SID_RANGE_COL,
      );
      const row = request.GetArgs().find(
        /** Matches PosY. @param item - Request item. @returns Match. */
        (item) => item.Which() === SID_RANGE_ROW,
      );
      if (!(column instanceof SfxInt16Item) || !(row instanceof SfxInt32Item)) return;
      audit.Select(column.GetValue(), row.GetValue(), view.MoveAuditCursor.bind(view));
    },
  },
]);
auditingInterface.RegisterPopupMenu("audit");

/** Binds the native auditing subshell to the current frame view. @param audit - Current view's auditing owner. @param view - View operations. @param bindings - Original frame bindings. @returns Sfx stack entry. */
export function createCalcAuditingShell(
  audit: ScAuditingShell,
  view: ScAuditCommandTarget,
  bindings: SfxBindings,
) {
  return createSfxShell({ audit, bindings, view }, auditingInterface);
}
