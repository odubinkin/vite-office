/** @fileoverview Browser radio and spin controls from the native Insert Cells and Delete Cells resources. */
import { useId, useLayoutEffect, useRef, useState } from "react";
import { useDialogButtonKeys, revealDialogOption } from "../../../vcl/browser/dialog-controls";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
import type { ScDeleteCellDlg } from "../../source/ui/miscdlgs/delcldlg";
import {
  MAX_INS_CELLS,
  ScInsertCellDlg,
  type ScCellShiftAnswer,
} from "../../source/ui/miscdlgs/inscldlg";
import type { CalcCellShiftWorkflow } from "../workflows/calc-cell-shift-workflow";
import { useCalcDialog } from "./use-calc-dialog";

/** Renders the current original structural dialog and connects its typed broker. @param props - Active Calc workflow. @param props.workflow - Structural command owner. @returns Active dialog. */
export function ScCellShiftDialogHost({
  workflow,
}: {
  readonly workflow: CalcCellShiftWorkflow;
}): React.JSX.Element | null {
  const active = useCalcDialog(workflow.dialogs);
  if (!active) return null;
  return (
    <ScCellShiftDlg
      key={active.id}
      model={active.request}
      onCancel={
        /** Cancels the original modal. @returns Nothing. */ () => {
          workflow.dialogs.Cancel(active.id);
        }
      }
      onSubmit={
        /** Completes the matching live request. @param result - Native flags and count. @returns Nothing. */
        (result) => {
          workflow.dialogs.Complete(active.id, result);
        }
      }
    />
  );
}

/** Displays the original Selection group and confirmation actions on browser controls. @param props - Native dialog bindings. @param props.model - Original dialog model. @param props.onCancel - Cancel callback. @param props.onSubmit - Submit callback. @returns Modal. */
function ScCellShiftDlg({
  model,
  onCancel,
  onSubmit,
}: {
  readonly model: ScInsertCellDlg | ScDeleteCellDlg;
  readonly onCancel: () => void;
  readonly onSubmit: (result: ScCellShiftAnswer) => void;
}): React.JSX.Element {
  const { handlers, heldCancel } = useDialogButtonKeys();
  const group = useId();
  const focus = useRef<HTMLInputElement>(null);
  const [selected, setSelected] = useState(model.GetSelection());
  useLayoutEffect(
    /** Focuses the original selected button on opening. @returns Nothing. */
    () => focus.current?.focus(),
    [],
  );
  const insert = model instanceof ScInsertCellDlg ? model : undefined;
  return (
    <div
      role="dialog"
      aria-label={model.title}
      aria-modal="true"
      data-office-modal="true"
      className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
      onKeyDown={
        /** Cancels from any original widget. @param event - Keyboard input. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          onCancel();
        }
      }
    >
      <form
        {...handlers}
        data-office-modal-panel="true"
        className="office-dialog-form w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onSubmit={
          /** Returns the original chosen direction and count. @param event - Form submission. @returns Nothing. */
          (event) => {
            event.preventDefault();
            onSubmit(model.Accept());
          }
        }
      >
        <DialogHeader title={model.title} onClose={onCancel} />
        <div className="office-dialog-content">
          <fieldset onFocus={revealDialogOption} className="grid gap-2 text-sm text-slate-700">
            <legend className="mb-2 font-semibold">Selection</legend>
            {model.choices.map(
              /** Renders one radio and its corresponding native count, where present. @param choice - Source widget state. @returns Radio row. */
              ({ flag, label, enabled, mnemonic }) => (
                <div key={flag} className="flex min-h-8 items-center justify-between gap-3">
                  <label className="flex items-center gap-2">
                    <input
                      ref={selected === flag ? focus : undefined}
                      type="radio"
                      name={group}
                      aria-keyshortcuts={mnemonic ? `Alt+${mnemonic}` : undefined}
                      checked={selected === flag}
                      disabled={!enabled}
                      onChange={
                        /** Updates the native radio and spin sensitivity. @returns Nothing. */
                        () => {
                          model.Select(flag);
                          setSelected(model.GetSelection());
                        }
                      }
                    />
                    {label}
                  </label>
                  {insert && (flag === "R" || flag === "C") && (
                    <input
                      className="w-20 rounded-md border border-slate-300 px-2 py-1 disabled:bg-slate-50"
                      type="number"
                      aria-label={flag === "R" ? "Number of rows" : "Number of columns"}
                      defaultValue={1}
                      min={1}
                      max={MAX_INS_CELLS}
                      step={1}
                      required
                      disabled={!insert.IsCountEnabled(flag)}
                      onChange={
                        /** Updates the selected native spin value through the number field. @param event - Numeric input. @returns Nothing. */
                        (event) => {
                          const value = event.currentTarget.valueAsNumber;
                          if (Number.isFinite(value)) insert.SetCount(flag, value);
                        }
                      }
                    />
                  )}
                </div>
              ),
            )}
          </fieldset>
        </div>
        <div className="office-dialog-actions">
          <button type="button" className="office-dialog-secondary mr-auto" disabled>
            Help
          </button>
          <button type="button" className="office-dialog-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button
            type="submit"
            className="office-dialog-primary data-[held=true]:brightness-90"
            data-held={heldCancel === false}
          >
            OK
          </button>
        </div>
      </form>
    </div>
  );
}
