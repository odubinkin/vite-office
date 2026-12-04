/** @fileoverview Native browser numeric spin controls for Calc statistical dialogs. */
import { ChevronDown, ChevronUp } from "lucide-react";
import { useId, useRef, useState } from "react";

/** Original adjustable numeric entry and step. */
export interface SpinAdjustment {
  readonly label: string;
  readonly min: number;
  readonly max: number;
  readonly step: number;
  readonly digits: number;
}

/** Renders one original spin button with editable decimals and native arrow steps. @param props - Bound value, caption and adjustment. @returns Numeric edit. */
export function NumberSpin({
  settings,
  value,
  disabled,
  horizontal,
  onChange,
}: {
  readonly settings: SpinAdjustment;
  readonly value: number;
  readonly disabled?: boolean;
  readonly horizontal?: boolean;
  readonly onChange?: (value: number) => void;
}): React.JSX.Element {
  const [draft, setDraft] = useState<string>();
  const [editing, setEditing] = useState(false);
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  /** Steps by the original adjustment from its current normalized value. @param direction - Increment or decrement. @returns Nothing. */
  function Step(direction: number): void {
    const next = Math.min(settings.max, Math.max(settings.min, value + direction * settings.step));
    setDraft(next.toFixed(settings.digits));
    onChange?.(next);
  }
  return (
    <div className={horizontal ? "grid grid-cols-[1fr_10rem] items-center gap-3" : undefined}>
      <label htmlFor={id}>{settings.label}</label>
      <div className="relative">
        <input
          id={id}
          ref={input}
          type="number"
          className="office-input block w-full appearance-none pr-7 [&::-webkit-inner-spin-button]:appearance-none"
          value={editing && draft !== undefined ? draft : value.toFixed(settings.digits)}
          min={settings.min}
          max={settings.max}
          step={settings.step}
          disabled={disabled}
          onKeyDown={
            /** Applies the original keyboard spin action. @param event - Numeric key. @returns Nothing. */
            (event) => {
              if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
              event.preventDefault();
              Step(event.key === "ArrowUp" ? 1 : -1);
            }
          }
          onChange={
            /** Stores the typed number while allowing partial numeric text. @param event - Number edit. @returns Nothing. */
            (event) => {
              const number = event.currentTarget.valueAsNumber;
              if (!Number.isFinite(number)) {
                setDraft(event.currentTarget.value);
                return;
              }
              const bounded = Math.min(settings.max, Math.max(settings.min, number));
              setDraft(
                bounded === number ? event.currentTarget.value : bounded.toFixed(settings.digits),
              );
              onChange?.(bounded);
            }
          }
          onFocus={
            /** Keeps transient text only while editing the numeric field. @returns Nothing. */
            () => setEditing(true)
          }
          onBlur={
            /** Displays the normalized number on blur. @returns Nothing. */
            () => {
              setEditing(false);
              setDraft(undefined);
            }
          }
        />
        <div className="absolute inset-y-1 right-1 flex w-5 flex-col">
          {([1, -1] as const).map(
            /** Presents each original spinner direction. @param direction - Adjustment sign. @returns Spin control. */
            (direction) => (
              <button
                key={direction}
                type="button"
                tabIndex={-1}
                aria-label={(direction === 1 ? "Increase " : "Decrease ") + settings.label}
                disabled={disabled}
                className="flex min-h-0 flex-1 items-center justify-center rounded enabled:hover:bg-slate-100 disabled:opacity-50"
                onClick={
                  /** Steps from the displayed value and restores numeric focus. @returns Nothing. */
                  () => {
                    input.current?.focus();
                    Step(direction);
                  }
                }
              >
                {direction === 1 ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
