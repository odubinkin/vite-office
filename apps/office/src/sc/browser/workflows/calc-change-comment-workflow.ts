/** @fileoverview Connects the original tracked change comment slot to a browser modal. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import type { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import { FID_CHG_COMMENT } from "../../sdi/tabvwsh";
import {
  ScRedComDialog,
  type ScChangeCommentPage,
  type ScChangeCommentResult,
} from "../../source/ui/miscdlgs/redcom";
import { ExecChangeComment, GetCursorChangeAction } from "../../source/ui/view/tabvwsh3";
import type { CalcViewController } from "../controller/calc-view-controller";
import type { CalcSheetWorkflows } from "./calc-sheet-workflows";

/** Owns the modal lifetime for one Calc view. */
export class CalcChangeCommentWorkflow {
  readonly dialogs = new SfxDialogController<ScChangeCommentPage, ScChangeCommentResult>();
  private pending = false;
  private closed = false;

  /** Binds the browser view and modal guard. @param controller - Current view host. @param canOpen - Modal admission. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
  ) {}

  /** Reads native availability from the cursor's actual change action. @returns Whether enabled. */
  CanExecute(): boolean {
    const { controller } = this;
    return (
      !this.closed &&
      !this.pending &&
      this.canOpen() &&
      !!GetCursorChangeAction(controller.GetViewShell(), controller.shell)
    );
  }

  /** Tracks the asynchronous interaction through travel and dialog replacement. @returns Whether pending. */
  IsOpen(): boolean {
    return this.pending;
  }

  /** Executes the original typed slot or prompts for the comment. @param request - Source request. @returns Whether the command ran. */
  async Execute(request: SfxRequest): Promise<boolean> {
    if (!this.CanExecute() || !this.controller.Commit()) return false;
    const { controller } = this;
    const view = controller.GetViewShell();
    const shell = controller.shell;
    const track = shell.GetDocument().GetChangeTrack();
    this.pending = true;
    try {
      return await ExecChangeComment(
        view,
        shell,
        request,
        /** Projects each original action, keeping accepted navigation edits. @param action - First change action. @returns Completion. */
        async (action) => {
          const model = new ScRedComDialog(shell, view, action);
          for (;;) {
            const response = await this.dialogs.Request(model.GetPage());
            if (
              response.kind !== "accepted" ||
              this.closed ||
              view !== controller.GetViewShell() ||
              track !== shell.GetDocument().GetChangeTrack()
            )
              return;
            if (!model.Apply(response.result)) return;
            controller.SyncSheetView();
          }
        },
      );
    } finally {
      this.pending = false;
      if (!this.closed) controller.SyncSheetView();
    }
  }

  /** Releases the prompt and invalidates its command during shutdown. @returns Nothing. */
  Close(): void {
    this.closed = true;
    const dialog = this.dialogs.GetSnapshot();
    if (dialog) this.dialogs.Cancel(dialog.id);
  }
}

/** Binds the native comment command to its Calc sheet workflows. @returns Source slot. */
export function createCalcChangeCommentSlot(): SfxSlotDefinition<CalcSheetWorkflows> {
  return {
    commandUrl: ".uno:CommentChange",
    slotId: FID_CHG_COMMENT,
    label: "Comment",
    /** Reads the original cursor-based availability. @param target - Current browser workflow. @returns Slot state. */
    getState: ({ changeComment }) => ({ enabled: changeComment.CanExecute() }),
    /** Passes the real native argument or launches the dialog. @param target - Current browser workflow. @param request - Slot request. @returns Completion. */
    execute: ({ changeComment }, request) => changeComment.Execute(request),
  };
}
