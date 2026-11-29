/** @fileoverview Binds Writer's Char template organizer and draft exchanges to the original Character tab pages. */
import { useLayoutEffect, useState } from "react";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import { SfxItemSet } from "../../../svl/source/items/itemset";
import type { FieldUnit } from "../../../tools/inc/fldunit";
import type { WriterCharacterStyleTemplateRequest } from "../../source/uibase/dialog/writer-dialog-controller";
import { WriterCharacterDialog } from "./WriterCharacterDialog";
import {
  writerCharacterStylePageItems,
  type WriterCharacterStylePage,
  type WriterCharacterStyleBinding,
} from "./writer-character-dialog-pages";

/** Owned draft across the Character style tab pages. */
interface Draft {
  readonly revision: number;
  readonly page: WriterCharacterStylePage;
  readonly input: SfxItemSet;
  readonly edits: SfxItemSet;
  readonly resets: ReadonlySet<number>;
}

/** Presents the named style organizer and carries cumulative tab output until Apply or acceptance. @param props - Named style request and completion. @returns Named Character template. */
export function WriterCharacterStyleDialog({
  request,
  unit,
  onClose,
}: Readonly<{
  request: WriterCharacterStyleTemplateRequest;
  unit: FieldUnit;
  onClose: (accepted: boolean) => void;
}>): React.JSX.Element | null {
  const localization = useBrowserLocalization();
  const [accepted, setAccepted] = useState({ name: request.name, parent: request.parent });
  const [name, setName] = useState(request.name);
  const [parent, setParent] = useState(request.parent);
  const [error, setError] = useState(false);
  const [draft, setDraft] = useState<Draft>(
    /** Initializes the template draft over the request-owned initial snapshot. @returns Draft. */
    () => ({
      revision: 0,
      page: "organizer",
      input: request.initialInput,
      edits: new SfxItemSet(request.initialInput.GetPool(), request.initialInput.GetRanges()),
      resets: new Set(),
    }),
  );
  useLayoutEffect(
    /** Releases old UI items at rebase and final close. @returns Draft cleanup. */
    () =>
      /** Releases the transient item sets. @returns Nothing. */
      () => {
        if (draft.input !== request.initialInput) draft.input.Dispose();
        draft.edits.Dispose();
      },
    [draft, request.initialInput],
  );

  /** Refreshes real inherited values while retaining the other pages' uncommitted changes. @param action - Native template operation. @param page - Active native page. @param output - Current page exchange. @param nextParent - Optional new parent. @returns Whether the action succeeded. */
  const exchange: WriterCharacterStyleBinding["exchange"] =
    /** Exchanges the active tab output with the named style draft. @param action - Dialog operation. @param page - Active tab. @param output - Tab items. @param nextParent - Proposed parent. @returns Whether the operation succeeded. */
    (action, page, output, nextParent) => {
      const proposedName =
        action === "reset" && page === "organizer" ? accepted.name : name.replace(/^ +/u, "");
      const proposedParent =
        nextParent ?? (action === "reset" && page === "organizer" ? accepted.parent : parent);
      const edits = draft.edits.Clone();
      edits.PutSet(output);
      const resets = new Set(draft.resets);
      if (action === "reset" || action === "inherit") {
        for (const which of writerCharacterStylePageItems[page]) {
          edits.ClearItem(which);
          if (action === "inherit") resets.add(which);
          else resets.delete(which);
        }
      }
      if (action === "accept" || action === "apply") {
        if (
          !request.isValidName(proposedName) ||
          !request.apply(proposedName, proposedParent, edits, resets)
        ) {
          edits.Dispose();
          setError(true);
          return false;
        }
        if (action === "accept") {
          edits.Dispose();
          return true;
        }
        edits.ClearItem();
        resets.clear();
        setAccepted({ name: proposedName, parent: proposedParent });
      }
      setError(false);
      setName(proposedName);
      setParent(proposedParent);
      setDraft({
        revision: draft.revision + 1,
        page,
        input: request.createInput(proposedParent, edits, resets),
        edits,
        resets,
      });
      return true;
    };

  return (
    <WriterCharacterDialog
      key={draft.revision}
      input={draft.input}
      initialPage={draft.page}
      mode="standard"
      unit={unit}
      onCancel={/** Cancels pending template changes. @returns Nothing. */ () => onClose(false)}
      onSubmit={
        /** Ownership of direct-format outputs remains with the caller if emitted. @param output - Output set. @returns Nothing. */ (
          output,
        ) => output.Dispose()
      }
      style={{
        title: `${localization.GetText("writer.character.style-title", "Character Style")}: ${accepted.name}`,
        exchange,
        finish: /** Completes the applied template request. @returns Nothing. */ () =>
          onClose(true),
        organizer: (
          <fieldset className="grid gap-3 text-sm">
            <legend>{localization.GetText("writer.style.style", "Style")}</legend>
            <label className="grid gap-1">
              {localization.GetText("writer.style.name", "Name")}
              <input
                value={name}
                readOnly={!request.nameEditable}
                className="rounded border border-slate-300 px-2 py-1"
                onChange={
                  /** Updates the draft style name. @param event - Name field input. @returns Nothing. */ (
                    event,
                  ) => setName(event.currentTarget.value)
                }
              />
            </label>
            <label className="grid gap-1">
              {localization.GetText("writer.style.inherit-from", "Inherit from")}
              <select
                name="style-parent"
                value={parent}
                disabled={!request.parentEditable}
                className="rounded border border-slate-300 px-2 py-1"
                onChange={
                  /** General handles the exchange on its owning form. @returns Nothing. */ () =>
                    undefined
                }
              >
                <option value="">{localization.GetText("writer.style.parent-none", "None")}</option>
                {request.parentNames.map(
                  /** Displays an admissible parent style. @param candidate - Native style name. @returns Parent option. */
                  (candidate) => (
                    <option key={candidate} value={candidate}>
                      {candidate}
                    </option>
                  ),
                )}
              </select>
            </label>
            {error && (
              <p role="alert">
                {localization.GetText(
                  "writer.style.invalid",
                  "Enter a valid style name or parent.",
                )}
              </p>
            )}
          </fieldset>
        ),
      }}
    />
  );
}
