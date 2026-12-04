/** @fileoverview Original Moving Average and Exponential Smoothing parameter controls. */
import { useReducer } from "react";
import {
  exponentialSmoothingTitle,
  type ScExponentialSmoothingDialog,
} from "../../../source/ui/StatisticsDialogs/ExponentialSmoothingDialog";
import {
  movingAverageTitle,
  ScMovingAverageDialog,
} from "../../../source/ui/StatisticsDialogs/MovingAverageDialog";
import {
  ScStatisticsInputOutputDialog,
  type StatisticsInputOutputDialogProps,
} from "./ScStatisticsInputOutputDialog";
import { NumberSpin } from "./ScStatisticsSpinButton";

/** Binds the native series settings to the existing reference and grouping dialog. @param props - Active modeless child bindings. @returns Original series window. */
export function ScSeriesStatisticsDialog({
  model,
  ...props
}: Omit<StatisticsInputOutputDialogProps, "model" | "title"> & {
  readonly model: ScMovingAverageDialog | ScExponentialSmoothingDialog;
}): React.JSX.Element {
  const [, redraw] = useReducer(
    /** Redraws the active native settings. @param revision - Current version. @returns Next version. */
    (revision: number) => revision + 1,
    0,
  );
  const moving = model instanceof ScMovingAverageDialog;
  return (
    <ScStatisticsInputOutputDialog
      {...props}
      model={model}
      title={moving ? movingAverageTitle : exponentialSmoothingTitle}
      dataOptions={
        moving && (
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={model.trimRange}
              onChange={
                /** Binds the original actual-data trim setting. @param event - Checkbox change. @returns Nothing. */
                (event) => {
                  model.SetTrimRange(event.currentTarget.checked);
                  redraw();
                }
              }
            />
            Trim input range to actual data content
          </label>
        )
      }
      parameters={
        moving ? (
          <NumberSpin
            horizontal
            settings={{ label: "Interval:", min: 2, max: 10000, step: 1, digits: 0 }}
            value={model.interval}
            onChange={
              /** Stores the source integer interval. @param value - Entered interval. @returns Nothing. */
              (value) => {
                model.SetInterval(value);
                redraw();
              }
            }
          />
        ) : (
          <NumberSpin
            horizontal
            settings={{ label: "Smoothing factor:", min: 0, max: 1, step: 0.05, digits: 2 }}
            value={model.smoothingFactor}
            onChange={
              /** Stores the source two-decimal coefficient. @param value - Entered coefficient. @returns Nothing. */
              (value) => {
                model.SetSmoothingFactor(value);
                redraw();
              }
            }
          />
        )
      }
    />
  );
}
