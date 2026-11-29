/** @fileoverview Browser response for the native conditional-format overlap question. */
import { useId } from "react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";

/** Presents the original Yes and No choice, with Yes selected by default. @param props - Response callback. @returns Conditional-format question. */
export function ScCondFormatOverlapDlg({
  onResponse,
}: {
  readonly onResponse: (edit: boolean) => void;
}): React.JSX.Element {
  const title = "Conditional Formatting";
  const description = useId();
  /** Resolves a non-Yes response as in the original conditional-format slot. @returns Nothing. */
  function createOverlap(): void {
    onResponse(false);
  }

  return (
    <form
      role="alertdialog"
      aria-label={title}
      aria-modal="true"
      aria-describedby={description}
      data-office-modal-panel="true"
      className="office-dialog-panel fixed left-1/2 top-1/3 z-[60] w-[min(28rem,calc(100vw-2rem))] -translate-x-1/2"
      onSubmit={
        /** Accepts editing an existing conditional format. @param event - Submit event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          onResponse(true);
        }
      }
      onKeyDown={
        /** Sends the original non-Yes response when the question is dismissed. @param event - Key event. @returns Nothing. */ (
          event,
        ) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          createOverlap();
        }
      }
    >
      <DialogHeader title={title} onClose={createOverlap} />
      <div className="office-dialog-content space-y-2 text-sm" id={description}>
        <p>
          The selected cell already contains conditional formatting. You can either edit the
          existing conditional format or you define a new overlapping conditional format.
        </p>
        <p>Do you want to edit the existing conditional format?</p>
      </div>
      <div className="office-dialog-actions">
        <button type="button" className="office-dialog-secondary" onClick={createOverlap}>
          No
        </button>
        <button type="submit" className="office-dialog-primary" autoFocus>
          Yes
        </button>
      </div>
    </form>
  );
}
