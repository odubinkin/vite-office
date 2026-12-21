/** @fileoverview Browser projection of Calc Cut, Copy, Paste and Paste Unformatted slots. */
import { normalizeCommandShortcut } from "../../../framework/browser/accelerators/keymapping";
import { getCalcCommandResource } from "../../uiconfig/scalc/menubar/menubar";
import { SfxListUndoAction, type SfxUndoAction } from "../../../svl/source/undo/undo";
import { ScUndoPaste } from "../../source/ui/undo/undoblk";
import type { ScDocShell } from "../../source/ui/docshell/docsh";
import { SfxBoolItem } from "../../../svl/source/items/cenumitm";
import { SID_SC_INPUT_REPLCELLSWARN } from "../../source/ui/optdlg/tplayout";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import { SfxInterface } from "../../../sfx2/source/control/objface";
import { createSfxShell, type SfxShell } from "../../../sfx2/source/control/shell";
import type { SfxDispatcher } from "../../../sfx2/source/control/dispatch";
import { SvStream } from "../../../tools/source/stream/stream";
import { ScImportExport } from "../../source/ui/docshell/impex";
import { GetTextToColumnsRange, ImportTextToColumns } from "../../source/ui/view/cellsh2";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { scPasteResourcesEnglish } from "../../inc/globstr";
import { ScMarkData } from "../../inc/markdata";
import { InsertDeleteFlags, InsCellCmd, ScInputMode, ScPasteFunc } from "../../inc/global";
import type { ScAsciiOptions } from "../../source/ui/dbgui/asciiopt";
import { ScMarkType, ScPasteFlags, type ScViewData } from "../../source/ui/inc/viewdata";
import {
  defaultPasteSpecial,
  GetInsContentsCmdBits,
  type PasteCellShiftState,
  type ScInsertContentsResponse,
  type ScInsertContentsState,
} from "../../source/ui/miscdlgs/inscodlg";
import {
  CreateMatrixPasteSpecialClip,
  CreateNonMatrixPasteClip,
  PasteOriginMatrices,
  PrepareOriginMatrixPaste,
} from "../../source/ui/view/cliputil.matrix";
import {
  ApplyImportedNumberFormats,
  calcCellClipboardFlags,
  ClipboardTextOptions,
  CopyToClipMultiRange,
  CopyToClipSingleRange,
  ExportClipboardText,
  ImportClipboardText,
} from "../../source/ui/view/viewfun3.transfer";
import {
  FID_INS_CELL_CONTENTS,
  GetInsertContentsOptions,
  GetPasteSpecialShiftState,
} from "../../source/ui/view/cellsh1.paste-special";
import { ApplyFormatPaintbrush, PasteOwned, type OwnedPasteOptions } from "./calc-clipboard-paste";
import { GetCutRange } from "../../source/ui/view/viewfun3.cut";
import type { CalcViewController } from "../controller/calc-view-controller";
import { CalcEditClipboard, editRichFormat, type EditClipboardFormat } from "./calc-edit-clipboard";
import {
  calcType,
  plainType,
  ReadSystemTransfer,
  WriteSystemTransfer,
  type Transfer,
} from "./calc-system-transfer";

export const pasteTextImportCommand = ".uno:PasteTextImportDialog";

/** The portable text format and the separate native command offered by Paste Special. */
export type ClipboardFormatChoice = EditClipboardFormat | typeof pasteTextImportCommand;

const pasteOnlySlots = [
  {
    commandUrl: ".uno:PasteOnlyText",
    slotId: 5802,
    label: "Paste Only Text",
    flags: InsertDeleteFlags.STRING,
  },
  {
    commandUrl: ".uno:PasteOnlyFormula",
    slotId: 5803,
    label: "Paste Only Formula",
    flags: InsertDeleteFlags.FORMULA,
  },
  {
    commandUrl: ".uno:PasteOnlyValue",
    slotId: 5804,
    label: "Paste Only Numbers",
    flags: InsertDeleteFlags.VALUE,
  },
] as const;

/** Owns one clipboard document for the native source workbook during the Calc session. */
interface OwnedTransfer extends Transfer {
  readonly clip: ScDocument;
  readonly source: ScDocument;
}

/** Finds the original shifted paste under its structural and local clipboard history. @param action - Current history action. @returns Paste repeat options when this group owns a shift. */
function GetShiftedPaste(
  action: SfxUndoAction<ScDocShell> | undefined,
): OwnedPasteOptions | undefined {
  if (action instanceof ScUndoPaste) {
    const { flags, options } = action.GetRepeatOptions();
    if (options.eMoveMode !== InsCellCmd.INS_NONE)
      return {
        flags,
        move: options.eMoveMode,
        operation: options.nFunction,
        transpose: options.bTranspose,
        skipEmpty: options.bSkipEmptyCells,
        asLink: options.bAsLink,
      };
  }
  if (action instanceof SfxListUndoAction)
    for (let index = action.GetActionCount() - 1; index >= 0; --index) {
      const found = GetShiftedPaste(action.GetUndoAction(index));
      if (found) return found;
    }
}

