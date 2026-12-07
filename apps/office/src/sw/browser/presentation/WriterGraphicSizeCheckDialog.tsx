/** @fileoverview Browser presentation of the original GenericCheckDialog image warnings. */
import { useId, useLayoutEffect, useRef } from "react";
import type { WriterGraphicSizeCheckEntry } from "../../source/uibase/dialog/writer-dialog-controller";
import { WriterDialogHeader } from "./WriterDialogHeader";

/** Shows the original warning rows with Mark and Properties actions. @param props - Native check exchange. @returns Graphic Size Check dialog. */
export function WriterGraphicSizeCheckDialog({
  entries,
  mark,
  properties,
  close,
}: Readonly<{
  entries: readonly WriterGraphicSizeCheckEntry[];
  mark: (row: number) => void;
  properties: (row: number) => void;
  close: () => void;
}>): React.JSX.Element {
  const title = "Graphic Size Check";
  const id = useId();
  const okButton = useRef<HTMLButtonElement>(null);
  useLayoutEffect(
    /** Restores the check dialog's default focus whenever it opens. @returns Nothing. */
    () => okButton.current?.focus(),
    [],
  );
  return (
    <div
      role="dialog"
      aria-label={title}
      aria-modal="true"
      data-writer-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4"
      onKeyDown={
        /** Dismisses the native check on Escape. @param event - Browser key. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          close();
        }
      }
    >
      <div data-writer-modal-panel="true" className="w-full max-w-2xl bg-white">
        <WriterDialogHeader title={title} onClose={close} />
        <ul className="writer-dialog-content max-h-[55vh] space-y-2 overflow-auto p-4">
          {entries.map(
            /** Renders one native warning row. @param entry - Graphic resolution finding. @param row - Source result position. @returns Markable result. */
            (entry, row) => (
              <li key={row} className="flex items-center gap-2">
                <span id={`${id}-warning-${row}`} className="grow">
                  Image '{entry.name}' has {entry.low ? "too few" : "too many"} pixels for the
                  current size ({entry.dpiX} x {entry.dpiY} DPI)
                </span>
                <button
                  type="button"
                  aria-describedby={`${id}-warning-${row}`}
                  className="writer-dialog-secondary"
                  onClick={/** Selects the source graphic. @returns Nothing. */ () => mark(row)}
                >
                  Mark
                </button>
                <button
                  type="button"
                  aria-describedby={`${id}-warning-${row}`}
                  className="writer-dialog-secondary"
                  onClick={/** Opens graphic properties. @returns Nothing. */ () => properties(row)}
                >
                  Properties
                </button>
              </li>
            ),
          )}
        </ul>
        <div className="writer-dialog-actions">
          <button type="button" className="writer-dialog-secondary" onClick={close}>
            Cancel
          </button>
          <button ref={okButton} type="button" className="writer-dialog-primary" onClick={close}>
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
