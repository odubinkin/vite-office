/** @fileoverview Calc validation warning shared by sheet and reference editors. */
import { useId } from "react";
import { useMessageActions } from "./useMessageActions";
import warningImage from "../../../icon-themes/colibre_svg/vcl/res/warningbox.svg";
import errorImage from "../../../icon-themes/colibre_svg/vcl/res/errorbox.svg";
import infoImage from "../../../icon-themes/colibre_svg/vcl/res/infobox.svg";
const images = { warning: warningImage, error: errorImage, info: infoImage };
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";

/** Displays a modal VCL warning. @param props - Caption, message and continuation. @returns Warning dialog. */
export function ScWarningDlg({
  title,
  message,
  kind = "warning",
  label = title,
  onDismiss,
  showCancel = false,
}: {
  readonly title: string;
  readonly kind?: keyof typeof images;
  readonly label?: string;
  readonly message: string;
  readonly showCancel?: boolean;
  readonly onDismiss: () => void;
}): React.JSX.Element {
  const description = useId();
  const { handlers, heldCancel, caption, buttonClass, actions } = useMessageActions(
    onDismiss,
    showCancel,
  );
  return (
    <form
      {...handlers}
      onKeyDownCapture={
        /** Without a Cancel button VCL closes on Escape press unless disarming a held response. @param event - Dialog key. @returns Nothing. */
        (event) => {
          if (
            !showCancel &&
            heldCancel === undefined &&
            event.key === "Escape" &&
            !event.nativeEvent.isComposing &&
            !event.defaultPrevented
          ) {
            event.preventDefault();
            event.stopPropagation();
            if (!event.repeat) onDismiss();
            return;
          }
          handlers.onKeyDownCapture(event);
        }
      }
      onSubmit={
        /** Returns control to the caller of the warning. @param event - Warning response. @returns Nothing. */
        (event) => {
          event.preventDefault();
          onDismiss();
        }
      }
      className="office-dialog-panel office-sheet-question fixed left-1/2 z-[72] w-[26rem]"
      role="alertdialog"
      aria-label={label}
      aria-describedby={description}
      aria-modal="true"
      data-office-modal-panel="true"
    >
      <DialogHeader title={title} onClose={onDismiss} />
      <p
        id={description}
        style={{ columnGap: 12 }}
        className="office-dialog-content grid-cols-[auto_minmax(0,1fr)] whitespace-pre-wrap text-sm [overflow-wrap:anywhere]"
      >
        <img src={images[kind]} width={32} height={32} alt="" />
        <span>{message}</span>
      </p>
      <div className="office-dialog-actions" {...actions}>
        <button
          type={showCancel ? "button" : "submit"}
          onClick={showCancel ? onDismiss : undefined}
          value="accept"
          autoFocus={!showCancel}
          aria-label="OK"
          aria-keyshortcuts="Alt+O"
          className={buttonClass(false)}
          data-held={heldCancel === false}
        >
          {caption("OK", "O")}
        </button>
        {showCancel && (
          <button
            type="submit"
            autoFocus
            aria-label="Cancel"
            aria-keyshortcuts="Alt+C"
            className={buttonClass(true)}
            data-held={heldCancel}
          >
            {caption("Cancel", "C")}
          </button>
        )}
      </div>
    </form>
  );
}