/** The source paste slots share the clipboard read and selection validation. */
type PasteRequest =
  | { readonly kind: "normal"; readonly transfer?: Transfer; readonly enter?: boolean }
  | { readonly kind: "unformatted" | "special" | "textImport" }
  | ({ readonly kind: "owned" | "repeat" | "insertContents" } & OwnedPasteOptions);

/** Native source separator selection, separate from the final filter option flags. */
export type TextImportSeparatorMode = "detected" | "separated" | "fixed";
/** Original Text Import dialog invocation profiles exposed in the Calc workspace. */
export type TextImportCall = "clipboard" | "textToColumns";

/** ClipboardTextImport dialog settings saved on acceptance. */
export interface PasteTextPreferences {
  readonly mode: TextImportSeparatorMode;
  readonly options: ScAsciiOptions;
}

/** Original Text Import dialog inputs for a text transfer. */
export interface PasteTextRequest {
  readonly call: TextImportCall;
  readonly text: string;
  readonly preferences: PasteTextPreferences;
  readonly fixedSplits: readonly number[];
}

/** The ruler keeps its positions when the dialog closes, independently of the import decision. */
export type PasteTextResult = { readonly fixedSplits: readonly number[] } & (
  | { readonly accepted: false }
  | {
      readonly accepted: true;
      readonly options: ScAsciiOptions;
      readonly preferences: PasteTextPreferences;
    }
);

/** Native clipboard confirmation before changing the sheet. */
export type PasteConfirmation = "replace" | "larger";

/** A pending text import or source paste confirmation. */
type PasteDialogRequest =
  | ({ readonly kind: "text" } & PasteTextRequest)
  | { readonly kind: PasteConfirmation }
  | {
      readonly kind: "special";
      readonly initial: ScInsertContentsState;
      readonly shift: PasteCellShiftState;
      readonly fill: boolean;
    }
  | { readonly kind: "format"; readonly formats?: readonly EditClipboardFormat[] };

/** The warning checkbox applies independently of the Yes or No response. */
export interface PasteConfirmationResult {
  readonly accepted: boolean;
  readonly warnAgain: boolean;
}

