/** @fileoverview Browser host for the source clipboard confirmation and overwrite warning. */
import queryImage from "../../../icon-themes/colibre_svg/vcl/res/querybox.svg";
import { useId, useLayoutEffect, useRef, useState } from "react";
import warningImage from "../../../icon-themes/colibre_svg/vcl/res/warningbox.svg";
import { useMessageActions } from "./useMessageActions";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
import { scPasteResourcesEnglish } from "../../inc/globstr";
import type {
  PasteConfirmation,
  PasteConfirmationResult,
} from "../workflows/calc-clipboard-workflow";

/** Active source warning and its Yes or No response. */
interface Props {
  readonly kind: PasteConfirmation;
  readonly onRespond: (value: PasteConfirmationResult) => void;
}

/** Presents the source clipboard question with its native default response. @param props - Pending paste confirmation. @returns Warning dialog. */
export function ScPasteConfirmationDlg({ kind, onRespond }: Props): React.JSX.Element {
  const [warnAgain, setWarnAgain] = useState(true);
  /** Rejects this paste while retaining the current warning preference. @returns Nothing. */
  function cancel() {
    onRespond({ accepted: false, warnAgain });
  }
  const replace = kind === "replace";
  const { actions, handlers, heldCancel, buttonClass, caption } = useMessageActions(
    cancel,
    !replace,
  );
  const dialog = useRef<HTMLDialogElement>(null);
  const defaultButton = useRef<HTMLButtonElement>(null);
  const message = useId();
  const title = "Paste";
  useLayoutEffect(
    /** Opens the paste confirmation above the worksheet and focuses its default response. @returns Nothing. */
    () => {
      const element = dialog.current;
      if (element && typeof element.showModal === "function") element.showModal();
      else if (element) element.open = true;
      defaultButton.current?.focus();
    },
    [],
  );
  return (
    <dialog
      ref={dialog}
      role="alertdialog"
      aria-modal="true"
      aria-label={title}
      aria-describedby={message}
      className="office-dialog-panel m-auto w-96 p-0 backdrop:bg-slate-950/50 backdrop:backdrop-blur-[2px]"
      onCancel={
        /** Reports native modal cancellation. @param event - Browser event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          cancel();
        }
      }
    >
      <form
        {...handlers}
        data-office-modal-panel="true"
        className="office-dialog-form"
        onSubmit={
          /** Reports the dialog result. @param event - Browser event. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            onRespond({ accepted: replace, warnAgain });
          }
        }
      >
        <DialogHeader title={title} onClose={cancel} />
        <div
          className="office-dialog-content grid-cols-[auto_minmax(0,1fr)] text-sm [overflow-wrap:anywhere]"
          style={{ columnGap: 12 }}
        >
          <img src={replace ? warningImage : queryImage} width={32} height={32} alt="" />
          <div className="space-y-2">
            {replace ? (
              <>
                <div id={message} className="space-y-2">
                  <p>You are pasting data into cells that already contain data.</p>
                  <p>Do you really want to overwrite the existing data?</p>
                </div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={warnAgain}
                    onChange={
                      /** Updates the warn again. @param event - Control change event. @returns Nothing. */ (
                        event,
                      ) => setWarnAgain(event.target.checked)
                    }
                  />
                  Warn me about this in the future.
                </label>
              </>
            ) : (
              <p id={message} className="whitespace-pre-line">
                {scPasteResourcesEnglish.STR_PASTE_BIGGER}
              </p>
            )}
          </div>
        </div>
        <div className="office-dialog-actions" {...actions}>
          {replace && (
            <button type="button" className="office-dialog-secondary mr-auto" disabled>
              Help
            </button>
          )}
          <button
            type={replace ? "button" : "submit"}
            className={buttonClass(true)}
            aria-label="No"
            aria-keyshortcuts="Alt+N"
            data-held={heldCancel}
            ref={replace ? undefined : defaultButton}
            onClick={replace ? cancel : undefined}
          >
            {caption("No", "N")}
          </button>
          <button
            type={replace ? "submit" : "button"}
            value="accept"
            className={buttonClass(false)}
            aria-label="Yes"
            aria-keyshortcuts="Alt+Y"
            data-held={heldCancel === false}
            ref={replace ? defaultButton : undefined}
            onClick={
              replace
                ? undefined
                : /** Accepts the paste and preserves the chosen warning preference. @returns Nothing. */ () =>
                    onRespond({ accepted: true, warnAgain })
            }
          >
            {caption("Yes", "Y")}
          </button>
        </div>
      </form>
    </dialog>
  );
}
