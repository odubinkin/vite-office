/** @fileoverview Original Calc sheet and scenario Yes or No question. */
import { useId } from "react";
import { useDialogButtonKeys } from "../../../vcl/browser/dialog-controls";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";

/** Presents a native Yes or No question with the original caller-supplied default response. @param props - Native message and replies. @returns Confirmation dialog. */
export function ScSheetQuestionDlg({
  title,
  message,
  defaultNo = false,
  onAccept,
  onCancel,
}: {
  readonly title: string;
  readonly message: string;
  readonly defaultNo?: boolean;
  readonly onAccept: () => void;
  readonly onCancel: () => void;
}): React.JSX.Element {
  const messageId = useId();
  const { heldCancel, handlers } = useDialogButtonKeys(onCancel);
  return (
    <form
      {...handlers}
      className="office-dialog-panel office-sheet-question fixed left-1/2 z-[60] w-[26rem]"
      role="alertdialog"
      aria-label={title}
      aria-describedby={messageId}
      aria-modal="true"
      data-office-modal-panel="true"
      onSubmit={
        /** Applies the checked selection. @param event - Submit event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          if (defaultNo) onCancel();
          else onAccept();
        }
      }
      onKeyDown={
        /** Keeps worksheet shortcuts outside the native question. @param event - Keyboard event. @returns Nothing. */ (
          event,
        ) => {
          event.stopPropagation();
        }
      }
    >
      <DialogHeader title={title} onClose={onCancel} />
      <p
        id={messageId}
        className="office-dialog-content whitespace-pre-line [overflow-wrap:anywhere] text-sm"
      >
        {message}
      </p>
      <div className="office-dialog-actions">
        <button
          type={defaultNo ? "submit" : "button"}
          aria-keyshortcuts="Alt+N"
          autoFocus={defaultNo}
          onClick={defaultNo ? undefined : onCancel}
          className="office-dialog-secondary data-[held=true]:brightness-90"
          data-held={heldCancel}
        >
          No
        </button>
        <button
          type={defaultNo ? "button" : "submit"}
          aria-keyshortcuts="Alt+Y"
          autoFocus={!defaultNo}
          onClick={defaultNo ? onAccept : undefined}
          className="office-dialog-primary data-[held=true]:brightness-90"
          value="accept"
          data-held={heldCancel === false}
        >
          Yes
        </button>
      </div>
    </form>
  );
}
