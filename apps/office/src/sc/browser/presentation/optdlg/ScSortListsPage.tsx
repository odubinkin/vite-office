/** @fileoverview Original Calc Sort Lists widgets, Copy List direction and confirmation dialogs. */
import { useEffect, useRef, useState } from "react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import type {
  ScTpUserLists,
  SortListCopy,
  SortListOrientation,
} from "../../../source/ui/optdlg/tpusrlst";

/** Native secondary dialog shown by one Sort Lists action. */
export type SortListsPrompt =
  | { readonly kind: "copy"; readonly respond: (orientation?: SortListOrientation) => void }
  | { readonly kind: "delete"; readonly entry: string; readonly confirm: () => void }
  | { readonly kind: "info"; readonly message: string; readonly after?: () => void };

/** Options page model and surrounding modal controls. */
interface Props {
  readonly model: ScTpUserLists;
  readonly refresh: () => void;
  readonly setPrompt: (prompt: SortListsPrompt) => void;
}

/** Presents the original list selector, multiline editing controls and Copy list from input. @param props - Source draft and modal routing. @returns Options page contents. */
export function ScSortListsPage({ model, refresh, setPrompt }: Props): React.JSX.Element {
  const entries = useRef<HTMLTextAreaElement>(null);
  const source = useRef<HTMLInputElement>(null);
  const mode = model.mode;
  const lists = model.GetLists();
  useEffect(
    /** Gives the original Entries control focus when New begins. @returns Nothing. */ () => {
      if (mode === "new") entries.current?.focus();
    },
    [mode],
  );

  /** Copies a valid request and displays the original informational prompt when needed. @param request - Resolved range. @param orientation - Native direction, absent on cancellation. @returns Nothing. */
  function copy(request: SortListCopy, orientation?: SortListOrientation): void {
    if (model.CopyListFromArea(request, orientation))
      setPrompt({ kind: "info", message: "Cells without text have been ignored." });
    refresh();
  }

  /** Starts source copying or requests the original row or column choice. @returns Nothing. */
  function beginCopy(): void {
    const request = model.GetCopyRange();
    if (!request) {
      setPrompt({
        kind: "info",
        message: "Invalid sheet reference.",
        /** Re-selects the invalid source reference after the warning closes. @returns Nothing. */
        after: () => {
          source.current?.focus();
          source.current?.select();
        },
      });
      return;
    }
    const [left, top, , right, bottom] = request.range.GetVars();
    if (top !== bottom && left !== right)
      setPrompt({
        kind: "copy",
        /** Completes the original Copy List dialog. @param direction - Requested source axis. @returns Nothing. */
        respond: (direction) => copy(request, direction),
      });
    else copy(request, left !== right ? "rows" : "columns");
  }

  return (
    <section aria-label="Sort Lists" className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="block space-y-1">
          <span>Lists</span>
          <select
            size={8}
            value={mode === "new" ? "" : String(model.selected)}
            disabled={mode !== "idle" || !lists.length}
            className="office-dialog-input block w-full"
            onChange={
              /** Navigates to the original list entry. @param event - List change. @returns Nothing. */
              (event) => {
                model.Select(Number(event.currentTarget.value));
                refresh();
              }
            }
          >
            {lists.map(
              /** Displays the native list label. @param label - List string. @param index - Original position. @returns List option. */
              (label, index) => (
                <option key={index} value={index}>
                  {label}
                </option>
              ),
            )}
          </select>
        </label>
        <label className="block space-y-1">
          <span>Entries</span>
          <textarea
            ref={entries}
            rows={8}
            className="office-dialog-input block w-full"
            value={model.entries}
            disabled={mode === "idle" && model.selected < 0}
            onChange={
              /** Updates source entries before Add or Modify. @param event - Text change. @returns Nothing. */
              (event) => {
                model.SetEntries(event.currentTarget.value);
                refresh();
              }
            }
          />
        </label>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="office-dialog-secondary"
          onClick={
            /** Starts New or discards the original entry draft. @returns Nothing. */ () => {
              if (mode === "idle") model.New();
              else model.Discard();
              refresh();
            }
          }
        >
          {mode === "idle" ? "New" : "Discard"}
        </button>
        <button
          type="button"
          className="office-dialog-secondary"
          disabled={mode === "idle" || !model.entries}
          onClick={
            /** Applies the native Add or Modify action. @returns Nothing. */ () => {
              model.ApplyDraft();
              refresh();
            }
          }
        >
          {mode === "modify" ? "Modify" : "Add"}
        </button>
        <button
          type="button"
          className="office-dialog-secondary"
          disabled={mode !== "idle" || model.selected < 0}
          onClick={
            /** Requests the original deletion confirmation. @returns Nothing. */ () => {
              const entry = lists[model.selected];
              if (entry === undefined) return;
              setPrompt({
                kind: "delete",
                entry,
                /** Removes the native entry after confirmation. @returns Nothing. */
                confirm: () => {
                  model.Remove();
                  refresh();
                },
              });
            }
          }
        >
          Delete
        </button>
      </div>
      <div className="flex items-end gap-2">
        <label className="block flex-1 space-y-1">
          <span>Copy list from:</span>
          <input
            ref={source}
            className="office-dialog-input block w-full"
            value={model.copyFrom}
            disabled={!model.CanCopy()}
            onChange={
              /** Updates the source reference field. @param event - Browser input. @returns Nothing. */
              (event) => {
                model.SetCopyFrom(event.currentTarget.value);
                refresh();
              }
            }
          />
        </label>
        <button
          className="office-dialog-secondary"
          type="button"
          disabled={!model.CanCopy()}
          onClick={beginCopy}
        >
          Copy
        </button>
      </div>
    </section>
  );
}

