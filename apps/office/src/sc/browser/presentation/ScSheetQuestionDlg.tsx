/** @fileoverview Original Calc sheet and scenario Yes or No question. */
import { useId } from "react";
import queryImage from "../../../icon-themes/colibre_svg/vcl/res/querybox.svg";
import { useMessageActions } from "./useMessageActions";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";

/** Presents a native Yes or No question with the original caller-supplied default response. @param props - Native message and replies. @returns Confirmation dialog. */
export function ScSheetQuestionDlg({
  title,
  message,
  label = title,
  defaultNo = false,
  onAccept,
  onCancel,
}: {
  readonly title: string;
  readonly label?: string;
  readonly message: string;
  readonly defaultNo?: boolean;
  readonly onAccept: () => void;
  readonly onCancel: () => void;
}): React.JSX.Element {
  const messageId = useId();
  const { actions, handlers, heldCancel, buttonClass, caption } = useMessageActions(
    onCancel,
    defaultNo,
    false,
  );
  return (
    <form
      {...handlers}
      className="office-dialog-panel office-sheet-question fixed left-1/2 z-[60] w-[26rem]"
      role="alertdialog"
      aria-label={label}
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
          handlers.onKeyDown(event);
          event.stopPropagation();
        }
      }
    >
      <DialogHeader title={title} onClose={onCancel} />
      <p
        id={messageId}
        className="office-dialog-content grid-cols-[auto_minmax(0,1fr)] whitespace-pre-line [overflow-wrap:anywhere] text-sm"
        style={{ columnGap: 12 }}
      >
        <img src={queryImage} width={32} height={32} alt="" />
        <span>{message}</span>
      </p>
      <div className="office-dialog-actions" {...actions}>
        <button
          type={defaultNo ? "submit" : "button"}
          aria-label="No"
          aria-keyshortcuts="Alt+N"
          autoFocus={defaultNo}
          onClick={defaultNo ? undefined : onCancel}
          className={buttonClass(true)}
          data-held={heldCancel}
        >
          {caption("No", "N")}
        </button>
        <button
          type={defaultNo ? "button" : "submit"}
          aria-label="Yes"
          aria-keyshortcuts="Alt+Y"
          autoFocus={!defaultNo}
          onClick={defaultNo ? onAccept : undefined}
          className={buttonClass(false)}
          value="accept"
          data-held={heldCancel === false}
        >
          {caption("Yes", "Y")}
        </button>
      </div>
    </form>
  );
}
