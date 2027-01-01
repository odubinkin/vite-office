/** @fileoverview ScInputHandler input-mode subset from inputhdl.cxx/inputhdl.hxx. Local reference selection uses the actual borrowed browser draft/caret;complete EditEngine,protection,reference dialogs and VCL view synchronization remain unported. */
import { SvxAdjust } from "../../../../editeng/inc/svxenum";
import { u_charDirection } from "../../../../external/icu/source/common/ubidi_props";
import { UCharDirection } from "../../../../external/icu/source/common/unicode/uchar";
import { InitRangeFinder, RangeFinderOffset } from "./inputhdl.rangefinder";
import type { ScRangeFindList } from "./rfindlst";
import { ScPasteFlags } from "../inc/viewdata";
import { ScAddress, ScRange, ScRefFlags } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScTabViewShell } from "../inc/tabvwsh";
import { ESelection } from "../../../../editeng/inc/ESelection";
import { CalculateFormulaPreview } from "./inputhdl.preview";
import { SfxDialogController } from "../../../../sfx2/source/dialog/basedlgs";
import type { ScValidityAlert } from "./inputhdl.validation";
import { ScColumnAutoInput } from "./inputhdl.autoinput";
import { ScFormulaAutoInput, type ScInputTip } from "./inputhdl.formula";
import { ScInputEditEngine } from "./inputhdl.edit";
import { SvxFrameDirection } from "../../../../editeng/inc/frmdir";
import type { SvxFrameDirectionItem } from "../../../../editeng/source/items/frmitems.direction";
import { ATTR_WRITINGDIR } from "../../../inc/scitems";
import { CellType, ScInputMode } from "../../../inc/global";
/** Borrowed browser edit binding for the active single-line view;this is not a replacement EditEngine or EditView. */
export interface ScInputReferenceInput {
  GetText(): string;
  GetSelection(): ESelection;
  SetSelection(selection: ESelection): void;
  InsertText(text: string, select: boolean): void;
}
/** Draft change kinds that affect the original AutoInput handling. */
export type ScInputTyping = boolean | "backspace";

/** Checks the first character as in inputhdl.cxx CharIsRTL. @param code - Initial character. @returns Whether the character establishes RTL input. */
function CharIsRTL(code: number): boolean {
  switch (u_charDirection(code)) {
    case UCharDirection.U_RIGHT_TO_LEFT:
    case UCharDirection.U_RIGHT_TO_LEFT_ARABIC:
    case UCharDirection.U_RIGHT_TO_LEFT_EMBEDDING:
    case UCharDirection.U_RIGHT_TO_LEFT_OVERRIDE:
      return true;
    default:
      return false;
  }
}

