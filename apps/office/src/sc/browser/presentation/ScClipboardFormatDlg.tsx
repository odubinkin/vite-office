/** @fileoverview Browser projection of the source Paste Special clipboard-format list. */
import { useState } from "react";
import { useDialogButtonKeys } from "../../../vcl/browser/dialog-controls";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
import {
  pasteTextImportCommand,
  type ClipboardFormatChoice,
} from "../workflows/calc-clipboard-workflow";
import { editRichFormat, type EditClipboardFormat } from "../workflows/calc-edit-clipboard";

/** Selection and cancellation callbacks for the browser's represented clipboard format. */
interface Props {
  readonly onAccept: (choice: ClipboardFormatChoice) => void;
  readonly onCancel: () => void;
  readonly formats?: readonly EditClipboardFormat[] | undefined;
}

/** Shows the available portable clipboard format before opening text import. @param props - Native dialog response. @returns Clipboard format dialog. */
export function ScClipboardFormatDlg({ onAccept, onCancel, formats }: Props): React.JSX.Element {
  const { handlers, heldCancel } = useDialogButtonKeys(onCancel);
  const title = "Paste Special";
  const [choice, setChoice] = useState<ClipboardFormatChoice>("text/plain");
  return (
    <form
      {...handlers}
      role="dialog"
      aria-label={title}
      aria-modal="true"
      className="office-dialog-panel fixed left-1/2 top-1/3 z-50 w-96 max-w-[calc(100vw-2rem)] -translate-x-1/2"
      onSubmit={
        /** Submits the current selection. @param event - Browser event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          onAccept(choice);
        }
      }
    >
      <DialogHeader title={title} onClose={onCancel} />
      <div className="office-dialog-body space-y-2">
        <p>Source: Unknown source</p>
        <label className="block space-y-1">
          <span>Selection</span>
          <select
            size={3}
            value={choice}
            onChange={
              /** Updates the choice. @param event - Control change event. @returns Nothing. */ (
                event,
              ) => setChoice(event.currentTarget.value as ClipboardFormatChoice)
            }
            onDoubleClick={
              /** Accepts the clipboard format on a double click. @returns Nothing. */ () =>
                onAccept(choice)
            }
            autoFocus
            className="block w-full rounded border border-slate-300"
          >
            {(!formats || formats.includes("text/plain")) && (
              <option value="text/plain">Unformatted text</option>
            )}
            {formats?.includes(editRichFormat) && (
              <option value={editRichFormat}>Formatted Text</option>
            )}
            {!formats && <option value={pasteTextImportCommand}>Use text import dialog</option>}
          </select>
        </label>
      </div>
      <div className="office-dialog-actions">
        <button type="button" className="office-dialog-secondary mr-auto" disabled>
          Help
        </button>
        <button
          type="button"
          aria-keyshortcuts="Alt+C"
          data-held={heldCancel}
          className="office-dialog-secondary data-[held=true]:brightness-90"
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          type="submit"
          value="accept"
          aria-keyshortcuts="Alt+O"
          data-held={heldCancel === false}
          className="office-dialog-primary data-[held=true]:brightness-90"
        >
          OK
        </button>
      </div>
    </form>
  );
}
