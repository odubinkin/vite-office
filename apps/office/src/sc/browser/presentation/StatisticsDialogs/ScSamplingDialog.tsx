/** @fileoverview Native browser presentation of the Calc Sampling reference window. */
import { useReducer, type Ref } from "react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import type { ScRange } from "../../../inc/address";
import type { ScSamplingDialog as Model } from "../../../source/ui/StatisticsDialogs/SamplingDialog";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";
import { NumberSpin } from "./ScStatisticsSpinButton";
import { useStatisticsReferenceFields } from "./use-statistics-reference-fields";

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
  const { Reference, collapsed, setCollapsed } = useStatisticsReferenceFields(
    model,
    referenceInput,
    onReference,
    redraw,
  );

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
