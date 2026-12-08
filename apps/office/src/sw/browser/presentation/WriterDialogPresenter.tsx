/** @fileoverview Presents actual shell-owned Writer dialog requests without adding another dialog model or controller. */
import { useId, useLayoutEffect, useRef, type RefObject } from "react";
import { CircleHelp } from "lucide-react";
import { ContourEditor } from "../../../svx/browser/ContourEditor";
import { WriterGraphicSizeCheckDialog } from "./WriterGraphicSizeCheckDialog";
import { WriterInsertGraphicDialog } from "./WriterInsertGraphicDialog";
import { WriterCaptionDialog } from "./WriterCaptionDialog";
import { WriterDialogHeader } from "./WriterDialogHeader";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import { NewStyleDialog } from "../../../sfx2/browser/presentation/NewStyleDialog";
import type {
  WriterBookmarkDialogResult,
  WriterDialogController,
  WriterDialogSnapshot,
} from "../../source/uibase/dialog/writer-dialog-controller";
import type { FieldUnit } from "../../../tools/inc/fldunit";
import { WriterFieldsDialog } from "./WriterFieldsDialog";
import { MeasureWriterTextTableTabs } from "../editor/writer-convert-table-geometry";
import type { SwView } from "../../source/uibase/uiview/view";
import { WriterConvertTextTableDialog } from "./WriterConvertTextTableDialog";
import { WriterSplitCellsDialog } from "./WriterSplitCellsDialog";
import { WriterInsertRowColumnDialog } from "./WriterInsertRowColumnDialog";
import { WriterFormatNumberDialog } from "./WriterFormatNumberDialog";
import { WriterInsertSectionDialog } from "./WriterInsertSectionDialog";
import { WriterEditSectionDialog } from "./WriterEditSectionDialog";
import { WriterEditFieldDialog } from "./WriterEditFieldDialog";
import { WriterManageChangesDialog } from "./WriterManageChangesDialog";
import { WriterWordCountDialog } from "./WriterWordCount";
import { WriterGotoPageDialog } from "./WriterGotoPageDialog";
import { WriterRedlineCommentDialog } from "./WriterRedlineCommentDialog";
import { WriterHyperlinkDialog } from "./WriterHyperlinkDialog";
import { WriterBookmarkDialog } from "./WriterBookmarkDialog";
import { WriterInsertBreakDialog } from "./WriterInsertBreakDialog";
import { WriterFrameStyleDialog } from "./WriterFrameStyleDialog";
import { WriterFramePropertiesDialog } from "./WriterFramePropertiesDialog";
import { WriterFrameWrapDialog } from "./WriterFrameWrapDialog";
import { WriterListStyleDialog } from "./WriterListStyleDialog";
import { WriterPageStyleDialog } from "./WriterPageStyleDialog";

import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { WriterParagraphStyleDialog } from "./WriterParagraphStyleDialog";
import { WriterCharacterStyleDialog } from "./WriterCharacterStyleDialog";
import { WriterCharacterDialog } from "./WriterCharacterDialog";

