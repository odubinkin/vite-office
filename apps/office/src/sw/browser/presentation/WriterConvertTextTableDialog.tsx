/** @fileoverview Browser controls for Writer's Convert Text to Table dialog. */
import { useId, useState } from "react";
import {
  GetConvertTableSeparatorState,
  GetConvertTableValues,
  type SwConvertTableResult,
  type SwTableTextSeparator,
} from "../../source/ui/table/convert";
import { revealDialogOption, useDialogButtonKeys } from "../../../vcl/browser/dialog-controls";
import { useDialogMnemonics } from "../../../vcl/browser/dialog-mnemonics";
import { WriterDialogHeader } from "./WriterDialogHeader";

const choices: readonly (readonly [SwTableTextSeparator, string])[] = [
  ["tabs", "Tabs"],
  ["semicolons", "Semicolons"],
  ["paragraph", "Paragraph"],
  ["other", "Other:"],
];

/** Presents the source delimiter, table options and represented format controls. @param props - Native dialog continuation. @returns Conversion dialog. */
export function WriterConvertTextTableDialog({
  onClose,
  toTable,
}: Readonly<{
  toTable: boolean;
  onClose: (result?: SwConvertTableResult) => void;
}>): React.JSX.Element {
  const title = toTable ? "Convert Text to Table" : "Convert Table to Text";
  const initial = GetConvertTableSeparatorState();
  const group = useId();
  const [separator, setSeparator] = useState(initial.separator);
  const [other, setOther] = useState(initial.other);
  const [equalColumnWidths, setEqualColumnWidths] = useState(initial.equalColumnWidths);
  const [header, setHeader] = useState(false);
  const [repeatHeader, setRepeatHeader] = useState(true);
  const [repeatRows, setRepeatRows] = useState("1");
  const [dontSplit, setDontSplit] = useState(false);
  const [style, setStyle] = useState("default");
  const [border, setBorder] = useState(true);
  const [help, setHelp] = useState(false);
  const count = Number(repeatRows);
  const valid =
    !toTable ||
    !header ||
    !repeatHeader ||
    (Number.isInteger(count) && count >= 1 && count <= 1000);
  const useBorder = style === "default" && border;
  /** Dismisses input without altering the native separator preference. @returns Nothing. */
  function cancel(): void {
    onClose();
  }
  const { handlers, heldCancel, heldButtonValue } = useDialogButtonKeys(cancel);
  const { caption, onKeyDown, onKeyUp } = useDialogMnemonics();
  return (
    <div
      role="dialog"
      aria-label={title}
      aria-modal="true"
      data-writer-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4"
    >
      <form
        {...handlers}
        onKeyDown={onKeyDown}
        onKeyUp={onKeyUp}
        data-writer-modal-panel="true"
        className="office-dialog-panel writer-table-operation w-full max-w-xl!"
        onSubmit={
          /** Returns accepted native separator and insertion flags. @param event - Form event. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            if (valid)
              onClose(
                GetConvertTableValues(
                  { separator, other, equalColumnWidths },
                  header,
                  repeatHeader ? count : 0,
                  dontSplit,
                  useBorder,
                  toTable,
                ),
              );
          }
        }
      >
        <WriterDialogHeader title={title} onClose={cancel} />
        <div className="office-dialog-content @container">
          <div className={toTable ? "grid gap-3 @md:grid-cols-2" : "grid gap-3"}>
            <fieldset
              onFocus={revealDialogOption}
              className="grid min-w-0 gap-2 rounded border p-3"
            >
              <legend className="px-1 font-bold">Separate Text At</legend>
              {choices.map(
                /** Binds one of the original delimiter choices. @param choice - Control identity and label. @returns Radio control. */ ([
                  value,
                  label,
                ]) => (
                  <div key={value} className="flex items-center gap-2 text-sm">
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name={group}
                        checked={separator === value}
                        autoFocus={initial.separator === value}
                        onChange={
                          /** Sets the selected delimiter. @returns Nothing. */ () =>
                            setSeparator(value)
                        }
                      />
                      {label}
                    </label>
                    {value === "other" && (
                      <input
                        aria-label="Symbol"
                        maxLength={1}
                        value={other}
                        className="w-12 scroll-my-2 rounded border px-2 py-1"
                        disabled={separator !== "other"}
                        onChange={
                          /** Edits the custom UTF-16 delimiter. @param event - Field event. @returns Nothing. */ (
                            event,
                          ) => setOther(event.currentTarget.value)
                        }
                      />
                    )}
                  </div>
                ),
              )}
              {toTable && (
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    disabled={separator !== "tabs"}
                    checked={separator !== "tabs" || equalColumnWidths}
                    onChange={
                      /** Keeps the original tab-column option. @param event - Checkbox event. @returns Nothing. */ (
                        event,
                      ) => setEqualColumnWidths(event.currentTarget.checked)
                    }
                  />
                  Equal width for all columns
                </label>
              )}
            </fieldset>
            {toTable && (
              <fieldset
                onFocus={revealDialogOption}
                className="grid min-w-0 content-start gap-2 rounded border p-3 text-sm"
              >
                <legend className="px-1 font-bold">Options</legend>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={header}
                    onChange={
                      /** Sets the table header option. @param event - Checkbox event. @returns Nothing. */ (
                        event,
                      ) => setHeader(event.currentTarget.checked)
                    }
                  />
                  Header
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    disabled={!header}
                    checked={repeatHeader}
                    onChange={
                      /** Sets header repetition. @param event - Checkbox event. @returns Nothing. */ (
                        event,
                      ) => setRepeatHeader(event.currentTarget.checked)
                    }
                  />
                  Repeat header
                </label>
                <label className="flex items-center gap-2">
                  The first
                  <input
                    type="number"
                    aria-label="Header rows"
                    min={1}
                    max={1000}
                    step={1}
                    value={repeatRows}
                    className="min-w-0 w-20 rounded border px-2 py-1"
                    disabled={!header || !repeatHeader}
                    onChange={
                      /** Edits the native repeat-header spin value. @param event - Count event. @returns Nothing. */ (
                        event,
                      ) => setRepeatRows(event.currentTarget.value)
                    }
                  />
                  rows
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={dontSplit}
                    onChange={
                      /** Inverts the native SplitLayout flag. @param event - Checkbox event. @returns Nothing. */ (
                        event,
                      ) => setDontSplit(event.currentTarget.checked)
                    }
                  />
                  Don't split table
                </label>
              </fieldset>
            )}
          </div>
          <div className="grid gap-3 @md:grid-cols-2">
            <fieldset
              onFocus={revealDialogOption}
              className="grid min-w-0 gap-2 rounded border p-3 text-sm"
            >
              <legend className="px-1 font-bold">Format</legend>
              <label className="grid gap-1">
                Table style
                <select
                  className="rounded border px-2 py-1"
                  value={style}
                  onChange={
                    /** Chooses a represented style. @param event - Selection event. @returns Nothing. */ (
                      event,
                    ) => setStyle(event.currentTarget.value)
                  }
                >
                  <option value="default">Default Style</option>
                  <option value="none">None</option>
                </select>
              </label>
            </fieldset>
            <fieldset
              onFocus={revealDialogOption}
              className="grid min-w-0 gap-2 rounded border p-3 text-sm"
            >
              <legend className="px-1 font-bold">Formatting</legend>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={useBorder}
                  disabled={style !== "default"}
                  onChange={
                    /** Toggles the represented border format. @param event - Checkbox event. @returns Nothing. */ (
                      event,
                    ) => setBorder(event.currentTarget.checked)
                  }
                />
                Borders
              </label>
            </fieldset>
          </div>
          {help && (
            <p role="note" className="text-sm">
              {toTable
                ? "Converts the selected text into a table using the selected column marker."
                : "Separates the table cells with the selected character or a paragraph break."}
            </p>
          )}
        </div>
        <div className="office-dialog-actions">
          <button
            type="button"
            value="help"
            className="mr-auto data-[held=true]:brightness-90"
            data-held={heldButtonValue === "help"}
            aria-label="Help"
            aria-keyshortcuts="Alt+H"
            onClick={/** Shows dialog help. @returns Nothing. */ () => setHelp(true)}
          >
            {caption("Help", "H")}
          </button>
          <button
            type="button"
            className="data-[held=true]:brightness-90"
            data-held={heldCancel && heldButtonValue !== "help"}
            aria-label="Cancel"
            aria-keyshortcuts="Alt+C"
            onClick={cancel}
          >
            {caption("Cancel", "C")}
          </button>
          <button
            type="submit"
            value="accept"
            aria-label="OK"
            aria-keyshortcuts="Alt+O"
            className="office-dialog-primary data-[held=true]:brightness-90"
            data-held={heldCancel === false}
            disabled={!valid}
          >
            {caption("OK", "O")}
          </button>
        </div>
      </form>
    </div>
  );
}
