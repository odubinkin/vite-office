/** @fileoverview React presentation of the native SwInsTableDlg input owner. */
import { WriterDialogHeader } from "./WriterDialogHeader";
import { VertOrientation } from "../../../offapi/com/sun/star/text/VertOrientation";

import { useDialogButtonKeys, revealDialogOption } from "../../../vcl/browser/dialog-controls";
import { useId, useState, type KeyboardEvent } from "react";
import { useDialogMnemonics } from "../../../vcl/browser/dialog-mnemonics";
import { SwInsTableDlg } from "../../source/ui/table/instable";
import { SwInsertTableFlags } from "../../inc/itabenum";
import type { WriterTableDialogValue } from "./WriterTableDialog";

/** Renders native insertion inputs and preserves the currently represented style boundary. @param props - Dialog inputs. @returns Insert dialog. */
export function WriterInsertTableDialog({
  suggestedName = "Table1",
  occupiedNames = [],
  availableWidth,
  onCancel,
  onSubmit,
}: Readonly<{
  suggestedName?: string;
  occupiedNames?: readonly string[];
  availableWidth: number;
  onCancel: () => void;
  onSubmit: (value: WriterTableDialogValue) => void;
}>): React.JSX.Element {
  const [draft] = useState(
    /** Creates one native dialog draft. @returns Input owner. */ () =>
      new SwInsTableDlg(suggestedName, occupiedNames),
  );
  const warningId = useId();
  const [empty, setEmpty] = useState<"rows" | "columns" | "repeat">();
  /** Uses current entry text for warnings before spin normalization. @param field - Dimension. @returns Linked warning ID or undefined. */
  function warningFor(field: "rows" | "columns"): string | undefined {
    return empty !== field && draft.HasWarning(field) ? warningId : undefined;
  }
  /** Restores the previous accepted count when a cleared input loses focus. @returns Nothing. */
  function restoreCount(): void {
    if (empty === "rows") draft.UpdateRepeatLimit(draft.rows);
    setEmpty(undefined);
  }
  const [, refresh] = useState(0);
  const [border, setBorder] = useState("0.5pt solid #666666");
  /** Invalidates the presentation after a native control handler. @returns Nothing. */
  function changed(): void {
    refresh(
      /** Advances the presentation version. @param value - Prior version. @returns Next version. */ (
        value,
      ) => value + 1,
    );
  }
  /** Applies spin changes without replacing the last accepted value during an empty edit. @param field - Count field. @param text - Current input text. @returns Nothing. */
  function editCount(field: "rows" | "columns" | "repeat", text: string): void {
    setEmpty(text ? undefined : field);
    if (text) {
      if (field === "repeat") draft.ModifyRepeatHeaderNF_Hdl(Number(text));
      else draft.ModifyRowCol(field, text);
    } else if (field === "rows") draft.UpdateRepeatLimit(0);
    changed();
  }

  /** Uses VCL SpinField first and last values for unmodified page keys. @param field - Spin control. @param event - Entry key. @returns Nothing. */
  function spinKey(
    field: "rows" | "columns" | "repeat",
    event: KeyboardEvent<HTMLInputElement>,
  ): void {
    if (
      event.altKey ||
      event.shiftKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.nativeEvent.isComposing
    )
      return;
    if (event.key !== "PageDown" && event.key !== "PageUp") return;
    event.preventDefault();
    editCount(field, event.key === "PageUp" ? event.currentTarget.max : event.currentTarget.min);
  }
  const { handlers, heldCancel } = useDialogButtonKeys(onCancel);
  const { caption, onKeyDown, onKeyUp } = useDialogMnemonics();
  const [cancelFocused, setCancelFocused] = useState(false);
  return (
    <div
      aria-label="Insert Table"
      aria-modal="true"
      data-writer-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4 max-sm:p-2"
      role="dialog"
    >
      <form
        data-writer-modal-panel="true"
        className="office-dialog-panel writer-table-operation w-full max-w-lg!"
        {...handlers}
        onKeyDown={onKeyDown}
        onKeyUp={onKeyUp}
        onSubmit={
          /** Accepts native values without editing the document. @param event - Submit event. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            restoreCount();
            const value = draft.GetValues();
            if (!draft.IsInsertSensitive() || value.rows === 0 || value.columns === 0) return;
            onSubmit({
              name: value.name,
              rows: value.rows,
              columns: value.columns,
              width: availableWidth,
              columnWidths: Array.from(
                { length: value.columns },
                /** Uses the represented insert geometry. @returns Column width. */ () =>
                  availableWidth / value.columns,
              ),
              padding: 100,
              border,
              verticalAlign: VertOrientation.NONE,
              headerRows:
                value.options.mnInsMode & SwInsertTableFlags.Headline
                  ? Math.max(1, value.options.mnRowsToRepeat)
                  : 0,
              repeatHeaderRows: value.options.mnRowsToRepeat > 0,
              dontSplit: !(value.options.mnInsMode & SwInsertTableFlags.SplitLayout),
            });
          }
        }
      >
        <WriterDialogHeader title="Insert Table" onClose={onCancel} />
        <div className="office-dialog-content @container">
          <fieldset
            onFocus={revealDialogOption}
            className="grid @min-[18rem]:grid-cols-2 gap-3 rounded border p-3"
          >
            <legend className="text-sm font-bold">General</legend>
            <label className="@min-[18rem]:col-span-2 grid gap-1 text-sm font-medium">
              {caption("Name:", "N")}
              <input
                aria-label="Name"
                autoFocus
                aria-keyshortcuts="Alt+N"
                onFocus={
                  /** Selects the suggested name on dialog entry. @param event - Name focus. @returns Nothing. */ (
                    event,
                  ) => {
                    if (!event.currentTarget.form?.contains(event.relatedTarget))
                      event.currentTarget.select();
                  }
                }
                className="rounded border px-2 py-1"
                value={draft.name}
                onChange={
                  /** Filters the native name field. @param event - Name event. @returns Nothing. */ (
                    event,
                  ) => {
                    draft.TextFilterHdl(event.target.value);
                    changed();
                  }
                }
              />
            </label>
            {(
              [
                ["columns", "Columns"],
                ["rows", "Rows"],
              ] as const
            ).map(
              /** Renders native dimension fields. @param field - Field key and label. @returns Input. */ ([
                field,
                label,
              ]) => (
                <label className="grid gap-1 text-sm font-medium" key={field}>
                  {caption(label + ":", field === "rows" ? "R" : "C")}
                  <input
                    aria-label={label}
                    aria-describedby={warningFor(field)}
                    className="rounded border px-2 py-1 aria-[describedby]:ring-2 aria-[describedby]:ring-amber-500"
                    max="2000000"
                    min="1"
                    type="number"
                    aria-keyshortcuts={field === "rows" ? "Alt+R" : "Alt+C"}
                    onKeyDown={
                      /** Jumps to a dimension boundary. @param event - Spin key. @returns Nothing. */ (
                        event,
                      ) => spinKey(field, event)
                    }
                    onBlur={restoreCount}
                    value={empty === field ? "" : draft[field]}
                    onChange={
                      /** Updates native dimensions before blur. @param event - Entry event. @returns Nothing. */ (
                        event,
                      ) => {
                        editCount(field, event.target.value);
                      }
                    }
                  />
                </label>
              ),
            )}
          </fieldset>
          {warningFor("rows") || warningFor("columns") ? (
            <p id={warningId} role="status" className="text-sm text-amber-800">
              Warning : Large tables may adversely affect performance and compatibility
            </p>
          ) : null}
          <fieldset onFocus={revealDialogOption} className="grid gap-2 rounded border p-3 text-sm">
            <legend className="px-1 font-bold">Options</legend>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                aria-label="Header"
                aria-keyshortcuts="Alt+D"
                checked={draft.header}
                onChange={
                  /** Toggles the native header flag. @param event - Toggle event. @returns Nothing. */ (
                    event,
                  ) => {
                    draft.CheckBoxHdl(event.target.checked);
                    changed();
                  }
                }
              />
              {caption("Header", "D")}
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                aria-label="Repeat header rows on new pages"
                aria-keyshortcuts="Alt+P"
                checked={draft.repeatHeader}
                disabled={!draft.IsRepeatHeaderSensitive()}
                onChange={
                  /** Toggles repetition without losing the stored count. @param event - Toggle event. @returns Nothing. */ (
                    event,
                  ) => {
                    draft.RepeatHeaderCheckBoxHdl(event.target.checked);
                    changed();
                  }
                }
              />
              <span>Repeat header rows on new {caption("pages", "P")}</span>
            </label>
            <label className="flex flex-wrap items-center gap-2">
              {caption("Header rows:", "W")}
              <input
                aria-label="Header rows"
                className="w-16 rounded border px-2 py-1"
                type="number"
                min="1"
                max={draft.repeatMaximum}
                aria-keyshortcuts="Alt+W"
                onKeyDown={
                  /** Jumps to the live header range boundary. @param event - Spin key. @returns Nothing. */ (
                    event,
                  ) => spinKey("repeat", event)
                }
                onBlur={restoreCount}
                value={empty === "repeat" ? "" : draft.repeatRows}
                disabled={!draft.IsRepeatGroupSensitive()}
                onChange={
                  /** Retains a manually entered repeated count. @param event - Count event. @returns Nothing. */ (
                    event,
                  ) => {
                    editCount("repeat", event.target.value);
                  }
                }
              />
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                aria-label="Don’t split table over pages"
                aria-keyshortcuts="Alt+S"
                checked={draft.dontSplit}
                onChange={
                  /** Toggles the native split option. @param event - Toggle event. @returns Nothing. */ (
                    event,
                  ) => {
                    draft.SetDontSplit(event.target.checked);
                    changed();
                  }
                }
              />
              {caption("Don’t split table over pages", "S")}
            </label>
          </fieldset>
          <fieldset className="grid gap-2 rounded border p-3 text-sm">
            <legend className="px-1 font-bold">Styles</legend>
            <label className="grid gap-1">
              Table style
              <select
                aria-label="Table style"
                className="rounded border px-2 py-1"
                value={border}
                onChange={
                  /** Selects an existing represented border style. @param event - Style event. @returns Nothing. */ (
                    event,
                  ) => setBorder(event.target.value)
                }
              >
                <option value="0.5pt solid #666666">Default Style</option>
                <option value="none">No Borders</option>
                <option value="1pt solid #000000">Simple Grid</option>
              </select>
            </label>
          </fieldset>
        </div>
        <div className="office-dialog-actions">
          <button
            aria-label="Cancel"
            aria-keyshortcuts="Alt+C"
            data-held={heldCancel}
            className={`${cancelFocused ? "office-dialog-primary" : "office-dialog-secondary"} data-[held=true]:brightness-90`}
            onFocus={
              /** Highlight the focused response. @returns Nothing. */ () => setCancelFocused(true)
            }
            onBlur={
              /** Restore the native Insert default. @returns Nothing. */ () =>
                setCancelFocused(false)
            }
            onClick={onCancel}
            type="button"
          >
            {caption("Cancel", "C")}
          </button>
          <button
            value="accept"
            data-held={heldCancel === false && draft.IsInsertSensitive()}
            className={`${cancelFocused ? "office-dialog-secondary" : "office-dialog-primary"} data-[held=true]:brightness-90`}
            disabled={!draft.IsInsertSensitive()}
            type="submit"
          >
            Insert
          </button>
        </div>
      </form>
    </div>
  );
}