/** Native mode owner used by the active scalar input binding. */
export class ScInputHandler {
  private columnAutoInput: ScColumnAutoInput | undefined;
  private formulaAutoInput: ScFormulaAutoInput | undefined;
  readonly validityAlerts = new SfxDialogController<ScValidityAlert, boolean>();
  private editGeneration = 0;
  private editEngine: ScInputEditEngine | null = null;
  /** Loads the cell's existing rich attributes on the first input view activation. @param doc - Workbook. @param position - Editing cell. @param text - Browser input. @returns Nothing. */
  LoadEditText(doc: ScDocument, position: ScAddress, text: string): void {
    const source = doc.GetRefCellValue(position).getEditText();
    if (source) this.editEngine = new ScInputEditEngine(doc, position, text, source);
  }
  /** Borrows or lazily creates the actual edit engine for a character formatting command. @param doc - Workbook. @param position - Original cell. @param text - Current draft. @returns Native rich edit binding. */
  EnsureEditEngine(doc: ScDocument, position: ScAddress, text: string): ScInputEditEngine {
    return (this.editEngine ??= new ScInputEditEngine(doc, position, text, null));
  }
  /** Returns the active rich text edit binding. @returns Current edit engine, if needed. */
  GetEditEngine(): ScInputEditEngine | null {
    return this.editEngine;
  }
  /** Drops the previous native rich draft before starting replacement text or leaving input. @returns Nothing. */
  ClearEditEngine(): void {
    this.editEngine?.Dispose();
    this.editEngine = null;
  }
  private rangeFinder: ScRangeFindList | undefined;
  private rangeFinderTitle = "";
  private showRangeFinder = true;
  private rangeFinderDraft = "";
  private updatingRange = false;
  private pReferenceInput: ScInputReferenceInput | null = null;
  private pActiveViewSh: ScTabViewShell | null = null;
  private aCursorPos = new ScAddress();
  private bSelIsRef = false;
  private aManualTip = "";
  private nAutoPar = 0;
  /** Shows the selected or complete native formula edit as quick help. @param doc - Active workbook. @param position - Editing position. @param draft - Current edit. @param selection - UTF-16 endpoints. @returns Nothing. */
  FormulaPreview(
    doc: ScDocument,
    position: ScAddress,
    draft: string,
    selection: readonly [number, number],
  ): void {
    const selected = draft.slice(Math.min(...selection), Math.max(...selection));
    this.aManualTip = CalculateFormulaPreview(doc, position, selected || draft);
    if (this.aManualTip) this.formulaAutoInput?.ClearTips();
  }
  /** Returns native quick help for the active editor. @returns Current manual, formula name and argument tips. */
  GetInputTips(): readonly ScInputTip[] {
    if (this.aManualTip) return [{ text: this.aManualTip, below: false }];
    return this.formulaAutoInput?.GetTips(this.eMode === ScInputMode.SC_INPUT_TOP) ?? [];
  }
  /** Dismisses active quick help before the edit's Escape action. @returns Whether a tip was dismissed. */
  HideInputTip(): boolean {
    if (this.aManualTip) {
      this.aManualTip = "";
      return true;
    }
    return this.formulaAutoInput?.HideTip(this.eMode === ScInputMode.SC_INPUT_TOP) ?? false;
  }
  /** Applies native formula suggestion and closing parenthesis handling. @param key - Editing key. @returns Whether it was consumed. */
  FormulaTipKey(key: string): boolean {
    const input = this.pReferenceInput;
    if (!input) return false;
    if (key === "(") this.nAutoPar = 0;
    if (key === ")") return this.SkipClosingPar(input);
    if (key !== "Enter" || this.aManualTip) return false;
    const inserted = this.formulaAutoInput?.PasteFunctionData(input);
    if (inserted === undefined) return false;
    if (inserted) this.nAutoPar++;
    this.SetModified();
    return true;
  }

  /** Inserts a selected native function and selects its first argument placeholder. @param name - Function spelling including equals for empty input. @param args - Native argument placeholders. @returns Whether the editor accepted the insertion. */
  InsertFunction(name: string, args: readonly string[]): boolean {
    const input = this.pReferenceInput;
    if (!input) return false;
    input.InsertText(name + "()", false);
    const first = args[0];
    if (first !== undefined) {
      const start = input.GetSelection().end.nIndex - 1;
      input.SetSelection(new ESelection(0, start, 0, start));
      input.InsertText(args.join("; "), true);
      input.SetSelection(new ESelection(0, start, 0, start + first.length));
      this.nAutoPar++;
    }
    this.SetModified();
    this.UpdateInputState(input.GetText());
    return true;
  }

