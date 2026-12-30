/** @fileoverview Zero-digit VCL spin controls on the Calc Calculate page. */
import { useId, useRef, useState } from "react";
import { SpinArrows } from "../../../../svtools/browser/control/SpinArrows";
import { calcSpinRanges, type ScTpCalcOptions } from "../../../source/ui/optdlg/tpcalc";

/** Connected adjustment and page state. */
interface Props {
  readonly model: ScTpCalcOptions;
  readonly field: keyof typeof calcSpinRanges;
  readonly label: string;
  readonly disabled: boolean;
  readonly refresh: () => void;
}

/** Retains editable text while the underlying adjustment stays within its range. @param props - Connected Calculate field. @returns Labeled integer entry and arrows. */
export function ScOptionSpin({ model, field, label, disabled, refresh }: Props): React.JSX.Element {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState<string>();
  const { min, max } = calcSpinRanges[field];
  const value = model[field];

  /** Applies a single step or the FormattedField First/Last action. @param direction - Spin direction. @param boundary - Move to a range endpoint. @returns Nothing. */
  function step(direction: 1 | -1, boundary = false): void {
    model.SetSpinValue(field, boundary ? (direction === 1 ? max : min) : model[field] + direction);
    setDraft(undefined);
    refresh();
  }

  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className={disabled ? "opacity-50" : undefined}>
        {label}
      </label>
      <span className="flex min-w-0">
        <input
          id={id}
          ref={input}
          type="text"
          inputMode="numeric"
          role="spinbutton"
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          disabled={disabled}
          className="w-20 min-w-0 rounded-l border border-slate-300 px-2 py-1 disabled:opacity-50"
          value={draft ?? String(value)}
          onChange={
            /** Keep partial input until commit. @param event - Field edit. @returns Nothing. */ (
              event,
            ) => {
              const text = event.currentTarget.value;
              setDraft(text);
              model.SetSpinValue(field, text);
              refresh();
            }
          }
          onBlur={
            /** Restore formatted digits after focus leaves the entry. @returns Nothing. */ () =>
              setDraft(undefined)
          }
          onKeyDown={
            /** SpinField handles unmodified directional keys. @param event - Entry key. @returns Nothing. */
            (event) => {
              if (
                event.nativeEvent.isComposing ||
                event.ctrlKey ||
                event.altKey ||
                event.metaKey ||
                event.shiftKey
              )
                return;
              const key = event.key;
              if (!["ArrowUp", "ArrowDown", "PageUp", "PageDown"].includes(key)) return;
              event.preventDefault();
              step(
                key === "ArrowUp" || key === "PageUp" ? 1 : -1,
                key === "PageUp" || key === "PageDown",
              );
            }
          }
        />
        <SpinArrows
          input={input}
          label={label}
          disableUp={disabled || value >= max}
          disableDown={disabled || value <= min}
          step={step}
        />
      </span>
    </div>
  );
}
