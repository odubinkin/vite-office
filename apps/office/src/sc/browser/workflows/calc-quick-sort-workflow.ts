/** @fileoverview Browser request ownership for the original Calc quick-sort slots. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import type { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import { ScSortItem } from "../../source/ui/app/uiitems.sort";
import { ScSortDlg } from "../../source/ui/dbgui/sortdlg";
import { HasColHeader } from "../../source/ui/view/dbfunc.autofilter";
import { ReadSortRequest, SID_SORT } from "../../source/ui/view/cellsh2.sort-request";
import { ScRange, ScRefFlags } from "../../inc/address";
import { ScDBDocFunc } from "../../source/ui/docshell/dbdocfun";
import { FormatNameReference } from "../../source/ui/namedlg/namedefdlg";
import {
  CanQuickSort,
  GetQuickSortParam,
  GetQuickSortRange,
  GetShuffleParam,
  SID_SHUFFLE,
  SID_SORT_ASCENDING,
  SID_SORT_DESCENDING,
} from "../../source/ui/view/cellsh2.sort";
import type { CalcSubTotalsWorkflow } from "./calc-subtotals-workflow";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Original range preview and formatted arguments for the Sort Range warning. */
interface SortWarning {
  readonly kind: "warning";
  readonly highlight: ScRange;
  readonly extended: string;
  readonly current: string;
}

/** Native Sort dialog or range-extension warning. */
type SortRequest = SortWarning | { readonly kind: "sort"; readonly model: ScSortDlg };

/** Owns the original sort commands across both worksheet modals. */
export class CalcQuickSortWorkflow {
  readonly dialogs = new SfxDialogController<SortRequest, "extend" | "current" | ScSortItem>();

  /** Connects a native worksheet and shared modal admission. @param controller - Active workbook controller. @param canOpen - Whether the worksheet can open a modal. @param subtotals - Native subtotal regeneration owner. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
    private readonly subtotals: CalcSubTotalsWorkflow,
  ) {}

  /** Exposes quick-sort state to the original menu and toolbar. @returns Whether the slot is available. */
  CanSort(): boolean {
    return this.canOpen() && CanQuickSort(this.controller.viewData);
  }

  /** Prepares the native sort, requests the warning when needed and invokes SortTab. @param request - Original Sfx command. @returns Whether the command was handled. */
  async Execute(request: SfxRequest): Promise<boolean> {
    const { controller } = this;
    if (!this.CanSort() || !controller.Commit()) return false;
    const view = controller.GetViewShell();
    const { shell } = controller;
    const doc = shell.GetDocument();
    const source = GetQuickSortRange(view);
    /** Checks that an asynchronous source dialog still belongs to this workbook. @returns Whether the original view remains current. */
    function isCurrent(): boolean {
      return doc === shell.GetDocument() && view === controller.GetViewShell();
    }
    /** Restores the prior unnamed database after cancelling the native modal. @returns Nothing. */
    function cancelRange(): void {
      if (source.previous)
        doc.SetAnonymousDBData(source.area.aStart.Tab(), source.previous.Clone());
      controller.SyncSheetView();
    }
    try {
      controller.SyncSheetView();
      if (source.expanded) {
        const result = await this.dialogs.Request({
          kind: "warning",
          highlight: source.expanded,
          extended: FormatNameReference(doc, source.expanded, ScRefFlags.VALID),
          current: FormatNameReference(doc, source.area, ScRefFlags.VALID),
        });
        if (!isCurrent()) return false;
        if (result.kind !== "accepted") {
          cancelRange();
          return false;
        }
        if (result.result === "extend") {
          view.MarkRange(source.expanded, false);
          source.database.SetArea(source.expanded);
        }
      }
      const general = request.GetSlot() === SID_SORT;
      const shuffle = request.GetSlot() === SID_SHUFFLE;
      const data = controller.viewData;
      const param = general
        ? source.database.GetSortParam()
        : shuffle
          ? GetShuffleParam(view, source)
          : GetQuickSortParam(view, source, request.GetSlot() === SID_SORT_ASCENDING);
      try {
        if (general) {
          param.nSourceTab = data.CurrentTabForData();
          param.bHasHeader ||= HasColHeader(doc, source.database.GetArea());
          if (request.GetArgs().length) ReadSortRequest(request, param);
          else {
            const model = new ScSortDlg(
              new ScSortItem(data, param),
              shell.GetAppOptions().GetUserList(),
            );
            try {
              const choice = await this.dialogs.Request({ kind: "sort", model });
              const item =
                choice.kind === "accepted" && choice.result instanceof ScSortItem
                  ? choice.result
                  : null;
              try {
                if (!isCurrent()) return false;
                if (!item) {
                  cancelRange();
                  return false;
                }
                param.assign(item.GetSortData());
              } finally {
                item?.Dispose();
              }
            } finally {
              model.Dispose();
            }
          }
        }
        const subtotal = source.database.GetSubTotalParam();
        if (!shuffle && subtotal.aGroups[0]?.bActive && !subtotal.bRemoveOnly) {
          await this.subtotals.Apply(view, subtotal, param);
        } else if (new ScDBDocFunc(shell).SortTab(param) && !param.bInplace)
          view.MarkRange(
            new ScRange(
              param.nDestCol,
              param.nDestRow,
              param.nDestTab,
              param.nDestCol + param.nCol2 - param.nCol1,
              param.nDestRow + param.nRow2 - param.nRow1,
              param.nDestTab,
            ),
            true,
          );
      } finally {
        param.Dispose();
      }
      controller.SyncSheetView();
      request.Done();
      return true;
    } finally {
      source.previous?.Dispose();
    }
  }

  /** Reports related native Data modals used by sorting and subtotal regeneration. @returns Whether either modal is active. */
  IsOpen(): boolean {
    return !!(this.dialogs.GetSnapshot() ?? this.subtotals.dialogs.GetSnapshot());
  }

  /** Cancels an outstanding warning when the workbook closes. @returns Nothing. */
  Close(): void {
    const active = this.dialogs.GetSnapshot();
    if (active) this.dialogs.Cancel(active.id);
    this.subtotals.Close();
  }
}

/** Worksheet slot target for original sorting shortcuts. */
type QuickSortTarget = { readonly quickSort: CalcQuickSortWorkflow };

/** Registers the original Sort and quick-sort commands. @returns Live worksheet sort slots. */
export function createCalcQuickSortSlots(): SfxSlotDefinition<QuickSortTarget>[] {
  const entries = [
    [".uno:DataSort", SID_SORT, "Sort"],
    [".uno:SortAscending", SID_SORT_ASCENDING, "Sort Ascending"],
    [".uno:SortDescending", SID_SORT_DESCENDING, "Sort Descending"],
    [".uno:Shuffle", SID_SHUFFLE, "Shuffle"],
  ] as const;
  return entries.map(
    /** Binds one source quick-sort slot. @param entry - Native metadata. @returns Sfx slot definition. */
    ([commandUrl, slotId, label]) => ({
      commandUrl,
      slotId,
      label,
      /** Computes the original command state. @param target - Active worksheet. @returns Slot state. */
      getState: (target) => ({ enabled: target.quickSort.CanSort() }),
      /** Runs the original quick-sort command. @param target - Active worksheet. @param request - Sfx request. @returns Completion. */
      execute: (target, request) => target.quickSort.Execute(request),
    }),
  );
}
