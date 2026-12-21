/** @fileoverview Coordinates Calc sheet commands, confirmation dialogs and document-sheet operations. */
import { normalizeCommandShortcut } from "../../../framework/browser/accelerators/keymapping";
import { getCalcCommandResource } from "../../uiconfig/scalc/menubar/menubar";
import * as subtotal from "./calc-subtotals-workflow";
import { CalcQuickSortWorkflow, createCalcQuickSortSlots } from "./calc-quick-sort-workflow";
import {
  CalcDuplicateRecordsWorkflow,
  createCalcDuplicateRecordsSlot,
} from "./calc-duplicate-records-workflow";
import { CalcDataFormWorkflow, createCalcDataFormSlot } from "./calc-data-form-workflow";
import {
  CalcStyleExampleWorkflow,
  createCalcStyleExampleSlots,
} from "./calc-style-example-workflow";
import {
  createCalcSheetTabActionSlots,
  type CalcSheetActionDialog,
  type CalcSheetActionDialogResult,
} from "./calc-delete-sheets-workflow";
import { confirmCalcScenarioDeletion } from "./calc-scenario-workflow";
import { CalcTextWorkflows, createCalcTextSlots } from "./calc-text-workflows";
import { CalcCellFormatWorkflow, createCellFormatSlots } from "./calc-cell-format-workflow";
import { CalcAutoFilterWorkflow, createCalcAutoFilterSlots } from "./calc-autofilter-workflow";
import { CloseStatisticalDialogs, HasOpenSheetDialog } from "./calc-sheet-dialog-lifecycle";
import { CalcSamplingWorkflow, createCalcSamplingSlot } from "./calc-sampling-workflow";
import {
  CalcDescriptiveStatisticsWorkflow,
  createCalcDescriptiveStatisticsSlot,
} from "./calc-descriptive-statistics-workflow";
import {
  CalcMatrixComparisonWorkflows,
  createCalcMatrixComparisonSlots,
} from "./calc-matrix-comparison-workflows";
import {
  CalcSeriesStatisticsWorkflows,
  createCalcSeriesStatisticsSlots,
} from "./calc-series-statistics-workflows";
import { CalcAnovaWorkflow, createCalcAnovaSlot } from "./calc-anova-workflow";
import { CalcChiSquareWorkflow, createCalcChiSquareSlot } from "./calc-chi-square-workflow";
import {
  CalcTwoVariableStatisticsWorkflows,
  createCalcTwoVariableStatisticsSlots,
} from "./calc-two-variable-statistics-workflows";
import { CalcRandomFillWorkflow, createCalcRandomFillSlot } from "./calc-random-fill-workflow";
import { createCalcFillSeriesDialogs, createCalcFillSeriesSlot } from "./calc-fill-series-workflow";
import { createCalcFillSheetsSlot } from "./calc-fill-sheets-workflow";
import { CalcClipboardWorkflow } from "./calc-clipboard-workflow";
import { CalcOptionsWorkflow } from "./calc-options-workflow";
import {
  CalcDatabaseRangeWorkflow,
  createCalcDatabaseRangeSlots,
} from "./calc-database-range-workflow";
import { CalcSidebarController } from "./calc-sidebar";
import { CalcFormulaWorkflow, createCalcFormulaSlot } from "./calc-formula-workflow";
import { CalcWhatIfWorkflows, createCalcWhatIfSlots } from "./calc-what-if-workflows";
import {
  CalcConsolidationWorkflow,
  createCalcConsolidationSlots,
} from "./calc-consolidation-workflow";
import { CalcLabelRangeWorkflow, createCalcLabelRangeSlot } from "./calc-label-range-workflow";
import {
  CalcDeleteContentsWorkflow,
  createCalcDeleteContentsSlots,
} from "./calc-delete-contents-workflow";
import {
  CalcChangeCommentWorkflow,
  createCalcChangeCommentSlot,
} from "./calc-change-comment-workflow";
import { CalcShowChangesWorkflow, createCalcShowChangesSlot } from "./calc-show-changes-workflow";
import { CalcMergeWorkflow, createCalcMergeSlots } from "./calc-merge-workflow";
import { ScInputMode } from "../../inc/global";
import { ScMetricInputDlg } from "../../source/ui/miscdlgs/mtrindlg";
import { CalcSheetProtectionWorkflow } from "./calc-sheet-protection-workflow";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import { SfxInterface } from "../../../sfx2/source/control/objface";
import type { SfxDispatcher } from "../../../sfx2/source/control/dispatch";
import { createSfxShell, type SfxShell } from "../../../sfx2/source/control/shell";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxUnoAnyItem } from "../../../sfx2/source/view/frame";
import { SfxInt16Item, SfxUInt16Item } from "../../../svl/source/items/intitem";
import { OUString } from "../../../sal/inc/rtl/ustring";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { SvxColorItem } from "../../../editeng/inc/colritem";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { SfxIntegerListItem } from "../../../svl/source/items/ilstitem";
import { Color } from "../../../tools/inc/color";
import { createBrowserColorItem } from "../../../svx/browser/tbxctrls/color-item";
import { ScRange } from "../../inc/address";
import {
  applyOutlineControl,
  changeOutline,
  changeOutlineDetail,
  type ScOutlineControl,
} from "../../source/ui/docshell/olinefun";
import {
  AutoOutline,
  fullOutlineAxes,
  OutlinePossible,
  simpleOutlineRange,
  TestRemoveOutline,
} from "../../source/ui/view/dbfunc3";
import {
  calcGoToSheetCommand,
  calcOutlineCommands,
  calcPageBreakCommands,
  calcSheetCommands,
  FID_TAB_SET_TAB_BG_COLOR,
} from "../../sdi/scalc";
import { CalcPageStyleWorkflow, calcPageStyleSlots } from "./calc-page-style-workflow";
import { CalcValidationWorkflow, createValidationSlots } from "./calc-validation-workflow";
import { CalcConditionalWorkflows, conditionalFormatCommands } from "./calc-conditional-workflows";
import {
  FormatNameReference,
  ScNameDefDlg,
  type ScNameDef,
} from "../../source/ui/namedlg/namedefdlg";
import {
  ScNameDlg,
  FormatPastedRangeName,
  type ScRangeNameLine,
} from "../../source/ui/namedlg/namedlg";
import { CreateNameFlags } from "../../source/ui/inc/scui_def";
import { ScMarkType } from "../../source/ui/inc/viewdata";
import { GetCreateNameFlags } from "../../source/ui/view/viewfunc.names";
import type { CreateNameAnswer } from "../../source/ui/docshell/docfunc.names";
import type { CalcViewController } from "../controller/calc-view-controller";
/** Immutable native dialog initialization;names are copied only as dialog widget resources. */
export interface CalcGoToSheetRequest {
  readonly names: readonly string[];
  readonly selectedName: string;
}
/** Dialog contents from ScShowTabDlg and ScTabBgColorDlg. */
export type CalcSheetTabDialog =
  | {
      readonly kind: "select" | "show";
      readonly names: readonly string[];
      readonly selected: readonly number[];
    }
  | { readonly kind: "color" }
  | { readonly kind: "group" }
  | { readonly kind: "ungroup" };
