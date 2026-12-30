/** @fileoverview Native Calc Sort Range warning from sortwarning.ui. */
import { useId, useState } from "react";
import { useDialogButtonKeys } from "../../../../vcl/browser/dialog-controls";
import { useDialogMnemonics } from "../../../../vcl/browser/dialog-mnemonics";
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

  return (
    <SortRangeQuestion
      key={id}
      extended={request.extended}
      current={request.current}
      cancel={
        /** Clears the preview without sorting. @returns Nothing. */ () =>
          workflow.dialogs.Cancel(id)
      }
      choose={
        /** Applies the chosen range to the pending command. @param range - Source response. @returns Nothing. */ (
          range,
        ) => workflow.dialogs.Complete(id, range)
      }
    />
  );
}

/** Native sort warning actions. */
type Choice = "extend" | "current" | "cancel";

/** Keeps held keys local to one sort request. @param props - Formatted ranges and native responses. @returns Range question. */
function SortRangeQuestion({
  extended,
  current,
  cancel,
  choose,
}: {
  readonly extended: string;
  readonly current: string;
  readonly cancel: () => void;
  readonly choose: (range: Exclude<Choice, "cancel">) => void;
}): React.JSX.Element {
  const description = useId();
  const [focus, setFocus] = useState<Choice>("extend");
  const { handlers, heldCancel } = useDialogButtonKeys(cancel);
  const { caption, onKeyDown, onKeyUp } = useDialogMnemonics();
  /** Highlights the focused action and keeps the two affirmative choices distinct. @param choice - Button response. @returns Presentation and press state. */
  function action(choice: Choice) {
    return {
      className:
        (focus === choice ? "office-dialog-primary" : "office-dialog-secondary") +
        " data-[held=true]:brightness-90",
      "data-held": choice === "cancel" ? heldCancel : heldCancel === false && focus === choice,
      /** Tracks the temporary default button. @returns Nothing. */
      onFocus() {
        setFocus(choice);
      },
    };
  }
  return (
    <form
      {...handlers}
      onKeyDown={onKeyDown}
      onKeyUp={onKeyUp}
      role="alertdialog"
      aria-modal="true"
      aria-label="Sort Range"
      aria-describedby={description}
      data-office-modal-panel="true"
      className="office-dialog-panel office-sheet-question fixed left-1/2 z-[60] w-[32rem]"
      onSubmit={
        /** Uses the resource default if no other button is focused. @param event - Form submission. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          choose("extend");
        }
      }
    >
      <DialogHeader title="Sort Range" onClose={cancel} />
      <div className="office-dialog-content text-sm [overflow-wrap:anywhere]" id={description}>
        <p>
          The cells next to the current selection also contain data. Do you want to extend the sort
          range to {extended}, or sort the currently selected range, {current}?
        </p>
        <p>
          Tip: The sort range can be detected automatically. Place the cell cursor inside a list and
          execute sort. The whole range of neighboring non-empty cells will then be sorted.
        </p>
      </div>
      <div
        className="office-dialog-actions"
        onBlur={
          /** Restores the default outside the response row. @param event - Focus change. @returns Nothing. */ (
            event,
          ) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocus("extend");
          }
        }
      >
        <button
          type="submit"
          {...action("extend")}
          autoFocus
          value="accept"
          aria-label="Extend selection"
          aria-keyshortcuts="Alt+E"
        >
          {caption("Extend selection", "E")}
        </button>
        <button
          type="button"
          {...action("current")}
          value="accept"
          onClick={/** Sorts only marked cells. @returns Nothing. */ () => choose("current")}
        >
          Current selection
        </button>
        <button
          type="button"
          {...action("cancel")}
          onClick={cancel}
          aria-label="Cancel"
          aria-keyshortcuts="Alt+C"
        >
          {caption("Cancel", "C")}
        </button>
      </div>
    </form>
  );
}
