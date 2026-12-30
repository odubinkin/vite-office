/** @fileoverview Calc single-response warning shared by sheet and reference editors. */
import { useId } from "react";
import { handleDialogControls } from "../../../vcl/browser/dialog-controls";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";

/** Displays a modal VCL warning. @param props - Caption, message and continuation. @returns Warning dialog. */
export function ScWarningDlg({
  title,
  message,
  onDismiss,
}: {
  readonly title: string;
  readonly message: string;
  readonly onDismiss: () => void;
}): React.JSX.Element {
  const description = useId();
  return (
    <form
      onKeyDownCapture={handleDialogControls}
      onSubmit={
        /** Returns control to the caller of the warning. @param event - Warning response. @returns Nothing. */
        (event) => {
          event.preventDefault();
          onDismiss();
        }
      }
      className="office-dialog-panel fixed left-1/2 top-1/3 z-[62] w-[min(26rem,calc(100vw-2rem))] -translate-x-1/2"
      role="alertdialog"
      aria-label={title}
      aria-describedby={description}
      aria-modal="true"
      data-office-modal-panel="true"
      onKeyDown={
        /** Dismisses only the warning on Escape. @param event - Warning key. @returns Nothing. */ (
          event,
        ) => {
          if (event.key === "Escape" && !event.nativeEvent.isComposing) {
            event.preventDefault();
            event.stopPropagation();
            onDismiss();
          }
        }
      }
    >
      <DialogHeader title={title} onClose={onDismiss} />
      <p
        id={description}
        className="office-dialog-content whitespace-pre-wrap text-sm [overflow-wrap:anywhere]"
      >
        {message}
      </p>
      <div className="office-dialog-actions">
        <button type="submit" autoFocus className="office-dialog-primary">
          OK
        </button>
      </div>
    </form>
  );
}
