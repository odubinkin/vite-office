/** @fileoverview Browser request ownership for the original Calc quick-sort slots. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import type { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import { ScRange, ScRefFlags } from "../../inc/address";
import { ScDBDocFunc } from "../../source/ui/docshell/dbdocfun";
import { FormatNameReference } from "../../source/ui/namedlg/namedefdlg";
import {
  CanQuickSort,
  GetQuickSortParam,
  GetQuickSortRange,
  SID_SORT_ASCENDING,
  SID_SORT_DESCENDING,
} from "../../source/ui/view/cellsh2.sort";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Original range preview and formatted arguments for the Sort Range warning. */
interface SortWarning {
  readonly highlight: ScRange;
  readonly extended: string;
  readonly current: string;
}

/** Owns the original quick-sort request across the browser warning modal. */
export class CalcQuickSortWorkflow {
  readonly dialogs = new SfxDialogController<SortWarning, "extend" | "current">();

  /** Connects a native worksheet and shared modal admission. @param controller - Active workbook controller. @param canOpen - Whether the worksheet can open a modal. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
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
    try {
      controller.SyncSheetView();
      if (source.expanded) {
        const result = await this.dialogs.Request({
          highlight: source.expanded,
          extended: FormatNameReference(doc, source.expanded, ScRefFlags.VALID),
          current: FormatNameReference(doc, source.area, ScRefFlags.VALID),
        });
        if (doc !== shell.GetDocument() || view !== controller.GetViewShell()) return false;
        if (result.kind !== "accepted") {
          if (source.previous)
            doc.SetAnonymousDBData(source.area.aStart.Tab(), source.previous.Clone());
          controller.SyncSheetView();
          return false;
        }
        if (result.result === "extend") {
          view.MarkRange(source.expanded, false);
          source.database.SetArea(source.expanded);
        }
      }
      const param = GetQuickSortParam(view, source, request.GetSlot() === SID_SORT_ASCENDING);
      try {
        new ScDBDocFunc(shell).SortTab(param);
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

  /** Cancels an outstanding warning when the workbook closes. @returns Nothing. */
  Close(): void {
    const active = this.dialogs.GetSnapshot();
    if (active) this.dialogs.Cancel(active.id);
  }
}

/** Worksheet slot target for original sorting shortcuts. */
type QuickSortTarget = { readonly quickSort: CalcQuickSortWorkflow };

/** Registers both original quick-sort commands. @returns Live Sort Ascending and Sort Descending slots. */
export function createCalcQuickSortSlots(): SfxSlotDefinition<QuickSortTarget>[] {
  const entries = [
    [".uno:SortAscending", SID_SORT_ASCENDING, "Sort Ascending"],
    [".uno:SortDescending", SID_SORT_DESCENDING, "Sort Descending"],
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
