/** @fileoverview Browser modal host for native cell style creation and update by example. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import type { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import { SID_STYLE_NEW_BY_EXAMPLE, SID_STYLE_UPDATE_BY_EXAMPLE } from "../../sdi/tabvwsh";
import {
  CanStyleByExample,
  ExecStyleByExample,
  type ScStyleExampleNames,
} from "../../source/ui/view/tabvwsha.style-example";
import type { CalcViewController } from "../controller/calc-view-controller";
import type { CalcSheetWorkflows } from "./calc-sheet-workflows";

/** Hosts the shared Sfx cell style name dialog in the current Calc view. */
export class CalcStyleExampleWorkflow {
  readonly dialogs = new SfxDialogController<ScStyleExampleNames, string>();
  private closed = false;

  /** Borrows the current Calc view and existing modal admission. @param controller - Calc view host. @param canOpen - Modal admission. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
  ) {}

  /** Reads original native enablement. @param create - Whether opening the naming command. @returns Whether available. */
  CanExecute(create: boolean): boolean {
    return !this.closed && this.canOpen() && CanStyleByExample(this.controller.shell, create);
  }

  /** Executes the original typed or dialog command. @param request - Native request. @returns Whether handled. */
  async Execute(request: SfxRequest): Promise<boolean> {
    if (
      !this.CanExecute(request.GetSlot() === SID_STYLE_NEW_BY_EXAMPLE) ||
      !this.controller.Commit()
    )
      return false;
    const { controller } = this;
    const view = controller.GetViewShell();
    const applied = await ExecStyleByExample(
      view,
      controller.shell,
      request,
      /** Runs the original Sfx style name modal. @param names - Real workbook styles. @returns Accepted name. */
      async (names) => {
        const response = await this.dialogs.Request(names);
        if (response.kind === "accepted") return response.result;
      },
      /** Rejects completion when the view was replaced. @returns Whether still current. */
      () => !this.closed && view === controller.GetViewShell(),
    );
    if ((applied || request.IsDone()) && !this.closed) controller.SyncSheetView();
    return applied;
  }

  /** Releases outstanding requests on teardown. @returns Nothing. */
  Close(): void {
    this.closed = true;
    const pending = this.dialogs.GetSnapshot();
    if (pending) this.dialogs.Cancel(pending.id);
  }
}

/** Registers the original pair of style slots with browser sheet workflows. @returns Native slots. */
export function createCalcStyleExampleSlots(): SfxSlotDefinition<CalcSheetWorkflows>[] {
  return [
    {
      commandUrl: ".uno:StyleNewByExample",
      slotId: SID_STYLE_NEW_BY_EXAMPLE,
      label: "New Style from Selection",
      /** Checks the original workbook style pool. @param target - Current sheet workflows. @returns Slot state. */
      getState: ({ styleExample }) => ({ enabled: styleExample.CanExecute(true) }),
      /** Passes typed or interactive naming to the original path. @param target - Current sheet workflows. @param request - Native request. @returns Completion. */
      execute: ({ styleExample }, request) => styleExample.Execute(request),
    },
    {
      commandUrl: ".uno:StyleUpdateByExample",
      slotId: SID_STYLE_UPDATE_BY_EXAMPLE,
      label: "Update",
      /** Checks admitted workbook style changes. @param target - Current sheet workflows. @returns Slot state. */
      getState: ({ styleExample }) => ({ enabled: styleExample.CanExecute(false) }),
      /** Updates a uniform style from the native cursor pattern. @param target - Current sheet workflows. @param request - Native request. @returns Completion. */
      execute: ({ styleExample }, request) => styleExample.Execute(request),
    },
  ];
}
