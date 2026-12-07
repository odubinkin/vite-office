/** @fileoverview Calc tab-view Remove command and the original sheet deletion question. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import type { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxUnoAnyItem } from "../../../sfx2/source/view/frame";
import { SfxUInt16Item } from "../../../svl/source/items/intitem";
import { HasSheetDataStart } from "../../source/core/data/documen2";
import {
  createCalcInsertSheetSlots,
  type CalcAppendSheetDialog,
  type CalcInsertSheetDialog,
  type CalcInsertSheetResult,
} from "./calc-insert-sheet-workflow";
import {
  createCalcRenameSheetSlots,
  type CalcRenameSheetDialog,
} from "./calc-rename-sheet-workflow";
import {
  createCalcScenarioSlots,
  type CalcScenarioDialog,
  type CalcScenarioDialogResult,
} from "./calc-scenario-workflow";
import { createCalcDuplicateSheetSlot } from "./calc-duplicate-sheet-workflow";
import type { CalcSheetWorkflows } from "./calc-sheet-workflows";

const FID_DELETE_TABLE = 26223;

/** Original confirmation for a populated sheet selection. */
export interface CalcDeleteSheetsDialog {
  readonly kind: "delete-sheets";
  readonly count: number;
}

/** Applies the source Remove slot state to the original sheet marks and visibility. @param target - Active worksheet. @returns Whether the command is available. */
function canRemove({ controller }: CalcSheetWorkflows): boolean {
  const view = controller.viewData;
  const doc = view.GetDocument();
  if (
    doc.IsDocProtected() ||
    doc.IsTabProtected(view.GetTabNumber()) ||
    view.GetMarkData().GetSelectCount() === doc.GetTableCount()
  )
    return false;
  let visible = 0;
  for (let tab = 0; tab < doc.GetTableCount(); tab++)
    if (doc.IsVisible(tab) && ++visible === 2) return true;
  return false;
}

/** Resolves the original unsigned one-based Index where zero also denotes the first tab. @param request - Typed native request. @param current - Active sheet. @returns Sheet index or undefined for a malformed argument. */
function readIndex(request: SfxRequest, current: number): number | undefined {
  for (const item of request.GetArgs()) {
    if (item instanceof SfxUInt16Item && item.Which() === FID_DELETE_TABLE)
      return Math.max(0, item.GetValue() - 1);
    if (item instanceof SfxUnoAnyItem) {
      const value = item.GetValue();
      if (!value || typeof value !== "object" || !("Index" in value)) continue;
      const index = value.Index;
      return typeof index === "number" && Number.isInteger(index) && index >= 0 && index <= 65535
        ? Math.max(0, index - 1)
        : undefined;
    }
  }
  return current;
}

/** Registers Calc's original Remove command. @param canOpen - Current sheet interaction admission. @returns Native deletion slot. */
export function createCalcDeleteSheetsSlot(
  canOpen: () => boolean,
): SfxSlotDefinition<CalcSheetWorkflows> {
  return {
    slotId: FID_DELETE_TABLE,
    commandUrl: ".uno:Remove",
    label: "Delete Sheet",
    /** Reports native slot state for the sheet and tab menus. @param target - Active sheet. @returns Availability. */
    getState: (target) => ({ enabled: canOpen() && canRemove(target) }),
    /** Removes the typed sheet or confirms the marked, populated selection. @param target - Worksheet and dialog owners. @param request - Native request. @returns Whether deletion completed. */
    execute: (target, request) => {
      const { controller, dialogs } = target;
      if (!canOpen() || !canRemove(target) || !controller.Commit()) return false;
      const view = controller.viewData;
      const doc = view.GetDocument();
      const marks = view.GetMarkData();
      const tabs: number[] = [];

      /** Commits native tab removal to the original request. @returns Whether deleted. */
      function remove(): boolean {
        const deleted = controller.GetViewShell().DeleteTables(tabs);
        if (deleted) {
          controller.SyncSheetView();
          request.Done();
        }
        return deleted;
      }

      if (request.GetArgs().length) {
        const tab = readIndex(request, view.GetTabNumber());
        if (tab === undefined || !doc.FetchTable(tab)) return false;
        tabs.push(tab);
        return remove();
      }

      let populated = false;
      for (let tab = 0; tab < doc.GetTableCount(); tab++) {
        if (!marks.GetTableSelect(tab) || doc.IsTabProtected(tab)) continue;
        if (!doc.FetchTable(tab)) continue;
        tabs.push(tab);
        populated ||= HasSheetDataStart(doc, tab);
      }
      if (!tabs.length) return false;
      if (!populated) return remove();

      const sheets = tabs.map(
        /** Retains the original target identities while the question is open. @param tab - Selected index. @returns Target sheet. */ (
          tab,
        ) => doc.FetchTable(tab),
      );
      return dialogs
        .Request({ kind: "delete-sheets", count: marks.GetSelectCount() })
        .then(
          /** Removes the original targets after confirmation. @param response - Result of the native question. @returns Whether deleted. */ (
            response,
          ) =>
            response.kind === "accepted" &&
            response.result === true &&
            doc === view.GetDocument() &&
            canRemove(target) &&
            tabs.every(
              /** Confirms that the accepted sheet indices and protection are still valid. @param tab - Original index. @param index - Target array index. @returns Whether the target is unchanged. */ (
                tab,
                index,
              ) => sheets[index] === doc.FetchTable(tab) && !doc.IsTabProtected(tab),
            ) &&
            remove(),
        );
    },
  };
}

/** Worksheet actions that present a modal under the shared sheet owner. */
export type CalcSheetActionDialog =
  | CalcDeleteSheetsDialog
  | CalcRenameSheetDialog
  | CalcScenarioDialog
  | CalcAppendSheetDialog
  | CalcInsertSheetDialog;
/** Accepted values from the source worksheet actions. */
export type CalcSheetActionDialogResult = string | CalcScenarioDialogResult | CalcInsertSheetResult;

/** Supplies native sheet actions under their shared modal and dispatch ownership. @param canOpen - Worksheet admission. @returns Tab commands. */
export function createCalcSheetTabActionSlots(
  canOpen: () => boolean,
): SfxSlotDefinition<CalcSheetWorkflows>[] {
  return [
    ...createCalcInsertSheetSlots(canOpen),
    ...createCalcRenameSheetSlots(canOpen),
    ...createCalcScenarioSlots(canOpen),
    createCalcDeleteSheetsSlot(canOpen),
    createCalcDuplicateSheetSlot(canOpen),
  ];
}
