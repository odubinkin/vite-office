/** @fileoverview Modeless browser presentation of the native Calc Random Number Generator. */
import { ChevronDown, ChevronUp } from "lucide-react";
import { useId, useImperativeHandle, useReducer, useRef, useState, type Ref } from "react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import { ScAddress, ScRange } from "../../../inc/address";
import {
  randomDistributions,
  type RandomParameter,
  type ScRandomNumberGeneratorDialog as Model,
} from "../../../source/ui/StatisticsDialogs/RandomNumberGeneratorDialog";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";

const title = "Random Number Generator";
const groupClass = "rounded border border-slate-200 px-3 pb-3";

/** Original child window plus its grid pick and action handlers. */
interface Props {
  readonly model: Model;
  readonly referenceInput: Ref<ScPrintReferenceInput>;
  readonly onReference: (range: ScRange | undefined) => void;
  readonly onClose: () => void;
  readonly onGenerate: (close: boolean) => void;
}

/** Renders the native Data, Random Number Generator and Options groups. @param props - Modeless child bindings. @returns Dialog presentation. */
export function ScRandomNumberGeneratorDialog({
  model,
  referenceInput,
  onReference,
  onClose,
  onGenerate,
}: Props): React.JSX.Element {
  const [, redraw] = useReducer(
    /** Updates the presentation after modifying the original draft. @param sequence - Current revision. @returns Next revision. */
    (sequence: number) => sequence + 1,
    0,
  );
  const [collapsed, setCollapsed] = useState(false);
  const edit = useRef<HTMLInputElement>(null);
  const anchor = useRef<
    | {
        position: ScAddress;
        kind: Parameters<ScPrintReferenceInput["Start"]>[1];
      }
    | undefined
  >(undefined);

  /** Projects the current native reference picked from the grid. @param position - Current grid endpoint. @returns Nothing. */
  function Move(position: ScAddress): void {
    const first = anchor.current;
    if (!first) return;
    const rows = first.kind === "row" || first.kind === "all";
    const columns = first.kind === "column" || first.kind === "all";
    const range = new ScRange(
      rows ? 0 : first.position.Col(),
      columns ? 0 : first.position.Row(),
      first.position.Tab(),
      rows ? model.document.MaxCol() : position.Col(),
      columns ? model.document.MaxRow() : position.Row(),
      position.Tab(),
    );
    range.PutInOrder();
    model.SetReference(range);
    onReference(range);
    redraw();
  }

  useImperativeHandle(
    referenceInput,
    /** Connects the active reference edit to the worksheet picking gesture. @returns Original grid reference handle. */
    () => ({
      /** Begins a native reference selection. @param position - Start of the reference. @param kind - Grid surface. @returns Nothing. */
      Start(position, kind) {
        anchor.current = { position, kind };
        Move(position);
      },
      Move,
      /** Returns focus to the original range edit after selection. @returns Nothing. */
      End() {
        anchor.current = undefined;
        setCollapsed(false);
        edit.current?.focus({ preventScroll: true });
      },
    }),
  );

  const [first, second] = model.GetParameters();
  return (
    <form
      noValidate
      role="dialog"
      aria-label={title}
      aria-modal="false"
      className="office-dialog-panel fixed right-6 top-36 z-[60] w-[32rem] max-w-[calc(100vw-2rem)]"
      onKeyDown={
        /** Closes the reference edit or the child when Escape is pressed. @param event - Keyboard event. @returns Nothing. */ (
          event,
        ) => {
          if (event.key !== "Escape") return;
          event.stopPropagation();
          if (collapsed) setCollapsed(false);
          else onClose();
        }
      }
      onSubmit={
        /** Applies the original OK action. @param event - Form submit event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          if (model.range && !collapsed) onGenerate(true);
        }
      }
    >
      <DialogHeader title={title} onClose={onClose} />
      <div className="office-dialog-body flex flex-col gap-3">
        <fieldset className={groupClass}>
          <legend>Data</legend>
          <div className="flex items-end gap-2">
            <label className="grow">
              Cell range:
              <input
                ref={edit}
                autoFocus
                className="office-input block w-full"
                value={model.rangeText}
                onChange={
                  /** Accepts native worksheet range spelling. @param event - Range edit. @returns Nothing. */ (
                    event,
                  ) => {
                    model.SetRangeText(event.currentTarget.value);
                    onReference(model.range);
                    redraw();
                  }
                }
              />
            </label>
            <button
              type="button"
              className="office-dialog-secondary"
              aria-label={collapsed ? "Expand dialog" : "Select cell range"}
              aria-expanded={!collapsed}
              onClick={
                /** Toggles the original reference button display. @returns Nothing. */ () => {
                  setCollapsed(!collapsed);
                  edit.current?.focus({ preventScroll: true });
                }
              }
            >
              {collapsed ? "↕" : "↖"}
            </button>
          </div>
        </fieldset>
        {!collapsed && (
          <>
            <fieldset className={groupClass + " grid grid-cols-2 gap-2"}>
              <legend>Random Number Generator</legend>
              <label className="col-span-2">
                Distribution:
                <select
                  className="office-input block w-full"
                  value={model.distribution}
                  onChange={
                    /** Applies the original distribution's field constraints. @param event - Distribution selector. @returns Nothing. */ (
                      event,
                    ) => {
                      model.SetDistribution(Number(event.currentTarget.value));
                      redraw();
                    }
                  }
                >
                  {randomDistributions.map(
                    /** Presents a native distribution choice. @param entry - ID and source caption. @returns Combo item. */
                    ([id, label]) => (
                      <option key={id} value={id}>
                        {label}
                      </option>
                    ),
                  )}
                </select>
              </label>
              <NumberSpin
                key={model.distribution}
                settings={first}
                value={model.first}
                onChange={
                  /** Updates the first native parameter and its coupled maximum. @param value - Entered number. @returns Nothing. */ (
                    value,
                  ) => {
                    model.SetParameter(0, value);
                    redraw();
                  }
                }
              />
              {second && (
                <NumberSpin
                  key={model.distribution + "-second"}
                  settings={second}
                  value={model.second}
                  onChange={
                    /** Updates the second parameter and its coupled minimum. @param value - Entered number. @returns Nothing. */ (
                      value,
                    ) => {
                      model.SetParameter(1, value);
                      redraw();
                    }
                  }
                />
              )}
            </fieldset>
            <fieldset className={groupClass + " grid grid-cols-2 items-center gap-2"}>
              <legend>Options</legend>
              <label>
                <input
                  type="checkbox"
                  checked={model.customSeed}
                  onChange={
                    /** Toggles the source custom seed control. @param event - Seed toggle. @returns Nothing. */ (
                      event,
                    ) => {
                      model.EnableSeed(event.currentTarget.checked);
                      redraw();
                    }
                  }
                />{" "}
                Enable custom seed
              </label>
              <NumberSpin
                settings={{ label: "Seed:", min: 0, max: 10000000000, step: 1, digits: 0 }}
                value={model.seed}
                disabled={!model.customSeed}
                onChange={
                  /** Reads the original unsigned seed adjustment. @param value - Native numeric edit. @returns Nothing. */ (
                    value,
                  ) => {
                    model.SetSeed(value);
                    redraw();
                  }
                }
              />
              <label>
                <input
                  type="checkbox"
                  checked={model.rounding}
                  onChange={
                    /** Toggles the original rounding adjustment. @param event - Rounding toggle. @returns Nothing. */ (
                      event,
                    ) => {
                      model.EnableRounding(event.currentTarget.checked);
                      redraw();
                    }
                  }
                />{" "}
                Enable rounding
              </label>
              <NumberSpin
                settings={{ label: "Decimal places:", min: 1, max: 255, step: 1, digits: 0 }}
                value={model.decimalPlaces}
                disabled={!model.rounding}
                onChange={
                  /** Reads the original decimal place adjustment. @param value - Native numeric edit. @returns Nothing. */ (
                    value,
                  ) => {
                    model.SetDecimalPlaces(value);
                    redraw();
                  }
                }
              />
            </fieldset>
          </>
        )}
      </div>
      {!collapsed && (
        <div className="office-dialog-actions">
          <button type="button" className="office-dialog-secondary mr-auto" disabled>
            Help
          </button>
          <button
            type="button"
            className="office-dialog-secondary"
            disabled={!model.range}
            onClick={
              /** Generates another selection without closing the child. @returns Nothing. */ () =>
                onGenerate(false)
            }
          >
            Apply
          </button>
          <button type="submit" className="office-dialog-primary" disabled={!model.range}>
            OK
          </button>
          <button type="button" className="office-dialog-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      )}
    </form>
  );
}

/** Renders one original spin button with editable decimals and native arrow steps. @param props - Bound value, caption and adjustment. @returns Numeric edit. */
function NumberSpin({
  settings,
  value,
  disabled,
  onChange,
}: {
  readonly settings: RandomParameter;
  readonly value: number;
  readonly disabled?: boolean;
  readonly onChange: (value: number) => void;
}): React.JSX.Element {
  const [draft, setDraft] = useState<string>();
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  /** Steps by the original adjustment from its current normalized value. @param direction - Increment or decrement. @returns Nothing. */
  function Step(direction: number): void {
    const next = Math.min(settings.max, Math.max(settings.min, value + direction * settings.step));
    setDraft(next.toFixed(settings.digits));
    onChange(next);
  }
  return (
    <div>
      <label htmlFor={id}>{settings.label}</label>
      <div className="relative">
        <input
          id={id}
          ref={input}
          type="number"
          className="office-input block w-full appearance-none pr-7 [&::-webkit-inner-spin-button]:appearance-none"
          value={draft ?? value.toFixed(settings.digits)}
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
              setDraft(event.currentTarget.value);
              const number = event.currentTarget.valueAsNumber;
              if (Number.isFinite(number)) onChange(number);
            }
          }
          onBlur={
            /** Displays the normalized number on blur. @returns Nothing. */
            () => setDraft(undefined)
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
