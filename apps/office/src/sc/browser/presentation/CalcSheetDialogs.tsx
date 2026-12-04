/** @fileoverview Browser hosts for sheet-workflow modal requests. */
import { NewStyleDialog } from "../../../sfx2/browser/presentation/NewStyleDialog";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
import { SpecialCharacterDialog } from "../../../svx/browser/dialog/SpecialCharacterDialog";
import { ScHyperlinkDialog } from "./ScHyperlinkDialog";
import { ScHighlightChgDlg } from "./miscdlgs/ScHighlightChgDlg";
import { ScFormulaDialog } from "./formdlg/ScFormulaDialog";
import { ScValidationDlg } from "./dbgui/ScValidationDlg";
import { ScAttrDlg } from "./attrdlg/ScAttrDlg";
import { ScCharDlg } from "./miscdlgs/ScCharDlg";
import { useCalcDialog } from "./use-calc-dialog";
import { ScImportAsciiDlg } from "./ScImportAsciiDlg";
import { ScPasteConfirmationDlg } from "./ScPasteConfirmationDlg";
import { ScInsertContentsDlg } from "./ScInsertContentsDlg";
import { ScClipboardFormatDlg } from "./ScClipboardFormatDlg";
import type { Ref } from "react";
import type { ScRange } from "../../inc/address";
import { ScPrintAreasDlg, type ScPrintReferenceInput } from "./ScPrintAreasDlg";
import { ScNameManagerDlg, ScNamePasteDlg } from "./namedlg/ScNameDialogs";
import { ScNameCreateDlg } from "./namedlg/ScNameCreateDlg";
import { ScSubTotalDialogHost } from "./dbgui/ScSubTotalDlg";
import { ScSortDialogHost } from "./dbgui/ScSortDlg";
import { ScSortWarningDlg } from "./dbgui/ScSortWarningDlg";
import { ScDuplicateRecordsDialogHost } from "./miscdlgs/ScDuplicateRecordsDlg";
import { ScDataFormDlg } from "./miscdlgs/ScDataFormDlg";
import { correlationTitle } from "../../source/ui/StatisticsDialogs/CorrelationDialog";
import { covarianceTitle } from "../../source/ui/StatisticsDialogs/CovarianceDialog";
import { ScStatisticsInputOutputDialog } from "./StatisticsDialogs/ScStatisticsInputOutputDialog";
import { ScDescriptiveStatisticsDialog } from "./StatisticsDialogs/ScDescriptiveStatisticsDialog";
import { ScSamplingDialog } from "./StatisticsDialogs/ScSamplingDialog";
import { ScRandomNumberGeneratorDialog } from "./StatisticsDialogs/ScRandomNumberGeneratorDialog";
import { ScConsolidateDlg } from "./dbgui/ScConsolidateDlg";
import { ScColRowNameRangesDlg } from "./namedlg/ScColRowNameRangesDlg";
import { ScCalcOptionsDialog } from "./optdlg/ScCalcOptionsDialog";
import { ScNameDefDlg } from "./namedlg/ScNameDefDlg";
import { ScCondFormatDlg } from "./condformat/ScCondFormatDlg";
import { ScCondFormatOverlapDlg } from "./condformat/ScCondFormatOverlapDlg";
import { ScCondFormatManagerDlg } from "./condformat/ScCondFormatManagerDlg";
import type { CalcSheetWorkflows } from "../workflows/calc-sheet-workflows";
import { ScFillSeriesDialogHost } from "./ScFillSeriesDlg";
import { ScCellShiftDialogHost } from "./ScCellShiftDlg";
import { ScMetricInputDlg } from "./ScMetricInputDlg";
import { ScSheetTabDialog } from "./ScSheetTabDialog";
import { ScHFEditDlg } from "./pagedlg/ScHFEditDlg";
import { ScPageStyleDlg } from "./pagedlg/ScPageStyleDlg";
import { ScExtendScenarioDlg, ScNewScenarioDlg } from "./dbgui/ScNewScenarioDlg";
import { ScSheetQuestionDlg } from "./ScSheetQuestionDlg";
import { ScInsertSheetDlg } from "./ScInsertSheetDlg";
import { ScRenameSheetDlg } from "./ScRenameSheetDlg";
import { ScGoToTabDlg } from "./ScGoToTabDlg";
import { ScRedComDialog } from "./ScRedComDialog";
import { ScProtectSheetDialog } from "./ScProtectSheetDialog";
import { ScProtectDocumentDialog } from "./ScProtectDocumentDialog";
import { ScDbNameDlg } from "./dbgui/ScDbNameDlg";
import { ScSelEntryDlg } from "./dbgui/ScSelEntryDlg";
import { ScStandardFilterDialogHost } from "./dbgui/ScFilterDlg";
import { ScAutoFilterHeaderDlg } from "./ScAutoFilterHeaderDlg";
import { ScDeleteContentsDlg } from "./ScDeleteContentsDlg";
import { ScLinkedAreaDialog } from "./ScLinkedAreaDialog";
import { ScLinksDialog } from "./ScLinksDialog";
import { ScMergeCellsDialog } from "./ScMergeCellsDialog";

