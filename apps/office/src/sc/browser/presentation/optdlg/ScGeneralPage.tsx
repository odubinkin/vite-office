/** @fileoverview HTML controls for the represented Calc General Input Settings group. */
import type { ScInputBoolean, ScTpLayoutOptions } from "../../../source/ui/optdlg/tplayout";

const inputSettings = [
  ["SwitchToEditMode", "Press Enter to switch to edit mode"],
  ["EnterPasteMode", "Press Enter to paste and clear clipboard"],
  ["ExpandReference", "Expand references when new columns/rows are inserted"],
  ["HighlightSelection", "Highlight selection in column/row headers"],
  ["ReplaceCellsWarning", "Show overwrite warning when pasting data"],
  ["LegacyCellSelection", "Position cell reference with selection"],
] as const;

const moveDirections = ["Down", "Right", "Up", "Left"] as const;

/** Renders the source Input Settings controls bound to one options draft. @param props - Layout model and redraw callback. @returns General settings group. */
export function ScGeneralPage({
  model,
  refresh,
}: {
  model: ScTpLayoutOptions;
  refresh: () => void;
}): React.JSX.Element {
  /** Applies the represented input checkbox from the General draft. @param name - Configuration property. @param label - Original source caption. @returns Checkbox. */
  function checkbox(name: ScInputBoolean, label: string): React.JSX.Element {
    return (
      <label key={name} className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={model.GetBool(name)}
          onChange={
            /** Applies the draft checkbox. @param event - Browser input event. @returns Nothing. */ (
              event,
            ) => {
              model.SetBool(name, event.currentTarget.checked);
              refresh();
            }
          }
        />
        {label}
      </label>
    );
  }
  return (
    <fieldset className="space-y-2 rounded border border-slate-200 px-3 pb-3">
      <legend className="font-medium">Input Settings</legend>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {checkbox("MoveSelection", "Press Enter to move selection")}
        <select
          aria-label="Direction to move selection"
          className="rounded border border-slate-300 px-2 py-1"
          value={model.GetMoveDir()}
          disabled={!model.GetBool("MoveSelection")}
          onChange={
            /** Applies the original movement direction index. @param event - Browser select event. @returns Nothing. */ (
              event,
            ) => {
              model.SetMoveDir(Number(event.currentTarget.value));
              refresh();
            }
          }
        >
          {moveDirections.map(
            /** Renders an original movement direction. @param title - Source caption. @param index - Native direction. @returns Option. */ (
              title,
              index,
            ) => (
              <option key={title} value={index}>
                {title}
              </option>
            ),
          )}
        </select>
      </div>
      {inputSettings.map(
        /** Renders a represented source checkbox. @param field - Property and caption. @returns Checkbox. */ ([
          name,
          label,
        ]) => checkbox(name, label),
      )}
    </fieldset>
  );
}
