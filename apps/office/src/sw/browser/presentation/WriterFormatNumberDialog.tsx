/** @fileoverview Writer's single-tab Format Number dialog over the shared CUI Numbers page. */
import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import {
  NumberFormatTabPage,
  type NumberFormatDraft,
} from "../../../cui/browser/tabpages/NumberFormatTabPage";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { NUMBERFORMAT_ENTRY_NOT_FOUND, SvNumFormatType } from "../../../svl/inc/zforlist";
import type { SwNumFormatDialogInput } from "../../source/uibase/utlui/numfmtlb";
import { SvxNumberFormatShell } from "../../../svx/source/items/numfmtsh";
import { WriterDialogHeader } from "./WriterDialogHeader";

/** Hosts the native SwNumFormatDlg page and transfers its selected key and automatic-language flag. @param props - Original format inputs and button actions. @returns Nested modal. */
export function WriterFormatNumberDialog({
  input,
  invoker,
  automaticLanguage,
  onClose,
}: Readonly<{
  input: SwNumFormatDialogInput;
  invoker?: RefObject<HTMLElement | null>;
  automaticLanguage?: boolean;
  onClose: (format: number | undefined, automatic: boolean) => void;
}>): React.JSX.Element {
  const local = useBrowserLocalization();
  const title = local.GetText("writer.number-format.title", "Format Number");
  const dialog = useRef<HTMLDialogElement>(null);
  const [automatic, setAutomatic] = useState(automaticLanguage ?? false);
  const [edit, setEdit] = useState<NumberFormatDraft>();
  const [numbers] = useState(
    /** Opens the native shell for this modal's formatter and preview. @returns Owned shell. */ () =>
      new SvxNumberFormatShell(input.formatter, input.sample),
  );
  const standard =
    input.standard === undefined ? undefined : input.formatter.GetEntry(input.standard);
  const initial = {
    code: standard ? text(standard.GetFormatstring()) : "",
    language: input.language,
    useAllCategories: standard === undefined,
    unset: standard === undefined,
  };
  const category =
    input.category === SvNumFormatType.DATETIME ? SvNumFormatType.DATE : input.category;
  useLayoutEffect(
    /** Shows the nested native modal and releases format additions if it is cancelled. @returns Shell cleanup. */ () => {
      const modal = dialog.current;
      const fieldList = invoker?.current;
      if (modal && !modal.open) {
        if (typeof modal.showModal === "function") modal.showModal();
        else modal.open = true;
        modal.querySelector(standard === undefined ? "input" : "select")?.focus();
      }
      return /** Releases the shell and restores the field control. @returns Nothing. */ () => {
        numbers.Dispose();
        if (fieldList)
          queueMicrotask(
            /** Restores focus after the modal's native inert state ends. @returns Nothing. */ () =>
              fieldList.focus(),
          );
      };
    },
    [invoker, numbers, standard],
  );

  /** Restores the list's standard format on cancellation as in SwNumFormatBase. @returns Nothing. */
  function cancel(): void {
    onClose(
      automaticLanguage === undefined ? undefined : input.standard,
      automaticLanguage ?? false,
    );
  }

  /** Commits the native edit and returns only a changed key, as the shared CUI page does. @returns Nothing. */
  function accept(): void {
    const { code, language } = edit ?? initial;
    let key = numbers.FindEntry(code, language);
    if (key === NUMBERFORMAT_ENTRY_NOT_FOUND) {
      const added = numbers.AddFormat(code, language);
      if (added) {
        const type = numbers.Describe(added.code, added.language)?.type;
        const selectedCategory = type === SvNumFormatType.DATETIME ? SvNumFormatType.DATE : type;
        if (input.oneArea && selectedCategory !== category) numbers.RemoveFormat(added.key);
        else {
          key = added.key;
          if (edit?.comment) numbers.SetComment4Entry(key, edit.comment);
        }
      }
    }
    for (const deleted of numbers.GetUpdateData()) input.formatter.DeleteEntry(deleted);
    numbers.ValidateNewEntries();
    onClose(
      key === input.standard || key === NUMBERFORMAT_ENTRY_NOT_FOUND ? undefined : key,
      automatic,
    );
  }

  return createPortal(
    <dialog
      ref={dialog}
      aria-label={title}
      aria-modal="true"
      className="m-auto max-h-[90dvh] w-[min(43rem,calc(100vw-2rem))] rounded-lg border border-slate-300 bg-white p-0 shadow-xl backdrop:bg-slate-950/40"
      onCancel={
        /** Handles native modal dismissal. @param event - Cancel event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          cancel();
        }
      }
    >
      <WriterDialogHeader title={title} onClose={cancel} />
      <form
        className="writer-dialog-form"
        onSubmit={
          /** Applies the nested page without submitting its parent field. @param event - Form event. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            event.stopPropagation();
            accept();
          }
        }
        onKeyDown={
          /** Contains keyboard actions within the nested modal. @param event - Key event. @returns Nothing. */ (
            event,
          ) => {
            event.stopPropagation();
            if (event.key === "Escape" && !event.defaultPrevented) {
              event.preventDefault();
              cancel();
            }
          }
        }
      >
        <div className="writer-dialog-content">
          <NumberFormatTabPage
            numbers={numbers}
            initial={initial}
            {...(input.oneArea && { fixedCategory: category })}
            {...(automaticLanguage !== undefined && {
              automatic: { language: input.language, selected: automatic, onChange: setAutomatic },
            })}
            edit={edit}
            setEdit={setEdit}
          />
        </div>
        <div className="writer-dialog-actions">
          <button type="button" onClick={cancel}>
            {local.GetText("writer.edit-fields.cancel", "Cancel")}
          </button>
          <button type="submit" className="writer-dialog-primary">
            {local.GetText("writer.edit-fields.ok", "OK")}
          </button>
        </div>
      </form>
    </dialog>,
    document.body,
  );
}
