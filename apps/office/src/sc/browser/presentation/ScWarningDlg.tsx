/** @fileoverview Calc validation warning shared by sheet and reference editors. */
import { useId } from "react";
import { useDialogButtonKeys } from "../../../vcl/browser/dialog-controls";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";

/** Displays a modal VCL warning. @param props - Caption, message and continuation. @returns Warning dialog. */
export function ScWarningDlg({
  title,
  message,
  onDismiss,
  showCancel = false,
}: {
  readonly title: string;
  readonly message: string;
  readonly showCancel?: boolean;
  readonly onDismiss: () => void;
}): React.JSX.Element {
  const description = useId();
  const { handlers, heldCancel } = useDialogButtonKeys(onDismiss);
  return (
    <form
      {...handlers}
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
    >
      <DialogHeader title={title} onClose={onDismiss} />
      <p
        id={description}
        className="office-dialog-content whitespace-pre-wrap text-sm [overflow-wrap:anywhere]"
      >
        {message}
      </p>
      <div className="office-dialog-actions">
        <button
          type="submit"
          value="accept"
          autoFocus
          className="office-dialog-primary data-[held=true]:brightness-90"
          data-held={heldCancel === false}
        >
          OK
        </button>
        {showCancel && (
          <button
            type="button"
            className="office-dialog-secondary data-[held=true]:brightness-90"
            data-held={heldCancel}
            onClick={onDismiss}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
