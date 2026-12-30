/** @fileoverview Browser presenter for CUI's SvxSplitTableDlg and Writer's split-width message. */
import { useId, useState } from "react";
import { useDialogButtonKeys, revealDialogOption } from "../../../vcl/browser/dialog-controls";
import { useDialogMnemonics } from "../../../vcl/browser/dialog-mnemonics";
import horizontalIcon from "../../../icon-themes/colibre_svg/svx/res/zetlhor2.svg";
import verticalIcon from "../../../icon-themes/colibre_svg/svx/res/zetlver2.svg";
import infoIcon from "../../../icon-themes/colibre_svg/vcl/res/infobox.svg";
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

  const { handlers, heldCancel, heldButtonValue } = useDialogButtonKeys(close);
  const { caption, onKeyDown, onKeyUp } = useDialogMnemonics();
  return (
    <div
      role={input ? "dialog" : "alertdialog"}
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
        <div className="office-dialog-content">
          {input ? (
            <>
              <fieldset
                onFocus={revealDialogOption}
                className="grid min-w-0 gap-2 rounded border p-3"
              >
                <legend className="px-1 font-bold">Split</legend>
                <label className="flex items-center gap-3 text-sm">
                  {caption("Split cell into:", "S")}
                  <input
                    autoFocus
                    type="number"
                    aria-label="Split cell into:"
                    aria-keyshortcuts="Alt+S"
                    onFocus={
                      /** Select the spin value for keyboard replacement. @param event - Focused count. @returns Nothing. */ (
                        event,
                      ) => event.currentTarget.select()
                    }
                    min={2}
                    max={max}
                    step={1}
                    required
                    className="min-w-0 w-24 rounded border px-2 py-1"
                    value={count}
                    onChange={
                      /** Keeps the spin control's active input. @param event - Count edit. @returns Nothing. */ (
                        event,
                      ) => setCount(event.currentTarget.value)
                    }
                  />
                </label>
              </fieldset>
              <fieldset
                onFocus={revealDialogOption}
                className="grid min-w-0 gap-2 rounded border p-3"
              >
                <legend className="px-1 font-bold">Direction</legend>
                <label className="flex items-center gap-2 text-sm">
                  <img alt="" src={horizontalIcon} width={16} height={16} />
                  <input
                    type="radio"
                    aria-label={input.tableVertical ? "Vertically" : "Horizontally"}
                    aria-keyshortcuts={"Alt+" + (input.tableVertical ? "V" : "O")}
                    name={group}
                    checked={horizontal}
                    disabled={input.tableVertical && input.maxVertical < 2}
                    onChange={
                      /** Selects logical horizontal. @returns Nothing. */ () => toggle(true)
                    }
                  />
                  {caption(
                    input.tableVertical ? "Vertically" : "Horizontally",
                    input.tableVertical ? "V" : "O",
                  )}
                </label>
                <label className="flex items-center gap-2 pl-6 text-sm">
                  <input
                    type="checkbox"
                    aria-label="Into equal proportions"
                    aria-keyshortcuts="Alt+I"
                    disabled={!horizontal}
                    checked={proportional}
                    onChange={
                      /** Sets native proportional-height mode. @param event - Checkbox change. @returns Nothing. */ (
                        event,
                      ) => setProportional(event.currentTarget.checked)
                    }
                  />
                  {caption("Into equal proportions", "I")}
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <img alt="" src={verticalIcon} width={16} height={16} />
                  <input
                    type="radio"
                    aria-label={input.tableVertical ? "Horizontally" : "Vertically"}
                    aria-keyshortcuts={"Alt+" + (input.tableVertical ? "O" : "V")}
                    name={group}
                    checked={!horizontal}
                    disabled={!input.tableVertical && input.maxVertical < 2}
                    onChange={
                      /** Selects logical vertical. @returns Nothing. */ () => toggle(false)
                    }
                  />
                  {caption(
                    input.tableVertical ? "Horizontally" : "Vertically",
                    input.tableVertical ? "O" : "V",
                  )}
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
            <p className="flex items-start gap-3">
              <img alt="" src={infoIcon} width={32} height={32} />
              <span>Cells cannot be further split.</span>
            </p>
          )}
        </div>
        <div className="office-dialog-actions">
          {input && (
            <>
              <button
                type="button"
                value="help"
                data-held={heldButtonValue === "help"}
                className="mr-auto data-[held=true]:brightness-90"
                aria-keyshortcuts="Alt+H"
                aria-label="Help"
                onClick={
                  /** Shows the source dialog help text. @returns Nothing. */ () => setHelp(true)
                }
              >
                {caption("Help", "H")}
              </button>
              <button
                type="button"
                aria-label="Cancel"
                aria-keyshortcuts="Alt+C"
                className="data-[held=true]:brightness-90"
                data-held={heldCancel && heldButtonValue !== "help"}
                onClick={close}
              >
                {caption("Cancel", "C")}
              </button>
            </>
          )}
          <button
            type="submit"
            className="office-dialog-primary data-[held=true]:brightness-90"
            value="accept"
            aria-label="OK"
            data-held={heldCancel === false}
            aria-keyshortcuts={input ? undefined : "Alt+O"}
            autoFocus={!input}
            disabled={input !== undefined && !valid}
          >
            {input ? "OK" : caption("OK", "O")}
          </button>
        </div>
      </form>
    </div>
  );
}
