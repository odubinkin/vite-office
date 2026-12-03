/** @fileoverview Native External Data dialog over a browser-selected detached spreadsheet. */
import { useRef, useState } from "react";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
import { calcSourceFileAccept } from "../workflows/calc-source-file";
import type { CalcExternalDataFile } from "../workflows/calc-external-data";

/** Projects the source URL, Browse, available ranges, interval and native dialog replies. @param props - Original command request. @returns External Data dialog. */
export function ScLinkedAreaDialog({
  load,
  onAccept,
  onCancel,
}: {
  readonly load: (file: File) => Promise<CalcExternalDataFile | undefined>;
  readonly onAccept: (ranges: readonly string[]) => boolean;
  readonly onCancel: () => void;
}): React.JSX.Element {
  const picker = useRef<HTMLInputElement>(null);
  const request = useRef(0);
  const [file, setFile] = useState<CalcExternalDataFile>();
  const [selection, setSelection] = useState<readonly string[]>([]);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  /** Opens one detached source file and selects the first original range. @param chosen - Browser file. @returns Completion. */
  async function browse(chosen: File): Promise<void> {
    const serial = ++request.current;
    setPending(true);
    setError("");
    setFile(undefined);
    setSelection([]);
    try {
      const result = await load(chosen);
      if (serial !== request.current || !result) return;
      setFile(result);
      setSelection(result.ranges.length ? ["0"] : []);
    } catch (err) {
      if (serial === request.current)
        setError(err instanceof Error ? err.message : "Unable to load the external data source.");
    } finally {
      if (serial === request.current) setPending(false);
    }
  }

  return (
    <form
      role="dialog"
      aria-modal="true"
      aria-label="External Data"
      data-office-modal-panel="true"
      className="office-dialog-panel fixed left-1/2 top-1/4 z-50 w-[min(39rem,calc(100vw-2rem))] -translate-x-1/2"
      onSubmit={
        /** Applies the native range selection to the receiving worksheet. @param event - Dialog form. @returns Nothing. */
        (event) => {
          event.preventDefault();
          if (pending || !file || !selection.length) return;
          try {
            const names = selection.flatMap(
              /** Resolves native source rows, retaining duplicates and source order. @param index - Selected row. @returns Source label. */
              (index) => file.ranges[Number(index)] ?? [],
            );
            if (!onAccept(names))
              setError("Unable to insert the selected external data at this location.");
          } catch (err) {
            setError(
              err instanceof Error ? err.message : "Unable to insert the selected external data.",
            );
          }
        }
      }
      onKeyDown={
        /** Keeps worksheet shortcuts out of the native modal. @param event - Dialog key. @returns Nothing. */
        (event) => {
          event.stopPropagation();
          if (event.key === "Escape") {
            event.preventDefault();
            onCancel();
          }
        }
      }
    >
      <DialogHeader title="External Data" onClose={onCancel} />
      <div className="office-dialog-content space-y-4 text-sm">
        <div className="flex items-end gap-2">
          <label className="grid flex-1 gap-1">
            URL of External Data Source
            <input readOnly value={file?.fileName ?? ""} className="office-dialog-input min-w-0" />
          </label>
          <input
            type="file"
            accept={calcSourceFileAccept}
            hidden
            aria-label="External data source file"
            ref={picker}
            onChange={
              /** Loads only the file supplied by the user's picker. @param event - Native file input. @returns Nothing. */
              (event) => {
                const chosen = event.currentTarget.files?.[0];
                event.currentTarget.value = "";
                if (chosen) void browse(chosen);
              }
            }
          />
          <button
            type="button"
            autoFocus
            className="office-dialog-secondary"
            onClick={
              /** Starts the platform file picker. @returns Nothing. */
              () => picker.current?.click()
            }
          >
            Browse…
          </button>
        </div>
        <label className="grid gap-1">
          Available Tables/Ranges
          <select
            multiple
            size={5}
            disabled={!file?.ranges.length || pending}
            value={selection}
            className="office-dialog-input"
            onChange={
              /** Reads selected native rows in displayed order. @param event - Source list selection. @returns Nothing. */
              (event) => setSelection(Array.from(event.currentTarget.selectedOptions, optionValue))
            }
          >
            {file?.ranges.length
              ? file.ranges.map(
                  /** Renders a source-defined range in loader order. @param name - Original range name. @param index - Source index. @returns Option. */
                  (name, index) => (
                    <option key={JSON.stringify([name, index])} value={index}>
                      {name}
                    </option>
                  ),
                )
              : file && <option>No named ranges available in the selected document</option>}
          </select>
        </label>
        <fieldset disabled className="flex items-center gap-2">
          <label>
            <input type="checkbox" /> Update every
          </label>
          <input
            aria-label="Update interval"
            type="number"
            min={1}
            max={99999}
            value={60}
            readOnly
            className="office-dialog-input w-20"
          />
          <span>seconds</span>
        </fieldset>
        {pending && <p role="status">Loading source…</p>}
        {error && <p role="alert">{error}</p>}
      </div>
      <div className="office-dialog-actions">
        <button type="button" onClick={onCancel} className="office-dialog-secondary">
          Cancel
        </button>
        <button
          type="submit"
          disabled={pending || !selection.length}
          className="office-dialog-primary"
        >
          OK
        </button>
      </div>
    </form>
  );
}

/** Reads a selected source range name. @param option - Platform row. @returns Original value. */
function optionValue(option: HTMLOptionElement): string {
  return option.value;
}