/** Forwards original request identity and completion payloads;the paragraph presenter stays with its formatting controls. @param props - Actual controller,snapshot and module metric. @returns Active dialog or no dialog. */
export function WriterDialogPresenter({
  controller,
  request,
  unit,
  bookmarkNames,
  onBookmarkOperation,
  focusDocument,
  view,
  editingHostRef,
}: Readonly<{
  controller: WriterDialogController;
  request: WriterDialogSnapshot;
  unit: FieldUnit;
  bookmarkNames: readonly string[];
  onBookmarkOperation: (result: WriterBookmarkDialogResult) => void;
  focusDocument: () => void;
  view: SwView;
  editingHostRef: RefObject<HTMLElement | null>;
}>): React.JSX.Element {
  const localization = useBrowserLocalization();
  const wordCount = view.GetWordCount(),
    fieldDialog = view.GetFieldDialog(),
    redlineChild = view.GetRedlineAcceptChild();
  const contour = view.GetContourDialog();
  const contourDraft = contour.GetDraft();
  const redlineComment = request?.request.kind === "redline-comment" ? request.request : undefined;
  const listRequest = request?.request.kind === "list-style" ? request.request : undefined;
  const namedPageRequest =
    request?.request.kind === "page-style" ? request.request.organizer : undefined;
  const characterRequest = request?.request.kind === "character" ? request.request : undefined;
  const characterStyleRequest =
    request?.request.kind === "character-style" ? request.request : undefined;
  const paragraphStyleRequest =
    request?.request.kind === "paragraph-style" ? request.request : undefined;
  const frameStyleRequest = request?.request.kind === "frame-style" ? request.request : undefined;
  return (
    <>
      {contour.IsOpen() && contourDraft && (
        <ContourEditor
          key={contourDraft.generation}
          owner={contour}
          draft={contourDraft}
          canApply={view.QueryState(WRITER_COMMAND_IDS.contourExecute).enabled}
          localize={
            /** Uses the application's native localization service. @param key - SVX resource key. @param fallback - Original English label. @returns Current label. */
            (key, fallback) => localization.GetText(key, fallback)
          }
          renderHeader={
            /** Supplies the Writer dialog header for this modeless child. @param title - Original window title. @param close - Close request. @returns Native host header. */
            (title, close) => <WriterDialogHeader title={title} onClose={close} />
          }
          onApply={
            /** Dispatches the original contour Apply slot. @returns Whether the draft was applied. */ () => {
              const result = view.Execute(WRITER_COMMAND_IDS.contourExecute);
              return result.status === "executed" && result.value === true;
            }
          }
          onClose={
            /** Releases the contour child and restores the editor focus. @returns Nothing. */ () => {
              contour.Close();
              focusDocument();
            }
          }
        />
      )}
      {redlineChild.IsOpen() && (
        <WriterManageChangesDialog
          owner={redlineChild}
          onClose={
            /** Closes Manage Changes and restores document focus. @returns Nothing. */ () => {
              redlineChild.Toggle();
              focusDocument();
            }
          }
          onEditComment={
            /** Opens the original context-menu comment request. @param row - Selected change. @returns Whether the comment was accepted. */ (
              row,
            ) => redlineChild.EditComment(row, controller)
          }
        />
      )}
      {fieldDialog?.IsOpen() && (
        <WriterFieldsDialog
          owner={fieldDialog}
          onClose={
            /** Closes the Fields child and restores document focus. @returns Nothing. */ () => {
              fieldDialog.Close();
              focusDocument();
            }
          }
        />
      )}
      {request?.request.kind === "insert-section" && (
        <WriterInsertSectionDialog
          key={request.id}
          name={request.request.name}
          names={request.request.names}
          unit={unit}
          pageWidth={view.GetDocShell().GetDoc().GetPageDesc().GetValue().width}
          onSubmit={
            /** Commits the native section data and tab values. @param result - Accepted values. @returns Nothing. */
            (result) => {
              controller.Complete(request.id, result);
              focusDocument();
            }
          }
          onCancel={
            /** Cancels the section insertion request. @returns Nothing. */
            () => {
              controller.Cancel(request.id);
              focusDocument();
            }
          }
        />
      )}
      {request?.request.kind === "edit-sections" && (
        <WriterEditSectionDialog
          key={request.id}
          sections={request.request.sections}
          unit={unit}
          pageWidth={view.GetDocShell().GetDoc().GetPageDesc().GetValue().width}
          selected={request.request.selected}
          onSubmit={
            /** Accepts the native edit section transaction. @param result - Accepted changes. @returns Nothing. */
            (result) => {
              controller.Complete(request.id, result);
              focusDocument();
            }
          }
          onCancel={
            /** Discards section drafts and closes the original request. @returns Nothing. */
            () => {
              controller.Cancel(request.id);
              focusDocument();
            }
          }
        />
      )}
      {request?.request.kind === "edit-field" && fieldDialog && (
        <WriterEditFieldDialog
          key={request.id}
          owner={fieldDialog}
          input={request.request.input}
          onSubmit={
            /** Completes the current field page request. @param value - Edit submission. @returns Nothing. */ (
              value,
            ) => {
              controller.Complete(request.id, value);
              if (value.action === "accept") focusDocument();
            }
          }
          onClose={
            /** Cancels the field editor and restores document focus. @returns Nothing. */ () => {
              controller.Cancel(request.id);
              focusDocument();
            }
          }
        />
      )}
      {request?.request.kind === "insert-row-column" && (
        <WriterInsertRowColumnDialog
          key={request.id}
          column={request.request.column}
          onClose={
            /** Completes insertion and returns focus to the Writer document. @param result - Dialog output. @returns Nothing. */ (
              result,
            ) => {
              if (result === undefined) controller.Cancel(request.id);
              else controller.Complete(request.id, result);
              focusDocument();
            }
          }
        />
      )}
      {(request?.request.kind === "split-cells" ||
        request?.request.kind === "split-cells-error") && (
        <WriterSplitCellsDialog
          key={request.id}
          {...(request.request.kind === "split-cells" ? { input: request.request.input } : {})}
          onClose={
            /** Resolves the split request and restores the document's focus. @param result - Accepted split values. @returns Nothing. */ (
              result,
            ) => {
              if (result === undefined) controller.Cancel(request.id);
              else controller.Complete(request.id, result);
              focusDocument();
            }
          }
        />
      )}
      {(request?.request.kind === "convert-text-to-table" ||
        request?.request.kind === "convert-table-to-text") && (
        <WriterConvertTextTableDialog
          key={request.id}
          toTable={request.request.kind === "convert-text-to-table"}
          onClose={
            /** Completes native conversion input and returns to the document. @param result - Accepted input. @returns Nothing. */ (
              result,
            ) => {
              if (result === undefined) controller.Cancel(request.id);
              else {
                const columnPositions =
                  result.delimiter === "\v"
                    ? MeasureWriterTextTableTabs(editingHostRef.current, view.GetWrtShell())
                    : undefined;
                controller.Complete(
                  request.id,
                  columnPositions ? { ...result, columnPositions } : result,
                );
              }
              focusDocument();
            }
          }
        />
      )}
      {request?.request.kind === "insert-graphic" && (
        <WriterInsertGraphicDialog
          key={request.id}
          input={request.request.input}
          close={
            /** Completes the original image slot and restores editor focus. @param result - Accepted image and style. @returns Nothing. */
            (result) => {
              if (result) controller.Complete(request.id, result);
              else controller.Cancel(request.id);
              focusDocument();
            }
          }
        />
      )}
      {request?.request.kind === "caption" && (
        <WriterCaptionDialog
          key={request.id}
          view={view}
          input={request.request.input}
          close={
            /** Completes the original caption modal and restores editor focus. @param result - Accepted caption. @returns Nothing. */
            (result) => {
              if (result) controller.Complete(request.id, result);
              else controller.Cancel(request.id);
              focusDocument();
            }
          }
        />
      )}
      {request?.request.kind === "table-number-format" && (
        <WriterFormatNumberDialog
          key={request.id}
          input={request.request.input}
          onClose={
            /** Returns the table's changed number-format key and restores document focus. @param format - Accepted format key. @returns Nothing. */ (
              format,
            ) => {
              if (format === undefined) controller.Cancel(request.id);
              else controller.Complete(request.id, { format });
              focusDocument();
            }
          }
        />
      )}
      {wordCount?.IsOpen() && (
        <WriterWordCountDialog
          values={wordCount.GetValues()}
          onClose={
            /** Closes only the Word Count child and restores editor focus. @returns Nothing. */ () => {
              wordCount.Toggle();
              focusDocument();
            }
          }
        />
      )}
      {request?.request.kind !== "new-style" ? null : (
        <NewStyleDialog
          getText={
            /** Keeps framework localization outside the Sfx presentation module. @param key - Source string identity. @param fallback - Native English string. @returns Localized text. */
            (key, fallback) => localization.GetText(key, fallback)
          }
          header={
            <WriterDialogHeader
              title={localization.GetText("sfx.new-style.title", "New Style from Selection")}
              onClose={
                /** Cancels the actual request from shared dialog chrome. @returns Nothing. */
                () => {
                  controller.Cancel(request.id);
                }
              }
            />
          }
          key={request.id}
          names={request.request.names}
          reservedNames={request.request.reservedNames}
          onCancel={
            /** Cancels the original asynchronous document request. @returns Nothing. */
            () => {
              controller.Cancel(request.id);
            }
          }
          onSubmit={
            /** Completes with native GetName output. @param name - Accepted display name. @returns Nothing. */
            (name) => {
              controller.Complete(request.id, { name });
            }
          }
        />
      )}

      {request?.request.kind === "go-to-page" && (
        <WriterGotoPageDialog
          key={request.id}
          current={request.request.current}
          count={request.request.count}
          onSubmit={
            /** Completes the physical page request with its native value. @param page - Page number. @returns Nothing. */ (
              page,
            ) => {
              controller.Complete(request.id, { page });
              focusDocument();
            }
          }
          onCancel={
            /** Cancels the physical page dialog. @returns Nothing. */ () => {
              controller.Cancel(request.id);
              focusDocument();
            }
          }
        />
      )}
      {request && redlineComment && (
        <WriterRedlineCommentDialog
          key={request.id}
          initial={redlineComment.initial}
          travel={redlineComment.travel}
          onCancel={
            /** Cancels the current note and returns document focus. @returns Nothing. */ () => {
              controller.Cancel(request.id);
              if (!redlineComment.initial.hideAuthor) focusDocument();
            }
          }
          onSubmit={
            /** Accepts the current note and returns document focus. @param text - Native dialog text. @returns Nothing. */
            (text) => {
              controller.Complete(request.id, { text });
              if (!redlineComment.initial.hideAuthor) focusDocument();
            }
          }
        />
      )}
      {request?.request.kind !== "hyperlink" ? null : (
        <WriterHyperlinkDialog
          key={request.id}
          {...(request.request.initialHyperlink === undefined
            ? {}
            : { initialHyperlink: request.request.initialHyperlink })}
          onCancel={
            /** Cancels the exact shell-owned dialog request and returns document focus. @returns Nothing. */ () => {
              controller.Cancel(request.id);
              focusDocument();
            }
          }
          onSubmit={
            /** Completes the exact shell-owned dialog request. @param hyperlink - Link metadata. @param text - Optional inserted text. @returns Nothing. */
            (hyperlink, text) => {
              controller.Complete(request.id, {
                hyperlink,
                text,
              });
              focusDocument();
            }
          }
        />
      )}
      {request?.request.kind !== "bookmark" ? null : (
        <WriterBookmarkDialog
          key={request.id}
          names={bookmarkNames}
          onOperation={onBookmarkOperation}
          {...(request.request.selectedName === undefined
            ? {}
            : { selectedName: request.request.selectedName })}
          onCancel={
            /** Cancels the bookmark request and returns focus to its document client. @returns Nothing. */
            () => {
              controller.Cancel(request.id);
              focusDocument();
            }
          }
          onSubmit={
            /** Applies one bookmark choice. @param result - Accepted operation. @returns Nothing. */
            (result) => {
              controller.Complete(request.id, result);
              focusDocument();
            }
          }
        />
      )}
      {request?.request.kind !== "insert-break" ? null : (
        <WriterInsertBreakDialog
          key={request.id}
          pageStyles={request.request.pageStyles}
          onCancel={
            /** Cancels Insert Break. @returns Nothing. */
            () => {
              controller.Cancel(request.id);
              focusDocument();
            }
          }
          onSubmit={
            /** Completes the manually configured break. @param result - Accepted options. @returns Nothing. */
            (result) => {
              controller.Complete(request.id, result);
              focusDocument();
            }
          }
        />
      )}
      {!request || !characterRequest ? null : (
        <WriterCharacterDialog
          key={request.id}
          input={characterRequest.input}
          mode={characterRequest.mode}
          unit={unit}
          initialPage={characterRequest.initialPage}
          onCancel={
            /** Cancels the request and restores the bulk command's document client. @returns Nothing. */ () => {
              controller.Cancel(request.id);
              if (
                characterRequest.mode === "standard" ||
                characterRequest.commandUrl === WRITER_COMMAND_IDS.formatAllNotes
              )
                focusDocument();
            }
          }
          onSubmit={
            /** Returns the native tab-page output set to the comment manager. @param attributes - Owned set. @returns Nothing. */
            (attributes) => {
              if (!controller.Complete(request.id, { attributes })) attributes.Dispose();
              if (
                characterRequest.mode === "standard" ||
                characterRequest.commandUrl === WRITER_COMMAND_IDS.formatAllNotes
              )
                focusDocument();
            }
          }
        />
      )}
      {!request || !paragraphStyleRequest ? null : (
        <WriterParagraphStyleDialog
          key={request.id}
          id={request.id}
          template={paragraphStyleRequest.template}
          unit={unit}
          onClose={
            /** Resolves the corresponding named Paragraph style request. @param accepted - Whether accepted. @returns Nothing. */
            (accepted) => {
              if (accepted)
                controller.Complete(request.id, {
                  name: paragraphStyleRequest.template.organizer.name,
                });
              else controller.Cancel(request.id);
            }
          }
        />
      )}
      {!request || !characterStyleRequest ? null : (
        <WriterCharacterStyleDialog
          key={request.id}
          request={characterStyleRequest.template}
          unit={unit}
          onClose={
            /** Resolves named style editing without redirecting the original sidebar focus. @param accepted - Whether the style was accepted. @returns Nothing. */
            (accepted) => {
              if (accepted)
                controller.Complete(request.id, { name: characterStyleRequest.template.name });
              else controller.Cancel(request.id);
            }
          }
        />
      )}
      {(request?.request.kind === "delete-comments" || request?.request.kind === "field-names") && (
        <WriterConfirmationQuery
          key={request.id}
          request={request.request}
          onAnswer={
            /** Returns both the native query response and checkbox state. @param confirmed - Whether Yes was chosen. @param dontShowAgain - Common preference override. @returns Nothing. */ (
              confirmed,
              dontShowAgain,
            ) => {
              controller.Complete(request.id, { confirmed, dontShowAgain });
              focusDocument();
            }
          }
        />
      )}
      {!request || !frameStyleRequest ? null : (
        <WriterFrameStyleDialog
          key={request.id}
          template={frameStyleRequest.template}
          unit={unit}
          onClose={
            /** Closes the native Frame style request. @param accepted - Whether accepted. @returns Nothing. */
            (accepted) => {
              if (accepted)
                controller.Complete(request.id, {
                  name: frameStyleRequest.template.organizer.name,
                });
              else controller.Cancel(request.id);
            }
          }
        />
      )}
      {request?.request.kind === "graphic-size-check" && (
        <WriterGraphicSizeCheckDialog
          key={request.id}
          entries={request.request.entries}
          mark={request.request.mark}
          properties={
            /** Completes the check temporarily to open the original Image dialog. @param row - Warning row. @returns Nothing. */
            (row) => {
              controller.Complete(request.id, { graphicPropertiesRow: row });
            }
          }
          close={
            /** Dismisses the check and returns focus to the document. @returns Nothing. */
            () => {
              controller.Cancel(request.id);
              focusDocument();
            }
          }
        />
      )}
      {request?.request.kind !== "frame-properties" ? null : (
        <WriterFramePropertiesDialog
          key={request.id}
          graphic={request.request.commandUrl === WRITER_COMMAND_IDS.graphicDialog}
          input={request.request.input}
          unit={unit}
          onCancel={
            /** Cancels the native Frame Properties request. @returns Nothing. */
            () => {
              controller.Cancel(request.id);
              focusDocument();
            }
          }
          onSubmit={
            /** Completes the request with one cumulative frame change. @param result - Native properties output. @returns Nothing. */
            (result) => {
              if (!controller.Complete(request.id, result)) {
                result.attributes.Dispose();
                result.graphicMirror?.Dispose();
              }
              focusDocument();
            }
          }
        />
      )}
      {request?.request.kind !== "frame-wrap" ? null : (
        <WriterFrameWrapDialog
          key={request.id}
          input={request.request.input}
          unit={unit}
          onCancel={
            /** Cancels the requested Wrap page. @returns Nothing. */
            () => {
              controller.Cancel(request.id);
              focusDocument();
            }
          }
          onSubmit={
            /** Transfers accepted native Wrap items to the shell. @param attributes - Native output items. @returns Nothing. */
            (attributes) => {
              if (!controller.Complete(request.id, { attributes })) attributes.Dispose();
              focusDocument();
            }
          }
        />
      )}
      {!request || !listRequest ? null : (
        <WriterListStyleDialog
          key={request.id}
          request={listRequest.template}
          unit={unit}
          onRename={
            /** The document owns the applied list style name. @returns Nothing. */ () => undefined
          }
          onClose={
            /** Completes or cancels the original standalone template request. @param acceptedName - Style name if the final edit was accepted. @returns Nothing. */
            (acceptedName) => {
              if (acceptedName !== undefined)
                controller.Complete(request.id, { name: acceptedName });
              else controller.Cancel(request.id);
            }
          }
        />
      )}
      {request?.request.kind !== "page-style" ? null : (
        <WriterPageStyleDialog
          key={request.id}
          unit={unit}
          initialValue={request.request.initialValue}
          pageInput={request.request.pageInput}
          htmlMode={request.request.htmlMode}
          registerStyles={request.request.registerStyles}
          {...(namedPageRequest ? { organizer: namedPageRequest } : {})}
          onCancel={
            /** Cancels the exact Page Style request and returns document focus. @returns Nothing. */ () => {
              controller.Cancel(request.id);
              if (!namedPageRequest) focusDocument();
            }
          }
          onSubmit={
            /** Completes the exact Page Style request. @param pageDescriptor - Accepted geometry. @param pageItems - Owned native fill deltas. @param followName - Accepted following page style. @returns Nothing. */ (
              pageDescriptor,
              pageItems,
              followName,
            ) => {
              if (
                !controller.Complete(request.id, {
                  pageDescriptor,
                  ...(pageItems && { pageItems }),
                  ...(followName === undefined ? {} : { followName }),
                })
              )
                pageItems?.Dispose();
              if (!namedPageRequest) focusDocument();
            }
          }
        />
      )}
    </>
  );
}