/** Routes native commands through real browser Clipboard actions and source document owners. */
export class CalcClipboardWorkflow {
  readonly edit: CalcEditClipboard;
  readonly dialogs = new SfxDialogController<
    PasteDialogRequest,
    PasteTextResult | PasteConfirmationResult | ScInsertContentsResponse | ClipboardFormatChoice
  >();
  private owned: OwnedTransfer | undefined;
  private readonly textPreferences: Record<TextImportCall, PasteTextPreferences> = {
    clipboard: { mode: "detected", options: ClipboardTextOptions(true) },
    textToColumns: {
      mode: "detected",
      options: Object.assign(ClipboardTextOptions(true), { bSkipEmptyCells: false }),
    },
  };
  private fixedSplits: readonly number[] = [];
  private special = defaultPasteSpecial;
  private closed = false;
  private reading = false;
  private writingCut = false;
  private readonly shell = createSfxShell(
    this,
    new SfxInterface<CalcClipboardWorkflow>([
      {
        commandUrl: ".uno:Cut",
        shortcuts: getCalcCommandResource(".uno:Cut").shortcuts.map(normalizeCommandShortcut),
        slotId: 5710,
        label: "Cut",
        /** Checks native source selection and protection. @param workflow - Active transfer owner. @returns Slot state. */
        getState: (workflow) => ({ enabled: workflow.edit.CanExecute(true) || workflow.CanCut() }),
        /** Publishes the cut clipboard and then commits the source action. @param workflow - Active transfer owner. @returns Cut completion. */
        execute: (workflow) =>
          workflow.controller.inputHandler.IsInputMode()
            ? workflow.edit.Copy(true)
            : workflow.Cut(),
      },
      {
        commandUrl: ".uno:Copy",
        shortcuts: getCalcCommandResource(".uno:Copy").shortcuts.map(normalizeCommandShortcut),
        slotId: 5711,
        label: "Copy",
        getState:
          /** Queries whether the clipboard command can copy the current cell selection. @param workflow - Active Calc clipboard workflow. @returns Copy command state. */ (
            workflow,
          ) => ({ enabled: workflow.edit.CanExecute(true) || workflow.CanCopy() }),
        execute:
          /** Copies the selection through the original Calc clipboard owner. @param workflow - Active Calc clipboard workflow. @returns Clipboard completion. */ (
            workflow,
          ) =>
            workflow.controller.inputHandler.IsInputMode()
              ? workflow.edit.Copy(false)
              : workflow.Copy(),
      },
      {
        commandUrl: ".uno:Paste",
        shortcuts: getCalcCommandResource(".uno:Paste").shortcuts.map(normalizeCommandShortcut),
        slotId: 5712,
        label: "Paste",
        getState:
          /** Queries whether the system clipboard can be read for ordinary paste. @param workflow - Active Calc clipboard workflow. @returns Paste command state. */ (
            workflow,
          ) => ({ enabled: workflow.edit.CanRead() || workflow.CanRead() }),
        execute:
          /** Pastes the clipboard data with its normal formats. @param workflow - Active Calc clipboard workflow. @returns Clipboard completion. */ (
            workflow,
          ) =>
            workflow.controller.inputHandler.IsInputMode()
              ? workflow.edit.Paste("normal")
              : workflow.Paste({ kind: "normal" }),
      },
      {
        commandUrl: ".uno:PasteUnformatted",
        slotId: 5314,
        label: "Paste Unformatted Text",
        shortcuts:
          getCalcCommandResource(".uno:PasteUnformatted").shortcuts.map(normalizeCommandShortcut),
        getState:
          /** Queries whether unformatted paste can read the system clipboard. @param workflow - Active Calc clipboard workflow. @returns Command state. */ (
            workflow,
          ) => ({ enabled: workflow.edit.CanRead() || workflow.CanRead() }),
        execute:
          /** Pastes the clipboard content without formatting. @param workflow - Active Calc clipboard workflow. @returns Clipboard completion. */ (
            workflow,
          ) =>
            workflow.controller.inputHandler.IsInputMode()
              ? workflow.edit.Paste("unformatted")
              : workflow.Paste({ kind: "unformatted" }),
      },
      {
        commandUrl: pasteTextImportCommand,
        slotId: 5805,
        label: "Use Text Import Dialog",
        getState:
          /** Queries whether the text import dialog can read clipboard content. @param workflow - Active Calc clipboard workflow. @returns Text import command state. */ (
            workflow,
          ) => ({ enabled: workflow.CanRead() }),
        execute:
          /** Pastes through the text import workflow. @param workflow - Active Calc clipboard workflow. @returns Clipboard completion. */ (
            workflow,
          ) => workflow.Paste({ kind: "textImport" }),
      },
      ...pasteOnlySlots.map(
        /** Registers a selective paste slot with its native insert flags. @param entry - Selective paste flags and slot metadata. @returns Browser slot definition. */ ({
          flags,
          ...slot
        }) => ({
          ...slot,
          getState:
            /** Checks whether the active Calc session owns the copied cells needed for a selective paste. @param workflow - Active Calc clipboard workflow. @returns Selective paste state. */ (
              workflow: CalcClipboardWorkflow,
            ) => ({ enabled: workflow.CanPasteOwned() }),
          execute:
            /** Pastes the local Calc selection using the slot's original flags. @param workflow - Active Calc clipboard workflow. @returns Clipboard completion. */ (
              workflow: CalcClipboardWorkflow,
            ) => workflow.Paste({ kind: "owned", flags }),
        }),
      ),
      {
        commandUrl: ".uno:PasteAsLink",
        slotId: 5809,
        label: "Paste As Link",
        getState:
          /** Admits the original owned cell clipboard. @param workflow - Calc clipboard. @returns Native slot state. */ (
            workflow,
          ) => ({ enabled: workflow.CanPasteOwned() }),
        execute:
          /** Routes VSFD and the native As Link parameter through internal paste. @param workflow - Calc clipboard. @returns Clipboard completion. */ (
            workflow,
          ) =>
            workflow.Paste({
              kind: "owned",
              flags:
                InsertDeleteFlags.VALUE |
                InsertDeleteFlags.STRING |
                InsertDeleteFlags.FORMULA |
                InsertDeleteFlags.DATETIME,
              asLink: true,
            }),
      },
      {
        commandUrl: ".uno:PasteTransposed",
        slotId: 5808,
        label: "Paste Transposed",
        getState:
          /** Checks whether there is an owned selection to transpose. @param workflow - Active Calc clipboard workflow. @returns Transpose paste state. */ (
            workflow,
          ) => ({ enabled: workflow.CanPasteOwned() }),
        execute:
          /** Pastes the locally owned selection with rows and columns transposed. @param workflow - Active Calc clipboard workflow. @returns Clipboard completion. */ (
            workflow,
          ) => workflow.Paste({ kind: "owned", transpose: true }),
      },
      {
        commandUrl: ".uno:InsertContents",
        slotId: FID_INS_CELL_CONTENTS,
        label: "Paste Special",
        /** Admits native clipboard input on the active worksheet. @param workflow - Calc clipboard. @returns Native slot state. */
        getState: (workflow) => ({ enabled: workflow.CanUseCells() }),
        /** Resolves the native parameterized clipboard request or shows the original dialog. @param workflow - Calc clipboard. @param request - Source Sfx request. @returns Completion. */
        execute: (workflow, request) => {
          if (!request.GetArgs().length) return workflow.PasteSpecial();
          const options = GetInsertContentsOptions(request);
          return options ? workflow.Paste({ kind: "insertContents", ...options }) : false;
        },
      },
      {
        commandUrl: ".uno:PasteSpecial",
        slotId: 5311,
        label: "Paste Special",
        shortcuts: ["Ctrl+Shift+V", "Meta+Shift+V"],
        getState:
          /** Queries whether Paste Special can read the system clipboard. @param workflow - Active Calc clipboard workflow. @returns Paste Special state. */ (
            workflow,
          ) => ({ enabled: workflow.edit.CanRead() || workflow.CanRead() }),
        execute:
          /** Opens the active clipboard formats and delegates the selection to Paste Special. @param workflow - Active Calc clipboard workflow. @returns Clipboard completion. */ (
            workflow,
          ) =>
            workflow.controller.inputHandler.IsInputMode()
              ? workflow.edit.Paste("special")
              : workflow.PasteSpecial(),
      },
    ]),
  );

