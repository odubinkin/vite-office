/** @fileoverview Original view-option slots from scalc.sdi/tabvwsh.sdi,sc.hrc and solar.hrc;browser dispatch retains native request/state owners. */
import { ScAddress } from "../inc/address";
import {
  ExecuteNoteVisibility,
  ExecuteEditNote,
  GetEditNoteState,
  ExecuteDeleteNotes,
  GetDeleteNotesState,
  GetNoteVisibilityState,
  GetToggleNotesState,
  ToggleNotes,
  type ScNoteVisibility,
} from "../source/ui/view/cellsh1";
import type { ScModule } from "../inc/scmod";
import type { ScDocShell } from "../source/ui/docshell/docsh";
import type { ScTabViewShell } from "../source/ui/inc/tabvwsh";
import { HasAutoFilterButton } from "../source/ui/view/dbfunc.autofilter";
import type { ScViewData } from "../source/ui/inc/viewdata";
import { createCalcNumberFormatSlots } from "./formatsh.numformat";
import type { SfxSlotState } from "../../sfx2/source/control/bindings";
import type { SfxRequest } from "../../sfx2/source/control/request";
import type { SfxSlotDefinition } from "../../sfx2/source/control/msg";
/** Native view command identity used only to route the actual cases. */
export type CalcViewOption = "headers" | "formulas" | "grid" | "syntax";
/** Original numeric slot identities:VIEW_MENU_START26240 and SC_RESOURCE_START25000. */
export const calcViewCommands = [
  { id: ".uno:ViewRowColumnHeaders", slotId: 26242, label: "View Headers", option: "headers" },
  { id: ".uno:ToggleFormula", slotId: 26250, label: "Show Formulas", option: "formulas" },
  {
    id: ".uno:ViewValueHighlighting",
    slotId: 26245,
    label: "Value Highlighting",
    option: "syntax",
  },
  { id: ".uno:ToggleSheetGrid", slotId: 25018, label: "View Grid Lines", option: "grid" },
] as const;
/** Original SID_TOGGLE_NOTES at SID_SVX_START + 1098. */
export const calcToggleNotesCommand = {
  id: ".uno:ShowAnnotations",
  slotId: 11098,
  label: "Show Comments",
} as const;
/** Original note slots at SID_NEW_SLOTS (26571) plus the offsets in sc.hrc. */
export const calcNoteVisibilityCommands = [
  { id: ".uno:NoteVisible", slotId: 26630, label: "Show Comment", kind: "cursor" },
  { id: ".uno:ShowNote", slotId: 26671, label: "Show Comment", kind: "show" },
  { id: ".uno:HideNote", slotId: 26672, label: "Hide Comment", kind: "hide" },
  { id: ".uno:ShowAllNotes", slotId: 26673, label: "Show All Comments", kind: "showAll" },
  { id: ".uno:HideAllNotes", slotId: 26674, label: "Hide All Comments", kind: "hideAll" },
] as const satisfies readonly {
  id: string;
  slotId: number;
  label: string;
  kind: ScNoteVisibility;
}[];

/** Original SID_DELETE_NOTE and FID_DELETE_ALL_NOTES IDs. */
export const calcNoteDeleteCommands = [
  { id: ".uno:DeleteNote", slotId: 26491, label: "Delete Comment", all: false },
  { id: ".uno:DeleteAllNotes", slotId: 26675, label: "Delete All Comments", all: true },
] as const;

/** Original SID_INSERT_POSTIT and SID_EDIT_POSTIT at SID_SVX_START plus offsets. */
export const calcNoteEditCommands = [
  { id: ".uno:InsertAnnotation", slotId: 11101, label: "Comment", edit: false, shortcuts: [] },
  {
    id: ".uno:EditAnnotation",
    slotId: 11158,
    label: "Edit Comment",
    edit: true,
    shortcuts: ["Ctrl+Alt+C", "Meta+Alt+C"],
  },
] as const;

