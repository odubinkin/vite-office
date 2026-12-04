/** @fileoverview Browser controls for the native Writer Insert Caption dialog. */
import { useId, useLayoutEffect, useRef, useState } from "react";
import { SvxNumType as N } from "../../../editeng/inc/svxenum";
import {
  DrawCaptionSample,
  type SwCaptionDialogInput,
  type SwCaptionOptions,
} from "../../source/ui/frmdlg/cption";
import { WriterDialogHeader } from "./WriterDialogHeader";

const formats = [
  [N.SVX_NUM_CHARS_UPPER_LETTER, "A, B, C, …"],
  [N.SVX_NUM_CHARS_LOWER_LETTER, "a, b, c, …"],
  [N.SVX_NUM_ROMAN_UPPER, "I, II, III, …"],
  [N.SVX_NUM_ROMAN_LOWER, "i, ii, iii, …"],
  [N.SVX_NUM_ARABIC, "1, 2, 3, …"],
  [N.SVX_NUM_NUMBER_NONE, "None"],
  [N.SVX_NUM_CHARS_UPPER_LETTER_N, "A, …, AA, …"],
  [N.SVX_NUM_CHARS_LOWER_LETTER_N, "a, …, aa, …"],
] as const;

/** Shows the original caption, properties and preview groups. @param props - Original dialog exchange. @returns Caption modal. */
export function WriterCaptionDialog({
  input,
  close,
}: Readonly<{
  input: SwCaptionDialogInput;
  close: (result?: SwCaptionOptions) => void;
}>): React.JSX.Element {
  const [draft, setDraft] = useState(input.initial);
  const [options, setOptions] = useState<boolean>();
  const caption = useRef<HTMLInputElement>(null);
  const categoryList = useId();
  const name = draft.category.trim();
  const valid =
    draft.category !== "" &&
    (input.categories.find(
      /** Rejects a conflicting existing nonsequence expression. @param type - Captured field master. @returns Matching master. */
      (type) => type.name === name,
    )?.valid ??
      true);
  const hasCategory = name !== "None";
  const value = {
    ...draft,
    category: hasCategory ? name : "",
  };
  useLayoutEffect(
    /** Places the original initial focus in the caption entry. @returns Nothing. */
    () => caption.current?.focus(),
    [],
  );
  /** Updates an original caption property. @param key - Draft member. @param next - Authored value. @returns Nothing. */
  function update<Key extends keyof SwCaptionOptions>(key: Key, next: SwCaptionOptions[Key]): void {
    setDraft({ ...draft, [key]: next });
  }
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Insert Caption"
      data-writer-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4"
    >
      <form
        data-writer-modal-panel="true"
        className="w-full max-w-lg bg-white"
        onSubmit={
          /** Accepts a valid native caption draft. @param event - Browser form submission. @returns Nothing. */
          (event) => {
            event.preventDefault();
            if (valid && options === undefined) close(value);
          }
        }
      >
        <WriterDialogHeader title="Insert Caption" onClose={close} />
        <div className="writer-dialog-content grid gap-3 p-4">
          <label className="grid gap-1">
            Caption
            <input
              ref={caption}
              className="rounded border p-1"
              value={draft.caption}
              onChange={
                /** Updates the authored caption. @param event - Text input. @returns Nothing. */
                (event) => update("caption", event.currentTarget.value)
              }
            />
          </label>
          <fieldset className="grid grid-cols-2 gap-2 rounded border p-2">
            <legend>Properties</legend>
            <label>
              Category
              <input
                list={categoryList}
                className="block w-full rounded border p-1"
                value={draft.category}
                onChange={
                  /** Edits the original editable category. @param event - Category input. @returns Nothing. */
                  (event) => update("category", event.currentTarget.value)
                }
              />
            </label>
            <datalist id={categoryList}>
              <option value="None" />
              {input.categories
                .filter(
                  /** Includes the original sequence masters only. @param entry - Captured expression master. @returns Whether eligible. */
                  (entry) => entry.valid,
                )
                .map(
                  /** Renders one native field category. @param entry - Original category. @returns Option. */
                  (entry) => (
                    <option key={entry.name} value={entry.name} />
                  ),
                )}
            </datalist>
            <label>
              Numbering
              <select
                className="block w-full rounded border p-1"
                disabled={!hasCategory}
                value={draft.numbering}
                onChange={
                  /** Changes the native numbering format. @param event - Number type selection. @returns Nothing. */
                  (event) => update("numbering", Number(event.currentTarget.value))
                }
              >
                {formats.map(
                  /** Renders one original numbering choice. @param entry - Number format and sample. @returns Option. */
                  ([id, label]) => (
                    <option key={id} value={id}>
                      {label}
                    </option>
                  ),
                )}
              </select>
            </label>
            <label>
              After number
              <input
                className="block w-full rounded border p-1"
                disabled={!hasCategory || !draft.numberingFirst}
                value={draft.numberSeparator}
                onChange={
                  /** Updates the numbering-first separator. @param event - Separator input. @returns Nothing. */
                  (event) => update("numberSeparator", event.currentTarget.value)
                }
              />
            </label>
            <label>
              Before caption
              <input
                className="block w-full rounded border p-1"
                disabled={!hasCategory}
                value={draft.separator}
                onChange={
                  /** Updates the caption separator. @param event - Separator input. @returns Nothing. */
                  (event) => update("separator", event.currentTarget.value)
                }
              />
            </label>
            <label>
              Position
              <select
                className="block w-full rounded border p-1"
                value={draft.before ? "before" : "after"}
                onChange={
                  /** Changes position relative to the native owner. @param event - Position input. @returns Nothing. */
                  (event) => update("before", event.currentTarget.value === "before")
                }
              >
                <option value="before">{input.table ? "Above" : "Beginning"}</option>
                <option value="after">{input.table ? "Below" : "End"}</option>
              </select>
            </label>
          </fieldset>
          <fieldset className="rounded border p-2">
            <legend>Preview</legend>
            <output>{DrawCaptionSample(value)}</output>
          </fieldset>
          {options === undefined ? null : (
            <fieldset className="rounded border p-2">
              <legend>Caption Options</legend>
              <label>
                Caption order
                <select
                  value={options ? "number" : "category"}
                  onChange={
                    /** Changes the option draft. @param event - Ordering selection. @returns Nothing. */
                    (event) => setOptions(event.currentTarget.value === "number")
                  }
                >
                  <option value="category">Category first</option>
                  <option value="number">Numbering first</option>
                </select>
              </label>
              <button
                type="button"
                onClick={
                  /** Applies the order to the caption draft. @returns Nothing. */
                  () => {
                    update("numberingFirst", options);
                    setOptions(undefined);
                  }
                }
              >
                Apply Options
              </button>
              <button
                type="button"
                onClick={
                  /** Discards the secondary options draft. @returns Nothing. */
                  () => setOptions(undefined)
                }
              >
                Cancel Options
              </button>
            </fieldset>
          )}
        </div>
        <div className="writer-dialog-actions">
          <button
            type="button"
            className="mr-auto rounded border px-3 py-1"
            disabled={!valid || !hasCategory || options !== undefined}
            onClick={
              /** Opens the caption ordering options. @returns Nothing. */
              () => setOptions(draft.numberingFirst)
            }
          >
            Options…
          </button>
          <button
            type="button"
            className="rounded border px-3 py-1"
            onClick={
              /** Cancels the pending caption. @returns Nothing. */
              () => close()
            }
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded bg-indigo-700 px-3 py-1 text-white"
            disabled={!valid || options !== undefined}
          >
            OK
          </button>
        </div>
      </form>
    </div>
  );
}
