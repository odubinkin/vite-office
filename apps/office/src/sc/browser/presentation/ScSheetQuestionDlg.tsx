/** @fileoverview Original Calc sheet and scenario Yes or No question. */
import { useId, useState } from "react";
import { useDialogMnemonics } from "../../../vcl/browser/dialog-mnemonics";
import queryImage from "../../../icon-themes/colibre_svg/vcl/res/querybox.svg";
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
  const { caption, onKeyDown, onKeyUp } = useDialogMnemonics();
  const [highlightNo, setHighlightNo] = useState(defaultNo);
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
      onKeyUp={onKeyUp}
      onKeyDown={
        /** Keeps worksheet shortcuts outside the native question. @param event - Keyboard event. @returns Nothing. */ (
          event,
        ) => {
          onKeyDown(event);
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
      <div
        className="office-dialog-actions"
        onFocus={
          /** VCL shows the focused response as the default. @param event - Focused answer. @returns Nothing. */
          (event) => setHighlightNo(event.target.getAttribute("value") !== "accept")
        }
        onBlur={
          /** Restore the caller default when leaving the actions. @param event - Focus change. @returns Nothing. */
          (event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setHighlightNo(defaultNo);
          }
        }
      >
        <button
          type={defaultNo ? "submit" : "button"}
          aria-label="No"
          aria-keyshortcuts="Alt+N"
          autoFocus={defaultNo}
          onClick={defaultNo ? undefined : onCancel}
          className={`${highlightNo ? "office-dialog-primary" : "office-dialog-secondary"} data-[held=true]:brightness-90`}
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
          className={`${!highlightNo ? "office-dialog-primary" : "office-dialog-secondary"} data-[held=true]:brightness-90`}
          value="accept"
          data-held={heldCancel === false}
        >
          {caption("Yes", "Y")}
        </button>
      </div>
    </form>
  );
}