export const SID_STYLE_APPLY = 5552;
/** Original shared Sfx style-by-example slots. */
export const SID_STYLE_NEW_BY_EXAMPLE = 5555;
export const SID_STYLE_UPDATE_BY_EXAMPLE = 5556;
/** Cell format and selection slots at SID_NEW_SLOTS + 105 and +106. */
export const SID_SCATTR_CELLPROTECTION = 26676;
export const SID_SELECT_UNPROTECTED_CELLS = 26677;
/** Original sheet protection slot at EXTRA_MENU_START + 6. */
export const FID_PROTECT_TABLE = 26314;
/** Original workbook structure protection slot. */
export const FID_PROTECT_DOC = 26315;
/** Original tracked change comment slot. */
export const FID_CHG_COMMENT = 26259;
export const SID_DEFINE_PRINTAREA = 26602;

/** Original SID_FORMATPAGE at FORMAT_MENU_START + 17. */
export const calcPageStyleCommand = {
  id: ".uno:PageFormatDialog",
  slotId: 26302,
  label: "Page Style",
} as const;

/** Source view-shell print range slots from SID_NEW_SLOTS. */
export const calcPrintRangeCommands = [
  { id: ".uno:DefinePrintArea", slotId: SID_DEFINE_PRINTAREA, label: "Print Area", kind: "define" },
  { id: ".uno:AddPrintArea", slotId: 26651, label: "Add", kind: "add" },
  { id: ".uno:EditPrintArea", slotId: 26605, label: "Edit", kind: "edit" },
  { id: ".uno:DeletePrintArea", slotId: 26603, label: "Clear", kind: "clear" },
] as const;

/** Original SID_HFEDIT at EDIT_MENU_START + 15. */
export const calcHeaderFooterCommand = {
  id: ".uno:EditHeaderAndFooter",
  slotId: 26235,
  label: "Headers and Footers",
} as const;

/** Native page setup command inventory used by the Calc view shell. */
export const calcPageCommands = [
  ...calcPrintRangeCommands,
  calcPageStyleCommand,
  calcHeaderFooterCommand,
] as const;

/** Native dialog-result slot and its typed Which IDs. */
export const SID_CHANGE_PRINTAREA = 26604;
export const FN_PRINT_REPEAT_ROW = 21161;
export const FN_PRINT_REPEAT_COL = 21162;
export const FN_PRINT_ENTIRE_SHEET = 21163;