  /** Binds the clipboard slots to their native workbook and view owners. @param controller - Active view. @param canOpen - Native dialog admission. @param dispatcher - Active view dispatcher. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
    private readonly dispatcher: SfxDispatcher,
  ) {
    controller.SetClipboardHistory(this);
    this.edit = new CalcEditClipboard(
      controller,
      canOpen,
      /** Runs the format chooser with the actual native edit transfer formats. @param formats - Available browser formats. @returns Selected original format. */
      async (formats) => {
        const answer = await this.dialogs.Request({ kind: "format", formats });
        return answer.kind === "accepted" &&
          (answer.result === plainType || answer.result === editRichFormat)
          ? answer.result
          : undefined;
      },
    );
  }

  /** Checks whether the active history action can repeat a structural paste. @returns Native repeat availability. */
  CanRepeatPaste(): boolean {
    return (
      this.CanUseCells() &&
      Boolean(GetShiftedPaste(this.controller.shell.GetUndoManager().GetRepeatAction()))
    );
  }

  /** Repeats the complete shifted paste with the current owned browser clipboard. @returns Completion, or absence for a different history action. */
  RepeatPaste(): Promise<boolean> | undefined {
    if (!this.CanUseCells()) return;
    const options = GetShiftedPaste(this.controller.shell.GetUndoManager().GetRepeatAction());
    if (options)
      return this.Paste({ kind: "repeat", ...options }).then(
        /** Projects the clipboard dispatch result. @param result - Native command result. @returns Whether pasted. */
        (result) => result === true,
      );
  }

  /** Returns the source slot shell. @returns Shell. */
  GetShell(): SfxShell {
    return this.shell;
  }

  /** Mirrors the live browser selection into the active edit handler before a clipboard event. @param start - First UTF-16 offset. @param end - Last UTF-16 offset. @returns Nothing. */
  SetEditClipboardSelection(start: number, end: number): void {
    this.controller.SetInputSelection(start, end);
  }

  /** Releases the transferred document and cancels any asynchronous import on close. @returns Nothing. */
  Close(): void {
    this.closed = true;
    this.edit.Close();
    this.owned?.clip.Dispose();
    this.owned = undefined;
    const request = this.dialogs.GetSnapshot();
    if (request) this.dialogs.Cancel(request.id);
  }

  /** Writes a synchronous grid Copy event with both the native identity and plain text. @param clipboard - Browser transfer data. @returns Whether handled. */
  CopyEvent(clipboard: DataTransfer): boolean {
    let transfer: OwnedTransfer | undefined;
    try {
      transfer = this.CaptureSelection();
      if (!transfer) return false;
      clipboard.setData(plainType, transfer.plainText);
      clipboard.setData(calcType, transfer.token);
      this.SetOwned(transfer);
      return true;
    } catch {
      transfer?.clip.Dispose();
      if (!this.closed) this.controller.shell.ErrorMessage("The selection could not be copied.");
      return false;
    }
  }

  /** Writes the browser Cut event before removing the source cells. @param clipboard - Browser transfer. @returns Whether handled. */
  CutEvent(clipboard: DataTransfer): boolean {
    let transfer: OwnedTransfer | undefined;
    let installed = false;
    try {
      transfer = this.CaptureCut();
      if (!transfer) return false;
      clipboard.setData(plainType, transfer.plainText);
      clipboard.setData(calcType, transfer.token);
      installed = this.ApplyCut(transfer);
      return installed;
    } catch {
      if (!this.closed) this.controller.shell.ErrorMessage("The selection could not be cut.");
      return false;
    } finally {
      if (!installed) transfer?.clip.Dispose();
    }
  }

  /** Consumes a user-initiated grid Paste event with its original browser payload. @param clipboard - Browser transfer data. @returns Whether handled. */
  PasteEvent(clipboard: DataTransfer): boolean {
    if (
      !this.CanUseCells() ||
      this.reading ||
      !clipboard.types.some(
        /** Checks whether (`type` equals `plainType` or `type` equals `calcType`). @param type - Candidate entry. @returns Whether the condition holds. */ (
          type,
        ) => type === plainType || type === calcType,
      )
    )
      return false;
    const transfer = {
      plainText: clipboard.getData(plainType),
      token: clipboard.getData(calcType),
    };
    void this.Paste({ kind: "normal", transfer });
    return true;
  }

  /** Admits sheet clipboard commands only when the sheet owns the edit context. @returns Native availability. */
  private CanUseCells(): boolean {
    return (
      !this.closed &&
      !this.writingCut &&
      this.canOpen() &&
      this.controller.mode === ScInputMode.SC_INPUT_NONE
    );
  }

  /** Checks the source copy selection without allocating a clipboard document. @returns Copy availability. */
  private CanCopy(): boolean {
    if (!this.CanUseCells() || this.reading) return false;
    const type = this.controller.viewData.GetSimpleArea(new ScRange());
    return (
      type === ScMarkType.SC_MARK_SIMPLE ||
      type === ScMarkType.SC_MARK_SIMPLE_FILTERED ||
      type === ScMarkType.SC_MARK_MULTI
    );
  }

  /** Checks that the selected range can be removed by a Cut operation. @returns Clipboard command availability. */
  private CanCut(): boolean {
    return !this.reading && this.CanCopy() && Boolean(GetCutRange(this.controller.GetViewShell()));
  }

  /** Captures a valid cut clipboard without deleting its source. @returns Prepared transfer. */
  private CaptureCut(): OwnedTransfer | undefined {
    if (!this.CanUseCells() || this.reading || !GetCutRange(this.controller.GetViewShell(), true))
      return undefined;
    return this.CaptureSelection(true);
  }

  /** Commits the source action and installs the successfully written cut clipboard. @param transfer - Previously prepared cut. @returns Whether it replaced the clipboard. */
  private ApplyCut(transfer: OwnedTransfer): boolean {
    if (!this.controller.GetViewShell().CutToClip(transfer.clip)) return false;
    this.SetOwned(transfer);
    return true;
  }

  /** Publishes Cut through the active clipboard generation before deleting source cells. @returns Whether the source was cut. */
  private async Cut(): Promise<boolean> {
    if (this.writingCut) return false;
    let transfer: OwnedTransfer | undefined;
    let installed = false;
    try {
      transfer = this.CaptureCut();
      if (!transfer) return false;
      const revision = this.controller.GetCommandStateRevision();
      this.writingCut = true;
      await WriteSystemTransfer(transfer);
      if (
        this.closed ||
        transfer.source !== this.controller.shell.GetDocument() ||
        revision !== this.controller.GetCommandStateRevision()
      )
        return false;
      installed = this.ApplyCut(transfer);
      return installed;
    } catch {
      if (!this.closed) this.controller.shell.ErrorMessage("The selection could not be cut.");
      return false;
    } finally {
      this.writingCut = false;
      if (!installed) transfer?.clip.Dispose();
    }
  }

  /** Queries browser Clipboard capability without reading its contents. @returns Menu paste availability. */
  private CanRead(): boolean {
    return this.CanUseCells() && !this.reading && !!globalThis.navigator?.clipboard;
  }

  /** Checks the native clipboard and editable cursor for internal Paste Special commands. @returns Whether available. */
  private CanPasteOwned(): boolean {
    if (!this.CanRead()) return false;
    const { shell, viewData } = this.controller;
    const doc = shell.GetDocument();
    const owned = this.owned;
    if (owned?.source !== doc || owned.clip.GetClipParam().mbCutMode) return false;
    const marks = viewData.GetMarkData();
    const editable = marks.IsMultiMarked()
      ? doc.IsSelectionEditable(marks)
      : viewData.GetSimpleArea(new ScRange()) === ScMarkType.SC_MARK_SIMPLE &&
        doc.IsBlockEditable(
          viewData.CurrentTabForData(),
          viewData.GetCurX(),
          viewData.GetCurY(),
          viewData.GetCurX(),
          viewData.GetCurY(),
        );
    return editable && !viewData.SelectionForbidsPaste(owned.clip);
  }

  /** Replaces the successfully published clipboard identity and enables copy-source painting. @param transfer - Current transfer. @returns Nothing. */
  private SetOwned(transfer: OwnedTransfer): void {
    this.owned?.clip.Dispose();
    this.owned = transfer;
    this.controller.viewData.SetPasteMode(ScPasteFlags.Mode | ScPasteFlags.Border);
    this.controller.SyncSheetView();
  }

  /** Borrows the local source range list while the view is showing its native paste border. @returns Source ranges or absence. */
  GetCopySource(): Iterable<ScRange> | undefined {
    const { viewData, scModule } = this.controller;
    if (!viewData.ShowPasteSource() || !scModule.GetInputOptions().GetEnterPasteMode())
      return undefined;
    return this.owned?.source === viewData.GetDocument()
      ? this.owned.clip.GetClipParam().maRanges
      : undefined;
  }

  /** Clears the visible paste mode while retaining clipboard cells for ordinary Paste. @returns Nothing. */
  CancelPasteMode(): void {
    const view = this.controller.viewData;
    if (!view.IsPasteMode() && !view.ShowPasteSource()) return;
    view.SetPasteMode(ScPasteFlags.NONE);
    this.controller.SyncSheetView();
  }

  /** Handles native Enter when copy or cut has activated the worksheet paste mode. @returns Whether the key was consumed. */
  TryPasteOnEnter(): boolean {
    const { viewData, scModule } = this.controller;
    if (
      !viewData.IsPasteMode() ||
      !scModule.GetInputOptions().GetEnterPasteMode() ||
      !this.CanRead()
    )
      return false;
    void this.Paste({ kind: "normal", enter: true });
    return true;
  }

  /** Captures clipboard data and renders its portable form while the source is live. @param cut - Native cut mode. @returns Source workbook and owned clipboard document. */
  private CaptureSelection(cut = false): OwnedTransfer | undefined {
    if (!this.CanCopy()) return undefined;
    const source = this.controller.shell.GetDocument();
    const clip =
      this.controller.viewData.GetSimpleArea(new ScRange()) === ScMarkType.SC_MARK_MULTI
        ? CopyToClipMultiRange(this.controller.GetViewShell())
        : CopyToClipSingleRange(this.controller.viewData, cut);
    if (!clip) return undefined;
    try {
      const plainText = ExportClipboardText(clip, source);
      const token = globalThis.crypto.getRandomValues(new Uint32Array(4)).join("-");
      return { source, clip, plainText, token };
    } catch (error) {
      clip.Dispose();
      throw error;
    }
  }

  /** Writes the actual sheet selection to a browser clipboard action. @returns Whether copied. */
  private async Copy(): Promise<boolean> {
    let transfer: OwnedTransfer | undefined;
    let installed = false;
    try {
      const previous = this.owned;
      transfer = this.CaptureSelection();
      if (!transfer) return false;
      await WriteSystemTransfer(transfer);
      if (
        this.closed ||
        previous !== this.owned ||
        transfer.source !== this.controller.viewData.GetDocument()
      )
        return false;
      this.SetOwned(transfer);
      installed = true;
      return true;
    } catch {
      if (!this.closed) this.controller.shell.ErrorMessage("The selection could not be copied.");
      return false;
    } finally {
      if (!installed) transfer?.clip.Dispose();
    }
  }

  /** Runs the chosen format or dispatches the source command after the format dialog closes. @returns Whether pasted. */
  private async PasteSpecial(): Promise<boolean> {
    const result = await this.Paste({ kind: "special" });
    if (result !== pasteTextImportCommand) return result;
    const dispatched = this.dispatcher.Execute(pasteTextImportCommand);
    return dispatched.status === "executed" && (await dispatched.value) === true;
  }

  /** Applies the clipboard transfer to the active selection or returns the selected native command. @param request - Source paste slot and optional native transfer data. @returns Paste outcome. */
  private async Paste(request: PasteRequest): Promise<boolean | typeof pasteTextImportCommand> {
    const { kind } = request;
    if (!this.CanUseCells() || this.reading || (kind === "owned" && !this.CanPasteOwned()))
      return false;
    this.reading = true;
    const { controller } = this;
    const doc = controller.shell.GetDocument();
    const revision = controller.GetCommandStateRevision();
    const enter = request.kind === "normal" && request.enter;
    const viewBefore = controller.viewData,
      ownedBefore = this.owned;
    let readTransfer: Transfer | undefined;
    let owned = ownedBefore;
    /** Rejects stale browser replies and modal results before touching the target or clearing the clipboard. @returns Whether the original paste is still active. */
    const current = (): boolean => {
      const valid =
        !this.closed &&
        doc === controller.shell.GetDocument() &&
        controller.viewData === viewBefore &&
        this.owned === owned &&
        (!enter || viewBefore.IsPasteMode()) &&
        revision === controller.GetCommandStateRevision();
      if (!valid) readTransfer = undefined;
      return valid;
    };
    try {
      const transfer =
        (request.kind === "normal" ? request.transfer : undefined) ?? (await ReadSystemTransfer());
      if (!current()) return false;
      readTransfer = transfer;
      // Browsers may omit the custom MIME type and convert platform line endings.
      if (
        owned &&
        (transfer.token
          ? transfer.token !== owned.token
          : transfer.plainText.replaceAll("\r\n", "\n") !==
            owned.plainText.replaceAll("\r\n", "\n"))
      ) {
        owned.clip.Dispose();
        this.owned = owned = undefined;
      }
      if (
        kind !== "unformatted" &&
        kind !== "textImport" &&
        owned?.source === doc &&
        (owned.token === transfer.token || enter)
      ) {
        const chosen =
          kind === "special"
            ? await this.RequestInsertContents(owned.clip)
            : kind === "owned" || kind === "repeat" || kind === "insertContents"
              ? request
              : undefined;
        if ((kind === "special" && !chosen) || !current()) return false;
        return await this.PasteOwnedTransfer(owned.clip, doc, current, chosen);
      }
      if (kind === "owned" || kind === "repeat" || kind === "insertContents" || !transfer.plainText)
        return false;
      if (kind === "special") {
        const response = await this.dialogs.Request({ kind: "format" });
        if (response.kind !== "accepted" || !current()) return false;
        if (response.result === pasteTextImportCommand) return pasteTextImportCommand;
        if (response.result !== plainType) return false;
      }

      const range = new ScRange();
      const view = controller.viewData;
      const simple = view.GetSimpleArea(range) === ScMarkType.SC_MARK_SIMPLE;
      if (!simple && kind !== "textImport") return false;
      const origin = simple ? range.aStart : new ScAddress(view.GetCurX(), view.GetCurY(), 0);
      origin.SetTab(view.CurrentTabForData());
      let options = ClipboardTextOptions();
      const newline = transfer.plainText.indexOf("\n");
      if (kind === "textImport" || (newline >= 0 && newline < transfer.plainText.length - 1)) {
        const chosen = await this.RequestTextOptions("clipboard", transfer.plainText, current);
        if (!chosen) return false;
        options = chosen;
      }
      const imported = ImportClipboardText(doc, origin, transfer.plainText, options);
      if (!imported) return false;
      const { clip, overflow } = imported;
      const marks = controller.viewData.GetMarkData(),
        previous = new ScMarkData(marks);
      let pasted = false;
      try {
        marks.SetMarkArea(new ScRange(origin));
        pasted = this.controller
          .GetViewShell()
          .PasteFromClip(
            InsertDeleteFlags.CONTENTS,
            clip,
            ScPasteFunc.NONE,
            options.bSkipEmptyCells,
            false,
            false,
            InsCellCmd.INS_NONE,
            InsertDeleteFlags.ATTRIB,
          );
        if (pasted) {
          ApplyImportedNumberFormats(doc, clip);
          this.controller.SyncSheetView();
          if (overflow) controller.shell.ErrorMessage(scPasteResourcesEnglish.STR_PASTE_ERROR);
        }
        return pasted;
      } finally {
        if (!pasted) marks.assign(previous);
        clip.Dispose();
      }
    } catch {
      if (!this.closed) controller.shell.ErrorMessage(scPasteResourcesEnglish.STR_PASTE_ERROR);
      return false;
    } finally {
      if (!this.closed && controller.viewData === viewBefore && this.owned === owned) {
        if (enter && viewBefore.IsPasteMode() && (readTransfer || current())) {
          this.CancelPasteMode();
          if (readTransfer) await this.ClearEnteredClipboard(readTransfer, owned, viewBefore);
        } else if (ownedBefore !== owned) {
          controller.SyncSheetView();
        }
      }
      this.reading = false;
    }
  }

  /** Resolves the source command state against the active native selection. @returns Whether the command is available. */
  CanTextToColumns(): boolean {
    return (
      this.canOpen() &&
      this.controller.mode === ScInputMode.SC_INPUT_NONE &&
      GetTextToColumnsRange(this.controller.viewData, new ScRange(), true)
    );
  }
  /** Routes the native single-column import and its overwrite warning through browser dialogs. @returns Whether cells changed. */
  async TextToColumns(): Promise<boolean> {
    if (!this.CanTextToColumns()) return false;
    const { controller } = this;
    const doc = controller.shell.GetDocument();
    const source = new ScRange();
    if (!GetTextToColumnsRange(controller.viewData, source, false)) return false;
    const revision = controller.GetCommandStateRevision();
    /** Protects the originating range as modal responses arrive. @returns Whether the target remains current. */
    const current =
      /** Checks that an asynchronous sheet command still refers to the active document and revision. @returns Whether it is safe to apply the command result. */ (): boolean =>
        doc === controller.shell.GetDocument() && revision === controller.GetCommandStateRevision();
    const importer = new ScImportExport(doc, source.aStart);
    const value = importer.ExportTextToColumns(source);
    const options = await this.RequestTextOptions("textToColumns", value, current);
    if (!options || !current()) return false;
    importer.SetExtOptions(options);
    importer.SetOverwriting(true);
    const stream = new SvStream(new TextEncoder().encode(value), options.eCharSet);
    const range = importer.DetermineImportRange(stream);
    if (!range) return false;
    const { aStart, aEnd } = range;
    if (
      aStart.Col() < aEnd.Col() &&
      !doc.IsBlockEmpty(aStart.Col() + 1, aStart.Row(), aEnd.Col(), aEnd.Row(), aStart.Tab()) &&
      (!(await this.ConfirmReplacement()) || !current())
    )
      return false;
    if (!ImportTextToColumns(controller.shell, importer, stream, range)) return false;
    controller.SyncSheetView();
    return true;
  }
  /** Opens the shared ASCII dialog with the source call mode's settings. @param call - Original invocation profile. @param text - Source text. @param current - Command target validation. @returns Options if accepted. */
  async RequestTextOptions(
    call: TextImportCall,
    text: string,
    current: () => boolean,
  ): Promise<ScAsciiOptions | undefined> {
    const response = await this.dialogs.Request({
      kind: "text",
      call,
      text,
      preferences: this.textPreferences[call],
      fixedSplits: this.fixedSplits,
    });
    if (
      response.kind !== "accepted" ||
      typeof response.result !== "object" ||
      !("fixedSplits" in response.result) ||
      !current()
    )
      return undefined;
    this.fixedSplits = response.result.fixedSplits;
    if (!response.result.accepted) return undefined;
    this.textPreferences[call] = response.result.preferences;
    return response.result.options;
  }

  /** Clears the paste payload only if the browser still reports that clipboard content. @param original - Payload used by Enter. @param owned - Original local clipboard identity. @param view - Original sheet view. @returns Completion. */
  private async ClearEnteredClipboard(
    original: Transfer,
    owned: OwnedTransfer | undefined,
    view: ScViewData,
  ): Promise<void> {
    try {
      const current = await ReadSystemTransfer();
      if (
        this.closed ||
        this.owned !== owned ||
        this.controller.viewData !== view ||
        view.IsPasteMode() ||
        current.token !== original.token ||
        current.plainText !== original.plainText
      )
        return;
      await globalThis.navigator.clipboard.writeText("");
      if (this.owned === owned) {
        owned?.clip.Dispose();
        this.owned = undefined;
      }
    } catch {
      // Browser clipboard permissions do not affect the view's finished paste mode.
    }
  }

  /** Uses the same source ScReplaceWarnBox input preference for paste and text overwrite. @returns Whether to proceed. */
  async ConfirmReplacement(): Promise<boolean> {
    return (
      !this.controller.scModule.GetInputOptions().GetReplaceCellsWarn() ||
      (await this.Confirm("replace"))
    );
  }

  /** Collects source choices and retains the original dialog options between requests. @param clip - Current owned clipboard, omitted for Fill Sheets. @returns Confirmed native options. */
  async RequestInsertContents(clip?: ScDocument): Promise<Required<OwnedPasteOptions> | undefined> {
    const fill = !clip;
    const shift = clip
      ? GetPasteSpecialShiftState(this.controller.viewData, clip)
      : { down: false, right: false };
    const move = this.special.move;
    const initial = {
      ...this.special,
      move:
        (move === InsCellCmd.INS_CELLSDOWN && !shift.down) ||
        (move === InsCellCmd.INS_CELLSRIGHT && !shift.right)
          ? InsCellCmd.INS_NONE
          : move,
    };
    const response = await this.dialogs.Request({ kind: "special", initial, shift, fill });
    if (
      response.kind !== "accepted" ||
      typeof response.result !== "object" ||
      !("selection" in response.result)
    )
      return undefined;
    const { accepted, selection } = response.result;
    // The source destructor retains the options even on Cancel. The checks are committed on OK.
    this.special = {
      all: false,
      flags: accepted ? selection.flags : this.special.flags,
      skipEmpty: selection.skipEmpty,
      transpose: selection.transpose,
      operation: accepted ? selection.operation : this.special.operation,
      asLink: selection.asLink,
      move: fill ? move : selection.move,
    };
    return accepted
      ? {
          flags: fill && selection.all ? InsertDeleteFlags.ALL : GetInsContentsCmdBits(selection),
          transpose: selection.transpose,
          operation: selection.operation,
          asLink: selection.asLink,
          skipEmpty: selection.skipEmpty,
          move: selection.move,
        }
      : undefined;
  }

  /** Routes the owned matrix clipboard through the original normal or special paste path. @param clip - Owned data. @param doc - Active workbook. @param current - Checks the initiating view after a modal. @param options - Explicit Paste Special options. @returns Whether pasted. */
  private async PasteOwnedTransfer(
    clip: ScDocument,
    doc: ScDocument,
    current: () => boolean,
    options?: OwnedPasteOptions,
  ): Promise<boolean> {
    if (options) {
      const values = CreateMatrixPasteSpecialClip(clip);
      try {
        return await PasteOwned(
          this.controller,
          this.confirmPaste,
          values ?? clip,
          doc,
          current,
          options,
        );
      } finally {
        values?.Dispose();
      }
    }
    const parameter = clip.GetClipParam();
    if (parameter.isMultiRange())
      return PasteOwned(this.controller, this.confirmPaste, clip, doc, current, {
        flags: calcCellClipboardFlags & ~InsertDeleteFlags.FORMULA,
      });
    if (!parameter.maOriginMatrixRanges.empty()) {
      const view = this.controller.GetViewShell();
      const plan = PrepareOriginMatrixPaste(view, clip);
      if (!plan || (plan.replaceContents && (!(await this.ConfirmReplacement()) || !current())))
        return false;
      const pasted = PasteOriginMatrices(view, this.controller.shell, clip, plan);
      if (pasted) this.controller.SyncSheetView();
      return pasted;
    }
    if (
      !parameter.maMatrixRanges.empty() &&
      parameter.maRanges.size() === 1 &&
      parameter.maRanges.front().equals(parameter.maOriginalRange)
    ) {
      const remainder = CreateNonMatrixPasteClip(clip, parameter.maOriginalRange);
      if (!remainder) return false;
      try {
        return await PasteOwned(this.controller, this.confirmPaste, remainder, doc, current, {
          skipEmpty: true,
        });
      } finally {
        remainder.Dispose();
      }
    }
    return PasteOwned(this.controller, this.confirmPaste, clip, doc, current);
  }

  /** Finishes the real grid selection and applies the brush only after a cell gesture. @param cancelled - Whether the pointer tracking was cancelled. @returns Nothing. */
  EndGridSelection(cancelled: boolean): void {
    if (this.controller.EndPointer() === "cell" && !cancelled)
      void ApplyFormatPaintbrush(this.controller, this.confirmPaste);
  }

  /** Presents the original browser confirmation for a clipboard operation. @param kind - Native warning. @returns Whether to proceed. */
  private readonly confirmPaste =
    /** Keeps replacement choices with the existing browser admission. @param kind - Native warning. @returns Whether to proceed. */
    (kind: PasteConfirmation) =>
      kind === "replace" ? this.ConfirmReplacement() : this.Confirm(kind);

  /** Collects a native confirmation and the application input preference. @param kind - Active warning. @returns Whether to proceed. */
  private async Confirm(kind: PasteConfirmation): Promise<boolean> {
    const response = await this.dialogs.Request({ kind });
    if (
      response.kind !== "accepted" ||
      typeof response.result !== "object" ||
      !("warnAgain" in response.result)
    )
      return false;
    if (kind === "replace" && !response.result.warnAgain)
      this.controller.scModule.ModifyInputOptions(this.controller.viewData.GetDocument(), [
        new SfxBoolItem(SID_SC_INPUT_REPLCELLSWARN, false),
      ]);
    return response.result.accepted;
  }
}