/** Presents the pinned CUI confirmation dialog for Writer commands. @param props - Requested query and answer receiver. @returns Modal question. */
function WriterConfirmationQuery({
  request,
  onAnswer,
}: Readonly<{
  request: Extract<
    NonNullable<WriterDialogSnapshot>["request"],
    { kind: "delete-comments" | "field-names" }
  >;
  onAnswer: (confirmed: boolean, dontShowAgain: boolean) => void;
}>): React.JSX.Element {
  const localization = useBrowserLocalization();
  const titleId = useId();
  const descriptionId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const no = useRef<HTMLButtonElement>(null);
  const dontShow = useRef<HTMLInputElement>(null);
  const isFieldNames = request.kind === "field-names";
  const title = isFieldNames
    ? localization.GetText("writer.fields.queryTitle", "You activated Field Names")
    : localization.GetText("writer.comments.confirmDeleteTitle", "Confirm delete");
  const description = isFieldNames
    ? localization.GetText(
        "writer.fields.queryText",
        "This will show the names of fields not as they appear in the final document but with their internal identifiers.",
      )
    : undefined;
  const question = isFieldNames
    ? localization.GetText("writer.fields.queryQuestion", "Do you want to activate Field Names?")
    : request.author === undefined
      ? localization.GetText(
          "writer.comments.confirmDeleteAll",
          "Are you sure you want to delete all comments?",
        )
      : localization
          .GetText(
            "writer.comments.confirmDeleteAuthor",
            "Are you sure you want to delete all comments by %AUTHOR?",
          )
          .replace(
            "%AUTHOR",
            /** Substitutes the author name literally. @returns Annotation author. */ () =>
              request.author ?? "",
          );
  useLayoutEffect(
    /** Opens the platform modal and places focus on No. @returns Nothing. */ () => {
      const element = dialog.current;
      if (!element) return;
      if (typeof element.showModal === "function") element.showModal();
      else element.open = true;
      no.current?.focus();
    },
    [],
  );
  /** Closes the native modal before returning the selected answer. @param confirmed - Whether Yes was chosen. @returns Nothing. */
  function answer(confirmed: boolean): void {
    const element = dialog.current;
    if (element?.open) {
      if (typeof element.close === "function") element.close();
      else element.open = false;
    }
    onAnswer(confirmed, dontShow.current?.checked === true);
  }
  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className="m-auto w-[calc(100%-2rem)] max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 shadow-2xl backdrop:bg-slate-950/40"
      onCancel={
        /** Routes Escape as a negative answer. @param event - Native cancel event. @returns Nothing. */
        (event) => {
          event.preventDefault();
          answer(false);
        }
      }
    >
      <div className="writer-dialog-content grid-cols-[auto_1fr] gap-3">
        <CircleHelp className="mt-1 shrink-0 text-slate-600" aria-hidden="true" />
        <div>
          <h2 id={titleId} className="font-semibold">
            {title}
          </h2>
          <div id={descriptionId} className="mt-2 space-y-2 text-sm">
            {description && <p>{description}</p>}
            <p>{question}</p>
          </div>
          <label className="mt-4 flex items-center gap-2 text-sm">
            <input type="checkbox" ref={dontShow} />
            {localization.GetText("cui.query-dialog.dont-show-again", "Do not show again")}
          </label>
        </div>
      </div>
      <div className="writer-dialog-actions">
        <button
          type="button"
          ref={no}
          onClick={/** Declines the query. @returns Nothing. */ () => answer(false)}
        >
          {localization.GetText("cui.query-dialog.no", "No")}
        </button>
        <button
          type="button"
          className={isFieldNames ? "writer-dialog-primary" : "writer-dialog-danger"}
          onClick={/** Accepts the query. @returns Nothing. */ () => answer(true)}
        >
          {localization.GetText("cui.query-dialog.yes", "Yes")}
        </button>
      </div>
    </dialog>
  );
}