/** Requests from the existing native sheet workflow controllers. */
interface CalcSheetDialogsProps {
  readonly sheetWorkflows: CalcSheetWorkflows;
  readonly widthDialog: ReturnType<CalcSheetWorkflows["metricDialogs"]["GetSnapshot"]>;
  readonly tabDialog: ReturnType<CalcSheetWorkflows["tabDialogs"]["GetSnapshot"]>;
  readonly headerFooterDialog: ReturnType<
    CalcSheetWorkflows["pageStyles"]["headerFooterDialogs"]["GetSnapshot"]
  >;
  readonly cellFormat: ReturnType<CalcSheetWorkflows["cellFormat"]["dialogs"]["GetSnapshot"]>;
  readonly pageStyleDialog: ReturnType<
    CalcSheetWorkflows["pageStyles"]["pageStyleDialogs"]["GetSnapshot"]
  >;
  readonly protectionDialog: ReturnType<CalcSheetWorkflows["protection"]["dialogs"]["GetSnapshot"]>;
  readonly clearContentsDialog: ReturnType<
    CalcSheetWorkflows["clearContents"]["dialogs"]["GetSnapshot"]
  >;
  readonly mergeDialog: ReturnType<CalcSheetWorkflows["merge"]["dialogs"]["GetSnapshot"]>;
  readonly condEditor: ReturnType<CalcSheetWorkflows["conditionals"]["editors"]["GetSnapshot"]>;
  readonly conditionalModal: ReturnType<
    CalcSheetWorkflows["conditionals"]["dialogs"]["GetSnapshot"]
  >;
  readonly nameDialog: ReturnType<CalcSheetWorkflows["nameDialogs"]["GetSnapshot"]>;
  readonly nameManager: ReturnType<CalcSheetWorkflows["nameManagerDialogs"]["GetSnapshot"]>;
  readonly createNames: ReturnType<CalcSheetWorkflows["createNamesDialogs"]["GetSnapshot"]>;
  readonly namePaste: ReturnType<CalcSheetWorkflows["namePasteDialogs"]["GetSnapshot"]>;
  readonly validity: ReturnType<CalcSheetWorkflows["validation"]["dialogs"]["GetSnapshot"]>;
  readonly databaseDialog: ReturnType<
    CalcSheetWorkflows["databaseRanges"]["dialogs"]["GetSnapshot"]
  >;
  readonly statisticsDialogs: {
    readonly randomFill: ReturnType<CalcSheetWorkflows["randomFill"]["dialogs"]["GetSnapshot"]>;
    readonly sampling: ReturnType<CalcSheetWorkflows["sampling"]["dialogs"]["GetSnapshot"]>;
    readonly descriptiveStatistics: ReturnType<
      CalcSheetWorkflows["descriptiveStatistics"]["dialogs"]["GetSnapshot"]
    >;
    readonly correlation: ReturnType<
      CalcSheetWorkflows["matrixComparison"]["correlation"]["dialogs"]["GetSnapshot"]
    >;
    readonly covariance: ReturnType<
      CalcSheetWorkflows["matrixComparison"]["covariance"]["dialogs"]["GetSnapshot"]
    >;
  };
  readonly consolidation: ReturnType<CalcSheetWorkflows["consolidation"]["dialogs"]["GetSnapshot"]>;
  readonly labelRanges: ReturnType<CalcSheetWorkflows["labelRanges"]["dialogs"]["GetSnapshot"]>;
  readonly functionDialog: ReturnType<
    CalcSheetWorkflows["functionWizard"]["dialogs"]["GetSnapshot"]
  >;
  readonly printDialog: ReturnType<CalcSheetWorkflows["printDialogs"]["GetSnapshot"]>;
  readonly pasteText: ReturnType<CalcSheetWorkflows["clipboard"]["dialogs"]["GetSnapshot"]>;
  readonly optionsDialog: ReturnType<CalcSheetWorkflows["options"]["dialogs"]["GetSnapshot"]>;
  readonly changeDialog: ReturnType<CalcSheetWorkflows["showChanges"]["dialogs"]["GetSnapshot"]>;
  readonly referenceInput: Ref<ScPrintReferenceInput>;
  readonly onReference: (owner: object, range: ScRange | undefined) => void;
  readonly sheetDialog: ReturnType<CalcSheetWorkflows["dialogs"]["GetSnapshot"]>;
}

