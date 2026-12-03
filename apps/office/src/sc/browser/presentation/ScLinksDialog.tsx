/** @fileoverview Browser presenter for the source CUI external links dialog and break confirmation. */
import { useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
import type { SvBaseLinksDlg } from "../../../cui/source/dialogs/linkdlg";
import type { SvBaseLink } from "../../../sfx2/source/appl/lnkbase2";
import { ScSheetQuestionDlg } from "./ScSheetQuestionDlg";

/** Projects the native link list, selected source details, and inline operation controls. @param props - Document-bound request. @returns Links dialog. */
export function ScLinksDialog({
  model,
  onBreak,
  onClose,
}: {
  readonly model: SvBaseLinksDlg;
  readonly onBreak: (links: readonly SvBaseLink[]) => boolean;
  readonly onClose: () => void;
}): React.JSX.Element {
  const rows = model.GetRows();
  const [selection, setSelection] = useState<readonly SvBaseLink[]>(
    /** Selects the first registered file link, as the desktop dialog does. @returns Original selection. */
    () => (rows[0] ? [rows[0].link] : []),
  );
  const [confirm, setConfirm] = useState<readonly SvBaseLink[]>();
  const [anchor, setAnchor] = useState(0);
  const breakButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const rowButtons = useRef(new Map<SvBaseLink, HTMLButtonElement>());
  const selected = rows.filter(
    /** Discards detached links before applying a user action. @param row - Current file client. @returns Whether selected. */
    (row) => selection.includes(row.link),
  );
  const details = selected[0];

  /** Preserves the source list's single, toggle and range selection gestures. @param event - Native button activation. @param link - Registered file link. @param index - Current row index. @returns Nothing. */
  function select(
    event: Pick<MouseEvent<HTMLButtonElement>, "ctrlKey" | "metaKey" | "shiftKey">,
    link: SvBaseLink,
    index: number,
  ): void {
    if (event.shiftKey) {
      const first = Math.min(index, anchor);
      const last = Math.max(index, anchor);
      setSelection(
        rows.slice(first, last + 1).map(
          /** Reads the registered link identity. @param row - Selected row. @returns File link. */
          (row) => row.link,
        ),
      );
      return;
    }
    setAnchor(index);
    if (event.ctrlKey || event.metaKey) {
      setSelection(
        selection.includes(link)
          ? selection.filter(
              /** Drops only the toggled row. @param item - Selected link. @returns Whether retained. */
              (item) => item !== link,
            )
          : [...selection, link],
      );
    } else setSelection([link]);
  }

  /** Moves the cursor through the source list while respecting modifier selection. @param event - Row keyboard event. @param index - Focused row. @returns Nothing. */
  function move(event: KeyboardEvent<HTMLButtonElement>, index: number): void {
    let next = index;
    switch (event.key) {
      case "ArrowUp":
        next--;
        break;
      case "ArrowDown":
        next++;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = rows.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    next = Math.min(rows.length - 1, Math.max(0, next));
    const row = rows[next];
    if (!row) return;
    if (!(event.ctrlKey || event.metaKey) || event.shiftKey) select(event, row.link, next);
    rowButtons.current.get(row.link)?.focus();
  }

  /** Cancels the native confirmation and returns to the initiating control. @returns Nothing. */
  function cancelBreak(): void {
    setConfirm(undefined);
    requestAnimationFrame(
      /** Focuses the enabled control after removing modal inertness. @returns Nothing. */
      () => breakButton.current?.focus(),
    );
  }

  /** Detaches the saved selection and follows the original previous row after removal. @returns Nothing. */
  function acceptBreak(): void {
    if (confirm && onBreak(confirm)) {
      const remaining = model.GetRows();
      const next = remaining[Math.min(Math.max(0, anchor - 1), remaining.length - 1)];
      setSelection(next ? [next.link] : []);
      setAnchor(next ? remaining.indexOf(next) : 0);
      requestAnimationFrame(
        /** Returns keyboard focus to the first available entry after the question closes. @returns Nothing. */
        () => (next ? rowButtons.current.get(next.link) : closeButton.current)?.focus(),
      );
    }
    setConfirm(undefined);
  }

  return (
    <>
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Edit Links"
        data-office-modal-panel="true"
        inert={confirm !== undefined}
        className="office-dialog-panel fixed left-1/2 top-1/4 z-50 w-[min(48rem,calc(100vw-2rem))] -translate-x-1/2"
        onKeyDown={
          /** Closes the active native modal on Escape. @param event - Dialog key. @returns Nothing. */
          (event) => {
            event.stopPropagation();
            if (event.key === "Escape") {
              event.preventDefault();
              onClose();
            }
          }
        }
      >
        <DialogHeader title="Edit Links" onClose={onClose} />
        <div className="office-dialog-content space-y-4 text-sm">
          <div className="max-h-56 overflow-auto rounded border border-slate-300">
            <table
              aria-label="External links"
              className="w-full table-auto border-collapse text-left"
            >
              <thead className="sticky top-0 bg-slate-100">
                <tr>
                  <th scope="col" className="px-2 py-1">
                    Source file
                  </th>
                  <th scope="col" className="px-2 py-1">
                    Element
                  </th>
                  <th scope="col" className="px-2 py-1">
                    Type
                  </th>
                  <th scope="col" className="px-2 py-1">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map(
                  /** Displays a native registered file client. @param row - Link fields. @param index - Manager order. @returns Link row. */
                  (row, index) => (
                    <tr
                      key={JSON.stringify([row.file, row.source, index])}
                      className={selection.includes(row.link) ? "bg-indigo-50" : ""}
                    >
                      <td className="max-w-48">
                        <button
                          type="button"
                          autoFocus={index === 0}
                          ref={
                            /** Indexes the physical focus surface by link identity. @param element - Mounted row button. @returns Nothing. */
                            (element) => {
                              if (element) rowButtons.current.set(row.link, element);
                              else rowButtons.current.delete(row.link);
                            }
                          }
                          onKeyDown={
                            /** Navigates the original list from its keyboard cursor. @param event - Row key. @returns Nothing. */
                            (event) => move(event, index)
                          }
                          className="w-full truncate px-2 py-1 text-left hover:underline"
                          title={row.file}
                          aria-pressed={selection.includes(row.link)}
                          onClick={
                            /** Applies native link selection modifiers. @param event - Row click. @returns Nothing. */
                            (event) => select(event, row.link, index)
                          }
                        >
                          {row.name}
                        </button>
                      </td>
                      <td className="px-2">{row.source}</td>
                      <td className="px-2">{row.type}</td>
                      <td className="px-2">{row.status}</td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1">
            <dt>Source file</dt>
            <dd className="break-all">{details?.file}</dd>
            <dt>Element</dt>
            <dd>{details?.source}</dd>
            <dt>Type</dt>
            <dd>{details?.type}</dd>
          </dl>
          <fieldset className="flex gap-4" disabled>
            <legend>Update</legend>
            <label>
              <input type="radio" name="external-link-mode" /> Automatic
            </label>
            <label>
              <input type="radio" name="external-link-mode" checked={Boolean(details)} readOnly />{" "}
              Manual
            </label>
          </fieldset>
        </div>
        <div className="office-dialog-actions">
          <button type="button" className="office-dialog-secondary" disabled>
            Help
          </button>
          <button type="button" className="office-dialog-secondary" disabled>
            Modify…
          </button>
          <button
            type="button"
            className="office-dialog-secondary"
            ref={breakButton}
            disabled={!selected.length}
            onClick={
              /** Saves the current live selection for native confirmation. @returns Nothing. */
              () =>
                setConfirm(
                  selected.map(
                    /** Borrows the selected file client. @param row - Selected row. @returns Link identity. */
                    (row) => row.link,
                  ),
                )
            }
          >
            Break Link
          </button>
          <button type="button" className="office-dialog-secondary" disabled>
            Update
          </button>
          <button
            type="button"
            className="office-dialog-primary"
            ref={closeButton}
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </section>
      {confirm && (
        <ScSheetQuestionDlg
          title="Break Link"
          message="Are you sure you want to remove the selected link?"
          onAccept={acceptBreak}
          onCancel={cancelBreak}
        />
      )}
    </>
  );
}
