/** @fileoverview Presents CUI insertrowcolumn.ui for the Writer table shell. */
import { useId, useState } from "react";
import { useDialogButtonKeys, revealDialogOption } from "../../../vcl/browser/dialog-controls";
import { useDialogMnemonics } from "../../../vcl/browser/dialog-mnemonics";
import type { WriterInsertRowColumnResult } from "../../source/uibase/dialog/writer-dialog-controller";
import { WriterDialogHeader } from "./WriterDialogHeader";

/** Presents the original count and position groups. @param props - Dialog mode and completion callbacks. @returns Table insertion dialog. */
export function WriterInsertRowColumnDialog({
  column,
  onClose,
}: Readonly<{
  column: boolean;
  onClose: (result?: WriterInsertRowColumnResult) => void;
}>): React.JSX.Element {
  const title = column ? "Insert Columns" : "Insert Rows";
  const group = useId();
  const [count, setCount] = useState("1");
  const [after, setAfter] = useState(false);
  const [help, setHelp] = useState(false);
  const value = Number(count);
  const valid = Number.isInteger(value) && value >= 1 && value <= 200;
  /** Discards the unaccepted count and position. @returns Nothing. */
  function cancel(): void {
    onClose();
  }
  const { handlers, heldCancel, heldButtonValue } = useDialogButtonKeys(cancel);
  const { caption, onKeyDown, onKeyUp } = useDialogMnemonics();
  return (
    <div
      role="dialog"
      aria-label={title}
      aria-modal="true"
      data-writer-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4"
    >
      <form
        {...handlers}
        onKeyDown={onKeyDown}
        onKeyUp={onKeyUp}
        data-writer-modal-panel="true"
        className="office-dialog-panel writer-table-operation w-full max-w-sm!"
        onSubmit={
          /** Returns the original insertion count and position. @param event - Form submission. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            if (valid) onClose({ count: value, after });
          }
        }
      >
        <WriterDialogHeader title={title} onClose={cancel} />
        <div className="office-dialog-content">
          <fieldset onFocus={revealDialogOption} className="grid min-w-0 gap-2 rounded border p-3">
            <legend className="px-1 font-bold">Insert</legend>
            <label className="flex items-center gap-3 text-sm">
              {caption("Number:", "N")}
              <input
                autoFocus
                type="number"
                aria-label="Number"
                aria-keyshortcuts="Alt+N"
                onFocus={
                  /** Select the spin value for keyboard replacement. @param event - Focused count. @returns Nothing. */ (
                    event,
                  ) => event.currentTarget.select()
                }
                min={1}
                max={200}
                step={1}
                required
                className="min-w-0 w-24 rounded border px-2 py-1"
                value={count}
                onChange={
                  /** Keeps the native spin field's current edit. @param event - Count change. @returns Nothing. */ (
                    event,
                  ) => setCount(event.currentTarget.value)
                }
              />
            </label>
          </fieldset>
          <fieldset onFocus={revealDialogOption} className="grid min-w-0 gap-2 rounded border p-3">
            <legend className="px-1 font-bold">Position</legend>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name={group}
                checked={!after}
                onChange={/** Selects the leading edge. @returns Nothing. */ () => setAfter(false)}
              />
              {column ? "Before selection" : "Above selection"}
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name={group}
                checked={after}
                onChange={/** Selects the trailing edge. @returns Nothing. */ () => setAfter(true)}
              />
              {column ? "After selection" : "Below selection"}
            </label>
          </fieldset>
          {help && (
            <p role="note" className="text-sm">
              Choose the number of {column ? "columns" : "rows"} and where to insert them.
            </p>
          )}
        </div>
        <div className="office-dialog-actions">
          <button
            type="button"
            value="help"
            data-held={heldButtonValue === "help"}
            className="mr-auto data-[held=true]:brightness-90"
            aria-keyshortcuts="Alt+H"
            aria-label="Help"
            onClick={/** Opens help for this mode. @returns Nothing. */ () => setHelp(true)}
          >
            {caption("Help", "H")}
          </button>
          <button
            type="button"
            aria-label="Cancel"
            aria-keyshortcuts="Alt+C"
            className="data-[held=true]:brightness-90"
            data-held={heldCancel && heldButtonValue !== "help"}
            onClick={cancel}
          >
            {caption("Cancel", "C")}
          </button>
          <button
            type="submit"
            className="office-dialog-primary data-[held=true]:brightness-90"
            value="accept"
            aria-label="OK"
            data-held={heldCancel === false}
            aria-keyshortcuts="Alt+O"
            disabled={!valid}
          >
            {caption("OK", "O")}
          </button>
        </div>
      </form>
    </div>
  );
}
