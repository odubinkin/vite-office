/** @fileoverview React presentation of native ColWidthDialog/RowHeightDialog over the source ScMetricInputDlg and shared Writer dialog styling. */
import { SpinArrows } from "../../../svtools/browser/control/SpinArrows";
import { useDialogButtonKeys } from "../../../vcl/browser/dialog-controls";
import { useEffect, useRef, useState, useId } from "react";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
import { FieldUnit } from "../../../tools/inc/fldunit";
import {
  getSystemDecimalSeparator,
  getSystemDecimalSeparatorAlternate,
} from "../../../unotools/source/misc/syslocale";
import type { ScMetricInputDlg as NativeDialog } from "../../source/ui/miscdlgs/mtrindlg";
/** Native dialog result callbacks and real numeric owner. */
export interface ScMetricInputDlgProps {
  readonly model: NativeDialog;
  readonly onCancel: () => void;
  readonly onSubmit: (twips: number) => void;
}
/** Presents native dimension/default controls;only temporary text is React state. @param props - Actual dialog and completion. @returns Modal. */
export function ScMetricInputDlg({
  model,
  onCancel,
  onSubmit,
}: ScMetricInputDlgProps): React.JSX.Element {
  const width =
      model.dialogName === "ColWidthDialog" || model.dialogName === "OptimalColWidthDialog",
    optimal = model.dialogName.startsWith("Optimal"),
    dimension = width ? "Column Width" : "Row Height",
    title = optimal ? "Optimal " + dimension : dimension,
    label = optimal ? "Add" : width ? "Width" : "Height",
    scale = 10 ** model.decimals;
  const decimal = getSystemDecimalSeparator(),
    alternate = getSystemDecimalSeparatorAlternate(),
    valueId = useId(),
    input = useRef<HTMLInputElement>(null),
    [minimum, maximum] = model.value.get_range(FieldUnit.NONE);
  /** Source two-digit bounded CM/INCH formatting;the native one-metre domain never needs grouping. @returns Native display text. */
  function format(): string {
    const value = model.value.get_value(FieldUnit.NONE);
    return (
      (Number(value) / scale).toFixed(model.decimals).replace(".", decimal) +
      (model.unit === FieldUnit.INCH ? "″" : " cm")
    );
  }
  const { handlers } = useDialogButtonKeys();
  const [text, setText] = useState(format),
    [isDefault, setDefault] = useState(model.IsDefault());
  useEffect(
    /** Native width entry receives initial focus and selection. @returns Nothing. */ () => {
      input.current?.focus();
      input.current?.select();
    },
    [],
  );
  /** Reconciles accepted native parser output or restores last valid value. @returns Nothing. */
  function update(): void {
    model.value.set_text(text, decimal, alternate);
    setText(format());
    setDefault(model.IsDefault());
  }
  /** Applies a VCL formatted step or range endpoint. @param direction - Step sign. @param boundary - Whether to jump to an endpoint. @returns Nothing. */
  function step(direction: 1 | -1, boundary = false): void {
    model.value.set_text(text, decimal, alternate);
    model.value.StepFormatted(direction, boundary);
    setText(format());
    setDefault(model.IsDefault());
  }
  return (
    <div
      role="dialog"
      aria-label={title}
      aria-modal="true"
      data-office-modal="true"
      className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/50 p-4 max-sm:p-2 backdrop-blur-[2px]"
      onKeyDown={
        /** Native Escape cancellation. @param event - Key. @returns Nothing. */ (event) => {
          if (event.key === "Escape") {
            event.stopPropagation();
            onCancel();
          }
        }
      }
    >
      <form
        {...handlers}
        data-office-modal-panel="true"
        className="office-dialog-form office-dialog-panel w-full max-w-md!"
        onSubmit={
          /** Accepts parsed native metric twips. @param event - Submission. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            update();
            onSubmit(model.GetInputValue());
          }
        }
      >
        <DialogHeader title={title} onClose={onCancel} />
        <div className="office-dialog-content grid gap-4">
          <div className="grid gap-1 text-sm font-semibold text-slate-700">
            <label htmlFor={valueId}>{label}</label>
            <div className="flex overflow-hidden rounded-md border border-slate-300">
              <input
                ref={input}
                id={valueId}
                role="spinbutton"
                inputMode="decimal"
                aria-valuemin={Number(minimum) / scale}
                aria-valuemax={Number(maximum) / scale}
                aria-valuenow={Number(model.value.get_value(FieldUnit.NONE)) / scale}
                aria-valuetext={text}
                aria-label={label}
                aria-description={
                  optimal
                    ? width
                      ? "Defines additional spacing between the longest entry in a column and the vertical column borders."
                      : "Sets additional spacing between the largest character in a row and the cell boundaries."
                    : width
                      ? "Enter the column width that you want to use."
                      : "Enter the row height that you want to use."
                }
                className="min-w-0 flex-1 px-3 py-2 font-normal outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
                value={text}
                onBlur={update}
                onChange={
                  /** Retains editable text while native parsing updates the default checkbox. @param event - Input. @returns Nothing. */ (
                    event,
                  ) => {
                    setText(event.target.value);
                    model.value.set_text(event.target.value, decimal, alternate);
                    setDefault(model.IsDefault());
                  }
                }
                onKeyDown={
                  /** Unmodified arrows step and page keys move to the range endpoints. @param event - Key. @returns Nothing. */ (
                    event,
                  ) => {
                    if (
                      event.altKey ||
                      event.ctrlKey ||
                      event.metaKey ||
                      event.shiftKey ||
                      event.nativeEvent.isComposing
                    )
                      return;
                    const key = event.key;
                    if (["ArrowUp", "ArrowDown", "PageUp", "PageDown"].includes(key)) {
                      event.preventDefault();
                      step(key === "ArrowUp" || key === "PageUp" ? 1 : -1, key.startsWith("Page"));
                    }
                  }
                }
              />
              <SpinArrows
                input={input}
                label={label.toLowerCase()}
                step={step}
                disableUp={model.value.get_value(FieldUnit.NONE) >= maximum}
                disableDown={model.value.get_value(FieldUnit.NONE) <= minimum}
              />
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              aria-keyshortcuts="Alt+D"
              checked={isDefault}
              onChange={
                /** Original user toggle saves/restores the previous native value. @param event - Toggle. @returns Nothing. */ (
                  event,
                ) => {
                  model.SetDefValHdl(event.target.checked);
                  setText(format());
                  setDefault(model.IsDefault());
                }
              }
            />
            Default value
          </label>
        </div>
        <div className="office-dialog-actions">
          <button type="button" className="office-dialog-secondary mr-auto" disabled>
            Help
          </button>
          <button type="button" className="office-dialog-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="office-dialog-primary">
            OK
          </button>
        </div>
      </form>
    </div>
  );
}