/** Mounts the currently active source sheet modal. @param props - Source requests. @returns Dialog hosts. */
export function CalcSheetDialogs({
  sheetWorkflows,
  widthDialog,
  pageStyleDialog,
  cellFormat,
  headerFooterDialog,
  mergeDialog,
  clearContentsDialog,
  protectionDialog,
  tabDialog,
  sheetDialog,
  condEditor,
  conditionalModal,
  nameDialog,
  nameManager,
  namePaste,
  createNames,
  labelRanges,
  consolidation,
  statisticsDialogs,
  databaseDialog,
  validity,
  optionsDialog,
  pasteText,
  printDialog,
  functionDialog,
  changeDialog,
  referenceInput,
  onReference,
}: CalcSheetDialogsProps): React.JSX.Element {
  const { randomFill, sampling, descriptiveStatistics, correlation, covariance } =
    statisticsDialogs;
  const comparison = correlation ?? covariance;
  const comparisonWorkflow = correlation
    ? sheetWorkflows.matrixComparison.correlation
    : sheetWorkflows.matrixComparison.covariance;
  const changeCommentDialogs = sheetWorkflows.changeComment.dialogs;
  const changeComment = useCalcDialog(changeCommentDialogs);
  const styleDialogs = sheetWorkflows.styleExample.dialogs;
  const newStyle = useCalcDialog(styleDialogs);
  const characterMapDialogs = sheetWorkflows.textCommands.characterMap.dialogs;
  const characterMap = useCalcDialog(characterMapDialogs);
  const hyperlinkDialogs = sheetWorkflows.textCommands.hyperlinks.dialogs;
  const hyperlink = useCalcDialog(hyperlinkDialogs);
  const characterDialogs = sheetWorkflows.cellFormat.characterDialog.dialogs;
  const character = useCalcDialog(characterDialogs);
  const dataForm = useCalcDialog(sheetWorkflows.dataForm.dialogs);
  const links = sheetWorkflows.controller.links;
  const externalLinks = useCalcDialog(links.dialogs);
  const externalData = useCalcDialog(links.externalData.dialogs);
  return (
    <>
      <ScCellShiftDialogHost workflow={sheetWorkflows.cellShift} />
      <ScFillSeriesDialogHost dialogs={sheetWorkflows.fillSeriesDialogs} />
      <ScAutoFilterHeaderDlg workflow={sheetWorkflows.autoFilter} />
      <ScSortWarningDlg workflow={sheetWorkflows.quickSort} />
      <ScSortDialogHost workflow={sheetWorkflows.quickSort} />
      <ScSubTotalDialogHost workflow={sheetWorkflows.subtotals} />
      <ScDuplicateRecordsDialogHost workflow={sheetWorkflows.duplicateRecords} />
      {externalData && (
        <ScLinkedAreaDialog
          key={externalData.id}
          load={
            /** Loads the chosen source document in the detached shell. @param file - Native file selection. @returns Source details. */
            (file) => links.externalData.Load(externalData.id, file)
          }
          onAccept={
            /** Populates the native link from original names. @param names - Selected source names. @returns Whether inserted. */
            (names) => links.externalData.Apply(externalData.id, names)
          }
          onCancel={
            /** Releases the native source picker and shell. @returns Nothing. */
            () => links.externalData.Close()
          }
        />
      )}
      {externalLinks && (
        <ScLinksDialog
          key={externalLinks.id}
          model={externalLinks.request.model}
          onBreak={
            /** Detaches the precise confirmed file clients. @param selected - Registered links. @returns Whether removed. */
            (selected) => links.BreakLinks(externalLinks.id, selected)
          }
          onRefresh={
            /** Refreshes the selected native sheets from the authorized source bytes. @param selected - File clients. @param files - Picked files. @param action - Native link action. @returns Updated source identifiers. */
            (selected, files, action) =>
              links.RefreshLinks(externalLinks.id, selected, files, action)
          }
          onClose={
            /** Closes the active external links modal. @returns Nothing. */
            () => links.Close()
          }
        />
      )}
      <ScStandardFilterDialogHost
        workflow={sheetWorkflows.autoFilter}
        referenceInput={referenceInput}
        onReference={onReference}
      />
      {newStyle && (
        <NewStyleDialog
          key={newStyle.id}
          surface="office"
          names={newStyle.request.names}
          reservedNames={newStyle.request.reservedNames}
          header={
            <DialogHeader
              title="New Style from Selection"
              onClose={
                /** Cancels the style name prompt. @returns Whether active. */
                () => styleDialogs.Cancel(newStyle.id)
              }
            />
          }
          getText={
            /** Uses the browser default English strings. @param _key - Localized string ID. @param fallback - Original English label. @returns Visible label. */
            (_key, fallback) => fallback
          }
          onCancel={
            /** Dismisses the original name prompt. @returns Whether active. */
            () => styleDialogs.Cancel(newStyle.id)
          }
          onSubmit={
            /** Sends the accepted native style name. @param name - Accepted name. @returns Whether active. */
            (name) => styleDialogs.Complete(newStyle.id, name)
          }
        />
      )}
      {changeComment && (
        <ScRedComDialog
          key={changeComment.id}
          page={changeComment.request}
          onCancel={
            /** Discards the current unsubmitted comment. @returns Whether the modal was open. */
            () => changeCommentDialogs.Cancel(changeComment.id)
          }
          onSubmit={
            /** Completes the current page with its native response. @param result - Action and comment. @returns Whether the modal was open. */
            (result) => changeCommentDialogs.Complete(changeComment.id, result)
          }
        />
      )}
      {changeDialog && (
        <ScHighlightChgDlg
          key={changeDialog.id}
          model={changeDialog.request}
          referenceInput={referenceInput}
          onReference={
            /** Updates the native reference selection. @param range - Chosen range. @returns Nothing. */ (
              range,
            ) => onReference(changeDialog, range)
          }
          onCancel={
            /** Dismisses the native child window. @returns Nothing. */ () =>
              sheetWorkflows.showChanges.Close()
          }
          onAccept={
            /** Applies the retained display criteria. @param result - Accepted settings. @returns Nothing. */ (
              result,
            ) => sheetWorkflows.showChanges.dialogs.Complete(changeDialog.id, result)
          }
        />
      )}
      {validity && (
        <ScValidationDlg
          key={validity.id}
          model={validity.request}
          referenceInput={referenceInput}
          onReference={
            /** Updates the grid reference for the active validation request. @param range - Picked range. @returns Nothing. */ (
              range,
            ) => onReference(validity, range)
          }
          onCancel={
            /** Cancels the validity dialog. @returns Whether the request was open. */ () =>
              sheetWorkflows.validation.dialogs.Cancel(validity.id)
          }
          onSubmit={
            /** Applies accepted validation items. @param result - Draft values. @returns Whether the request was open. */ (
              result,
            ) => sheetWorkflows.validation.dialogs.Complete(validity.id, result)
          }
        />
      )}
      {protectionDialog &&
        (protectionDialog.request.kind === "protect-document" ||
        protectionDialog.request.kind === "unprotect-document" ? (
          <ScProtectDocumentDialog
            key={protectionDialog.id}
            protect={protectionDialog.request.kind === "protect-document"}
            onCancel={
              /** Cancels the workbook password prompt. @returns Whether active. */ () =>
                sheetWorkflows.protection.dialogs.Cancel(protectionDialog.id)
            }
            onSubmit={
              /** Completes the workbook password prompt. @param password - Entered value. @returns Whether active. */
              (password) =>
                sheetWorkflows.protection.dialogs.Complete(protectionDialog.id, password)
            }
          />
        ) : (
          <ScProtectSheetDialog
            key={protectionDialog.id}
            request={protectionDialog.request}
            onCancel={
              /** Cancels the current protection dialog. @returns Whether the request was still active. */ () =>
                sheetWorkflows.protection.dialogs.Cancel(protectionDialog.id)
            }
            onSubmit={
              /** Completes the current protection dialog. @param result - Accepted dialog values. @returns Whether the request was still active. */ (
                result,
              ) => sheetWorkflows.protection.dialogs.Complete(protectionDialog.id, result)
            }
          />
        ))}
      {clearContentsDialog && (
        <ScDeleteContentsDlg
          key={clearContentsDialog.id}
          model={clearContentsDialog.request}
          onCancel={
            /** Cancels the Clear Cells modal. @returns Dialog cancellation. */ () =>
              sheetWorkflows.clearContents.dialogs.Cancel(clearContentsDialog.id)
          }
          onSubmit={
            /** Completes Clear Cells with the checked categories. @param selection - Dialog values. @returns Dialog completion. */ (
              selection,
            ) => sheetWorkflows.clearContents.dialogs.Complete(clearContentsDialog.id, selection)
          }
        />
      )}
      {mergeDialog && (
        <ScMergeCellsDialog
          key={mergeDialog.id}
          model={mergeDialog.request}
          onCancel={
            /** Cancels the current merge dialog. @returns Whether the request was still active. */ () =>
              sheetWorkflows.merge.dialogs.Cancel(mergeDialog.id)
          }
          onSubmit={
            /** Completes the current merge dialog. @param result - Accepted dialog values. @returns Whether the request was still active. */ (
              result,
            ) => sheetWorkflows.merge.dialogs.Complete(mergeDialog.id, result)
          }
        />
      )}
      {pasteText?.request.kind === "text" && (
        <ScImportAsciiDlg
          key={pasteText.id}
          request={pasteText.request}
          onRespond={
            /** Completes the text-paste dialog with its accepted result. @param value - Accepted dialog result. @returns Request completion result. */ (
              value,
            ) => sheetWorkflows.clipboard.dialogs.Complete(pasteText.id, value)
          }
        />
      )}
      {pasteText?.request.kind === "special" && (
        <ScInsertContentsDlg
          key={pasteText.id}
          initial={pasteText.request.initial}
          shift={pasteText.request.shift}
          fill={pasteText.request.fill}
          onRespond={
            /** Completes the text-paste dialog with its accepted result. @param value - Accepted dialog result. @returns Request completion result. */ (
              value,
            ) => sheetWorkflows.clipboard.dialogs.Complete(pasteText.id, value)
          }
        />
      )}
      {pasteText?.request.kind === "format" && (
        <ScClipboardFormatDlg
          key={pasteText.id}
          formats={pasteText.request.formats}
          onAccept={
            /** Completes the current clipboard dialog. @param value - Accepted dialog values. @returns Whether the request was still active. */ (
              value,
            ) => sheetWorkflows.clipboard.dialogs.Complete(pasteText.id, value)
          }
          onCancel={
            /** Cancels the current clipboard dialog. @returns Whether the request was still active. */ () =>
              sheetWorkflows.clipboard.dialogs.Cancel(pasteText.id)
          }
        />
      )}
      {(pasteText?.request.kind === "replace" || pasteText?.request.kind === "larger") && (
        <ScPasteConfirmationDlg
          key={pasteText.id}
          kind={pasteText.request.kind}
          onRespond={
            /** Completes the text-paste dialog with its accepted result. @param value - Accepted dialog result. @returns Request completion result. */ (
              value,
            ) => sheetWorkflows.clipboard.dialogs.Complete(pasteText.id, value)
          }
        />
      )}
      {optionsDialog && (
        <ScCalcOptionsDialog
          key={optionsDialog.id}
          {...optionsDialog.request}
          onCancel={
            /** Cancels the current options dialog. @returns Whether the request was still active. */ () =>
              sheetWorkflows.options.dialogs.Cancel(optionsDialog.id)
          }
          onAccept={
            /** Completes Calc Options with its accepted result. @returns Request completion result. */ () =>
              sheetWorkflows.options.dialogs.Complete(optionsDialog.id, true)
          }
        />
      )}
      {databaseDialog?.request.kind === "define" && (
        <ScDbNameDlg
          key={databaseDialog.id}
          model={databaseDialog.request.model}
          referenceInput={referenceInput}
          onReference={
            /** Sets the database range overlay for the active child. @param range - Picked region. @returns Nothing. */ (
              range,
            ) => onReference(databaseDialog, range)
          }
          onCancel={
            /** Cancels the editable range draft. @returns Dialog cancellation. */ () =>
              sheetWorkflows.databaseRanges.dialogs.Cancel(databaseDialog.id)
          }
          onAccept={
            /** Commits the current database draft. @returns Dialog completion. */ () =>
              sheetWorkflows.databaseRanges.dialogs.Complete(databaseDialog.id, true)
          }
        />
      )}
      {databaseDialog?.request.kind === "select" && (
        <ScSelEntryDlg
          key={databaseDialog.id}
          names={databaseDialog.request.names}
          onCancel={
            /** Cancels database range selection. @returns Dialog cancellation. */ () =>
              sheetWorkflows.databaseRanges.dialogs.Cancel(databaseDialog.id)
          }
          onAccept={
            /** Selects the chosen database name in the worksheet. @param name - Native name. @returns Dialog completion. */ (
              name,
            ) => sheetWorkflows.databaseRanges.dialogs.Complete(databaseDialog.id, name)
          }
        />
      )}
      {dataForm && (
        <ScDataFormDlg
          key={dataForm.id}
          model={dataForm.request}
          onClose={
            /** Closes the native worksheet form. @returns Nothing. */ () =>
              sheetWorkflows.dataForm.Close()
          }
          onApply={
            /** Applies the original record operation. @param command - Native operation. @returns Whether worksheet data changed. */ (
              command,
            ) => sheetWorkflows.dataForm.Apply(dataForm.request, command)
          }
        />
      )}
      {sampling && (
        <ScSamplingDialog
          key={sampling.id}
          model={sampling.request}
          referenceInput={referenceInput}
          onReference={
            /** Publishes the active Sampling reference. @param range - Selected range. @returns Nothing. */
            (range) => onReference(sampling, range)
          }
          onClose={
            /** Cancels the native Sampling window. @returns Nothing. */
            () => sheetWorkflows.sampling.Close()
          }
          onAccept={
            /** Applies the original worksheet sampling method. @returns Nothing. */
            () => sheetWorkflows.sampling.Sample(sampling.id)
          }
        />
      )}
      {descriptiveStatistics && (
        <ScDescriptiveStatisticsDialog
          key={descriptiveStatistics.id}
          model={descriptiveStatistics.request}
          referenceInput={referenceInput}
          onReference={
            /** Publishes the active original reference. @param range - Selected range. @returns Nothing. */
            (range) => onReference(descriptiveStatistics, range)
          }
          onClose={
            /** Cancels the native modeless child. @returns Nothing. */
            () => sheetWorkflows.descriptiveStatistics.Close()
          }
          onAccept={
            /** Applies the native statistical calculation. @returns Nothing. */
            () => sheetWorkflows.descriptiveStatistics.Calculate(descriptiveStatistics.id)
          }
        />
      )}
      {comparison && (
        <ScStatisticsInputOutputDialog
          key={correlation ? "correlation" : "covariance"}
          title={correlation ? correlationTitle : covarianceTitle}
          model={comparison.request}
          referenceInput={referenceInput}
          onReference={
            /** Publishes the original active comparison reference. @param range - Selected range. @returns Nothing. */
            (range) => onReference(comparison, range)
          }
          onClose={
            /** Cancels the original comparison child. @returns Nothing. */
            () => comparisonWorkflow.Close()
          }
          onAccept={
            /** Writes the original comparison output. @returns Nothing. */
            () => comparisonWorkflow.Calculate(comparison.id)
          }
        />
      )}
      {randomFill && (
        <ScRandomNumberGeneratorDialog
          key={randomFill.id}
          model={randomFill.request}
          referenceInput={referenceInput}
          onReference={
            /** Publishes the original picked range. @param range - Worksheet reference. @returns Nothing. */
            (range) => onReference(randomFill, range)
          }
          onClose={
            /** Closes the original modeless child. @returns Nothing. */
            () => sheetWorkflows.randomFill.Close()
          }
          onGenerate={
            /** Handles Apply and OK through the worksheet document function. @param close - Whether to close on success. @returns Nothing. */
            (close) => sheetWorkflows.randomFill.Generate(randomFill.id, close)
          }
        />
      )}
      {consolidation && (
        <ScConsolidateDlg
          key={consolidation.id}
          model={consolidation.request}
          referenceInput={referenceInput}
          onReference={
            /** Highlights the active source or destination. @param range - Picked reference. @returns Nothing. */ (
              range,
            ) => onReference(consolidation, range)
          }
          onCancel={
            /** Cancels the original modeless child window. @returns Nothing. */ () =>
              sheetWorkflows.consolidation.dialogs.Cancel(consolidation.id)
          }
          onAccept={
            /** Returns the original typed consolidation item. @param item - Confirmed item. @returns Nothing. */ (
              item,
            ) => sheetWorkflows.consolidation.dialogs.Complete(consolidation.id, item)
          }
        />
      )}
      {labelRanges && (
        <ScColRowNameRangesDlg
          key={labelRanges.id}
          model={labelRanges.request}
          referenceInput={referenceInput}
          onReference={
            /** Records the sheet range selected for the active dialog. @param range - Selected sheet range or an empty selection. @returns Nothing. */ (
              range,
            ) => onReference(labelRanges, range)
          }
          onCancel={
            /** Cancels the current label ranges dialog. @returns Whether the request was still active. */ () =>
              sheetWorkflows.labelRanges.dialogs.Cancel(labelRanges.id)
          }
          onAccept={
            /** Completes the label range dialog with its accepted result. @returns Request completion result. */ () =>
              sheetWorkflows.labelRanges.dialogs.Complete(labelRanges.id, true)
          }
        />
      )}
      {createNames && (
        <ScNameCreateDlg
          key={createNames.id}
          request={createNames.request}
          onCancel={
            /** Cancels the open create names dialog. @returns Whether the request was still active. */ () =>
              sheetWorkflows.createNamesDialogs.Cancel(createNames.id)
          }
          onRespond={
            /** Completes the Create Names dialog with its accepted result. @param result - Accepted dialog result. @returns Request completion result. */ (
              result,
            ) => sheetWorkflows.createNamesDialogs.Complete(createNames.id, result)
          }
        />
      )}
      {nameManager && (
        <ScNameManagerDlg
          key={nameManager.id}
          model={nameManager.request}
          referenceInput={referenceInput}
          onReference={
            /** Records the sheet range selected for the active dialog. @param range - Selected sheet range or an empty selection. @returns Nothing. */ (
              range,
            ) => onReference(nameManager, range)
          }
          onCancel={
            /** Cancels the open name manager. @returns Whether the request was still active. */ () =>
              sheetWorkflows.nameManagerDialogs.Cancel(nameManager.id)
          }
          onRespond={
            /** Completes the defined-name manager with its accepted result. @param result - Accepted dialog result. @returns Request completion result. */ (
              result,
            ) => sheetWorkflows.nameManagerDialogs.Complete(nameManager.id, result)
          }
        />
      )}
      {namePaste && (
        <ScNamePasteDlg
          key={namePaste.id}
          rows={namePaste.request}
          onCancel={
            /** Cancels the open name paste dialog. @returns Whether the request was still active. */ () =>
              sheetWorkflows.namePasteDialogs.Cancel(namePaste.id)
          }
          onRespond={
            /** Completes the Paste Names dialog with its accepted result. @param result - Accepted dialog result. @returns Request completion result. */ (
              result,
            ) => sheetWorkflows.namePasteDialogs.Complete(namePaste.id, result)
          }
        />
      )}
      {nameDialog && (
        <ScNameDefDlg
          key={nameDialog.id}
          model={nameDialog.request}
          referenceInput={referenceInput}
          onReference={
            /** Records the sheet range selected for the active dialog. @param range - Selected sheet range or an empty selection. @returns Nothing. */ (
              range,
            ) => onReference(nameDialog, range)
          }
          onCancel={
            /** Cancels the open name definition dialog. @returns Whether the request was still active. */ () =>
              sheetWorkflows.nameDialogs.Cancel(nameDialog.id)
          }
          onAdd={
            /** Submits the new defined name to the active editor request. @param data - New defined-name fields. @returns Defined-name insertion result. */ (
              data,
            ) => sheetWorkflows.AddName(nameDialog.id, data)
          }
        />
      )}
      {conditionalModal &&
        ("kind" in conditionalModal.request ? (
          <ScCondFormatOverlapDlg
            key={conditionalModal.id}
            onResponse={
              /** Sends the original edit or overlap response for the active request. @param edit - Whether to edit existing formats. @returns Request completion result. */ (
                edit,
              ) =>
                sheetWorkflows.conditionals.dialogs.Complete(conditionalModal.id, {
                  kind: "overlap",
                  edit,
                })
            }
          />
        ) : (
          <ScCondFormatManagerDlg
            key={conditionalModal.id}
            model={conditionalModal.request}
            onCancel={
              /** Cancels the current conditionals dialog. @returns Whether the request was still active. */ () =>
                sheetWorkflows.conditionals.dialogs.Cancel(conditionalModal.id)
            }
            onResponse={
              /** Completes the conditional format manager with its accepted result. @param result - Accepted dialog result. @returns Request completion result. */ (
                result,
              ) => sheetWorkflows.conditionals.dialogs.Complete(conditionalModal.id, result)
            }
          />
        ))}
      {condEditor && (
        <ScCondFormatDlg
          key={condEditor.id}
          model={condEditor.request}
          referenceInput={referenceInput}
          onReference={
            /** Records the sheet range selected for the active dialog. @param range - Selected sheet range or an empty selection. @returns Nothing. */ (
              range,
            ) => onReference(condEditor, range)
          }
          onCancel={
            /** Cancels the current conditionals dialog. @returns Whether the request was still active. */ () =>
              sheetWorkflows.conditionals.editors.Cancel(condEditor.id)
          }
          onSubmit={
            /** Completes the current conditionals dialog. @param result - Accepted dialog values. @returns Whether the request was still active. */ (
              result,
            ) => sheetWorkflows.conditionals.editors.Complete(condEditor.id, result)
          }
        />
      )}
      {headerFooterDialog && (
        <ScHFEditDlg
          key={headerFooterDialog.id}
          model={headerFooterDialog.request}
          onCancel={
            /** Cancels the current page styles dialog. @returns Whether the request was still active. */ () =>
              sheetWorkflows.pageStyles.headerFooterDialogs.Cancel(headerFooterDialog.id)
          }
          onSubmit={
            /** Completes the current page styles dialog. @param result - Accepted dialog values. @returns Whether the request was still active. */ (
              result,
            ) =>
              sheetWorkflows.pageStyles.headerFooterDialogs.Complete(headerFooterDialog.id, result)
          }
        />
      )}
      {cellFormat && (
        <ScAttrDlg
          key={cellFormat.id}
          model={cellFormat.request}
          onCancel={
            /** Cancels the active Format Cells request. @returns Nothing. */
            () => sheetWorkflows.cellFormat.dialogs.Cancel(cellFormat.id)
          }
          onSubmit={
            /** Completes the active Format Cells request. @param result - Staged native items. @returns Nothing. */
            (result) => sheetWorkflows.cellFormat.dialogs.Complete(cellFormat.id, result)
          }
        />
      )}
      {characterMap && (
        <SpecialCharacterDialog
          key={characterMap.id}
          family={characterMap.request}
          selectFont
          label={
            /** Resolves the currently represented Calc English resource. @param _key - Native label key. @param fallback - Source caption. @returns Visible label. */
            (_key, fallback) => fallback
          }
          close={
            /** Delivers the native selected pair or cancels the dialog request. @param choice - Selected character and font. @returns Nothing. */
            (choice) => {
              if (choice) characterMapDialogs.Complete(characterMap.id, choice);
              else characterMapDialogs.Cancel(characterMap.id);
            }
          }
        />
      )}
      {hyperlink && (
        <ScHyperlinkDialog
          key={hyperlink.id}
          initial={hyperlink.request}
          onCancel={
            /** Dismisses the current hyperlink request. @returns Nothing. */ () =>
              hyperlinkDialogs.Cancel(hyperlink.id)
          }
          onAccept={
            /** Submits native hyperlink values. @param result - Completed link. @returns Nothing. */ (
              result,
            ) => hyperlinkDialogs.Complete(hyperlink.id, result)
          }
        />
      )}
      {character && (
        <ScCharDlg
          key={character.id}
          model={character.request}
          onCancel={
            /** Cancels the active character request. @returns Nothing. */ () =>
              characterDialogs.Cancel(character.id)
          }
          onSubmit={
            /** Accepts the active character request. @returns Nothing. */ () =>
              characterDialogs.Complete(character.id, true)
          }
        />
      )}
      {pageStyleDialog && (
        <ScPageStyleDlg
          key={pageStyleDialog.id}
          model={pageStyleDialog.request}
          onCancel={
            /** Cancels the current page styles dialog. @returns Whether the request was still active. */ () =>
              sheetWorkflows.pageStyles.pageStyleDialogs.Cancel(pageStyleDialog.id)
          }
          onSubmit={
            /** Completes the current page styles dialog. @param result - Accepted dialog values. @returns Whether the request was still active. */ (
              result,
            ) => sheetWorkflows.pageStyles.pageStyleDialogs.Complete(pageStyleDialog.id, result)
          }
        />
      )}
      {widthDialog === undefined ? null : (
        <ScMetricInputDlg
          key={widthDialog.id}
          model={widthDialog.request}
          onCancel={
            /** Cancels native width request and restores actual grid focus. @returns Nothing. */ () => {
              sheetWorkflows.metricDialogs.Cancel(widthDialog.id);
            }
          }
          onSubmit={
            /** Returns integral native twips to the originating command. @param twips - Native result. @returns Nothing. */ (
              twips,
            ) => {
              sheetWorkflows.metricDialogs.Complete(widthDialog.id, twips);
            }
          }
        />
      )}
      {tabDialog === undefined ? null : (
        <ScSheetTabDialog
          key={tabDialog.id}
          model={tabDialog.request}
          onCancel={
            /** Cancels the active tab request. @returns Nothing. */
            () => {
              sheetWorkflows.tabDialogs.Cancel(tabDialog.id);
            }
          }
          onSubmit={
            /** Accepts the active tab request. @param value - Native widget selection. @returns Nothing. */
            (value) => {
              sheetWorkflows.tabDialogs.Complete(tabDialog.id, value);
            }
          }
        />
      )}
      {sheetDialog &&
        "kind" in sheetDialog.request &&
        sheetDialog.request.kind === "delete-sheets" && (
          <ScSheetQuestionDlg
            key={sheetDialog.id}
            title="Delete Sheet"
            message={
              sheetDialog.request.count === 1
                ? "Are you sure you want to delete the selected sheet?"
                : `Are you sure you want to delete the ${sheetDialog.request.count.toLocaleString()} selected sheets?`
            }
            onCancel={
              /** Rejects the original delete request. @returns Nothing. */ () =>
                sheetWorkflows.dialogs.Cancel(sheetDialog.id)
            }
            onAccept={
              /** Confirms the original sheet deletion. @returns Nothing. */ () =>
                sheetWorkflows.dialogs.Complete(sheetDialog.id, true)
            }
          />
        )}
      {sheetDialog &&
        "kind" in sheetDialog.request &&
        (sheetDialog.request.kind === "rename-sheet" ||
          sheetDialog.request.kind === "append-sheet") && (
          <ScRenameSheetDlg
            key={sheetDialog.id}
            request={sheetDialog.request}
            onCancel={
              /** Discards the current input request. @returns Nothing. */ () =>
                sheetWorkflows.dialogs.Cancel(sheetDialog.id)
            }
            onAccept={
              /** Returns the draft from the native string input. @param name - Staged name. @returns Nothing. */ (
                name,
              ) => sheetWorkflows.dialogs.Complete(sheetDialog.id, name)
            }
          />
        )}
      {sheetDialog &&
        "kind" in sheetDialog.request &&
        sheetDialog.request.kind === "insert-sheet" && (
          <ScInsertSheetDlg
            key={sheetDialog.id}
            request={sheetDialog.request}
            onCancel={
              /** Cancels the insertion request. @returns Nothing. */ () =>
                sheetWorkflows.dialogs.Cancel(sheetDialog.id)
            }
            onAccept={
              /** Returns the original insertion settings. @param result - Position, count and name. @returns Nothing. */ (
                result,
              ) => sheetWorkflows.dialogs.Complete(sheetDialog.id, result)
            }
          />
        )}
      {sheetDialog &&
        "kind" in sheetDialog.request &&
        sheetDialog.request.kind !== "insert-sheet" &&
        sheetDialog.request.kind !== "append-sheet" &&
        sheetDialog.request.kind !== "rename-sheet" &&
        sheetDialog.request.kind !== "delete-sheets" &&
        (sheetDialog.request.kind === "new-scenario" ? (
          <ScNewScenarioDlg
            key={sheetDialog.id}
            model={sheetDialog.request.model}
            onCancel={
              /** Dismisses the active create scenario request. @returns Nothing. */ () =>
                sheetWorkflows.dialogs.Cancel(sheetDialog.id)
            }
            onAccept={
              /** Completes the active create scenario command. @param data - Original scenario parameters. @returns Nothing. */ (
                data,
              ) => sheetWorkflows.dialogs.Complete(sheetDialog.id, data)
            }
          />
        ) : (
          <ScExtendScenarioDlg
            key={sheetDialog.id}
            deleting={sheetDialog.request.kind === "delete-scenario"}
            onCancel={
              /** Dismisses the original scenario question. @returns Nothing. */ () =>
                sheetWorkflows.dialogs.Cancel(sheetDialog.id)
            }
            onAccept={
              /** Accepts extending the original scenario range. @returns Nothing. */ () =>
                sheetWorkflows.dialogs.Complete(sheetDialog.id, true)
            }
          />
        ))}
      {sheetDialog && !("kind" in sheetDialog.request) && (
        <ScGoToTabDlg
          key={sheetDialog.id}
          {...sheetDialog.request}
          onCancel={
            /** Cancels only this native dialog and restores document focus. @returns Nothing. */ () => {
              sheetWorkflows.dialogs.Cancel(sheetDialog.id);
            }
          }
          onSubmit={
            /** Returns native selected name to the originating async slot. @param name - Dialog result. @returns Nothing. */ (
              name,
            ) => {
              sheetWorkflows.dialogs.Complete(sheetDialog.id, name);
            }
          }
        />
      )}
      {functionDialog && (
        <ScFormulaDialog
          key={functionDialog.id}
          model={functionDialog.request}
          referenceInput={referenceInput}
          onReference={
            /** Sets the active grid reference highlight for this child. @param range - Selected argument range. @returns Nothing. */
            (range) => onReference(functionDialog, range)
          }
          onCancel={
            /** Cancels the active Function Wizard request. @returns Whether cancellation matched. */
            () => sheetWorkflows.functionWizard.dialogs.Cancel(functionDialog.id)
          }
          onSubmit={
            /** Returns the original function insertion arguments. @param result - Formula and matrix choice. @returns Whether completion matched. */
            (result) => sheetWorkflows.functionWizard.dialogs.Complete(functionDialog.id, result)
          }
        />
      )}
      {printDialog && (
        <ScPrintAreasDlg
          key={printDialog.id}
          model={printDialog.request}
          referenceInput={referenceInput}
          onReference={
            /** Keeps the print dialog as the range reference owner. @param range - Picked sheet range. @returns Nothing. */ (
              range,
            ) => onReference(printDialog, range)
          }
          onCancel={
            /** Cancels the open print range dialog. @returns Whether the request was still active. */ () =>
              sheetWorkflows.printDialogs.Cancel(printDialog.id)
          }
          onSubmit={
            /** Completes the open print range dialog. @param request - Accepted dialog values. @returns Whether the request was still active. */ (
              request,
            ) => sheetWorkflows.printDialogs.Complete(printDialog.id, request)
          }
        />
      )}
    </>
  );
}
