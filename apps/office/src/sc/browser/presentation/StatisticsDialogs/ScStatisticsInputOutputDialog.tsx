/** @fileoverview Shared browser layout for source Calc input/output and grouping statistics dialogs. */
import { useReducer, type ReactNode, type Ref } from "react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import type { ScRange } from "../../../inc/address";
import type { ScStatisticsInputOutputDialog as Model } from "../../../source/ui/StatisticsDialogs/StatisticsInputOutputDialog";
import { ScStatisticsTwoVariableDialog } from "../../../source/ui/StatisticsDialogs/StatisticsTwoVariableDialog";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";
import { useStatisticsReferenceFields } from "./use-statistics-reference-fields";

/** Active source child, worksheet picker and native response bindings. */
export interface StatisticsInputOutputDialogProps {
  readonly title: string;
  readonly model: Model | ScStatisticsTwoVariableDialog;
  readonly referenceInput: Ref<ScPrintReferenceInput>;
  readonly onReference: (range: ScRange | undefined) => void;
  readonly onClose: () => void;
  readonly onAccept: () => void;
  readonly dataOptions?: ReactNode;
  readonly parameters?: ReactNode;
  readonly typeOptions?: ReactNode;
  readonly groupingDisabled?: boolean;
}

const groupClass = "space-y-2 rounded border border-slate-200 px-3 pb-3";

/** Presents the original Data and Grouped by controls in the native browser dialog. @param props - Source dialog bindings. @returns Modeless worksheet child. */
export function ScStatisticsInputOutputDialog({
  title,
  model,
  referenceInput,
  onReference,
  onClose,
  onAccept,
  dataOptions,
  parameters,
  typeOptions,
  groupingDisabled,
}: StatisticsInputOutputDialogProps): React.JSX.Element {
  const [, redraw] = useReducer(
    /** Updates the visible native draft. @param revision - Current revision. @returns Next revision. */
    (revision: number) => revision + 1,
    0,
  );
  const { Reference, collapsed, setCollapsed } = useStatisticsReferenceFields(
    model,
    referenceInput,
    onReference,
    redraw,
  );
  return (
    <form
      noValidate
      role="dialog"
      aria-label={title}
      aria-modal="false"
      className="office-dialog-panel fixed right-6 top-36 z-[60] w-[27rem] max-w-[calc(100vw-2rem)]"
      onSubmit={
        /** Applies the original OK action. @param event - Native form event. @returns Nothing. */
        (event) => {
          event.preventDefault();
          if (!collapsed && model.InputRangesValid()) onAccept();
        }
      }
      onKeyDown={
        /** Returns from reference selection or cancels the dialog. @param event - Native key event. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape") return;
          event.stopPropagation();
          if (collapsed) setCollapsed(undefined);
          else onClose();
        }
      }
    >
      <DialogHeader title={title} onClose={onClose} />
      <div className="office-dialog-body flex flex-col gap-3">
        <fieldset className={groupClass}>
          <legend>Data</legend>
          {model instanceof ScStatisticsTwoVariableDialog ? (
            <>
              {Reference("variable1")}
              {Reference("variable2")}
            </>
          ) : (
            Reference("input")
          )}
          {Reference("output")}
          {!collapsed && dataOptions}
        </fieldset>
        {!collapsed && typeOptions && (
          <fieldset className={groupClass}>
            <legend>Type</legend>
            {typeOptions}
          </fieldset>
        )}
        {!collapsed && (
          <fieldset className={groupClass}>
            <legend>Grouped by</legend>
            {(["columns", "rows"] as const).map(
              /** Renders one orientation choice. @param grouping - Native grouping mode. @returns Radio choice. */
              (grouping) => (
                <label key={grouping} className="mr-4">
                  <input
                    type="radio"
                    name="descriptive-statistics-grouped-by"
                    checked={model.groupedBy === grouping}
                    disabled={groupingDisabled}
                    onChange={
                      /** Changes the original calculation orientation. @returns Nothing. */
                      () => {
                        model.groupedBy = grouping;
                        redraw();
                      }
                    }
                  />
                  {grouping === "columns" ? "Columns" : "Rows"}
                </label>
              ),
            )}
          </fieldset>
        )}
        {!collapsed && parameters && (
          <fieldset className={groupClass}>
            <legend>Parameters</legend>
            {parameters}
          </fieldset>
        )}
      </div>
      {!collapsed && (
        <div className="office-dialog-actions">
          <button type="button" className="office-dialog-secondary mr-auto" disabled>
            Help
          </button>
          <button
            type="submit"
            className="office-dialog-primary"
            disabled={!model.InputRangesValid()}
          >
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