  /** Advances past a close parenthesis inserted by a native command or AutoInput. @param input - Active editor. @returns Whether the key was consumed. */
  private SkipClosingPar(input: ScInputReferenceInput): boolean {
    const selection = input.GetSelection();
    const caret = selection.end.nIndex;
    if (!this.nAutoPar || selection.start.nIndex !== caret || input.GetText()[caret] !== ")")
      return false;
    input.SetSelection(new ESelection(0, caret + 1, 0, caret + 1));
    this.nAutoPar--;
    this.formulaAutoInput?.Refresh(input, false);
    return true;
  }
  /** Borrows the actual active browser edit view and native edit-origin position. @param input - Browser binding or absent view. @param cursor - Original editing cell. @param view - Actual active native view shell or absent view. @returns Nothing. */
  BindReferenceInput(
    input: ScInputReferenceInput | null,
    cursor: ScAddress,
    view: ScTabViewShell | null,
  ): void {
    this.pActiveViewSh = view;
    this.pReferenceInput = input;
    this.aCursorPos.assign(cursor);
  }
  /** Borrows the input handler's original visible formula-reference list. @returns Current RangeFinder marks. */
  GetRangeFindList(): ScRangeFindList | undefined {
    return this.rangeFinder;
  }

  /** Stores the current workbook and source display preference for a new draft. @param title - Document shell title. @param show - Original RangeFinder flag. @returns Nothing. */
  SetRangeFinderContext(title: string, show: boolean): void {
    this.rangeFinderTitle = title;
    this.showRangeFinder = show;
  }

  /** Replaces one original formula reference and shifts the following entries in its paragraph. @param index - Original reference index. @param range - Tracked range. @returns Whether the actual draft was changed. */
  UpdateRange(index: number, range: ScRange): boolean {
    const list = this.rangeFinder;
    const input = this.pReferenceInput;
    const entry = list?.GetEntries()[index];
    const document = this.pActiveViewSh?.GetViewData().GetDocument();
    if (!entry || !list || !input || !document) return false;
    const next = new ScRange(range);
    next.PutInOrder();
    const details = new ScAddress.Details(
      document.GetAddressConvention(),
      this.aCursorPos.Row(),
      this.aCursorPos.Col(),
    );
    const formatted = next.Format(document, entry.nFlags, details);
    try {
      const text = String.fromCharCode(...formatted.getStr().subarray(0, formatted.getLength()));
      const draft = input.GetText();
      const start = RangeFinderOffset(draft, entry.maSel.start);
      const end = RangeFinderOffset(draft, entry.maSel.end);
      const difference = text.length - (end - start);
      const color = list.FindColor(range, index);
      this.updatingRange = true;
      try {
        input.SetSelection(new ESelection(0, start, 0, end));
        input.InsertText(text, false);
        const modified = input.GetText();
        input.SetSelection(new ESelection(0, modified.length));
        entry.maSel.end.nIndex += difference;
        this.SetModified();
        this.UpdateInputState(modified);
      } finally {
        this.updatingRange = false;
      }
      entry.aRef.assign(range);
      entry.nColor = color;
      if (difference) {
        for (const following of list.GetEntries().slice(index + 1)) {
          if (following.maSel.start.nPara !== entry.maSel.start.nPara) break;
          following.maSel.start.nIndex += difference;
          following.maSel.end.nIndex += difference;
        }
      }
      return true;
    } finally {
      formatted.dispose();
    }
  }

  /** Captures the column entries for a new native edit. @param doc - Edited workbook. @param position - Edited cell. @returns Nothing. */
  GetColData(doc: ScDocument, position: ScAddress): void {
    const autoInput = (this.columnAutoInput = new ScColumnAutoInput());
    autoInput.GetColData(doc, position);
  }

  /** Updates the original formula or scalar AutoInput data after a draft change. @param typed - Native edit key classification. @param recent - Recent function opcodes when AutoInput is enabled. @returns Nothing. */
  UseAutoInput(typed: ScInputTyping, recent?: readonly number[]): void {
    const input = this.pReferenceInput;
    if (!input || !recent) return;
    if (this.IsFormulaMode()) {
      this.columnAutoInput?.ResetTravel();
      const doc = this.pActiveViewSh?.GetViewData().GetDocument();
      if (doc) {
        this.formulaAutoInput ??= new ScFormulaAutoInput(doc, recent);
        this.formulaAutoInput.Refresh(input, !!typed);
      }
      return;
    }
    this.formulaAutoInput = undefined;
    if (typed === true) this.columnAutoInput?.UseColData(input);
    else this.columnAutoInput?.ResetTravel();
  }

