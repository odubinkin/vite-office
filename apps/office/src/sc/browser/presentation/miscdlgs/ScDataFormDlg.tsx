/** @fileoverview Native HTML presentation of the Calc record-editing modal. */
import { useReducer, useRef } from "react";
import { handleDialogControls } from "../../../../vcl/browser/dialog-controls";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import type { ScDataFormDlg as DataFormModel } from "../../../source/ui/miscdlgs/datafdlg";

/** Original modal draft and workbook command callbacks. */
interface Props {
  readonly model: DataFormModel;
  readonly onClose: () => void;
  readonly onApply: (command: "New" | "Delete") => boolean;
}

/** Presents the original data grid, record scrollbar, status and buttons. @param props - Form model and response callbacks. @returns Modal dialog. */
export function ScDataFormDlg({ model, onClose, onApply }: Props): React.JSX.Element {
  const [, redraw] = useReducer(
    /** Renders a new source form state. @param revision - Current render revision. @returns Next revision. */
    (revision: number) => revision + 1,
    0,
  );
  const first = useRef<HTMLInputElement>(null);

  /** Applies a visible record edit or navigation and follows native focus restoration. @param command - Original record operation. @returns Nothing. */
  function activate(command: "Previous" | "Next" | "New" | "Delete"): void {
    if (command === "New" || command === "Delete") {
      if (!onApply(command)) return;
    } else model[command]();
    first.current?.focus();
    redraw();
  }

  return (
    <form
      onKeyDownCapture={handleDialogControls}
      onSubmit={
        /** Applies the native default New action from a record field. @param event - Form submission. @returns Nothing. */
        (event) => {
          event.preventDefault();
          activate("New");
        }
      }
      role="dialog"
      aria-label="Data Form"
      aria-modal="true"
      data-office-modal="true"
      className="office-dialog-panel fixed left-1/2 top-1/2 z-[60] w-[38rem] max-w-[calc(100vw-1rem)] -translate-x-1/2 -translate-y-1/2"
      onKeyDown={
        /** Closes the native modal on Escape without capturing typing. @param event - Browser key event. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          onClose();
        }
      }
    >
      <DialogHeader title="Data Form" onClose={onClose} />
      <div className="office-dialog-content grid-cols-1 sm:grid-cols-[minmax(0,1fr)_11rem]">
        <div className="flex items-start gap-2 rounded-xl border border-slate-200 p-2 sm:p-3">
          <div className="grid flex-1 grid-cols-1 content-start gap-2">
            {model.entries.map(
              /** Shows the original header and edit fields, skipping hidden columns. @param entry - Native fragment. @param index - Column offset. @returns Browser label and edit, or no field. */
              (entry, index) =>
                entry && (
                  <label
                    key={entry.column}
                    className="grid grid-cols-1 items-center gap-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] sm:gap-2"
                  >
                    <span className="wrap-anywhere empty:hidden sm:empty:block">{entry.label}</span>
                    <input
                      type="text"
                      aria-label={entry.label || undefined}
                      className="w-full"
                      ref={index === 0 ? first : undefined}
                      autoFocus={index === 0}
                      value={entry.value}
                      onChange={
                        /** Updates the original transient edit. @param event - Browser event. @returns Nothing. */
                        (event) => {
                          model.Edit(index, event.currentTarget.value);
                          redraw();
                        }
                      }
                    />
                  </label>
                ),
            )}
          </div>
          <input
            type="range"
            aria-label="Record position"
            aria-orientation="vertical"
            className="sticky top-0 h-36 w-6 shrink-0 p-0! [writing-mode:vertical-lr] sm:h-48"
            min={0}
            max={model.GetUpper()}
            value={model.GetOffset()}
            onChange={
              /** Navigates using the native adjustment offset. @param event - Record slider event. @returns Nothing. */
              (event) => {
                model.Scroll(event.currentTarget.valueAsNumber);
                first.current?.focus();
                redraw();
              }
            }
          />
        </div>
        <div
          role="group"
          aria-label="Record actions"
          className="grid grid-cols-2 content-start gap-2 wrap-anywhere sm:grid-cols-1"
        >
          <output aria-live="polite" className="col-span-full text-center">
            {model.GetLabel()}
          </output>
          <button
            type="submit"
            aria-keyshortcuts="Alt+N"
            className="office-dialog-secondary col-span-full"
          >
            New
          </button>
          <button
            aria-keyshortcuts="Alt+D"
            type="button"
            className="office-dialog-secondary"
            disabled={!model.CanNext()}
            onClick={/** Deletes the current record. @returns Nothing. */ () => activate("Delete")}
          >
            Delete
          </button>
          <button
            aria-keyshortcuts="Alt+R"
            type="button"
            className="office-dialog-secondary"
            disabled={!model.CanRestore()}
            onClick={
              /** Restores the current record's saved fields. @returns Nothing. */ () => {
                model.FillCtrls();
                redraw();
              }
            }
          >
            Restore
          </button>
          <button
            aria-keyshortcuts="Alt+P"
            type="button"
            className="office-dialog-secondary"
            disabled={!model.CanPrev()}
            onClick={/** Loads the previous record. @returns Nothing. */ () => activate("Previous")}
          >
            Previous Record
          </button>
          <button
            aria-keyshortcuts="Alt+X"
            type="button"
            className="office-dialog-secondary"
            disabled={!model.CanNext()}
            onClick={/** Loads the next record. @returns Nothing. */ () => activate("Next")}
          >
            Next Record
          </button>
        </div>
      </div>
      <div className="office-dialog-actions">
        <button type="button" className="office-dialog-secondary mr-auto" disabled>
          Help
        </button>
        <button
          type="button"
          aria-keyshortcuts="Alt+C"
          className="office-dialog-primary"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </form>
  );
}