/** Shares the existing options overlay ownership for secondary prompts. */
interface PromptProps {
  readonly prompt: SortListsPrompt;
  readonly close: () => void;
}

/** Presents source-local modal responses above the inert Options tree. @param props - Original prompt and dismissal. @returns Secondary modal. */
export function ScSortListsPrompt({ prompt, close }: PromptProps): React.JSX.Element {
  const [orientation, setOrientation] = useState<SortListOrientation>("columns");
  const title = prompt.kind === "copy" ? "Copy List" : "Sort Lists";

  /** Resolves a native response and returns focus to the option page. @param accept - Whether the prompt was confirmed. @returns Nothing. */
  function respond(accept: boolean): void {
    close();
    if (prompt.kind === "copy") prompt.respond(accept ? orientation : undefined);
    else if (prompt.kind === "delete" && accept) prompt.confirm();
    else if (prompt.kind === "info" && prompt.after) queueMicrotask(prompt.after);
  }

  return (
    <form
      role={prompt.kind === "copy" ? "dialog" : "alertdialog"}
      aria-label={title}
      aria-modal="true"
      data-office-modal-panel="true"
      className="office-dialog-panel fixed left-1/2 top-1/2 z-[60] w-[23rem] max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2"
      onKeyDown={
        /** Closes the original secondary dialog from Escape. @param event - Keyboard event. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape") return;
          event.stopPropagation();
          event.preventDefault();
          respond(false);
        }
      }
      onSubmit={
        /** Sends the original accepted response. @param event - Form event. @returns Nothing. */
        (event) => {
          event.preventDefault();
          respond(true);
        }
      }
    >
      <DialogHeader
        title={title}
        onClose={/** Rejects the active prompt. @returns Nothing. */ () => respond(false)}
      />
      {prompt.kind === "copy" ? (
        <fieldset className="office-dialog-content space-y-1">
          <legend>List from</legend>
          <label className="block">
            <input
              type="radio"
              name="axis"
              checked={orientation === "columns"}
              onChange={
                /** Selects original column order. @returns Nothing. */ () =>
                  setOrientation("columns")
              }
            />{" "}
            Columns
          </label>
          <label className="block">
            <input
              type="radio"
              name="axis"
              checked={orientation === "rows"}
              onChange={
                /** Selects original row order. @returns Nothing. */ () => setOrientation("rows")
              }
            />{" "}
            Rows
          </label>
        </fieldset>
      ) : (
        <p className="office-dialog-content whitespace-pre-line [overflow-wrap:anywhere]">
          {prompt.kind === "delete"
            ? `Should the entry\n${prompt.entry}\nbe deleted?`
            : prompt.message}
        </p>
      )}
      <div className="office-dialog-actions">
        {prompt.kind !== "info" && (
          <button
            type="button"
            className="office-dialog-secondary"
            onClick={
              /** Cancels the original Copy or Delete action. @returns Nothing. */ () =>
                respond(false)
            }
          >
            {prompt.kind === "delete" ? "No" : "Cancel"}
          </button>
        )}
        <button type="submit" autoFocus className="office-dialog-primary">
          {prompt.kind === "delete" ? "Yes" : "OK"}
        </button>
      </div>
    </form>
  );
}
