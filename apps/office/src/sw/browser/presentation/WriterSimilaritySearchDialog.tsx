/** @fileoverview Writer Similarities dialog for cui/ui/similaritysearchdialog.ui. */
import { useState, type RefObject } from "react";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import type { WriterSimilarityOptions } from "../../source/uibase/uiview/viewsrch";
import { WriterSearchModal } from "./WriterSearchModal";

const limits = [
  ["changedChars", "Exchange characters"],
  ["deletedChars", "Add characters"],
  ["insertedChars", "Remove characters"],
] as const;

/** Edits the three native limits and the relaxed matching flag. @param props - Initial state and modal bindings. @returns Similarity search dialog. */
export function WriterSimilaritySearchDialog(
  props: Readonly<{
    initial: WriterSimilarityOptions;
    restoreFocus: RefObject<HTMLButtonElement | null>;
    onClose: (options?: WriterSimilarityOptions) => void;
  }>,
): React.JSX.Element {
  const [options, setOptions] = useState(props.initial);
  const localization = useBrowserLocalization();
  const title = localization.GetText("writer.search.similarity.title", "Similarity Search");
  /** Discards the temporary limits. @returns Nothing. */
  function cancel(): void {
    props.onClose();
  }

  return (
    <WriterSearchModal
      title={title}
      width="max-w-sm"
      initialFocus='input[type="number"]'
      restoreFocus={props.restoreFocus}
      onCancel={cancel}
      onAccept={
        /** Accepts the three limits and the Combine flag. @returns Nothing. */ () =>
          props.onClose(options)
      }
    >
      {limits.map(
        /** Presents one native spin field. @param field - Native key and caption. @returns Numeric control. */ ([
          name,
          label,
        ]) => (
          <label key={name} className="flex items-center justify-between gap-3 text-sm">
            {localization.GetText(`writer.search.similarity.${name}`, label)}
            <input
              className="w-20 rounded border border-slate-400 px-2 py-1"
              type="number"
              min={0}
              max={30}
              required
              value={options[name]}
              onChange={
                /** Updates the spin field draft. @param event - Changed input. @returns Nothing. */ (
                  event,
                ) => setOptions({ ...options, [name]: event.currentTarget.valueAsNumber || 0 })
              }
            />
          </label>
        ),
      )}
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={options.relaxed}
          onChange={
            /** Updates relaxed matching. @param event - Changed control. @returns Nothing. */ (
              event,
            ) => setOptions({ ...options, relaxed: event.currentTarget.checked })
          }
        />
        {localization.GetText("writer.search.similarity.combine", "Combine")}
      </label>
      <div className="flex justify-end gap-2">
        <button
          type="button"
          className="rounded border border-slate-300 px-3 py-1"
          onClick={cancel}
        >
          {localization.GetText("writer.search.similarity.cancel", "Cancel")}
        </button>
        <button type="submit" className="rounded bg-indigo-700 px-3 py-1 text-white">
          {localization.GetText("writer.search.similarity.ok", "OK")}
        </button>
      </div>
    </WriterSearchModal>
  );
}