/** Active view contract;the core owns all persistent values. */
export interface CalcViewCommandTarget {
  readonly shell: ScDocShell;
  readonly scModule: ScModule;
  readonly viewData: ScViewData;
  GetViewShell(): ScTabViewShell;
  SyncSheetView(): void;
  Commit(): boolean;
  ReportDetectiveOverflow(): void;
  SetAuditShell(active: boolean): void;
  ExecuteDetectiveAuto(request: SfxRequest): void;
  GetCellStyleState(): SfxSlotState;
  GetNumFormatState(slot: number): SfxSlotState;
  ExecuteNumFormat(request: SfxRequest): boolean;
  GetCellProtectionState(): boolean;
  ExecuteCellProtection(request: SfxRequest): boolean;
  SelectUnprotectedCells(): boolean;
  CanRepeat(): boolean;
  Repeat(): boolean | Promise<boolean>;
  ExecuteCellStyle(request: SfxRequest): number | undefined;
  GetViewOptionState(option: CalcViewOption): boolean;
  ExecuteViewOption(option: CalcViewOption, request: SfxRequest): void;
}
/** Binds native checked states and request cases to existing Sfx. @param openFilter - Actual grid AutoFilter popup host. @returns Actual slots. */
export function createCalcViewSlots(
  openFilter?: (position: ScAddress) => void,
): SfxSlotDefinition<CalcViewCommandTarget>[] {
  const viewOptions = calcViewCommands.map<SfxSlotDefinition<CalcViewCommandTarget>>(
    /** Creates one original slot binding. @param resource - Native command. @returns Slot. */ (
      resource,
    ) => ({
      commandUrl: resource.id,
      slotId: resource.slotId,
      label: resource.label,
      getState: /** Reads the actual view option. @param target - Active view. @returns State. */ (
        target,
      ) => ({ enabled: true, checked: target.GetViewOptionState(resource.option) }),
      execute:
        /** Routes original bool items through the existing native request. @param target - Active view. @param request - Native request. @returns Nothing. */ (
          target,
          request,
        ) => target.ExecuteViewOption(resource.option, request),
    }),
  );
  return [
    ...viewOptions,
    {
      commandUrl: ".uno:SheetRightToLeft",
      slotId: 26364,
      label: "Sheet Right-To-Left",
      /** Reads the sheet direction under the pinned always-enabled CTL policy. @param target - Active source view. @returns Checked command state. */
      getState: ({ viewData }) => ({
        enabled: true,
        checked: viewData.GetDocument().IsLayoutRTL(viewData.GetTabNumber()),
      }),
      /** Flips the original selected tabs using the active direction. @param target - Active source view. @returns Whether applied. */
      execute: (target) => {
        if (!target.Commit() || !target.GetViewShell().ToggleSheetRTL()) return false;
        target.SyncSheetView();
        return true;
      },
    },
    {
      commandUrl: calcToggleNotesCommand.id,
      slotId: calcToggleNotesCommand.slotId,
      label: calcToggleNotesCommand.label,
      /** Queries the selected sheets' actual note captions. @param target - Active view. @returns Sfx state. */
      getState: (target) => GetToggleNotesState(target.viewData),
      /** Toggles the actual captions in one native operation. @param target - Active view. @param request - Native request. @returns Nothing. */
      execute: (target, request) => {
        ToggleNotes(target.viewData, target.shell, request);
        target.SyncSheetView();
      },
    },
    ...calcNoteVisibilityCommands.map<SfxSlotDefinition<CalcViewCommandTarget>>(
      /** Maps the source note command to the live cell-shell owner. @param command - Native slot metadata. @returns Bound Sfx slot. */
      (command) => ({
        commandUrl: command.id,
        slotId: command.slotId,
        label: command.label,
        /** Reads the source state. @param target - Active view. @returns Slot state. */
        getState: (target) => GetNoteVisibilityState(target.viewData, command.kind),
        /** Dispatches the original request and updates the browser view. @param target - Active view. @param request - Sfx request. @returns Nothing. */
        execute: (target, request) => {
          ExecuteNoteVisibility(target.viewData, target.shell, request, command.kind);
          target.SyncSheetView();
        },
      }),
    ),
    ...calcNoteDeleteCommands.map<SfxSlotDefinition<CalcViewCommandTarget>>(
      /** Registers one native deletion slot. @param command - Slot descriptor. @returns Bound command. */
      (command) => ({
        commandUrl: command.id,
        slotId: command.slotId,
        label: command.label,
        /** Reads the source eligibility. @param target - Active Calc view. @returns Native state. */
        getState: (target) => GetDeleteNotesState(target.viewData, command.all),
        /** Executes native note deletion and publishes the updated grid. @param target - Active Calc view. @param request - Original request. @returns Nothing. */
        execute: (target, request) => {
          ExecuteDeleteNotes(target.GetViewShell(), target.shell, request, command.all);
          target.SyncSheetView();
        },
      }),
    ),
    ...calcNoteEditCommands.map<SfxSlotDefinition<CalcViewCommandTarget>>(
      /** Maps one existing Calc comment resource to the native request. @param command - Slot descriptor. @returns Bound command. */
      (command) => ({
        commandUrl: command.id,
        slotId: command.slotId,
        label: command.label,
        shortcuts: command.shortcuts,
        /** Queries cursor editability and whether it already has a note. @param target - Active view. @returns Native state. */
        getState: (target) => GetEditNoteState(target.viewData, command.edit),
        /** Completes current grid input and dispatches the caption command. @param target - Active view. @param request - Source request. @returns Nothing. */
        execute: (target, request) => {
          if (!target.Commit()) {
            request.Ignore();
            return;
          }
          ExecuteEditNote(target.GetViewShell(), target.shell, request);
          target.SyncSheetView();
        },
      }),
    ),
    {
      commandUrl: ".uno:DataSelect",
      slotId: 26610,
      label: "Selection List",
      shortcuts: ["Alt+DOWN"],
      /** Reads original selection list availability, including same-column text. @param target - Calc view. @returns Sfx command state. */
      getState: ({ viewData }) => ({
        enabled: viewData
          .GetDocument()
          .HasSelectionData(
            new ScAddress(viewData.GetCurX(), viewData.GetCurY(), viewData.CurrentTabForData()),
          ),
      }),
      /** Commits active input and opens the native list at the cursor. @param target - Calc view. @returns Nothing. */
      execute: (target) => {
        if (!target.Commit()) return;
        const data = target.viewData;
        const position = new ScAddress(data.GetCurX(), data.GetCurY(), data.CurrentTabForData());
        if (openFilter && HasAutoFilterButton(data.GetDocument(), position)) openFilter(position);
        else target.GetViewShell().dataSelect.Open(data, position);
      },
    },
    {
      commandUrl: ".uno:ShowInvalid",
      slotId: 26482,
      label: "Mark Invalid Data",
      /** Scans the actual active sheet for invalid cells. @param target - Active view. @param request - Native slot. @returns Nothing. */
      execute: (target, request) => {
        if (!target.Commit()) return;
        if (target.shell.GetDocFunc().DetectiveMarkInvalid(target.viewData.CurrentTabForData()))
          target.ReportDetectiveOverflow();
        request.Done();
      },
    },
    {
      commandUrl: ".uno:ClearArrows",
      slotId: 26474,
      label: "Remove All Traces",
      /** Clears the current sheet's Detective objects. @param target - Active view. @param request - Native slot. @returns Nothing. */
      execute: (target, request) => {
        if (!target.Commit()) return;
        target.shell.GetDocFunc().DetectiveDelAll(target.viewData.CurrentTabForData());
        request.Done();
      },
    },
    ...(
      [
        [".uno:ShowPrecedents", 26469, "Trace Precedents", "precedents", false, ["Shift+F9"]],
        [".uno:ClearArrowPrecedents", 26470, "Remove Precedents", "precedents", true, []],
        [".uno:ShowDependents", 26471, "Trace Dependents", "dependents", false, ["Shift+F5"]],
        [".uno:ClearArrowDependents", 26472, "Remove Dependents", "dependents", true, []],
      ] as const
    ).map<SfxSlotDefinition<CalcViewCommandTarget>>(
      /** Binds the original four trace commands. @param slot - Native slot data. @returns View command. */
      ([commandUrl, slotId, label, direction, deleting, shortcuts]) => ({
        commandUrl,
        slotId,
        label,
        shortcuts,
        /** Applies the corresponding trace level at the original cursor. @param target - View. @param request - Native slot. @returns Nothing. */
        execute: (target, request) => {
          if (!target.Commit()) return;
          const data = target.viewData;
          const position = new ScAddress(data.GetCurX(), data.GetCurY(), data.CurrentTabForData());
          target.shell.GetDocFunc().DetectiveTrace(position, direction, deleting);
          request.Done();
        },
      }),
    ),
    {
      commandUrl: ".uno:ShowErrors",
      slotId: 26473,
      label: "Trace Error",
      /** Traces the formula error at the cursor. @param target - Active view. @param request - Native slot. @returns Nothing. */
      execute: (target, request) => {
        if (!target.Commit()) return;
        const data = target.viewData;
        target.shell
          .GetDocFunc()
          .DetectiveAddError(
            new ScAddress(data.GetCurX(), data.GetCurY(), data.CurrentTabForData()),
          );
        request.Done();
      },
    },
    {
      commandUrl: ".uno:RefreshArrows",
      slotId: 26483,
      label: "Refresh Traces",
      /** Enables refresh when the document has recorded commands. @param target - Active view. @returns Native command state. */
      getState: (target) => ({
        enabled: Boolean(target.shell.GetDocument().GetDetOpList()?.Count()),
      }),
      /** Replays the document's Detective commands. @param target - Active view. @param request - Native slot. @returns Nothing. */
      execute: (target, request) => {
        if (!target.Commit()) return;
        target.shell.GetDocFunc().DetectiveRefresh();
        request.Done();
      },
    },
    {
      commandUrl: ".uno:AutoRefreshArrows",
      slotId: 26484,
      label: "AutoRefresh Traces",
      /** Reads the application option's native checked state. @param target - Active view. @returns Native command state. */
      getState: (target) => ({
        enabled: true,
        checked: target.scModule.GetAppOptions().GetDetectiveAuto(),
      }),
      /** Changes the application preference without an edit. @param target - Active view. @param request - Native slot. @returns Nothing. */
      execute: (target, request) => target.ExecuteDetectiveAuto(request),
    },
    {
      commandUrl: ".uno:AutoComplete",
      slotId: 26327,
      label: "AutoInput",
      /** Reads the original application option. @param target - Active view. @returns Slot state. */
      getState: ({ scModule }) => ({
        enabled: true,
        checked: scModule.GetAppOptions().GetAutoComplete(),
      }),
      /** Toggles the independent application preference. @param target - Active view. @param request - Original request. @returns Nothing. */
      execute: (target, request) => {
        target.scModule.ExecuteAutoComplete(request);
        target.SyncSheetView();
      },
    },
    {
      commandUrl: ".uno:AuditingFillMode",
      slotId: 26475,
      label: "Fill Mode",
      /** Queries the current native subshell. @param target - Active view. @returns Checked state. */
      getState: (target) => ({ enabled: true, checked: target.GetViewShell().IsAuditShell() }),
      /** Switches the native auditing subshell. @param target - Active view. @returns Nothing. */
      execute: (target) => target.SetAuditShell(!target.GetViewShell().IsAuditShell()),
    },
    ...createCalcNumberFormatSlots(),
    {
      commandUrl: ".uno:StyleApply",
      slotId: SID_STYLE_APPLY,
      label: "Apply Style",
      /** Reads selection state from the active view. @param target - Active view. @returns Style state. */
      getState: (target) => target.GetCellStyleState(),
      /** Forwards the original request. @param target - Active view. @param request - Native request. @returns Result mask. */
      execute: (target, request) => target.ExecuteCellStyle(request),
    },
    {
      commandUrl: ".uno:CellProtection",
      slotId: SID_SCATTR_CELLPROTECTION,
      label: "Cell Protection",
      /** Reads the native item state. @param target - Active view. @returns Slot state. */
      getState: (target) => ({ enabled: true, checked: target.GetCellProtectionState() }),
      /** Executes the native toggle. @param target - Active view. @param request - Native request. @returns Whether applied. */
      execute: (target, request) => target.ExecuteCellProtection(request),
    },
    {
      commandUrl: ".uno:SelectUnprotectedCells",
      slotId: SID_SELECT_UNPROTECTED_CELLS,
      label: "Select Unprotected Cells",
      /** Applies unlocked marks to the real view. @param target - Active view. @returns Whether admitted. */
      execute: (target) => target.SelectUnprotectedCells(),
    },
    {
      commandUrl: ".uno:Repeat",
      slotId: 5702,
      label: "Repeat",
      /** Reads availability from the actual undo stack. @param target - Active view. @returns State. */
      getState: (target) => ({ enabled: target.CanRepeat() }),
      /** Repeats the native action at the current selection. @param target - Active view. @returns Whether repeated. */
      execute: (target) => target.Repeat(),
    },
  ];
}
