/** @fileoverview Browser presenter for CUI's SvxSplitTableDlg and Writer's split-width message. */
import { useId, useState } from "react";
import type {
  WriterSplitCellsInput,
  WriterSplitCellsResult,
} from "../../source/uibase/dialog/writer-dialog-controller";
import { WriterDialogHeader } from "./WriterDialogHeader";

/** Renders the native Split and Direction sections with HTML form controls. @param props - Dialog geometry, preference and completion callback. @returns Dialog. */
export function WriterSplitCellsDialog({
  input,
  onClose,
}: Readonly<{
  input?: WriterSplitCellsInput;
  onClose: (result?: WriterSplitCellsResult) => void;
}>): React.JSX.Element {
  const group = useId(),
    title = input ? "Split Cells" : "Writer";
  const [horizontal, setHorizontal] = useState(!input?.defaultVertical || input.maxVertical < 2);
  const [max, setMax] = useState(
    horizontal ? (input?.tableVertical ? 99 : 20) : (input?.maxVertical ?? 2),
  );
  const [count, setCount] = useState("2");
  const [proportional, setProportional] = useState(false);
  const [help, setHelp] = useState(false);
  const value = Number(count),
    valid = Number.isInteger(value) && value >= 2 && value <= max;

  /** Reflects native ToggleHdl and clamps the spin button when changing direction. @param next - Logical horizontal mode. @returns Nothing. */
  function toggle(next: boolean): void {
    const upper = next ? 99 : (input?.maxVertical ?? 2);
    setHorizontal(next);
    setMax(upper);
    if (value > upper) setCount(String(upper));
  }

  /** Closes the request without applying edits, or acknowledges the information message. @returns Nothing. */
  function close(): void {
    onClose();
  }

  return (
    <div
      role={input ? "dialog" : "alertdialog"}
      aria-label={title}
      aria-modal="true"
      data-writer-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4"
      onKeyDown={
        /** Handles the dialog's Escape response. @param event - Dialog key. @returns Nothing. */ (
          event,
        ) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          close();
        }
      }
    >
      <form
        data-writer-modal-panel="true"
        className="w-full max-w-sm bg-white"
        onSubmit={
          /** Accepts the native spin and direction values. @param event - Form submission. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            if (!input) close();
            else if (valid)
              onClose({ count: value, horizontal, proportional: horizontal && proportional });
          }
        }
      >
        <WriterDialogHeader title={title} onClose={close} />
        <div className="writer-dialog-content">
          {input ? (
            <>
              <fieldset className="grid gap-2 rounded border p-3">
                <legend className="px-1 font-bold">Split</legend>
                <label className="flex items-center gap-3 text-sm">
                  Split cell into:
                  <input
                    autoFocus
                    type="number"
                    min={2}
                    max={max}
                    step={1}
                    required
                    className="w-24 rounded border px-2 py-1"
                    value={count}
                    onChange={
                      /** Keeps the spin control's active input. @param event - Count edit. @returns Nothing. */ (
                        event,
                      ) => setCount(event.currentTarget.value)
                    }
                  />
                </label>
              </fieldset>
              <fieldset className="grid gap-2 rounded border p-3">
                <legend className="px-1 font-bold">Direction</legend>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name={group}
                    checked={horizontal}
                    disabled={input.tableVertical && input.maxVertical < 2}
                    onChange={
                      /** Selects logical horizontal. @returns Nothing. */ () => toggle(true)
                    }
                  />
                  {input.tableVertical ? "Vertically" : "Horizontally"}
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name={group}
                    checked={!horizontal}
                    disabled={!input.tableVertical && input.maxVertical < 2}
                    onChange={
                      /** Selects logical vertical. @returns Nothing. */ () => toggle(false)
                    }
                  />
                  {input.tableVertical ? "Horizontally" : "Vertically"}
                </label>
                <label className="flex items-center gap-2 pl-5 text-sm">
                  <input
                    type="checkbox"
                    disabled={!horizontal}
                    checked={proportional}
                    onChange={
                      /** Sets native proportional-height mode. @param event - Checkbox change. @returns Nothing. */ (
                        event,
                      ) => setProportional(event.currentTarget.checked)
                    }
                  />
                  Into equal proportions
                </label>
              </fieldset>
              {help && (
                <p role="note" className="text-sm">
                  Splits the cell or group of cells horizontally or vertically into the number of
                  cells that you enter.
                </p>
              )}
            </>
          ) : (
            <p>Cells cannot be further split.</p>
          )}
        </div>
        <div className="writer-dialog-actions">
          {input && (
            <>
              <button
                type="button"
                className="mr-auto rounded border px-3 py-1"
                onClick={
                  /** Shows the source dialog help text. @returns Nothing. */ () => setHelp(true)
                }
              >
                Help
              </button>
              <button type="button" className="rounded border px-3 py-1" onClick={close}>
                Cancel
              </button>
            </>
          )}
          <button
            type="submit"
            className="writer-dialog-primary"
            autoFocus={!input}
            disabled={input !== undefined && !valid}
          >
            OK
          </button>
        </div>
      </form>
    </div>
  );
}
