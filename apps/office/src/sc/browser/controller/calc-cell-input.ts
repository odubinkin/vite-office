/** @fileoverview Browser input activation and commit through the native Calc view function. */
import { DoRefConversion } from "../../source/ui/view/viewfun4.ref-conversion";
import type { ScInputTyping } from "../../source/ui/app/inputhdl";
import type { TransliterationFlags } from "../../../i18nutil/inc/transliteration";
import { ScEditableTester } from "../../source/ui/docshell/editable";
import { ScValidErrorStyle } from "../../source/core/data/validat";
import type { ScAddress } from "../../inc/address";
import type { CalcViewController } from "./calc-view-controller";
import { ScEnterMode, ScInputMode } from "../../inc/global";
import { ScMatrixMode } from "../../inc/formulacell";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import type { SvxEscapement } from "../../../editeng/inc/svxenum";
import {
  ExecuteAttr,
  ExecuteTransliteration,
  ExecuteToggleRelative,
  ExecuteUnicodeNotationToggle,
  GetAttrState,
  type ScEditSelection,
} from "../../source/ui/view/editsh";
import { cellInputText } from "../editor/cell-input";
import { BindReferenceInput } from "./calc-reference-input";
import { AdjustBlockHeight } from "../../source/ui/view/viewfun2";
import { CheckInputValidation } from "../../source/ui/app/inputhdl.validation";

/** Completes one draft after the native validation decision. @param controller - Active view controller. @param pos - Original input cell. @param value - Edited text. @param accepted - Whether the value reaches Calc. @param mode - Native input mode. @returns Whether editing finished. */
function EnterHandler2(
  controller: CalcViewController,
  pos: ScAddress,
  value: string,
  accepted: boolean,
  mode = ScEnterMode.NORMAL,
): boolean {
  if (
    accepted &&
    (controller.inputHandler.IsModified() || ConvertsFormulaToMatrix(controller, pos, mode))
  ) {
    const view = controller.GetViewShell();
    const doc = controller.shell.GetDocument();
    const data = controller.inputHandler.GetEditEngine()?.CreateInputData(doc);
    const source =
      mode === ScEnterMode.MATRIX && value.startsWith("{=") && value.endsWith("}")
        ? value.slice(1, -1)
        : value;
    const input = unicode(source);
    try {
      const entered = controller.shell.RunDocumentEditGroup(
        /** Accepts the input before applying the source cursor-attribute operation and its separate undo. @returns Whether input reached the document. */ () => {
          const written =
            mode === ScEnterMode.MATRIX
              ? view.EnterMatrix(input, doc.GetGrammar())
              : mode === ScEnterMode.BLOCK
                ? view.EnterBlock(input, data?.rich ?? null)
                : view.EnterData(pos.Col(), pos.Row(), pos.Tab(), input, data?.rich);
          if (!written) return false;
          if (data?.pattern) {
            view.ApplySelectionPattern(data.pattern, true);
            const marks = controller.viewData.GetMarkData();
            const spans = marks.GetMarkedRowSpans();
            if (spans.length)
              for (const span of spans) AdjustBlockHeight(doc, marks, span.mnStart, span.mnEnd);
            else AdjustBlockHeight(doc, marks, pos.Row(), pos.Row());
          }
          return true;
        },
      );
      if (!entered) return false;
    } finally {
      input.dispose();
      data?.rich?.dispose();
      data?.pattern?.Dispose();
    }
  }
  controller.Cancel();
  return true;
}

/** Recognizes the source unmodified ordinary-to-array conversion. @param controller - Active Calc view. @param pos - Edited cell. @param mode - Requested input mode. @returns Whether to treat the draft as a modification. */
function ConvertsFormulaToMatrix(
  controller: CalcViewController,
  pos: ScAddress,
  mode: ScEnterMode,
): boolean {
  return (
    mode === ScEnterMode.MATRIX &&
    controller.shell.GetDocument().GetFormulaCell(pos)?.GetMatrixFlag() === ScMatrixMode.NONE
  );
}

