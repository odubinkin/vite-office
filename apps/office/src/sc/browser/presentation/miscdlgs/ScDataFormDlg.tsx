/** @fileoverview Native HTML presentation of the Calc record-editing modal. */
import { useReducer, useRef } from "react";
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
    first.current?.focus({ preventScroll: true });
    redraw();
  }

  return (
    <div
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
      <div className="mx-4 mb-4 flex gap-4">
        <div className="flex min-w-0 flex-1 gap-2 rounded border border-slate-300 bg-white p-3">
          <div className="grid max-h-[60vh] min-w-0 flex-1 content-start gap-2 overflow-y-auto">
            {model.entries.map(
              /** Shows the original header and edit fields, skipping hidden columns. @param entry - Native fragment. @param index - Column offset. @returns Browser label and edit, or no field. */
              (entry, index) =>
                entry && (
                  <label
                    key={entry.column}
                    className="grid grid-cols-[minmax(4rem,1fr)_minmax(6rem,1.5fr)] items-center gap-2"
                  >
                    <span>{entry.label}</span>
                    <input
                      type="text"
                      aria-label={entry.label || undefined}
                      className="min-w-0 rounded border border-slate-300 p-1"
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
            className="h-48 w-5 [writing-mode:vertical-lr]"
            min={0}
            max={model.GetUpper()}
            value={model.GetOffset()}
            onChange={
              /** Navigates using the native adjustment offset. @param event - Record slider event. @returns Nothing. */
              (event) => {
                model.Scroll(event.currentTarget.valueAsNumber);
                first.current?.focus({ preventScroll: true });
                redraw();
              }
            }
          />
        </div>
        <div className="flex w-32 shrink-0 flex-col gap-2">
          <output aria-live="polite" className="text-center">
            {model.GetLabel()}
          </output>
          <button
            type="button"
            className="office-dialog-secondary"
            onClick={
              /** Writes the record through the original New button. @returns Nothing. */ () =>
                activate("New")
            }
          >
            New
          </button>
          <button
            type="button"
            className="office-dialog-secondary"
            disabled={!model.CanNext()}
            onClick={/** Deletes the current record. @returns Nothing. */ () => activate("Delete")}
          >
            Delete
          </button>
          <button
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
            type="button"
            className="office-dialog-secondary"
            disabled={!model.CanPrev()}
            onClick={/** Loads the previous record. @returns Nothing. */ () => activate("Previous")}
          >
            Previous Record
          </button>
          <button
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
        <button type="button" className="office-dialog-primary" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
