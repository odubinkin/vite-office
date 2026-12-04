/** @fileoverview Source Calc Descriptive Statistics modeless child layout. */
import { useReducer, type Ref } from "react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import type { ScRange } from "../../../inc/address";
import {
  descriptiveStatisticsTitle,
  type ScDescriptiveStatisticsDialog as Model,
} from "../../../source/ui/StatisticsDialogs/DescriptiveStatisticsDialog";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";
import { useStatisticsReferenceFields } from "./use-statistics-reference-fields";

/** Active source child, worksheet picker and native response bindings. */
interface Props {
  readonly model: Model;
  readonly referenceInput: Ref<ScPrintReferenceInput>;
  readonly onReference: (range: ScRange | undefined) => void;
  readonly onClose: () => void;
  readonly onAccept: () => void;
}

const groupClass = "space-y-2 rounded border border-slate-200 px-3 pb-3";

/** Presents the original Data and Grouped by controls in the native browser dialog. @param props - Source dialog bindings. @returns Modeless worksheet child. */
export function ScDescriptiveStatisticsDialog({
  model,
  referenceInput,
  onReference,
  onClose,
  onAccept,
}: Props): React.JSX.Element {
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
      aria-label={descriptiveStatisticsTitle}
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
      <DialogHeader title={descriptiveStatisticsTitle} onClose={onClose} />
      <div className="office-dialog-body flex flex-col gap-3">
        <fieldset className={groupClass}>
          <legend>Data</legend>
          {Reference("input")}
          {Reference("output")}
        </fieldset>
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