  /** Applies ScInputHandler::KeyInput right-arrow completion to the shared edit view. @returns Whether the suggestion consumed the key. */
  AcceptPartialPrefix(): boolean {
    return (
      !!this.pReferenceInput &&
      (this.columnAutoInput?.AcceptPartialPrefix(this.pReferenceInput) ?? false)
    );
  }

  /** Routes original Ctrl+Tab candidate traversal to the actual edit selection. @param backward - Shift selects reverse travel. @returns Whether consumed. */
  NextAutoEntry(backward: boolean): boolean {
    if (this.IsFormulaMode()) return this.formulaAutoInput?.NextFormulaEntry(backward) ?? false;
    return (
      !!this.pReferenceInput &&
      (this.columnAutoInput?.NextAutoEntry(this.pReferenceInput, backward) ?? false)
    );
  }

  /** Resolves the accepted scalar spelling against the original candidate set. @param value - Current draft. @returns Resolved draft. */
  GetExactMatch(value: string): string {
    if (this.IsFormulaMode() || this.editEngine) return value;
    return this.columnAutoInput?.GetExactMatch(value) ?? value;
  }

  /** Inserts accepted quick help into the edit, preserving the initial equals for a partial selection. @returns Whether manual quick help consumed Enter. */
  PasteManualTip(): boolean {
    const input = this.pReferenceInput;
    let value = this.aManualTip;
    if (!input || !value) return false;
    this.aManualTip = "";
    if (value.endsWith("...")) return true;
    const selection = input.GetSelection();
    selection.Adjust();
    const length = input.GetText().length;
    if (selection.start.nIndex === selection.end.nIndex) {
      selection.start.nIndex = 0;
      selection.end.nIndex = length;
    }
    if (selection.start.nIndex === 0) {
      if (selection.end.nIndex === length) value = value.replace(/^"|"$/g, "");
      else if (selection.end.nIndex > 0) selection.start.nIndex = 1;
    }
    input.SetSelection(selection);
    input.InsertText(value, true);
    this.SetModified();
    this.UpdateInputState(input.GetText());
    return true;
  }
  /** Original selection collapse preserves the end endpoint. @returns Nothing. */
  RemoveSelection(): void {
    const input = this.pReferenceInput;
    if (!input) return;
    const selection = input.GetSelection();
    selection.CollapseToEnd();
    input.SetSelection(selection);
  }
  /** Browser projection of original KeyInput/Command removal of a pointer-selected reference before text editing. @returns Nothing. */
  PrepareReferenceInput(): void {
    if (this.bSelIsRef) {
      this.RemoveSelection();
      this.bSelIsRef = false;
    }
  }
  /** Original selected-reference state projection used for painting and DOM selection synchronization. @returns Selected reference. */
  IsReferenceSelection(): boolean {
    return this.bSelIsRef;
  }
  /** Browser caret changes end the native pointer-selection state. @returns Nothing. */
  ReferenceSelectionChanged(): void {
    this.bSelIsRef = false;
    this.nAutoPar = 0;
    if (this.pReferenceInput) this.formulaAutoInput?.Refresh(this.pReferenceInput, false);
  }
  /** Original AddRefEntry retains native separator and whole-text trailing-space rules. @returns Nothing. */
  AddRefEntry(): void {
    const input = this.pReferenceInput;
    if (!input) return;
    this.RemoveSelection();
    const value = input.GetText();
    let index = value.length - 1;
    while (index >= 0 && value[index] === " ") --index;
    const last = value[index];
    if (last !== "(" && last !== ";" && last !== "=") input.InsertText(";", false);
    this.SetModified();
    this.UpdateInputState(input.GetText());
  }
  /** Original same-document SetReference replaces the active adjusted selection and never overwrites equals. @param reference - Actual pointer range. @param doc - Document whose reference is inserted. @returns Nothing. */
  SetReference(reference: ScRange, doc: ScDocument): void {
    const input = this.pReferenceInput;
    if (!input) return;
    const selection = input.GetSelection();
    selection.Adjust();
    if (selection.start.nIndex === 0) return;
    if (!this.pActiveViewSh || doc !== this.pActiveViewSh.GetViewData().GetDocument())
      throw new Error("External or inactive document reference input is not implemented");
    if (
      reference.aStart.Tab() !== this.aCursorPos.Tab() ||
      reference.aStart.Tab() !== reference.aEnd.Tab()
    )
      throw new Error("Sheet-qualified formula reference input is not implemented");
    input.SetSelection(selection);
    const details = new ScAddress.Details(doc.GetAddressConvention(), this.aCursorPos);
    const value = reference.Format(doc, ScRefFlags.VALID, details);
    try {
      input.InsertText(String.fromCharCode(...value.getStr().subarray(0, value.getLength())), true);
    } finally {
      value.dispose();
    }
    this.SetModified();
    this.UpdateInputState(input.GetText());
    this.bSelIsRef = true;
  }
  /** Initializes standard alignment once, before draft edits can change text direction. @param typed - First character for direct replacement input. @returns Nothing. */
  UpdateAdjust(typed = ""): void {
    const view = this.pActiveViewSh?.GetViewData();
    if (!view) return;
    if (typed) {
      const code = typed.charCodeAt(0);
      if (code >= 48 && code <= 57) view.SetEditAdjust(SvxAdjust.Right, true);
      else view.SetEditAdjust(CharIsRTL(code) ? SvxAdjust.ParaStart : SvxAdjust.Left);
      return;
    }
    const doc = view.GetDocument();
    if (doc.GetCellType(this.aCursorPos) === CellType.CELLTYPE_VALUE) {
      view.SetEditAdjust(SvxAdjust.Right, true);
      return;
    }
    const direction = doc.GetPattern(this.aCursorPos)?.GetItem(ATTR_WRITINGDIR) as
      SvxFrameDirectionItem | undefined;
    if (direction?.GetValue() === SvxFrameDirection.Horizontal_RL_TB) {
      view.SetEditAdjust(SvxAdjust.Right);
      return;
    }
    const text = doc.GetString(this.aCursorPos);
    try {
      if (text.isEmpty()) view.SetEditAdjust(SvxAdjust.ParaStart);
      else
        view.SetEditAdjust(
          CharIsRTL(text.iterateCodePoints([0])) ? SvxAdjust.Right : SvxAdjust.Left,
        );
    } finally {
      text.dispose();
    }
  }

