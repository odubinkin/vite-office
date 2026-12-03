/** @fileoverview Browser controls for Writer's Convert Text to Table dialog. */
import { useId, useState } from "react";
import {
  GetConvertTableSeparatorState,
  GetConvertTableValues,
  type SwConvertTableResult,
  type SwTableTextSeparator,
} from "../../source/ui/table/convert";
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
  const [other, setOther] = useState(initial.other || ",");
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
  return (
    <div
      role="dialog"
      aria-label={title}
      aria-modal="true"
      data-writer-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4"
      onKeyDown={
        /** Runs the native Cancel response on Escape. @param event - Local key event. @returns Nothing. */ (
          event,
        ) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          cancel();
        }
      }
    >
      <form
        data-writer-modal-panel="true"
        className="w-full max-w-xl overflow-auto bg-white"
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
        <div className="writer-dialog-content">
          <div className={toTable ? "grid gap-3 sm:grid-cols-2" : "grid gap-3"}>
            <fieldset className="grid gap-2 rounded border p-3">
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
                        className="w-12 rounded border px-2 py-1"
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
              <fieldset className="grid content-start gap-2 rounded border p-3 text-sm">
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
                    className="w-20 rounded border px-2 py-1"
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
          <fieldset className="grid gap-2 rounded border p-3 text-sm">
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
          <fieldset className="grid gap-2 rounded border p-3 text-sm">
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
          {help && (
            <p role="note" className="text-sm">
              {toTable
                ? "Converts the selected text into a table using the selected column marker."
                : "Separates the table cells with the selected character or a paragraph break."}
            </p>
          )}
        </div>
        <div className="writer-dialog-actions">
          <button
            type="button"
            className="mr-auto rounded border px-3 py-1"
            onClick={/** Shows dialog help. @returns Nothing. */ () => setHelp(true)}
          >
            Help
          </button>
          <button type="button" className="rounded border px-3 py-1" onClick={cancel}>
            Cancel
          </button>
          <button type="submit" className="writer-dialog-primary" disabled={!valid}>
            OK
          </button>
        </div>
      </form>
    </div>
  );
}
