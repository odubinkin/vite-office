/** @fileoverview Modal Select Database Range list backed by the native database collection. */
import { useState } from "react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";

/** Original list contents and modal completion callbacks. */
interface Props {
  readonly names: readonly string[];
  readonly onCancel: () => void;
  readonly onAccept: (name: string) => void;
}

/** Shows the native ranges list with its first entry selected. @param props - Active modal request. @returns Database range chooser. */
export function ScSelEntryDlg({ names, onCancel, onAccept }: Props): React.JSX.Element {
  const [selected, setSelected] = useState(names[0] ?? "");
  return (
    <form
      role="dialog"
      aria-label="Select Database Range"
      aria-modal="true"
      data-office-modal="true"
      className="office-dialog-panel fixed left-1/2 top-1/2 z-[60] w-80 max-w-[calc(100vw-1rem)] -translate-x-1/2 -translate-y-1/2"
      onSubmit={
        /** Accepts the selected database range. @param event - Form event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          onAccept(selected);
        }
      }
      onKeyDown={
        /** Cancels on the original Escape action. @param event - Keyboard event. @returns Nothing. */ (
          event,
        ) => {
          if (event.key !== "Escape") return;
          event.stopPropagation();
          onCancel();
        }
      }
    >
      <DialogHeader title="Select Database Range" onClose={onCancel} />
      <label className="grid gap-1 px-4 py-3">
        Ranges
        <select
          size={8}
          autoFocus
          value={selected}
          onChange={
            /** Selects a database range. @param event - List event. @returns Nothing. */ (event) =>
              setSelected(event.currentTarget.value)
          }
          onDoubleClick={
            /** Activates the selected row. @param event - List event. @returns Nothing. */ (
              event,
            ) => onAccept(event.currentTarget.value)
          }
        >
          {names.map(
            /** Displays one original range name. @param name - Native name. @returns List item. */ (
              name,
            ) => (
              <option key={name}>{name}</option>
            ),
          )}
        </select>
      </label>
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
  );
}
