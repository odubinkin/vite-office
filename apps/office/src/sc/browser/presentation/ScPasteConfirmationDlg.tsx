/** @fileoverview Browser host for the source clipboard confirmation and overwrite warning. */
import { useId, useLayoutEffect, useRef, useState } from "react";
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
  const replace = kind === "replace";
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
      className="m-auto w-[min(24rem,calc(100%-2rem))] max-w-none overflow-hidden rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-slate-950/50 backdrop:backdrop-blur-[2px]"
      onCancel={
        /** Reports native modal cancellation. @param event - Browser event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          onRespond({ accepted: false, warnAgain });
        }
      }
    >
      <form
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
        <DialogHeader
          title={title}
          onClose={
            /** Reports the dialog result. @returns Nothing. */ () =>
              onRespond({ accepted: false, warnAgain })
          }
        />
        <div className="office-dialog-content space-y-2 px-4 py-3">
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
        <div className="office-dialog-actions">
          {replace && (
            <button type="button" className="office-dialog-secondary mr-auto" disabled>
              Help
            </button>
          )}
          <button
            type={replace ? "button" : "submit"}
            className="office-dialog-secondary"
            ref={replace ? undefined : defaultButton}
            onClick={
              replace
                ? /** Rejects the paste and preserves the chosen warning preference. @returns Nothing. */ () =>
                    onRespond({ accepted: false, warnAgain })
                : undefined
            }
          >
            No
          </button>
          <button
            type={replace ? "submit" : "button"}
            className="office-dialog-primary"
            ref={replace ? defaultButton : undefined}
            onClick={
              replace
                ? undefined
                : /** Accepts the paste and preserves the chosen warning preference. @returns Nothing. */ () =>
                    onRespond({ accepted: true, warnAgain })
            }
          >
            Yes
          </button>
        </div>
      </form>
    </dialog>
  );
}
