/** @fileoverview React counterpart of native gototabdlg.cxx/gotosheetdialog.ui using shared Writer dialog presentation. */
import { useLayoutEffect, useRef, useState } from "react";
import { handleDialogControls } from "../../../vcl/browser/dialog-controls";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
import type { CalcGoToSheetRequest } from "../workflows/calc-sheet-workflows";
/** Source Go to Sheet widget state and completion callbacks. */
export interface ScGoToTabDlgProps extends CalcGoToSheetRequest {
  readonly onCancel: () => void;
  readonly onSubmit: (name: string) => void;
}
/** Presents source mask and single sheet selection;filtering clears selection as native FindNameHdl. @param props - Native initialization and results. @returns Modal. */
export function ScGoToTabDlg({
  names,
  selectedName,
  onCancel,
  onSubmit,
}: ScGoToTabDlgProps): React.JSX.Element {
  const [mask, setMask] = useState(""),
    [selected, setSelected] = useState(selectedName),
    entry = useRef<HTMLInputElement>(null),
    list = useRef<HTMLDivElement>(null);
  /** Shows the current sheet without taking focus from the mask. @returns Nothing. */
  function revealSelection(): void {
    list.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }
  useLayoutEffect(
    /** Focuses the mask and follows changes to the available list height. @returns Resize cleanup. */ () => {
      entry.current?.focus();
      if (!list.current || typeof ResizeObserver === "undefined") return;
      const observer = new ResizeObserver(revealSelection);
      observer.observe(list.current);
      return /** Releases the list observer. @returns Nothing. */ () => observer.disconnect();
    },
    [],
  );
  useLayoutEffect(revealSelection, [selected]);
  const visible = names.filter(
    /** Uses native case-sensitive substring matching without trimming the mask. @param name - Actual sheet name. @returns Visible. */ (
      name,
    ) => name.includes(mask),
  );
  return (
    <div
      role="dialog"
      aria-label="Go to Sheet"
      aria-modal="true"
      data-office-modal="true"
      className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
      onKeyDown={
        /** Retains native Escape cancellation. @param event - Dialog key. @returns Nothing. */ (
          event,
        ) => {
          if (event.key === "Escape") {
            event.stopPropagation();
            onCancel();
          }
        }
      }
    >
      <form
        onKeyDownCapture={handleDialogControls}
        data-office-modal-panel="true"
        className="office-dialog-form w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onSubmit={
          /** Completes OK even with no selected entry,as native dialog acceptance. @param event - Form event. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            onSubmit(selected);
          }
        }
      >
        <DialogHeader title="Go to Sheet" onClose={onCancel} />
        <div className="office-dialog-content grid-rows-[auto_auto_minmax(4rem,1fr)]">
          <label className="grid gap-1 text-sm font-semibold text-slate-700">
            Type a Sheet Name
            <input
              ref={entry}
              aria-keyshortcuts="Alt+T"
              className="rounded-md border border-slate-300 px-3 py-2 font-normal"
              value={mask}
              onChange={
                /** Native FindNameHdl rebuilds rows and clears their selection. @param event - Name mask. @returns Nothing. */ (
                  event,
                ) => {
                  setMask(event.target.value);
                  setSelected("");
                }
              }
            />
          </label>
          <div className="text-sm font-semibold text-slate-700" id="calc-goto-sheet-label">
            Sheets
          </div>
          <div
            ref={list}
            aria-keyshortcuts="Alt+S"
            role="listbox"
            aria-labelledby="calc-goto-sheet-label"
            tabIndex={0}
            aria-activedescendant={
              selected === "" ? undefined : `calc-goto-sheet-${names.indexOf(selected)}`
            }
            className="h-[calc(20rem+2px)] max-h-full overflow-y-auto rounded-md border border-slate-300"
            onKeyDown={
              /** Implements native single-list selection keys. @param event - List key. @returns Nothing. */ (
                event,
              ) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  onSubmit(selected);
                  return;
                }
                if (event.ctrlKey || event.metaKey || event.altKey || !visible.length) return;
                const index = visible.indexOf(selected);
                if (event.key === "PageDown" || event.key === "PageUp") {
                  event.preventDefault();
                  const box = event.currentTarget;
                  const height =
                    box.firstElementChild?.getBoundingClientRect().height || box.clientHeight || 1;
                  // SvImpLBox uses the visible row count less two for the page step.
                  const page = Math.max(1, Math.floor(box.clientHeight / height) - 2);
                  const target = index < 0 ? 0 : index + (event.key === "PageDown" ? page : -page);
                  setSelected(visible[Math.min(visible.length - 1, Math.max(0, target))] as string);
                  return;
                }
                if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
                  event.preventDefault();
                  const next =
                    event.key === "Home"
                      ? 0
                      : event.key === "End"
                        ? visible.length - 1
                        : event.key === "ArrowDown"
                          ? Math.min(visible.length - 1, index + 1)
                          : Math.max(0, index - 1);
                  setSelected(visible[next] as string);
                }
              }
            }
          >
            {visible.map(
              /** Retains native ordered sheet names as single-select rows. @param name - Actual name. @returns Row. */ (
                name,
              ) => (
                <div
                  key={name}
                  id={`calc-goto-sheet-${names.indexOf(name)}`}
                  role="option"
                  aria-selected={selected === name}
                  className={`cursor-default truncate rounded px-3 py-1.5 text-sm ${selected === name ? "bg-indigo-100 text-indigo-900" : "text-slate-700 hover:bg-slate-100"}`}
                  onClick={
                    /** Selects a row without changing the document. @returns Nothing. */ () => {
                      setSelected(name);
                      list.current?.focus();
                    }
                  }
                  onDoubleClick={
                    /** Native item activation responds OK with this selected entry. @returns Nothing. */ () =>
                      onSubmit(name)
                  }
                >
                  {name}
                </div>
              ),
            )}
          </div>
        </div>
        <div className="office-dialog-actions">
          <button type="button" className="office-dialog-secondary mr-auto" disabled>
            Help
          </button>
          <button type="button" className="office-dialog-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="office-dialog-primary">
            OK
          </button>
        </div>
      </form>
    </div>
  );
}