/** Validates and commits the shared grid or input-line draft. @param this - Actual controller. @param completed - Cursor action after the draft is applied or dismissed. @param mode - Native input mode. @returns Whether immediate input was accepted. */
export function Commit(
  this: CalcViewController,
  completed?: () => void,
  mode = ScEnterMode.NORMAL,
): boolean {
  if (this.mode === ScInputMode.SC_INPUT_NONE) {
    completed?.();
    return true;
  }
  this.shell.EnsureOpen();
  const alerts = this.inputHandler.validityAlerts;
  if (alerts.GetSnapshot()) return false;
  const draft = this.inputText;
  const value = this.scModule.GetAppOptions().GetAutoComplete()
    ? this.inputHandler.GetExactMatch(draft)
    : draft;
  const pos = this.Position();
  const doc = this.shell.GetDocument();
  const generation = this.inputHandler.GetEditGeneration();
  const multilineCompletion = draft !== value && /[\r\n]/u.test(value);

  const finish =
    /** Completes only the original input session and then resumes keyboard movement. @param accepted - Validation outcome. @returns Whether entry was committed. */ (
      accepted: boolean,
    ): boolean => {
      try {
        if (accepted && multilineCompletion)
          this.inputHandler.EnsureEditEngine(doc, pos, draft).ReplaceText(draft, value);
        if (!EnterHandler2(this, pos, value, accepted, mode)) return false;
        completed?.();
        return accepted;
      } catch (error) {
        this.error = (error as Error).message;
        this["Changed"]();
        return false;
      }
    };

  try {
    if (!this.inputHandler.IsModified() && !ConvertsFormulaToMatrix(this, pos, mode))
      return finish(true);
    const input = unicode(value);
    try {
      const outcome = CheckInputValidation(doc, pos, input);
      if (typeof outcome === "boolean") return finish(outcome);
      this.EndPointer();
      void alerts.Request(outcome).then(
        /** Resumes EnterHandler2 only while the requesting draft is still active. @param response - Dialog outcome. @returns Nothing. */ (
          response,
        ) => {
          if (
            this.inputHandler.GetEditGeneration() !== generation ||
            this.mode === ScInputMode.SC_INPUT_NONE ||
            this.shell.GetDocument() !== doc ||
            !this.Position().equals(pos) ||
            this.inputText !== draft
          )
            return;
          finish(response.kind === "accepted" && response.result);
        },
      );
      return false;
    } finally {
      input.dispose();
    }
  } catch (error) {
    this.error = (error as Error).message;
    this["Changed"]();
    return false;
  }
}

/** Executes native SID_ENTER_STRING, which writes directly when its DontCommit argument is false. @param this - Active controller. @param value - Slot text. @param dontCommit - Retain the edit draft. @returns Whether the request succeeded. */
export function EnterString(this: CalcViewController, value: string, dontCommit = false): boolean {
  if (
    this.inputHandler.validityAlerts.GetSnapshot() ||
    !this.StartInput(ScInputMode.SC_INPUT_TABLE, value)
  )
    return false;
  if (dontCommit) return true;
  try {
    return EnterHandler2(this, this.Position(), value, true);
  } catch (error) {
    this.error = (error as Error).message;
    this["Changed"]();
    return false;
  }
}

/** Presents native Detective overflow using the current worksheet message controller. @param this - Active controller. @returns Nothing. */
export function ReportDetectiveOverflow(this: CalcViewController): void {
  const dialogs = this.inputHandler.validityAlerts;
  if (dialogs.GetSnapshot()) return;
  void dialogs.Request({
    style: ScValidErrorStyle.Info,
    title: "Calc",
    message:
      "The maximum number of invalid cells has been exceeded.\nNot all invalid cells have been marked.",
  });
}

