/** @fileoverview Native ANOVA factor toggles and significance controls. */
import { useReducer } from "react";
import {
  anovaTitle,
  type ScAnalysisOfVarianceDialog as Model,
} from "../../../source/ui/StatisticsDialogs/AnalysisOfVarianceDialog";
import {
  ScStatisticsInputOutputDialog,
  type StatisticsInputOutputDialogProps,
} from "./ScStatisticsInputOutputDialog";
import { NumberSpin } from "./ScStatisticsSpinButton";

/** Renders the original ANOVA type and parameters within the native statistical reference child. @param props - Active ANOVA report bindings. @returns Modeless ANOVA dialog. */
export function ScAnalysisOfVarianceDialog({
  model,
  ...props
}: Omit<StatisticsInputOutputDialogProps, "title" | "model"> & {
  readonly model: Model;
}): React.JSX.Element {
  const [, redraw] = useReducer(
    /** Updates the original visible state. @param revision - Current revision. @returns Next version. */
    (revision: number) => revision + 1,
    0,
  );
  return (
    <ScStatisticsInputOutputDialog
      {...props}
      title={anovaTitle}
      model={model}
      groupingDisabled={model.twoFactors}
      typeOptions={[false, true].map(
        /** Renders the original mutually exclusive type selection. @param twoFactors - Mode. @returns Radio control. */
        (twoFactors) => (
          <label key={String(twoFactors)} className="mr-4">
            <input
              name="anova-factor"
              type="radio"
              checked={model.twoFactors === twoFactors}
              onChange={
                /** Sets the original type and grouping state. @returns Nothing. */
                () => {
                  model.SetFactor(twoFactors);
                  redraw();
                }
              }
            />
            {twoFactors ? "Two factor" : "Single factor"}
          </label>
        ),
      )}
      parameters={
        <>
          <NumberSpin
            horizontal
            settings={{ label: "Alpha:", min: 0.01, max: 0.99, step: 0.01, digits: 2 }}
            value={model.alpha}
            onChange={
              /** Updates the original significance. @param value - New Alpha. @returns Nothing. */
              (value) => {
                model.SetAlpha(value);
                redraw();
              }
            }
          />
          <NumberSpin
            horizontal
            disabled
            settings={{ label: "Rows per sample:", min: 1, max: 1, step: 1, digits: 0 }}
            value={1}
          />
        </>
      }
    />
  );
}
