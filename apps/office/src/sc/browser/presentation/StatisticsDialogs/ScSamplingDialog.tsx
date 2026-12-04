/** @fileoverview Native browser presentation of the Calc Sampling reference window. */
import { useReducer, useRef, useState, type Ref } from "react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import { ScRange } from "../../../inc/address";
import type {
  SamplingField,
  ScSamplingDialog as Model,
} from "../../../source/ui/StatisticsDialogs/SamplingDialog";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";
import { NumberSpin } from "./ScStatisticsSpinButton";
import { useStatisticsReferenceInput } from "./use-statistics-reference-input";

const fields = { input: "Input range:", output: "Results to:" } as const;
const groupClass = "space-y-2 rounded border border-slate-200 px-3 pb-3";

/** Original active child, reference owner and response handlers. */
interface Props {
  readonly model: Model;
  readonly referenceInput: Ref<ScPrintReferenceInput>;
  readonly onReference: (range: ScRange | undefined) => void;
  readonly onClose: () => void;
  readonly onAccept: () => void;
}

/** Displays the original ordered data references and sampling method controls. @param props - Source layout bindings. @returns Modeless child. */
export function ScSamplingDialog({
  model,
  referenceInput,
  onReference,
  onClose,
  onAccept,
}: Props): React.JSX.Element {
  const [, redraw] = useReducer(
    /** Refreshes the native dialog settings. @param state - Current revision. @returns Next revision. */
    (state: number) => state + 1,
    0,
  );
  const [collapsed, setCollapsed] = useState<SamplingField>();
  const active = useRef<SamplingField>("output");
  const edits = useRef<Partial<Record<SamplingField, HTMLInputElement | null>>>({});

  /** Publishes the active native reference after changing it. @param field - Active edit. @returns Nothing. */
  function UpdateReference(field: SamplingField): void {
    const range = field === "input" ? model.input : model.output && new ScRange(model.output);
    onReference(range);
    redraw();
  }

  useStatisticsReferenceInput(
    referenceInput,
    model.document,
    /** Applies a native grid reference to the active edit. @param range - Picked range. @returns Nothing. */
    (range) => {
      model.SetReference(active.current, range);
      UpdateReference(active.current);
    },
    /** Reopens the original modeless window and restores field focus. @returns Nothing. */
    () => {
      setCollapsed(undefined);
      edits.current[active.current]?.focus({ preventScroll: true });
    },
  );

  /** Renders one original reference edit with its matching grid picking button. @param field - Source widget. @returns Data field. */
  function Reference(field: SamplingField): React.JSX.Element | null {
    if (collapsed && collapsed !== field) return null;
    return (
      <div className="flex items-end gap-2">
        <label className="grow">
          {fields[field]}
          <input
            value={field === "input" ? model.inputText : model.outputText}
            autoFocus={field === "output"}
            className="office-input block w-full"
            ref={
              /** Retains the original reference edit. @param input - Native edit element. @returns Nothing. */
              (input) => {
                edits.current[field] = input;
              }
            }
            onFocus={
              /** Activates the original field and selects the existing text. @param event - Edit focus. @returns Nothing. */
              (event) => {
                active.current = field;
                event.currentTarget.select();
              }
            }
            onChange={
              /** Updates the original referenced area. @param event - Range edit. @returns Nothing. */
              (event) => {
                active.current = field;
                model.SetText(field, event.currentTarget.value);
                UpdateReference(field);
              }
            }
          />
        </label>
        <button
          type="button"
          className="office-dialog-secondary"
          aria-label={
            collapsed
              ? "Expand dialog"
              : field === "input"
                ? "Select input range"
                : "Select output range"
          }
          aria-expanded={!collapsed}
          onClick={
            /** Switches the original active ref edit and button state. @returns Nothing. */
            () => {
              active.current = field;
              setCollapsed(collapsed ? undefined : field);
              edits.current[field]?.focus({ preventScroll: true });
            }
          }
        >
          {collapsed ? "↕" : "↖"}
        </button>
      </div>
    );
  }

  const random = model.method === "random";
  const population = Math.max(1, model.GetPopulationSize());
  return (
    <form
      noValidate
      role="dialog"
      aria-label="Sampling"
      aria-modal="false"
      className="office-dialog-panel fixed right-6 top-36 z-[60] w-[31rem] max-w-[calc(100vw-2rem)]"
      onSubmit={
        /** Accepts the original Sampling configuration. @param event - Dialog submit. @returns Nothing. */
        (event) => {
          event.preventDefault();
          if (!collapsed && model.CanSample()) onAccept();
        }
      }
      onKeyDown={
        /** Handles the native escape behavior. @param event - Keyboard event. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape") return;
          event.stopPropagation();
          if (collapsed) setCollapsed(undefined);
          else onClose();
        }
      }
    >
      <DialogHeader title="Sampling" onClose={onClose} />
      <div className="office-dialog-body flex flex-col gap-3">
        <fieldset className={groupClass}>
          <legend>Data</legend>
          {Reference("input")}
          {Reference("output")}
        </fieldset>
        {!collapsed && (
          <fieldset className={groupClass}>
            <legend>Sampling Method</legend>
            <label className="block">
              <input
                type="radio"
                name="sampling-method"
                checked={random}
                onChange={
                  /** Activates the original random sampling mode. @returns Nothing. */
                  () => {
                    model.SetMethod("random");
                    redraw();
                  }
                }
              />{" "}
              Random
            </label>
            <NumberSpin
              horizontal
              settings={{
                label: "Sample size:",
                min: 1,
                max: model.withReplacement ? 2147483647 : population,
                step: 1,
                digits: 0,
              }}
              value={model.sampleSize}
              disabled={!random}
              onChange={
                /** Changes the original requested number of random samples. @param value - Sample size. @returns Nothing. */
                (value) => {
                  model.SetSampleSize(value);
                  redraw();
                }
              }
            />
            <label className="block">
              <input
                type="checkbox"
                checked={model.withReplacement}
                disabled={!random}
                onChange={
                  /** Applies the source replacement toggle and its effect on ordering. @param event - Checkbox state. @returns Nothing. */
                  (event) => {
                    model.SetWithReplacement(event.currentTarget.checked);
                    redraw();
                  }
                }
              />{" "}
              With replacement
            </label>
            <label className="block">
              <input
                type="checkbox"
                checked={model.keepOrder}
                disabled={!random}
                onChange={
                  /** Applies the original ordered mode and clears replacement as needed. @param event - Checkbox state. @returns Nothing. */
                  (event) => {
                    model.SetKeepOrder(event.currentTarget.checked);
                    redraw();
                  }
                }
              />{" "}
              Keep order
            </label>
            <label className="block">
              <input
                type="radio"
                name="sampling-method"
                checked={!random}
                onChange={
                  /** Activates the original periodic method. @returns Nothing. */
                  () => {
                    model.SetMethod("periodic");
                    redraw();
                  }
                }
              />{" "}
              Periodic
            </label>
            <NumberSpin
              horizontal
              settings={{ label: "Period:", min: 1, max: population, step: 1, digits: 0 }}
              value={model.period}
              disabled={random}
              onChange={
                /** Changes the source periodic step. @param value - Period. @returns Nothing. */
                (value) => {
                  model.SetPeriod(value);
                  redraw();
                }
              }
            />
          </fieldset>
        )}
      </div>
      {!collapsed && (
        <div className="office-dialog-actions">
          <button type="button" className="office-dialog-secondary mr-auto" disabled>
            Help
          </button>
          <button type="submit" className="office-dialog-primary" disabled={!model.CanSample()}>
            OK
          </button>
          <button type="button" className="office-dialog-secondary" onClick={onClose}>
            Cancel
          </button>
        </div>
      )}
    </form>
  );
}
