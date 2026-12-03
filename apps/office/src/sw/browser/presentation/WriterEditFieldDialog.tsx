/** @fileoverview Modal Edit Fields chrome and native previous/next field actions. */
import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import type {
  WriterFieldEditInput,
  WriterFieldEditPage,
  WriterFieldEditSubmission,
} from "../../source/uibase/dialog/writer-dialog-controller";
import type { SwFieldDlgWrapper } from "../../source/uibase/fldui/fldwrap";
import { WriterCrossReferencesPage } from "./WriterCrossReferencesPage";
import { WriterDocInfoPage } from "./WriterDocInfoPage";
import { WriterDialogHeader } from "./WriterDialogHeader";
import { WriterDocumentFieldEditPage, WriterInputListEditPage } from "./WriterFieldsDialog";

/** Hosts the native field page and controls for moving among fields of the same type. @param props - Current field, travel state and modal actions. @returns Edit Fields dialog. */
export function WriterEditFieldDialog({
  owner,
  input,
  onSubmit,
  onClose,
}: Readonly<{
  owner: SwFieldDlgWrapper;
  input: WriterFieldEditInput;
  onSubmit: (value: WriterFieldEditSubmission) => void;
  onClose: () => void;
}>): React.JSX.Element {
  const localization = useBrowserLocalization();
  const title = localization.GetText("writer.edit-fields.title", "Edit Fields");
  const previous = localization.GetText(
    "writer.edit-fields.previous",
    "Previous field of same type",
  );
  const next = localization.GetText("writer.edit-fields.next", "Next field of same type");
  const content = useRef<HTMLElement>(null);
  useEffect(
    /** Focuses the current native field page after opening or traveling. @returns Nothing. */ () => {
      content.current
        ?.querySelector<HTMLElement>("input:not(:disabled), select:not(:disabled)")
        ?.focus();
    },
    [],
  );

  /** Applies the current page and finishes editing. @param field - Page values. @returns Nothing. */
  function accept(field: WriterFieldEditPage): void {
    onSubmit({ action: "accept", field });
  }

  /** Renders the native travel, cancellation and acceptance actions. @param field - Draft if the current page can be applied. @returns Native action row. */
  function renderActions(field?: WriterFieldEditPage): React.JSX.Element {
    return (
      <div className="writer-dialog-actions flex gap-2">
        <button
          type="button"
          aria-label={previous}
          title={previous}
          disabled={!input.previous}
          onClick={
            /** Applies a valid draft and requests the previous field. @returns Nothing. */ () =>
              onSubmit({ action: "previous", ...(field && { field }) })
          }
        >
          <ChevronLeft size={16} aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={next}
          title={next}
          disabled={!input.next}
          onClick={
            /** Applies a valid draft and requests the next field. @returns Nothing. */ () =>
              onSubmit({ action: "next", ...(field && { field }) })
          }
        >
          <ChevronRight size={16} aria-hidden="true" />
        </button>
        <span className="flex-1" />
        <button type="button" onClick={onClose}>
          {localization.GetText("writer.edit-fields.cancel", "Cancel")}
        </button>
        <button type="submit" className="writer-dialog-primary" disabled={!field}>
          {localization.GetText("writer.edit-fields.ok", "OK")}
        </button>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/30"
      data-writer-modal="true"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        data-writer-modal-panel="true"
        ref={content}
        className="w-[min(34rem,calc(100vw-2rem))] rounded-xl border border-slate-200 bg-white shadow-xl"
        onKeyDown={
          /** Cancels the open page with Escape. @param event - Dialog key. @returns Nothing. */ (
            event,
          ) => {
            if (event.key !== "Escape") return;
            event.stopPropagation();
            onClose();
          }
        }
      >
        <WriterDialogHeader title={title} onClose={onClose} />
        {input.page === "reference" ? (
          <WriterCrossReferencesPage
            owner={owner}
            active
            onClose={onClose}
            edit={{ initial: input.value, onSubmit: accept, renderActions }}
          />
        ) : input.page === "docinfo" ? (
          <WriterDocInfoPage
            owner={owner}
            active
            onClose={onClose}
            edit={{ initial: input.value, onSubmit: accept, renderActions }}
          />
        ) : input.page === "document" ? (
          <WriterDocumentFieldEditPage
            owner={owner}
            initial={input.value}
            onSubmit={accept}
            renderActions={renderActions}
          />
        ) : (
          <WriterInputListEditPage
            initial={input.value}
            onSubmit={accept}
            renderActions={renderActions}
          />
        )}
      </section>
    </div>
  );
}
