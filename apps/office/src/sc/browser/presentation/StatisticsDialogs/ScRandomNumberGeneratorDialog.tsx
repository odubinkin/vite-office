/** @fileoverview Modeless browser presentation of the native Calc Random Number Generator. */
import { useReducer, useRef, useState, type Ref } from "react";
import { ScReferenceRow } from "../ScReferenceRow";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import type { ScRange } from "../../../inc/address";
import {
  randomDistributions,
  type ScRandomNumberGeneratorDialog as Model,
} from "../../../source/ui/StatisticsDialogs/RandomNumberGeneratorDialog";
import { NumberSpin } from "./ScStatisticsSpinButton";
import { useStatisticsReferenceInput } from "./use-statistics-reference-input";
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
  const [manual, setCollapsed] = useState(false);
  const [dragging, setDragging] = useState(false);
  const collapsed = manual || dragging;
  const edit = useRef<HTMLInputElement>(null);
  useStatisticsReferenceInput(
    referenceInput,
    model.document,
    /** Updates the original active reference with the grid gesture. @param range - Selected area. @returns Nothing. */
    (range) => {
      if (!range.aStart.equals(range.aEnd)) setDragging(true);
      model.SetReference(range);
      onReference(range);
      redraw();
    },
    /** Reopens the original child and restores the reference edit. @returns Nothing. */
    () => {
      setDragging(false);
      edit.current?.focus({ preventScroll: true });
    },
  );

  const [first, second] = model.GetParameters();
  return (
    <form
      noValidate
      role="dialog"
      aria-label={title}
      aria-modal="false"
      className="office-dialog-panel fixed right-4 top-24 z-[60] w-[32rem] max-w-[calc(100vw-2rem)]"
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
          <div
            onFocus={
              /** Selects the range when its edit or button gains focus. @returns Nothing. */ () => {
                const field = edit.current;
                field?.setSelectionRange(0, field.value.length);
              }
            }
          >
            <ScReferenceRow
              collapsed={collapsed}
              label={collapsed ? "Expand dialog" : "Select cell range"}
              onCollapse={setCollapsed}
            >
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
            </ScReferenceRow>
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