/** Source sheet workflow identities. */
type SheetCommand = keyof typeof calcSheetCommands;
/** Native manual outline operation identifiers. */
type OutlineCommand = (typeof calcOutlineCommands)[number]["kind"];
/** Source name-paste modal result. */
export type NamePasteResult =
  { readonly kind: "names"; readonly rows: readonly ScRangeNameLine[] } | { readonly kind: "list" };
/** Source Create Names dialog and its follow-up native prompts. */
export type CreateNamesRequest =
  | { readonly kind: "options"; readonly flags: CreateNameFlags }
  | { readonly kind: "replace"; readonly name: string }
  | { readonly kind: "invalid" };
/** Source response to orientation or replacement. */
export type CreateNamesResult = CreateNameFlags | Exclude<CreateNameAnswer, "cancel">;
import { CalcCellShiftWorkflow, createCalcCellShiftSlots } from "./calc-cell-shift-workflow";
import { createCalcStructuralEditSlots } from "./calc-structural-edit-workflow";
import { createCalcDimensionSlots } from "./calc-dimension-workflow";
/** Session-owned native Go to Sheet request and asynchronous result application. */
export class CalcSheetWorkflows {
  readonly options: CalcOptionsWorkflow;
  readonly autoFilter: CalcAutoFilterWorkflow;
  readonly clipboard: CalcClipboardWorkflow;
  readonly fillSeriesDialogs = createCalcFillSeriesDialogs();
  readonly randomFill: CalcRandomFillWorkflow;
  readonly sampling: CalcSamplingWorkflow;
  readonly descriptiveStatistics: CalcDescriptiveStatisticsWorkflow;
  readonly matrixComparison: CalcMatrixComparisonWorkflows;
  readonly seriesStatistics: CalcSeriesStatisticsWorkflows;
  readonly anova: CalcAnovaWorkflow;
  readonly chiSquare: CalcChiSquareWorkflow;
  readonly twoVariableStatistics: CalcTwoVariableStatisticsWorkflows;
  readonly databaseRanges: CalcDatabaseRangeWorkflow;
  readonly subtotals: subtotal.CalcSubTotalsWorkflow;
  readonly quickSort: CalcQuickSortWorkflow;
  readonly duplicateRecords: CalcDuplicateRecordsWorkflow;
  readonly dataForm: CalcDataFormWorkflow;
  readonly consolidation: CalcConsolidationWorkflow;
  readonly whatIf: CalcWhatIfWorkflows;
  readonly labelRanges: CalcLabelRangeWorkflow;
  readonly functionWizard: CalcFormulaWorkflow;
  readonly sidebar: CalcSidebarController;
  readonly validation: CalcValidationWorkflow;
  readonly cellShift: CalcCellShiftWorkflow;
  readonly clearContents: CalcDeleteContentsWorkflow;
  readonly merge: CalcMergeWorkflow;
  readonly protection: CalcSheetProtectionWorkflow;
  readonly styleExample: CalcStyleExampleWorkflow;
  readonly changeComment: CalcChangeCommentWorkflow;
  readonly showChanges: CalcShowChangesWorkflow;
  readonly dialogs = new SfxDialogController<
    CalcGoToSheetRequest | CalcSheetActionDialog,
    CalcSheetActionDialogResult
  >();
  readonly tabDialogs = new SfxDialogController<CalcSheetTabDialog, number[] | string>();
  readonly metricDialogs = new SfxDialogController<ScMetricInputDlg, number>();
  readonly pageStyles: CalcPageStyleWorkflow;
  readonly textCommands: CalcTextWorkflows;
  readonly cellFormat: CalcCellFormatWorkflow;
  /** Borrows the print-area dialog owner for sheet workflow rendering. @returns Current dialog controller. */
  get printDialogs() {
    return this.pageStyles.printDialogs;
  }
  private managing: ScNameDlg | undefined;
  private creatingNames: AbortController | undefined;
  readonly createNamesDialogs = new SfxDialogController<CreateNamesRequest, CreateNamesResult>();
  readonly nameManagerDialogs = new SfxDialogController<ScNameDlg, "add" | "apply">();
  readonly namePasteDialogs = new SfxDialogController<
    readonly ScRangeNameLine[],
    NamePasteResult
  >();
  readonly nameDialogs = new SfxDialogController<ScNameDefDlg, boolean>();
  readonly conditionals: CalcConditionalWorkflows;
  private readonly shell: SfxShell;
  /** Connects a source command to the active document view. @param controller - Actual Calc controller. @param dispatcher - Active view dispatcher. @returns Workflow. */
  constructor(
    readonly controller: CalcViewController,
    private readonly dispatcher: SfxDispatcher,
  ) {
    this.sidebar = new CalcSidebarController(
      /** Invalidates the native Sidebar and Function List bindings. @returns Nothing. */ () =>
        dispatcher.Invalidate("calc-sidebar"),
    );
    const canOpenData =
      /** Applies the shared input-dialog admission. @returns Whether the worksheet dialog can open. */
      () => !this.HasSheetDialog();
    this.textCommands = new CalcTextWorkflows(controller, canOpenData);
    this.cellFormat = new CalcCellFormatWorkflow(controller, canOpenData);
    this.pageStyles = new CalcPageStyleWorkflow(controller, canOpenData);
    this.options = new CalcOptionsWorkflow(controller, canOpenData);
    this.cellShift = new CalcCellShiftWorkflow(
      controller,
      /** Checks ownership of the sheet dialog surface. @returns Whether it is available. */
      () => !this.HasSheetDialog(),
    );
    this.clearContents = new CalcDeleteContentsWorkflow(
      controller,
      /** Admits a Clear Cells dialog when sheet input is available. @returns Whether the command can open. */ () =>
        !this.HasSheetDialog(),
    );
    this.merge = new CalcMergeWorkflow(
      controller,
      /** Checks whether the sheet workflow currently permits opening a merge confirmation. @returns Whether the dialog can open. */ () =>
        !this.HasSheetDialog(),
    );
    this.protection = new CalcSheetProtectionWorkflow(
      controller,
      /** Shares sheet dialogs. @returns Availability. */ () => !this.HasSheetDialog(),
    );
    this.autoFilter = new CalcAutoFilterWorkflow(
      controller,
      /** Uses the shared sheet modal admission. @returns Whether AutoFilter can open. */ () =>
        !this.HasSheetDialog(),
    );
    this.clipboard = new CalcClipboardWorkflow(
      controller,
      /** Checks whether the sheet workflow currently permits opening a page style dialog. @returns Whether the dialog can open. */ () =>
        !this.HasSheetDialog(),
      dispatcher,
    );
    this.conditionals = new CalcConditionalWorkflows(controller);
    this.functionWizard = new CalcFormulaWorkflow(
      controller,
      /** Keeps the original modeless child exclusive. @returns Availability. */ () =>
        !this.HasSheetDialog(),
    );
    this.randomFill = new CalcRandomFillWorkflow(controller, canOpenData);
    this.sampling = new CalcSamplingWorkflow(controller, canOpenData);
    this.descriptiveStatistics = new CalcDescriptiveStatisticsWorkflow(controller, canOpenData);
    this.matrixComparison = new CalcMatrixComparisonWorkflows(controller, canOpenData);
    this.seriesStatistics = new CalcSeriesStatisticsWorkflows(controller, canOpenData);
    this.anova = new CalcAnovaWorkflow(controller, canOpenData);
    this.chiSquare = new CalcChiSquareWorkflow(controller, canOpenData);
    this.twoVariableStatistics = new CalcTwoVariableStatisticsWorkflows(controller, canOpenData);
    this.subtotals = new subtotal.CalcSubTotalsWorkflow(controller, canOpenData);
    this.databaseRanges = new CalcDatabaseRangeWorkflow(controller, canOpenData, this.subtotals);
    this.quickSort = new CalcQuickSortWorkflow(controller, canOpenData, this.subtotals);
    this.duplicateRecords = new CalcDuplicateRecordsWorkflow(controller, canOpenData);
    this.dataForm = new CalcDataFormWorkflow(controller, canOpenData);
    this.consolidation = new CalcConsolidationWorkflow(controller, dispatcher, canOpenData);
    this.whatIf = new CalcWhatIfWorkflows(controller, dispatcher, canOpenData);
    this.labelRanges = new CalcLabelRangeWorkflow(controller, canOpenData);
    this.validation = new CalcValidationWorkflow(controller, canOpenData);
    this.styleExample = new CalcStyleExampleWorkflow(
      controller,
      /** Shares ordinary sheet modal admission. @returns Whether available. */ () =>
        !this.HasSheetDialog(),
    );
    this.changeComment = new CalcChangeCommentWorkflow(
      controller,
      /** Shares the Calc modal admission. @returns Whether available. */ () =>
        !this.HasSheetDialog(),
    );
    this.showChanges = new CalcShowChangesWorkflow(
      controller,
      /** Admits only one source reference child. @returns Whether available. */ () =>
        !this.HasSheetDialog(),
    );
    this.shell = createSfxShell(
      this,
      new SfxInterface<CalcSheetWorkflows>([
        ...createCellFormatSlots(),
        ...createCalcTextSlots(),
        createCalcShowChangesSlot(),
        createCalcChangeCommentSlot(),
        ...createCalcStyleExampleSlots(),
        ...createValidationSlots(),
        ...createCalcDeleteContentsSlots(),
        ...createCalcMergeSlots(),
        ...createCalcAutoFilterSlots(),
        {
          commandUrl: ".uno:TextToColumns",
          slotId: 26347,
          label: "Text to Columns",
          getState:
            /** Checks whether the active selection can be split into columns. @param target - Active Calc slot target. @returns Text to Columns command state. */ (
              target: CalcSheetWorkflows,
            ) => ({
              enabled: target.clipboard.CanTextToColumns(),
            }),
          execute:
            /** Starts the Text to Columns workflow for the active selection. @param target - Active Calc slot target. @returns Conversion completion. */ (
              target: CalcSheetWorkflows,
            ) => target.clipboard.TextToColumns(),
        },
        {
          commandUrl: ".uno:AddName",
          slotId: 26276,
          label: "Define Name",
          getState:
            /** Checks whether the session can open Define Name. @param target - Active Calc slot target. @returns Define Name command state. */ (
              target: CalcSheetWorkflows,
            ) => ({ enabled: !target.HasSheetDialog() }),
          execute:
            /** Opens Define Name when the request contains no slot arguments. @param target - Active Calc slot target. @param request - Original Sfx slot request. @returns Dispatch completion. */ (
              target: CalcSheetWorkflows,
              request: SfxRequest,
            ) => !request.GetArgs().length && target.DefineName(),
        },
        {
          commandUrl: ".uno:DefineName",
          slotId: 26271,
          label: "Manage Names",
          shortcuts: ["Ctrl+F3", "Meta+F3"],
          getState:
            /** Checks whether the session can open Manage Names. @param target - Active Calc slot target. @returns Manage Names command state. */ (
              target: CalcSheetWorkflows,
            ) => ({ enabled: !target.HasSheetDialog() }),
          execute:
            /** Opens Manage Names when the request contains no slot arguments. @param target - Active Calc slot target. @param request - Original Sfx slot request. @returns Dispatch completion. */ (
              target: CalcSheetWorkflows,
              request: SfxRequest,
            ) => !request.GetArgs().length && target.ManageNames(),
        },
        {
          commandUrl: ".uno:InsertName",
          slotId: 26272,
          label: "Insert Name",
          getState:
            /** Checks whether the session can open Insert Name. @param target - Active Calc slot target. @returns Insert Name command state. */ (
              target: CalcSheetWorkflows,
            ) => ({ enabled: !target.HasSheetDialog() }),
          execute:
            /** Opens Insert Name when the request contains no slot arguments. @param target - Active Calc slot target. @param request - Original Sfx slot request. @returns Dispatch completion. */ (
              target: CalcSheetWorkflows,
              request: SfxRequest,
            ) => !request.GetArgs().length && target.PasteNames(),
        },
        {
          commandUrl: ".uno:CreateNames",
          slotId: 26273,
          label: "Create Names",
          getState:
            /** Checks that Create Names can use a single rectangular mark and open a dialog. @param target - Active Calc slot target. @returns Create Names command state. */ (
              target: CalcSheetWorkflows,
            ) => ({
              enabled:
                !target.HasSheetDialog() &&
                target.controller.viewData.GetSimpleArea(new ScRange()) ===
                  ScMarkType.SC_MARK_SIMPLE,
            }),
          execute:
            /** Opens Create Names when the request contains no slot arguments. @param target - Active Calc slot target. @param request - Original Sfx slot request. @returns Dispatch completion. */ (
              target: CalcSheetWorkflows,
              request: SfxRequest,
            ) => !request.GetArgs().length && target.CreateNames(),
        },
        ...createCalcDatabaseRangeSlots(),
        ...createCalcSheetTabActionSlots(
          /** Shares the existing tab command modal admission. @returns Whether sheet actions can open. */ () =>
            !this.HasSheetDialog(),
        ),
        createCalcLabelRangeSlot(),
        ...createCalcConsolidationSlots(),
        ...createCalcWhatIfSlots(),
        createCalcDataFormSlot(),
        createCalcDuplicateRecordsSlot(),
        ...createCalcQuickSortSlots(),
        subtotal.createCalcSubTotalSlot(),
        createCalcFormulaSlot(),
        ...conditionalFormatCommands.map(
          /** Binds one original conditional-format Sfx command. @param slot - Source command. @returns Slot definition. */ ([
            commandUrl,
            slotId,
            label,
            kind,
          ]) => ({
            commandUrl,
            slotId,
            label,
            getState:
              /** Checks whether conditional formatting can open for the current Calc selection. @param target - Active Calc slot target. @returns Command state. */ (
                target: CalcSheetWorkflows,
              ) => ({
                enabled: !target.HasSheetDialog() && target.conditionals.CanExecute(kind),
              }),
            execute:
              /** Delivers the native conditional-format slot arguments. @param target - Active Calc slot target. @param request - Original Sfx slot request. @returns Dispatch completion. */ (
                target: CalcSheetWorkflows,
                request: SfxRequest,
              ) => target.conditionals.ExecuteRequest(kind, request),
          }),
        ),
        ...createCalcDimensionSlots(),
        ...createCalcStructuralEditSlots(),
        ...createCalcCellShiftSlots(),
        createCalcFillSheetsSlot(),
        createCalcFillSeriesSlot(),
        createCalcRandomFillSlot(),
        createCalcSamplingSlot(),
        createCalcDescriptiveStatisticsSlot(),
        ...createCalcMatrixComparisonSlots(),
        ...createCalcSeriesStatisticsSlots(),
        createCalcAnovaSlot(),
        createCalcChiSquareSlot(),
        ...createCalcTwoVariableStatisticsSlots(),
        ...(
          [
            [".uno:HideColumn", 26292, false, true],
            [".uno:ShowColumn", 26293, true, true],
            [".uno:HideRow", 26288, false, false],
            [".uno:ShowRow", 26289, true, false],
          ] as const
        ).map(
          /** Binds native show/hide identities. @param entry - Source command. @returns Slot. */ ([
            commandUrl,
            slotId,
            show,
            width,
          ]) => ({
            commandUrl,
            slotId,
            label: show ? "Show" : "Hide",
            execute:
              /** Delegates to the actual view command. @param target - Owner. @returns Nothing. */ (
                target: CalcSheetWorkflows,
              ) => (width ? target.controller.ShowColumns(show) : target.controller.ShowRows(show)),
          }),
        ),

        ...calcPageBreakCommands.map(
          /** Binds the native cell-shell break commands and state. @param source - Slot definition. @returns Shell slot. */
          ({ id, slotId, label, columns, insert }) => ({
            commandUrl: id,
            slotId,
            label,
            getState:
              /** Queries break flags at the active cell. @param target - Active workflow. @returns Slot state. */
              (target: CalcSheetWorkflows) => ({
                enabled: target.CanChangePageBreak(columns, insert),
              }),
            execute:
              /** Routes the admitted command to the native view functions. @param target - Active workflow. @param request - Original request. @returns Nothing. */
              (target: CalcSheetWorkflows, request: SfxRequest) => {
                if (!target.controller.Commit()) return;
                const view = target.controller.GetViewShell();
                if (insert) view.InsertPageBreak(columns);
                else view.DeletePageBreak(columns);
                request.Done();
              },
          }),
        ),
        ...calcPageStyleSlots,
        ...calcOutlineCommands.map(
          /** Registers the cell-shell outline slots in the browser dispatch adapter. @param source - Source command. @returns Shell slot. */
          (source) => ({
            commandUrl: source.id,
            slotId: source.slotId,
            shortcuts: getCalcCommandResource(source.id).shortcuts.map(normalizeCommandShortcut),
            label: source.label,
            getState:
              /** Queries actual outline availability. @param target - Browser workflow. @returns State. */
              (target: CalcSheetWorkflows) => ({ enabled: target.CanExecuteOutline(source.kind) }),
            execute:
              /** Invokes the original operation through its source request. @param target - Browser workflow. @param request - Slot request. @returns Operation completion. */
              (target: CalcSheetWorkflows, request: SfxRequest) =>
                target.ExecuteOutline(source.kind, request),
          }),
        ),
        ...(Object.keys(calcSheetCommands) as SheetCommand[]).map(
          /** Connects the four source sheet slots. @param kind - Command identity. @returns Shell slot. */
          (kind) => ({
            commandUrl: calcSheetCommands[kind].id,
            slotId: calcSheetCommands[kind].slotId,
            label: calcSheetCommands[kind].label,
            getState:
              /** Queries native state from the active view. @param target - Workflow. @returns Slot state. */
              (target: CalcSheetWorkflows) => ({ enabled: target.CanExecuteTab(kind) }),
            execute:
              /** Delegates the slot and its typed arguments. @param target - Workflow. @param request - Source request. @returns Completion. */
              (target: CalcSheetWorkflows, request: SfxRequest) => target.ExecuteTab(kind, request),
          }),
        ),
        {
          commandUrl: calcGoToSheetCommand.id,
          slotId: calcGoToSheetCommand.slotId,
          label: calcGoToSheetCommand.label,
          getState:
            /** Prevents a duplicate active dialog request. @param target - Workflow. @returns Slot state. */ (
              target,
            ) => ({ enabled: !target.HasSheetDialog() }),
          execute:
            /** Retains the original native request boundary. @param target - Workflow. @param request - Slot and arguments. @returns Operation completion. */ (
              target,
              request,
            ) => target.ExecGoToTab(request),
        },
      ]),
    );
  }
  /** Borrows the original slot adapter for the active Sfx frame. @returns Shell. */
  GetShell(): SfxShell {
    return this.shell;
  }
  /** Reads actual current sheet names in document order. @returns Dialog name resources. */
  private Names(): string[] {
    const doc = this.controller.shell.GetDocument(),
      name = new OUString(),
      names: string[] = [];
    for (let tab = 0; tab < doc.GetTableCount(); tab++) {
      if (!doc.IsVisible(tab)) continue;
      doc.GetName(tab, name);
      names.push(text(name));
    }
    name.dispose();
    return names;
  }
  /** Executes original Nr one-based API or opens the native-shaped async dialog. @param request - Real source request. @returns Completion. */
  private async ExecGoToTab(request: SfxRequest): Promise<void> {
    const args = request.GetArgs();
    if (args.length > 0) {
      const item = args.find(
        /** Reads the original SID_CURRENTTAB argument by Which,as native SfxItemSet::Get. @param argument - Request item. @returns Matching identity. */
        (argument) => argument.Which() === request.GetSlot(),
      );
      const value =
        item instanceof SfxUInt16Item
          ? { Nr: item.GetValue() }
          : item instanceof SfxUnoAnyItem
            ? item.GetValue()
            : undefined;
      if (
        typeof value !== "object" ||
        value === null ||
        !("Nr" in value) ||
        typeof value.Nr !== "number" ||
        !Number.isInteger(value.Nr) ||
        value.Nr < 0 ||
        value.Nr > 65535
      )
        throw new TypeError("JumpToTable requires unsigned16 Nr (one-based sheet number).");
      this.controller.SelectTab(value.Nr - 1);
      return;
    }
    if (!this.controller.Commit()) return;
    const document = this.controller.viewData.GetDocument();
    const name = new OUString();
    let selectedName: string;
    try {
      document.GetName(this.controller.viewData.GetTabNumber(), name);
      selectedName = text(name);
    } finally {
      name.dispose();
    }
    const result = await this.dialogs.Request({ names: this.Names(), selectedName });
    if (result.kind === "accepted" && typeof result.result === "string") {
      const target = unicode(result.result);
      const tab: [number] = [0];
      try {
        if (this.controller.viewData.GetDocument().GetTable(target, tab))
          this.controller.SelectTab(tab[0]);
      } finally {
        target.dispose();
      }
    }
  }
  /** Opens the source reference dialog. @returns Whether a name was added. */
  private async DefineName(): Promise<boolean> {
    if (this.HasSheetDialog() || !this.controller.Commit()) return false;
    const result = await this.nameDialogs.Request(new ScNameDefDlg(this.controller.viewData));
    return result.kind === "accepted";
  }
  /** Routes the Add button through source validation before closing its request. @param id - Active request. @param data - Form values. @returns Validation error. */
  AddName(id: number, data: ScNameDef): string {
    const dialog = this.nameDialogs.GetSnapshot();
    if (!dialog || dialog.id !== id) return "The dialog has closed.";
    const manager = this.managing;
    if (manager) {
      const answer = manager.Edit(undefined, data);
      if (typeof answer === "string") return answer;
      this.nameDialogs.Complete(id, true);
      return "";
    }
    const error = dialog.request.Add(this.controller.shell, data);
    if (!error) {
      const range = new ScRange();
      this.controller.viewData.GetSimpleArea(range);
      if (data.expression === FormatNameReference(dialog.request.document, range)) {
        const scope = dialog.request.scopes.find(
          /** Checks whether `tab` equals `data.scope`. @param entry - Candidate entry. @returns Whether the condition holds. */ ([
            tab,
          ]) => tab === data.scope,
        )?.[1];
        this.controller.ChangeAddress(data.scope < 0 ? data.name : `${data.name} (${scope})`);
      }
      this.nameDialogs.Complete(id, true);
    }
    return error;
  }
  /** Opens and resumes the transactional name manager around its nested Define Name request. @returns Whether the workbook changed. */
  private async ManageNames(): Promise<boolean> {
    if (this.HasSheetDialog() || !this.controller.Commit()) return false;
    const manager = new ScNameDlg(this.controller.viewData);
    this.managing = manager;
    try {
      while (manager.editor.document === this.controller.shell.GetDocument()) {
        const result = await this.nameManagerDialogs.Request(manager);
        if (
          result.kind !== "accepted" ||
          manager.editor.document !== this.controller.shell.GetDocument()
        )
          return false;
        if (result.result === "apply") {
          const map = manager.TakeResult();
          if (!map) return false;
          this.controller.shell.GetDocFunc().ModifyAllRangeNames(map);
          this.controller.SyncSheetView();
          return true;
        }
        await this.nameDialogs.Request(manager.editor);
        if (this.managing !== manager) return false;
      }
      return false;
    } finally {
      this.managing = undefined;
      manager.Dispose();
    }
  }
  /** Opens the original Insert Name picker and applies its respective response. @returns Whether a command ran. */
  private async PasteNames(): Promise<boolean> {
    if (this.HasSheetDialog()) return false;
    const controller = this.controller;
    const inEdit = controller.inputHandler.IsInputMode();
    const model = new ScNameDlg(controller.viewData);
    try {
      const result = await this.namePasteDialogs.Request(model.GetRows());
      if (result.kind !== "accepted" || model.editor.document !== controller.shell.GetDocument())
        return false;
      if (inEdit && !controller.inputHandler.IsInputMode()) return false;
      if (result.result.kind === "list") {
        if (inEdit || !controller.shell.GetDocFunc().InsertNameList(controller.Position()))
          return false;
        controller.SyncSheetView();
        return true;
      }
      if (!result.result.rows.length) return false;
      if (!inEdit && !controller.StartInput(ScInputMode.SC_INPUT_TYPE, "=")) return false;
      const [first, last] = controller.inputSelection;
      const start = Math.min(first, last),
        end = Math.max(first, last);
      const inserted =
        result.result.rows
          .map(
            /** Formats a defined name using the editor document's address convention. @param row - Selected defined-name row. @returns Formula text for name insertion. */ (
              row,
            ) => FormatPastedRangeName(row, model.editor.document.GetAddressConvention()),
          )
          .join(" ") + " ";
      controller.ChangeInput(
        controller.inputText.slice(0, start) + inserted + controller.inputText.slice(end),
      );
      controller.SetInputSelection(start + inserted.length, start + inserted.length);
      return true;
    } finally {
      model.Dispose();
    }
  }
  /** Executes the source selection-label command around its modal decisions. @returns Whether the creation ran. */
  private async CreateNames(): Promise<boolean> {
    const controller = this.controller;
    if (this.HasSheetDialog() || !controller.Commit()) return false;
    const view = controller.viewData;
    const range = new ScRange();
    if (view.GetSimpleArea(range) !== ScMarkType.SC_MARK_SIMPLE) return false;
    const owner = new AbortController();
    this.creatingNames = owner;
    try {
      const options = await this.createNamesDialogs.Request({
        kind: "options",
        flags: GetCreateNameFlags(view),
      });
      if (owner.signal.aborted || options.kind !== "accepted" || typeof options.result !== "number")
        return false;
      const done = await controller.shell.GetDocFunc().CreateNames(
        range,
        options.result,
        /** Obtains confirmation before a generated range name can replace an existing one. @param name - Conflicting defined name. @returns Chosen replacement response or cancellation. */ async (
          name,
        ) => {
          if (owner.signal.aborted) return "cancel";
          const result = await this.createNamesDialogs.Request({ kind: "replace", name });
          return result.kind === "accepted" && typeof result.result === "string"
            ? result.result
            : "cancel";
        },
        owner.signal,
      );
      if (owner.signal.aborted) return false;
      if (done) controller.SyncSheetView();
      else await this.createNamesDialogs.Request({ kind: "invalid" });
      return done;
    } finally {
      if (this.creatingNames === owner) this.creatingNames = undefined;
    }
  }
  /** Opens the original scenario deletion question. @param name - Selected scenario. @returns Completion. */
  ConfirmScenarioDeletion(name: string): void {
    if (!this.HasSheetDialog()) void confirmCalcScenarioDeletion(this, this.dispatcher, name);
  }
  /** Checks whether the sheet workflows already own a modal. @returns Active modal state. */
  HasSheetDialog(): boolean {
    return Boolean(this.managing || this.creatingNames) || HasOpenSheetDialog(this);
  }
  /** Applies a level or group button through the active Calc shell. @param control - Native outline window action. @returns Nothing. */
  OutlineControl(control: ScOutlineControl): void {
    const { controller } = this;
    const view = controller.viewData;
    const editing = controller.inputHandler.IsInputMode()
      ? control.columns
        ? view.GetCurX()
        : view.GetCurY()
      : undefined;
    applyOutlineControl(controller.shell, view.GetTabNumber(), control, editing);
  }
  /** Uses the native FID break state for the active axis. @param columns - Column axis. @param insert - Insert or remove. @returns Enabled. */
  private CanChangePageBreak(columns: boolean, insert: boolean): boolean {
    if (this.HasSheetDialog()) return false;
    const view = this.controller.viewData;
    const tab = view.CurrentTabForData();
    const sheet = view.GetDocument().FetchTable(tab);
    const index = columns ? view.GetCurX() : view.GetCurY();
    if (!sheet || !index || sheet.IsProtected()) return false;
    return (columns ? sheet.HasColManualBreak(index) : sheet.HasRowManualBreak(index)) !== insert;
  }
  /** Calculates source state for the outline commands. @param kind - Source slot. @returns Whether enabled. */
  private CanExecuteOutline(kind: OutlineCommand): boolean {
    if (this.HasSheetDialog()) return false;
    const view = this.controller.viewData;
    if (kind === "auto") return true;
    if (kind === "group") return !view.GetMarkData().IsMultiMarked();
    if (kind === "clear")
      return !!view.GetDocument().FetchTable(view.GetTabNumber())?.GetOutlineTable();
    const range = simpleOutlineRange(view);
    if (!range) return false;
    return kind === "ungroup"
      ? TestRemoveOutline(view, range).some(Boolean)
      : OutlinePossible(view, range, kind);
  }
  /** Runs the source outline slot and opens an axis choice only when needed. @param kind - Outline command. @param request - Typed value or no-argument command. @returns Completion. */
  private async ExecuteOutline(kind: OutlineCommand, request: SfxRequest): Promise<void> {
    if (!this.controller.Commit()) return;
    const view = this.controller.viewData,
      shell = this.controller.shell;
    if (kind === "auto") {
      AutoOutline(view, shell);
      request.Done();
      return;
    }
    const range =
      kind === "clear" ? new ScRange(0, 0, view.GetTabNumber()) : simpleOutlineRange(view);
    if (!range) {
      shell.ErrorMessage("This function cannot be used with multiple selections.");
      return;
    }
    if (kind === "hide" || kind === "show" || kind === "clear") {
      changeOutlineDetail(shell, range, kind);
      request.Done();
      return;
    }
    const args = request.GetArgs();
    let axis: string;
    if (args.length) {
      const item = args.find(
        /** Finds the RowOrCol item. @param candidate - Request item. @returns Whether this is the slot argument. */
        (candidate) => candidate.Which() === request.GetSlot(),
      );
      const first = item instanceof SfxStringItem ? item.GetValue().charAt(0) : "";
      axis = first === "r" ? "R" : first === "c" ? "C" : first;
      if (axis !== "R" && axis !== "C") return;
    } else {
      const [columns, rows] =
        kind === "group" ? fullOutlineAxes(view, range) : TestRemoveOutline(view, range);
      if (columns !== rows) axis = columns ? "C" : "R";
      else {
        const result = await this.tabDialogs.Request({ kind });
        if (
          result.kind !== "accepted" ||
          typeof result.result !== "string" ||
          view !== this.controller.viewData
        )
          return;
        const liveRange = simpleOutlineRange(view);
        if (liveRange) changeOutline(shell, liveRange, result.result === "C", kind === "group");
        else shell.ErrorMessage("This function cannot be used with multiple selections.");
        return;
      }
    }
    changeOutline(shell, range, axis === "C", kind === "group");
    if (!request.IsAPI()) {
      request.AppendItem(new SfxStringItem(request.GetSlot(), axis));
      request.Done();
    }
  }
  /** Queries original view rules and prevents overlapping sheet dialogs. @param kind - Slot identity. @returns Availability. */
  private CanExecuteTab(kind: SheetCommand): boolean {
    if (this.HasSheetDialog()) return false;
    const view = this.controller.GetViewShell();
    if (kind === "hide") return view.CanHideTable();
    if (kind === "show") return view.CanShowTable();
    if (kind === "color") return view.CanSetTabBgColor();
    return true;
  }
  /** Runs original typed sheet commands and supplies the async browser dialog when needed. @param kind - Source command. @param request - Actual Sfx slot request. @returns Completion. */
  private async ExecuteTab(kind: SheetCommand, request: SfxRequest): Promise<void> {
    if (!this.controller.Commit()) {
      request.Ignore();
      return;
    }
    const view = this.controller.GetViewShell(),
      data = view.GetViewData(),
      doc = data.GetDocument();
    const which = kind === "color" ? FID_TAB_SET_TAB_BG_COLOR : request.GetSlot();
    const args = request.GetArgs();
    const item = args.find(
      /** Finds the typed native argument identity. @param candidate - Request argument. @returns Match. */
      (candidate) => candidate.Which() === which,
    );
    if (kind === "hide") {
      let restore = -1;
      if (item !== undefined && !(item instanceof SfxInt16Item))
        throw new TypeError("Hide requires signed16 nTabNumber.");
      if (item instanceof SfxInt16Item) {
        const tab = item.GetValue();
        if (!doc.FetchTable(tab)) return;
        if (!data.GetMarkData().GetTableSelect(tab)) restore = data.GetTabNumber();
        data.GetMarkData().SelectOneTable(tab);
      }
      view.HideTable(restore);
    } else if (kind === "color") {
      if (args.length) {
        if (view.SetTabBgColor(item instanceof SvxColorItem ? item.GetValue() : new Color()))
          request.Done();
      } else {
        const oldColor = doc.GetTabBgColor(data.GetTabNumber());
        const copy = new SfxRequest(request.GetSlot(), args, request.GetCallMode());
        request.Ignore();
        const result = await this.tabDialogs.Request({ kind });
        if (
          result.kind !== "accepted" ||
          typeof result.result !== "string" ||
          view !== this.controller.GetViewShell()
        )
          return;
        if (view.SetTabBgColor(createBrowserColorItem(result.result, which).GetValue())) {
          copy.AppendItem(new SvxColorItem(oldColor, which));
          copy.Done();
        }
      }
    } else if (kind === "show" && args.length) {
      if (item instanceof SfxStringItem) {
        this.ShowNamedTables([item.GetValue()]);
        if (!request.IsAPI()) request.Done();
      }
    } else if (kind === "select" && item instanceof SfxIntegerListItem) {
      if (item.GetList().length) {
        view.SelectTables(item.GetList());
        request.Done();
      }
    } else {
      const names: string[] = [],
        selected: number[] = [],
        name = new OUString();
      try {
        for (let tab = 0; tab < doc.GetTableCount(); tab++) {
          if (kind === "show" && doc.IsVisible(tab)) continue;
          doc.GetName(tab, name);
          names.push(text(name));
          if (kind === "select" && data.GetMarkData().GetTableSelect(tab)) selected.push(tab);
        }
      } finally {
        name.dispose();
      }
      if (kind === "show" && names.length) selected.push(0);
      const completion =
        kind === "show" ? new SfxRequest(request.GetSlot(), args, request.GetCallMode()) : request;
      if (kind === "show") request.Ignore();
      const result = await this.tabDialogs.Request({ kind, names, selected });
      if (
        result.kind !== "accepted" ||
        typeof result.result === "string" ||
        view !== this.controller.GetViewShell()
      ) {
        if (kind === "select") request.Ignore();
        return;
      }
      const rows = result.result;
      if (kind === "show") {
        if (!view.CanShowTable()) return;
        const namesToShow = rows.map(
          /** Resolves the original row to the snapshot's sheet name. @param row - Selected row. @returns Name. */
          (row) => names[row] as string,
        );
        for (const name of namesToShow) completion.AppendItem(new SfxStringItem(which, name));
        this.ShowNamedTables(namesToShow);
        completion.Done();
      } else {
        request.AppendItem(new SfxIntegerListItem(which, rows));
        if (rows.length) {
          view.SelectTables(rows);
          request.Done();
        }
      }
    }
    this.controller.SyncSheetView();
  }
  /** Supplies source OUString values and releases them after the view operation. @param names - Target sheet names. @returns Nothing. */
  private ShowNamedTables(names: readonly string[]): void {
    const values = names.map(unicode);
    try {
      this.controller.GetViewShell().ShowTable(values);
    } finally {
      for (const value of values) value.dispose();
    }
  }
  /** Cancels the native async request before the session destroys its document. @returns Nothing. */
  Close(): void {
    this.options.Close();
    this.autoFilter.Close();
    this.clipboard.Close();
    CloseStatisticalDialogs(this);
    this.merge.Close();
    this.clearContents.Close();
    this.cellShift.Close();
    this.protection.Close();
    this.conditionals.Close();
    this.databaseRanges.Close();
    this.labelRanges.Close();
    this.consolidation.Close();
    this.whatIf.Close();
    this.dataForm.Close();
    this.quickSort.Close();
    this.duplicateRecords.Close();
    this.functionWizard.Close();
    this.validation.Close();
    this.showChanges.Close();
    this.changeComment.Close();
    this.styleExample.Close();
    this.managing = undefined;
    this.creatingNames?.abort();
    const createNames = this.createNamesDialogs.GetSnapshot();
    if (createNames) this.createNamesDialogs.Cancel(createNames.id);
    const manager = this.nameManagerDialogs.GetSnapshot();
    if (manager) this.nameManagerDialogs.Cancel(manager.id);
    const paste = this.namePasteDialogs.GetSnapshot();
    if (paste) this.namePasteDialogs.Cancel(paste.id);
    const name = this.nameDialogs.GetSnapshot();
    if (name) this.nameDialogs.Cancel(name.id);
    this.cellFormat.Close();
    this.textCommands.Close();
    this.pageStyles.Close();
    const print = this.printDialogs.GetSnapshot();
    if (print) this.printDialogs.Cancel(print.id);
    const tab = this.tabDialogs.GetSnapshot();
    if (tab) this.tabDialogs.Cancel(tab.id);
    const width = this.metricDialogs.GetSnapshot();
    if (width) this.metricDialogs.Cancel(width.id);
    const request = this.dialogs.GetSnapshot();
    if (request) this.dialogs.Cancel(request.id);
  }
}
