/** @fileoverview Original Calc sheet and scenario Yes or No question. */
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";

/** Presents a native Yes or No question with Yes as the default response. @param props - Native message and replies. @returns Confirmation dialog. */
export function ScSheetQuestionDlg({
  title,
  message,
  onAccept,
  onCancel,
}: {
  readonly title: string;
  readonly message: string;
  readonly onAccept: () => void;
  readonly onCancel: () => void;
}): React.JSX.Element {
  return (
    <form
      className="office-dialog-panel fixed left-1/2 top-1/3 z-[60] w-[min(26rem,calc(100vw-2rem))] -translate-x-1/2"
      role="alertdialog"
      aria-label={title}
      aria-modal="true"
      data-office-modal-panel="true"
      onSubmit={
        /** Applies the checked selection. @param event - Submit event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          onAccept();
        }
      }
      onKeyDown={
        /** Keeps worksheet shortcuts outside the native question. @param event - Keyboard event. @returns Nothing. */ (
          event,
        ) => {
          event.stopPropagation();
          if (event.key === "Escape") {
            event.preventDefault();
            onCancel();
          }
        }
      }
    >
      <DialogHeader title={title} onClose={onCancel} />
      <p className="office-dialog-content text-sm">{message}</p>
      <div className="office-dialog-actions">
        <button type="button" onClick={onCancel} className="office-dialog-secondary">
          No
        </button>
        <button type="submit" autoFocus className="office-dialog-primary">
          Yes
        </button>
      </div>
    </form>
  );
}
