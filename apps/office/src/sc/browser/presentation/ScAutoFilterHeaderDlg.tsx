/** @fileoverview Original header-row question when Calc enables AutoFilter. */
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
import type { CalcAutoFilterWorkflow } from "../workflows/calc-autofilter-workflow";
import { useCalcDialog } from "./use-calc-dialog";

/** Presents the native Yes/No choice. Escape follows the native non-Yes response. @param props - Database workflow. @returns Header prompt or null. */
export function ScAutoFilterHeaderDlg({
  workflow,
}: {
  workflow: CalcAutoFilterWorkflow;
}): React.JSX.Element | null {
  const dialog = useCalcDialog(workflow.dialogs);
  if (!dialog) return null;
  /** Completes the header question with its answer. @param header - Whether to set the header flag. @returns Nothing. */
  function answer(header: boolean): void {
    if (dialog) workflow.dialogs.Complete(dialog.id, header);
  }
  return (
    <form
      role="dialog"
      aria-label="AutoFilter"
      aria-modal="true"
      data-office-modal="true"
      className="office-dialog-panel fixed left-1/2 top-1/2 z-[60] w-96 max-w-[calc(100vw-1rem)] -translate-x-1/2 -translate-y-1/2"
      onSubmit={
        /** Uses Yes as the default response. @param event - Browser form event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          answer(true);
        }
      }
      onKeyDown={
        /** Applies the native non-Yes response on Escape. @param event - Keyboard input. @returns Nothing. */ (
          event,
        ) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          answer(false);
        }
      }
    >
      <DialogHeader
        title="Calc"
        onClose={
          /** Answers the question without creating a header. @returns Nothing. */ () =>
            answer(false)
        }
      />
      <p className="px-4 py-3">
        The range does not contain column headers.
        <br />
        Do you want the first line to be used as column header?
      </p>
      <div className="office-dialog-actions">
        <button
          type="button"
          className="office-dialog-secondary"
          onClick={
            /** Keeps the first row in the filter body. @returns Nothing. */ () => answer(false)
          }
        >
          No
        </button>
        <button type="submit" className="office-dialog-primary" autoFocus>
          Yes
        </button>
      </div>
    </form>
  );
}