/** Starts actual transient input,optionally replacing the cell text for direct typing. @param this - Controller. @param mode - Inline or formula-line editing. @param replacement - Optional initial direct input. @param typed - Whether a regular text key began input. @returns Whether the input was accepted. */
export function StartInput(
  this: CalcViewController,
  mode: Exclude<ScInputMode, ScInputMode.SC_INPUT_NONE>,
  replacement?: string,
  typed = false,
): boolean {
  this.shell.EnsureOpen();
  if (!this.GetViewShell().CheckCellInput(this.viewData.GetCurX(), this.viewData.GetCurY()))
    return false;
  const original = this.Input(),
    starting = !this.inputHandler.IsInputMode();
  this.inputText = replacement ?? original;
  if (starting || replacement !== undefined)
    this.inputSelection = [this.inputText.length, this.inputText.length];
  if (starting) BindReferenceInput.call(this);
  if (replacement !== undefined) {
    this.inputHandler.ClearEditEngine();
    if (/[\r\n]/u.test(replacement))
      this.inputHandler.EnsureEditEngine(this.shell.GetDocument(), this.Position(), replacement);
  } else if (starting)
    this.inputHandler.LoadEditText(this.shell.GetDocument(), this.Position(), original);
  this.inputHandler.SetMode(
    mode === ScInputMode.SC_INPUT_TOP && !this.inputWindow.IsVisible()
      ? ScInputMode.SC_INPUT_TABLE
      : mode,
  );
  if (starting || replacement !== undefined)
    this.inputHandler.UpdateInputState(
      this.inputText,
      starting ? mode !== ScInputMode.SC_INPUT_TYPE && original.length > 0 : undefined,
    );
  if (replacement !== undefined) {
    this.inputHandler.SetModified();
  }
  if (starting || replacement !== undefined) UpdateAutoInput.call(this, typed);
  this.error = "";
  this["Changed"]();
  return true;
}

/** Updates the shared editor draft. @param this - Controller. @param value - Draft. @param selection - Browser UTF-16 selection after edit. @param typed - Whether text was typed. @returns Nothing. */
export function ChangeInput(
  this: CalcViewController,
  value: string,
  selection: readonly [number, number] = [value.length, value.length],
  typed: ScInputTyping = false,
): void {
  if (this.mode === ScInputMode.SC_INPUT_NONE) return;
  const engine = /[\r\n]/u.test(value)
    ? this.inputHandler.EnsureEditEngine(this.shell.GetDocument(), this.Position(), this.inputText)
    : this.inputHandler.GetEditEngine();
  const corrected = engine?.ReplaceText(this.inputText, value, selection[1]);
  if (corrected) SetEditedInput.call(this, corrected[0], [corrected[1], corrected[1]], typed);
  else SetEditedInput.call(this, value, selection, typed);
}

/** Publishes a draft already updated by the native engine. @param this - Controller. @param value - Expanded text. @param selection - Browser UTF-16 selection. @param typed - Whether text was typed. @returns Nothing. */
export function SetEditedInput(
  this: CalcViewController,
  value: string,
  selection: readonly [number, number],
  typed: ScInputTyping = false,
): void {
  this.inputText = value;
  this.inputSelection = selection;
  this.inputHandler.SetModified();
  this.inputHandler.UpdateInputState(value);
  UpdateAutoInput.call(this, typed);
  this.error = "";
  this["Changed"]();
}

/** Passes active AutoInput configuration to the native editor. @param this - Controller. @param typed - Actual input event. @returns Nothing. */
function UpdateAutoInput(this: CalcViewController, typed: ScInputTyping): void {
  const options = this.scModule.GetAppOptions();
  this.inputHandler.UseAutoInput(
    typed,
    options.GetAutoComplete() ? options.GetLRUFuncList() : undefined,
  );
}

/** Queries native edit shell state. @param this - Controller. @param mode - Writing position. @returns Checked state or disabled. */
export function GetEscapementState(
  this: CalcViewController,
  mode: SvxEscapement,
): boolean | undefined {
  return GetAttrState(this.inputHandler, this.inputSelection, mode);
}

