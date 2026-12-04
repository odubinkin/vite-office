/** @fileoverview Presents the represented Section page in the Insert Section notebook. */
import { useId, useState } from "react";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import type { FieldUnit } from "../../../tools/inc/fldunit";
import type { InsertSectionResult } from "../../source/uibase/dialog/regionsw";
import { WriterSectionOptionsDialog } from "./WriterSectionOptionsDialog";

/** Presents section authoring over the shared Writer indentation and background tabs. @param props - Initial section name, existing names and completion callbacks. @returns Insert Section notebook. */
export function WriterInsertSectionDialog({
  name,
  names,
  unit,
  pageWidth,
  onCancel,
  onSubmit,
}: Readonly<{
  name: string;
  names: readonly string[];
  unit: FieldUnit;
  pageWidth: number;
  onCancel: () => void;
  onSubmit: (result: InsertSectionResult) => void;
}>): React.JSX.Element {
  const localization = useBrowserLocalization();
  const list = useId();
  const initial = { name, hidden: false, protected: false, condition: "" };
  const [draft, setDraft] = useState(initial);
  return (
    <WriterSectionOptionsDialog
      options={{ before: 0, after: 0, background: "transparent" }}
      unit={unit}
      pageWidth={pageWidth}
      onCancel={onCancel}
      onSubmit={
        /** Accepts the authored section data and format together. @param layout - Notebook format values. @returns Nothing. */
        (layout) => onSubmit({ ...draft, layout })
      }
      section={{
        valid: draft.name !== "" && !names.includes(draft.name),
        content: (
          <div className="grid gap-3">
            <label className="grid gap-1">
              {localization.GetText("writer.sections.name", "Section name")}
              <input
                autoFocus
                list={list}
                value={draft.name}
                className="rounded border border-slate-300 px-2 py-1"
                onChange={
                  /** Updates the authored section name. @param event - Input event. @returns Nothing. */
                  (event) => setDraft({ ...draft, name: event.currentTarget.value })
                }
              />
              <datalist id={list}>
                {names.map(
                  /** Offers each existing section name in the native combo box. @param entry - Existing name. @returns Browser option. */
                  (entry) => (
                    <option key={entry} value={entry} />
                  ),
                )}
              </datalist>
            </label>
            <fieldset className="rounded border border-slate-200 p-2">
              <legend>
                {localization.GetText("writer.sections.write-protection", "Write Protection")}
              </legend>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={draft.protected}
                  onChange={
                    /** Retains the native section protection flag. @param event - Checkbox event. @returns Nothing. */
                    (event) => setDraft({ ...draft, protected: event.currentTarget.checked })
                  }
                />
                {localization.GetText("writer.sections.protect", "Protect")}
              </label>
            </fieldset>
            <fieldset className="grid gap-2 rounded border border-slate-200 p-2">
              <legend>{localization.GetText("writer.sections.hide", "Hide")}</legend>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={draft.hidden}
                  onChange={
                    /** Controls the native Hide group. @param event - Checkbox event. @returns Nothing. */
                    (event) => setDraft({ ...draft, hidden: event.currentTarget.checked })
                  }
                />
                {localization.GetText("writer.sections.hide", "Hide")}
              </label>
              <label className="grid gap-1">
                {localization.GetText("writer.sections.condition", "With Condition")}
                <input
                  disabled={!draft.hidden}
                  value={draft.condition}
                  className="rounded border border-slate-300 px-2 py-1"
                  onChange={
                    /** Retains the Writer condition expression. @param event - Input event. @returns Nothing. */
                    (event) => setDraft({ ...draft, condition: event.currentTarget.value })
                  }
                />
              </label>
            </fieldset>
          </div>
        ),
      }}
    />
  );
}
