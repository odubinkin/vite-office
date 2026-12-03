/** @fileoverview Browser modal host for the native Calc sheet protection slot. */
import { SfxInterface } from "../../../sfx2/source/control/objface";
import type { SfxRequest } from "../../../sfx2/source/control/request";
import { createSfxShell } from "../../../sfx2/source/control/shell";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import { FID_PROTECT_DOC, FID_PROTECT_TABLE } from "../../sdi/tabvwsh";
import type {
  ScSheetProtectionResult,
  ScTableProtectionDlg,
} from "../../source/ui/miscdlgs/protectiondlg";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Native sheet or workbook prompt kind and input resources. */
export type CalcProtectionDialog =
  | { readonly kind: "protect"; readonly model: ScTableProtectionDlg }
  | { readonly kind: "unprotect" }
  | { readonly kind: "protect-document" | "unprotect-document" }
  | { readonly kind: "incorrect" };

/** Adapts native sheet and workbook protection prompts to one browser session. */
export class CalcSheetProtectionWorkflow {
  readonly dialogs = new SfxDialogController<
    CalcProtectionDialog,
    ScSheetProtectionResult | string
  >();
  private pending = false;
  private closed = false;

  /** Shares the existing Calc sheet-dialog guard. @param controller - Actual view. @param canOpen - Whether the session admits a modal. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
  ) {}

  /** Returns the actual native protection slot. @returns Command shell. */
  GetShell() {
    return createSfxShell(
      this,
      new SfxInterface<CalcSheetProtectionWorkflow>([
        {
          commandUrl: ".uno:Protect",
          slotId: FID_PROTECT_TABLE,
          label: "Protect Sheet",
          /** Projects the active sheet's actual lock flag. @param workflow - Command owner. @returns Slot state. */
          getState: (workflow) => workflow.GetState(),
          /** Forwards the original request. @param workflow - Command owner. @param request - Native request. @returns Whether the model changed. */
          execute: (workflow, request) => workflow.Execute(request),
        },
        {
          commandUrl: ".uno:ToolProtectionDocument",
          slotId: FID_PROTECT_DOC,
          label: "Protect Spreadsheet Structure",
          /** Projects the workbook's actual lock flag. @param workflow - Command owner. @returns Slot state. */
          getState: (workflow) => workflow.GetState(true),
          /** Forwards the original request. @param workflow - Command owner. @param request - Native request. @returns Whether the model changed. */
          execute: (workflow, request) => workflow.Execute(request),
        },
      ]),
    );
  }

  /** Indicates an outstanding native request. @returns Modal ownership. */
  IsOpen(): boolean {
    return this.pending;
  }

  /** Reads availability and the checked protection flag. @param workbook - Whether the slot targets the workbook. @returns Source state. */
  private GetState(workbook = false) {
    const { controller } = this;
    const tab = controller.viewData.GetTabNumber();
    const doc = controller.shell.GetDocument();
    return {
      enabled:
        !this.closed && !this.pending && this.canOpen() && (workbook || !!doc.FetchTable(tab)),
      checked: workbook ? doc.IsDocProtected() : doc.IsTabProtected(tab),
    };
  }

  /** Runs the tab shell request with its original prompts. @param request - Caller-owned command. @returns Whether protection changed. */
  private async Execute(request: SfxRequest): Promise<boolean> {
    const workbook = request.GetSlot() === FID_PROTECT_DOC;
    if (!this.GetState(workbook).enabled) return false;
    const { controller } = this;
    const view = controller.GetViewShell();
    this.pending = true;
    try {
      const isCurrent =
        /** Checks whether the same browser document still owns the request. @returns View identity. */
        () => !this.closed && view === controller.GetViewShell();
      const showIncorrectPassword =
        /** Waits for acknowledgement of the native information dialog. @returns Completion. */
        async () => {
          await this.dialogs.Request({ kind: "incorrect" });
        };
      if (workbook) {
        return await view.ExecProtectDoc(request, {
          RequestPassword:
            /** Opens the native workbook password dialog. @param protect - Whether setting a password. @returns Entered password or cancellation. */
            async (protect) => {
              const response = await this.dialogs.Request({
                kind: protect ? "protect-document" : "unprotect-document",
              });
              if (response.kind === "accepted" && typeof response.result === "string")
                return response.result;
            },
          ShowIncorrectPassword: showIncorrectPassword,
          IsCurrent: isCurrent,
        });
      }
      return await view.ExecProtectTable(request, {
        Configure:
          /** Requests native protection options. @param model - Source dialog. @returns Accepted values. */ async (
            model,
          ) => {
            const response = await this.dialogs.Request({ kind: "protect", model });
            if (response.kind === "accepted" && typeof response.result !== "string")
              return response.result;
          },
        RequestPassword:
          /** Requests the sheet's existing password. @returns Entered value or cancellation. */ async () => {
            const response = await this.dialogs.Request({ kind: "unprotect" });
            if (response.kind === "accepted" && typeof response.result === "string")
              return response.result;
          },
        ShowIncorrectPassword: showIncorrectPassword,
        CommitInput: /** Completes pending spreadsheet input. @returns Whether committed. */ () =>
          controller.Commit(),
        IsCurrent: isCurrent,
      });
    } finally {
      this.pending = false;
      if (!this.closed && view === controller.GetViewShell()) controller.SyncSheetView();
    }
  }

  /** Cancels the native protection dialog during session teardown. @returns Nothing. */
  Close(): void {
    this.closed = true;
    const active = this.dialogs.GetSnapshot();
    if (active) this.dialogs.Cancel(active.id);
  }
}