  private eMode = ScInputMode.SC_INPUT_NONE;
  private bModified = false;
  private bFormulaMode = false;
  private mbEditingExistingContent = false;
  /** Original formula-mode predicate over the represented native state. @returns Whether formula input is active. */
  IsFormulaMode(): boolean {
    return this.bFormulaMode;
  }
  /** Original StartsLikeFormula:existing content admits equals,new typing also admits plus/minus. @param rStr - UTF16 input view. @returns Whether formula-like. */
  private StartsLikeFormula(rStr: string): boolean {
    return (
      rStr.length > 0 &&
      (rStr[0] === "=" || (!this.mbEditingExistingContent && (rStr[0] === "+" || rStr[0] === "-")))
    );
  }
  /** Explicit browser projection of native StartTable context and UpdateFormulaMode text;EditEngine/protection/highlight/reference services remain unported. @param text - Actual shared draft. @param existingContent - New input context,omitted on subsequent changes. @returns Nothing. */
  UpdateInputState(text: string, existingContent?: boolean): void {
    if (existingContent !== undefined) this.mbEditingExistingContent = existingContent;
    this.aManualTip = "";
    this.bFormulaMode = this.StartsLikeFormula(text);
    if (!this.updatingRange) {
      if (existingContent && this.bFormulaMode && this.showRangeFinder) {
        const document = this.pActiveViewSh?.GetViewData().GetDocument();
        this.rangeFinder =
          document && InitRangeFinder(text, document, this.aCursorPos, this.rangeFinderTitle);
      } else if (text !== this.rangeFinderDraft || !this.bFormulaMode) this.rangeFinder = undefined;
    }
    this.rangeFinderDraft = text;
    if (this.bFormulaMode && this.pReferenceInput)
      this.formulaAutoInput?.Refresh(this.pReferenceInput, false);
    else this.formulaAutoInput = undefined;
    this.bSelIsRef = false;
  }
  /** Reads the lifetime of the current draft for asynchronous native continuations. @returns Draft generation. */
  GetEditGeneration(): number {
    return this.editGeneration;
  }
  /** Explicit browser lifecycle projection of native accepted/cancelled/replaced input state resets. @returns Nothing. */
  ResetInputState(): void {
    this.editGeneration++;
    this.pActiveViewSh?.GetViewData().SetEditAdjust(undefined);
    this.rangeFinder = undefined;
    this.rangeFinderDraft = "";
    this.nAutoPar = 0;
    this.columnAutoInput = undefined;
    this.formulaAutoInput = undefined;
    this.ClearEditEngine();
    const alert = this.validityAlerts.GetSnapshot();
    if (alert) this.validityAlerts.Cancel(alert.id);
    this.aManualTip = "";
    this.ResetModified();
    this.bSelIsRef = false;
    this.bFormulaMode = false;
    this.mbEditingExistingContent = false;
  }
  /** Original inputhdl.hxx SetModified marks actual input changes,independent of final value equality. @returns Nothing. */
  SetModified(): void {
    this.bModified = true;
  }
  /** Browser read boundary for the native EnterHandler2 bOldMod guard;not an upstream public method. @returns Whether input changed. */
  IsModified(): boolean {
    return this.bModified;
  }
  /** Browser lifecycle boundary for native EnterHandler2,CancelHandler and input-state replacement resets;not a complete native handler. @returns Nothing. */
  ResetModified(): void {
    this.bModified = false;
  }
  /** Reads the current native mode. @returns Input mode. */
  GetMode(): ScInputMode {
    return this.eMode;
  }
  /** Changes the mode;native EditEngine/view side effects are outside this bounded mode subset. @param eNewMode - Native input mode. @returns Nothing. */
  SetMode(eNewMode: ScInputMode): void {
    if (eNewMode !== ScInputMode.SC_INPUT_NONE)
      this.pActiveViewSh?.GetViewData().SetPasteMode(ScPasteFlags.NONE);
    this.eMode = eNewMode;
  }
  /** Toggles TABLE to TYPE and all other modes to TABLE,as inputhdl.cxx. @returns Nothing. */
  StartOrToggleEditMode(): void {
    this.SetMode(
      this.eMode === ScInputMode.SC_INPUT_TABLE
        ? ScInputMode.SC_INPUT_TYPE
        : ScInputMode.SC_INPUT_TABLE,
    );
  }
  /** Reports any pending input. @returns Whether input is active. */
  IsInputMode(): boolean {
    return this.eMode !== ScInputMode.SC_INPUT_NONE;
  }
  /** Reports modes that own caret navigation. @returns Whether editing in place or in input line. */
  IsEditMode(): boolean {
    return this.eMode !== ScInputMode.SC_INPUT_NONE && this.eMode !== ScInputMode.SC_INPUT_TYPE;
  }
  /** Reports formula-line editing. @returns Whether top mode. */
  IsTopMode(): boolean {
    return this.eMode === ScInputMode.SC_INPUT_TOP;
  }
}
