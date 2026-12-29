/** @fileoverview Native Calc string input dialog and sheet-name warning. */
import { useLayoutEffect, useRef, useState } from "react";
import { handleDialogControls } from "../../../vcl/browser/dialog-controls";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
import type { CalcAppendSheetDialog } from "../workflows/calc-insert-sheet-workflow";
import type { CalcRenameSheetDialog } from "../workflows/calc-rename-sheet-workflow";

const invalidName =
  "The sheet name must not:\n• be empty\n• already exist\n• contain [ ] * ? : / \\ \n• use ' (apostrophe) as first or last character.";

/** Presents the original string dialog and retains the draft after an invalid submission. @param props - Source request and replies. @returns Rename dialog. */
export function ScRenameSheetDlg({
  request,
  onCancel,
  onAccept,
}: {
  readonly request: CalcRenameSheetDialog | CalcAppendSheetDialog;
  readonly onCancel: () => void;
  readonly onAccept: (name: string) => void;
}): React.JSX.Element {
  const title = request.kind === "append-sheet" ? "Append Sheet" : "Rename Sheet";
  const [name, setName] = useState(request.name);
  const [warning, setWarning] = useState(!!request.invalid);
  const input = useRef<HTMLInputElement>(null);
  useLayoutEffect(
    /** Focuses and selects the name when the dialog opens or its warning is dismissed. @returns Nothing. */ () => {
      if (warning) return;
      input.current?.focus();
      input.current?.select();
    },
    [warning],
  );

  /** Dismisses the native warning and returns to the same name draft. @returns Nothing. */
  function closeWarning(): void {
    setWarning(false);
  }

  return (
    <>
      <form
        onKeyDownCapture={handleDialogControls}
        className="office-dialog-panel fixed left-1/2 top-24 z-[60] w-[min(31rem,calc(100vw-2rem))] -translate-x-1/2"
        role="dialog"
        aria-label={title}
        aria-modal="true"
        aria-hidden={warning || undefined}
        inert={warning}
        data-office-modal-panel="true"
        onSubmit={
          /** Submits the exact native draft. @param event - Form submit. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            onAccept(name);
          }
        }
        onKeyDown={
          /** Cancels without publishing the rename. @param event - Dialog key. @returns Nothing. */ (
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
        <label className="office-dialog-content flex items-center gap-3">
          Name
          <input
            ref={input}
            value={name}
            className="min-w-0 flex-1 rounded border border-slate-300 px-2 py-1"
            onChange={
              /** Stages the native sheet name. @param event - Name edit. @returns Nothing. */ (
                event,
              ) => setName(event.currentTarget.value)
            }
          />
        </label>
        <div className="office-dialog-actions">
          <button type="button" className="office-dialog-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="office-dialog-primary">
            OK
          </button>
        </div>
      </form>
      {warning && <ScInvalidSheetNameWarning onDismiss={closeWarning} />}
    </>
  );
}

/** Presents the native sheet-name warning shared by the insertion and string dialogs. @param props - Warning dismissal. @returns Sheet-name warning. */
export function ScInvalidSheetNameWarning({
  onDismiss,
}: {
  readonly onDismiss: () => void;
}): React.JSX.Element {
  return (
    <form
      onKeyDownCapture={handleDialogControls}
      onSubmit={
        /** Accepts only the warning, leaving the underlying draft open. @param event - Warning response. @returns Nothing. */
        (event) => {
          event.preventDefault();
          onDismiss();
        }
      }
      className="office-dialog-panel fixed left-1/2 top-1/3 z-[62] w-[min(26rem,calc(100vw-2rem))] -translate-x-1/2"
      role="alertdialog"
      aria-label="Invalid sheet name."
      aria-modal="true"
      data-office-modal-panel="true"
      onKeyDown={
        /** Dismisses only the warning on Escape. @param event - Warning key. @returns Nothing. */ (
          event,
        ) => {
          if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            onDismiss();
          }
        }
      }
    >
      <DialogHeader title="Invalid sheet name." onClose={onDismiss} />
      <p className="office-dialog-content whitespace-pre-wrap text-sm">{invalidName}</p>
      <div className="office-dialog-actions">
        <button type="submit" autoFocus className="office-dialog-primary">
          OK
        </button>
      </div>
    </form>
  );
}