/** Dispatches native edit shell state without ending input. @param this - Controller. @param mode - Writing position. @returns Success. */
export function SetEscapement(this: CalcViewController, mode: SvxEscapement): boolean {
  if (
    !ExecuteAttr(
      this.inputHandler,
      this.shell.GetDocument(),
      this.Position(),
      this.inputText,
      this.inputSelection,
      mode,
    )
  )
    return false;
  this["Changed"]();
  return true;
}

/** Reads the actual active cell EditView contract for formatting. @param this - Controller. @returns The live edit selection or null in worksheet mode. */
export function GetEditSelection(this: CalcViewController): ScEditSelection | null {
  if (!this.inputHandler.IsInputMode()) return null;
  return {
    input: this.inputHandler,
    doc: this.shell.GetDocument(),
    position: this.Position(),
    draft: this.inputText,
    selection: this.inputSelection,
  };
}

/** Dispatches Unicode notation conversion against either active edit surface. @param this - Controller. @returns Whether text was replaced. */
export function ToggleUnicodeNotation(this: CalcViewController): boolean {
  const view = this.GetEditSelection();
  if (!view) return false;
  const result = ExecuteUnicodeNotationToggle(view);
  if (!result) return false;
  SetEditedInput.call(this, ...result);
  return true;
}

/** Reads native CellShell and EditShell admission. @param this - Controller. @param inEdit - Whether the edit shell shadows worksheet state. @returns Whether dispatch is enabled. */
export function CanTransliterateText(this: CalcViewController, inEdit: boolean): boolean {
  if (this.inputHandler.validityAlerts.GetSnapshot()) return false;
  if (inEdit && this.inputHandler.IsInputMode()) return true;
  return ScEditableTester.CreateAndTestSelection(
    this.shell.GetDocument(),
    this.GetViewShell().TransliterationMark(),
  ).IsEditable();
}

/** Runs the worksheet command and refreshes the input line unless the edit handler owns a changed draft. @param this - Controller. @param mode - Source mode. @returns Whether applied. */
export function TransliterateWorksheet(
  this: CalcViewController,
  mode: TransliterationFlags,
): boolean {
  if (this.inputHandler.validityAlerts.GetSnapshot()) return false;
  const refreshEdit =
    this.inputHandler.IsInputMode() &&
    !this.inputHandler.IsModified() &&
    !this.inputHandler.IsFormulaMode();
  const doc = this.shell.GetDocument();
  const position = this.Position();
  const previous = refreshEdit ? doc.GetRefCellValue(position).getEditText()?.Clone() : undefined;
  try {
    if (!this.GetViewShell().TransliterateText(mode)) return false;
    if (refreshEdit) {
      const current = doc.GetRefCellValue(position).getEditText();
      if (
        this.Input() !== cellInputText(doc, position) ||
        (previous ? !current || !previous.Equals(current) : !!current)
      )
        this.Cancel();
    }
    this.SyncSheetView();
    return true;
  } finally {
    previous?.dispose();
  }
}

/** Routes original text slots to EditShell while editing and CellShell otherwise. @param this - Controller. @param mode - Source mode. @returns Whether dispatched. */
export function TransliterateText(this: CalcViewController, mode: TransliterationFlags): boolean {
  if (this.inputHandler.validityAlerts.GetSnapshot()) return false;
  const edit = this.GetEditSelection();
  if (!edit) return TransliterateWorksheet.call(this, mode);
  const result = ExecuteTransliteration(edit, mode);
  if (result.modified) SetEditedInput.call(this, result.draft, result.selection);
  else this.SetInputSelection(...result.selection);
  return true;
}

/** Applies the source action to the active cell editor or worksheet selection. @param this - Active controller. @returns Whether the command was admitted. */
export function ToggleRelative(this: CalcViewController): boolean {
  if (this.inputHandler.validityAlerts.GetSnapshot()) return false;
  const edit = this.GetEditSelection();
  if (edit) {
    const result = ExecuteToggleRelative(edit);
    if (result) this.ChangeInput(...result);
    return !!result;
  }
  if (!DoRefConversion(this.viewData, this.shell)) return false;
  this.SyncSheetView();
  return true;
}
