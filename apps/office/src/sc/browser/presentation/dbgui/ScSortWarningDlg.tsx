/** @fileoverview Native Calc Sort Range warning from sortwarning.ui. */
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import type { CalcQuickSortWorkflow } from "../../workflows/calc-quick-sort-workflow";
import { useCalcDialog } from "../use-calc-dialog";

/** Presents both source ranges, the cursor tip and the three original responses. @param props - Active quick-sort workflow. @returns Dialog when a range warning is pending. */
export function ScSortWarningDlg({
  workflow,
}: {
  readonly workflow: CalcQuickSortWorkflow;
}): React.JSX.Element | null {
  const active = useCalcDialog(workflow.dialogs);
  if (!active || active.request.kind !== "warning") return null;
  const { id, request } = active;

  /** Cancels the original sort warning. @returns Nothing. */
  function cancel(): void {
    workflow.dialogs.Cancel(id);
  }

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-label="Sort Range"
      aria-describedby="calc-sort-warning-text"
      data-office-modal="true"
      className="office-dialog-panel fixed left-1/2 top-1/2 z-[60] w-[32rem] max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2"
      onKeyDown={
        /** Cancels the warning with Escape. @param event - Browser keyboard event. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          cancel();
        }
      }
    >
      <DialogHeader title="Sort Range" onClose={cancel} />
      <div className="space-y-3 px-6 py-4">
        <p id="calc-sort-warning-text">
          The cells next to the current selection also contain data. Do you want to extend the sort
          range to {request.extended}, or sort the currently selected range, {request.current}?
        </p>
        <p>
          Tip: The sort range can be detected automatically. Place the cell cursor inside a list and
          execute sort. The whole range of neighboring non-empty cells will then be sorted.
        </p>
      </div>
      <div className="office-dialog-actions">
        <button
          type="button"
          className="office-dialog-primary"
          autoFocus
          onClick={
            /** Uses the extended selection. @returns Nothing. */
            () => workflow.dialogs.Complete(id, "extend")
          }
        >
          Extend selection
        </button>
        <button
          type="button"
          className="office-dialog-secondary"
          onClick={
            /** Retains the user's current selection. @returns Nothing. */
            () => workflow.dialogs.Complete(id, "current")
          }
        >
          Current selection
        </button>
        <button type="button" className="office-dialog-secondary" onClick={cancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}
