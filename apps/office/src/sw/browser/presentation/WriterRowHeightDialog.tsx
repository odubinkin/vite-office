/** @fileoverview Presents the native SwTableHeightDlg controls from Writer rowheight.ui. */
import { MetricSpinButton } from "../../../svtools/browser/control/MetricSpinButton";
import { FieldUnit } from "../../../tools/inc/fldunit";
import { WriterTableSizeDialog } from "./WriterTableSizeDialog";
import { useState } from "react";
import { SwTableHeightDlg } from "../../source/ui/table/rowht";

/** Renders one native height draft, retaining all mutation in Apply. @param props - Native draft and close handlers. @returns Row height modal. */
export function WriterRowHeightDialog({
  draft,
  unit = FieldUnit.CM,
  onCancel,
  onSubmit,
}: Readonly<{
  unit?: FieldUnit;
  draft: SwTableHeightDlg;
  onCancel: () => void;
  onSubmit: () => void;
}>): React.JSX.Element {
  const [, refresh] = useState(0);
  return (
    <WriterTableSizeDialog
      title="Row Height"
      helpText="Changes the height of the selected row(s). Fit to size automatically adjusts the row height to match the contents of the cells."
      onCancel={onCancel}
      onSubmit={onSubmit}
    >
      {
        /** Renders the native Fit mnemonic. @param caption - Label renderer. @returns Row height controls. */ (
          caption,
        ) => (
          <fieldset className="grid gap-3 rounded border p-3">
            <legend className="px-1 font-bold">Height</legend>
            <MetricSpinButton
              formatted
              autoFocus
              onFocus={
                /** Selects text on initial dialog focus. @param event - Entry focus. @returns Nothing. */
                (event) => {
                  if (!event.currentTarget.form?.contains(event.relatedTarget))
                    event.currentTarget.select();
                }
              }
              unit={unit}
              aria-label={`Height (${unit === FieldUnit.INCH ? "in" : "cm"})`}
              title="Enter the height that you want for the selected row(s)."
              className="min-w-0 flex-1 rounded border px-2 py-1"
              minimum={SwTableHeightDlg.MINLAY}
              maximum={SwTableHeightDlg.MAX_HEIGHT}
              value={draft.height}
              onValueChange={
                /** Edits the existing source-owned height draft. @param twips - Accepted height. @returns Nothing. */ (
                  twips,
                ) => {
                  draft.SetHeight(twips);
                  refresh(
                    /** Presents accepted height. @param version - Previous render. @returns Next render. */ (
                      version,
                    ) => version + 1,
                  );
                }
              }
            />
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                aria-label="Fit to size"
                aria-keyshortcuts="Alt+F"
                checked={draft.fit}
                title="Automatically adjusts the row height to match the contents of the cells."
                onChange={
                  /** Updates the native automatic height flag. @param event - Fit toggle. @returns Nothing. */
                  (event) => {
                    draft.SetFit(event.target.checked);
                    refresh(
                      /** Presents the native fit state. @param version - Previous render. @returns Next render. */ (
                        version,
                      ) => version + 1,
                    );
                  }
                }
              />
              {caption("Fit to size", "F")}
            </label>
          </fieldset>
        )
      }
    </WriterTableSizeDialog>
  );
}
