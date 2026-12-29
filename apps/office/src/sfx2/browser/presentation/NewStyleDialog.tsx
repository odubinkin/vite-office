/** @fileoverview Browser SfxNewStyleDlg from pinned sfx2/source/dialog/newstyle.cxx and sfx/ui/newstyle.ui. */
import { handleDialogControls } from "../../../vcl/browser/dialog-controls";
import { useLayoutEffect, useRef, useState } from "react";

/** Presents native user-style list, protected builtin names and overwrite confirmation. @param props - Actual family pool projection and completion. @returns New Style from Selection dialog. */
export function NewStyleDialog({
  names,
  reservedNames,
  onCancel,
  onSubmit,
  getText,
  header,
  surface = "writer",
}: Readonly<{
  header: React.ReactNode;
  surface?: "writer" | "office";
  getText: (key: string, fallback: string) => string;
  names: readonly string[];
  reservedNames: readonly string[];
  onCancel: () => void;
  onSubmit: (name: string) => void;
}>): React.JSX.Element {
  const entry = useRef<HTMLInputElement>(null),
    response = useRef<HTMLButtonElement>(null);
  const [name, setName] = useState("");
  const [message, setMessage] = useState<"reserved" | "overwrite">();
  useLayoutEffect(
    /** Native child message dialogs take focus and return it to the naming entry when dismissed. @returns Nothing. */
    () => {
      if (message === undefined) entry.current?.focus();
      else response.current?.focus();
    },
    [message],
  );
  const office = surface === "office";
  const title = getText("sfx.new-style.title", "New Style from Selection");
  /** Matches original GetName: remove leading ASCII spaces only, after validation and confirmation. @returns Nothing. */
  function submit(): void {
    onSubmit(name.replace(/^ +/, ""));
  }
  /** Validates raw entry exactly like OKClickHdl, before GetName strips leading spaces. @returns Nothing. */
  function accept(): void {
    if (name.replaceAll(" ", "").length === 0) return;
    if (reservedNames.includes(name)) setMessage("reserved");
    else if (names.includes(name)) setMessage("overwrite");
    else submit();
  }
  /** Activates the actual list row even if it was reached without a preceding click. @param selected - User style name. @returns Nothing. */
  function activateStyle(selected: string): void {
    setName(selected);
    setMessage("overwrite");
  }
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      data-office-modal={office || undefined}
      data-writer-modal={!office || undefined}
      className={
        office
          ? "fixed inset-0 z-[60] grid place-items-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
          : "fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4"
      }
      onKeyDown={
        /** Cancels the child confirmation before its parent dialog. @param event - Native key. @returns Nothing. */
        (event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            if (message !== undefined) setMessage(undefined);
            else onCancel();
          }
        }
      }
    >
      <form
        inert={message !== undefined}
        data-office-modal-panel={office || undefined}
        data-writer-modal-panel={!office || undefined}
        className="office-dialog-panel w-96"
        onSubmit={
          /** Accepts only explicit user submission. @param event - Form event. @returns Nothing. */
          (event) => {
            event.preventDefault();
            accept();
          }
        }
      >
        {header}
        <div className="office-dialog-content">
          <label className="block text-sm">
            {getText("sfx.new-style.prompt", "Enter new style name:")}
            <input
              ref={entry}
              value={name}
              aria-label={getText("sfx.new-style.name", "Style name")}
              className="mt-1 w-full border border-slate-300 px-2 py-1"
              onChange={
                /** Preserves raw native entry text. @param event - Editable name. @returns Nothing. */
                (event) => setName(event.target.value)
              }
            />
          </label>
          <p className="text-sm">
            {getText("sfx.new-style.category", "Custom styles for current document")}
          </p>
          <div
            role="listbox"
            aria-label={getText("sfx.new-style.styles", "Styles")}
            className="h-48 overflow-auto rounded-lg border border-slate-300"
          >
            {names.map(
              /** Lists actual user-defined family names only. @param entry - Original name. @returns Selectable style. */
              (entry) => (
                <button
                  key={entry}
                  type="button"
                  role="option"
                  aria-selected={name === entry}
                  className="block w-full wrap-anywhere px-2 text-left aria-selected:bg-indigo-50 aria-selected:text-indigo-800"
                  onKeyDown={
                    /** Native tree activation validates the chosen row on Enter. @param event - Row key. @returns Nothing. */
                    (event) => {
                      if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
                      event.preventDefault();
                      activateStyle(entry);
                    }
                  }
                  onClick={
                    /** Selects an existing user style without accepting. @returns Nothing. */
                    () => setName(entry)
                  }
                  onDoubleClick={
                    /** Original row activation requests overwrite approval. @returns Nothing. */
                    () => {
                      activateStyle(entry);
                    }
                  }
                >
                  {entry}
                </button>
              ),
            )}
          </div>
        </div>
        <div className="office-dialog-actions">
          <button type="button" disabled className="office-dialog-secondary mr-auto">
            {getText("writer.common.help", "Help")}
          </button>
          <button type="button" className="office-dialog-secondary" onClick={onCancel}>
            {getText("writer.common.cancel", "Cancel")}
          </button>
          <button
            type="submit"
            className="office-dialog-primary"
            disabled={name.replaceAll(" ", "").length === 0}
          >
            {getText("writer.common.ok", "OK")}
          </button>
        </div>
      </form>
      {message !== undefined && (
        <div className="absolute inset-0 z-10 grid place-items-center bg-slate-950/40">
          <form
            role="alertdialog"
            aria-modal="true"
            aria-label={message === "reserved" ? "Style name is reserved" : "Overwrite style?"}
            className="office-dialog-panel w-96"
            onKeyDownCapture={handleDialogControls}
            onSubmit={
              /** VCL YesNo defaults to No. Both default responses return to the name field. @param event - Default response. @returns Nothing. */
              (event) => {
                event.preventDefault();
                setMessage(undefined);
              }
            }
          >
            <p className="office-dialog-content whitespace-pre-line wrap-anywhere">
              {message === "reserved"
                ? getText(
                    "sfx.new-style.reserved",
                    "Name already exists as a default Style.\nPlease choose another name.",
                  )
                : getText("sfx.new-style.overwrite", "Style already exists. Overwrite?")}
            </p>
            <div className="office-dialog-actions">
              <button
                ref={response}
                type="submit"
                className={
                  message === "overwrite" ? "office-dialog-secondary" : "office-dialog-primary"
                }
                aria-keyshortcuts={message === "overwrite" ? "Alt+N" : undefined}
              >
                {message === "overwrite"
                  ? getText("sfx.new-style.no", "No")
                  : getText("writer.common.ok", "OK")}
              </button>
              {message === "overwrite" && (
                <button
                  type="button"
                  className="office-dialog-primary"
                  aria-keyshortcuts="Alt+Y"
                  onClick={submit}
                >
                  {getText("sfx.new-style.yes", "Yes")}
                </button>
              )}
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
