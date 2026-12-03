/** @fileoverview ScFormulaDlg document binding and shared formula editing state. */
import {
  GetFunctionCalls,
  type FormulaCall,
  type FormulaSpan,
} from "../../../../formula/source/ui/dlg/FormulaHelper";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { FormulaGrammar } from "../../../../formula/inc/grammar";
import { ScFuncDesc, ScFunctionList } from "../../core/data/funcdesc";
import type { ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScModule } from "../app/scmod";
import { CalculateSimpleFormula } from "../../core/data/simpleformulacalc";
import { OUString } from "../../../../sal/inc/rtl/ustring";
import { LANGUAGE_SYSTEM } from "../../../../i18nlangtag/inc/lang";
import { GetFunctionList, ALL_FUNCTION_CATEGORY } from "./function-list";
import { ScGlobal } from "../../../inc/global";
import { GetFormulaStructure, type ScFormulaTreeNode } from "./formula.structure";

export { ScFunctionCategories } from "./function-list";

const nativeFunctions = new Map(
  ScFunctionList.map(
    /** Indexes actual represented function names. @param description - Function metadata. @returns Catalog entry. */
    (description) => [description.name, description] as const,
  ),
);
let rememberedCategory = ALL_FUNCTION_CATEGORY;

/** Native result passed back to the Calc view when the dialog accepts. */
export interface ScFormulaDialogResult {
  readonly formula: string;
  readonly matrix: boolean;
}

/** Function dialog formula, position, page and argument bindings. */
export class ScFormulaDlg {
  private formula = "=";
  private selection: FormulaSpan = { start: 1, end: 1 };
  private calls: readonly FormulaCall[] = [];
  private currentCall: FormulaCall | undefined;
  private selectionDesc: ScFuncDesc | undefined;
  private readonly separator: string;
  category = rememberedCategory;
  private matrix: boolean;

  /** Initializes the native dialog from the workbook and actual formula cell. @param document - Edited workbook. @param position - Stable original cell. @param module - Calc application profile. @param initial - Current cell formula or empty. @param matrix - Original matrix formula flag. @returns Native formula dialog state. */
  constructor(
    readonly document: ScDocument,
    readonly position: ScAddress,
    private readonly module: ScModule,
    initial: string,
    matrix: boolean,
  ) {
    this.separator = FormulaGrammar.isOOXML(document.GetGrammar()) ? "," : ";";
    this.matrix = matrix;
    this.ChangeFormula(initial, 0, 0);
    if (this.calls[0]) this.ShowFunction(this.calls[0]);
  }

  /** Reads the actual writable formula. @returns Current formula text. */
  GetFormula(): string {
    return this.formula;
  }

  /** Reads the editor selection used for function insertion. @returns UTF-16 range. */
  GetSelection(): FormulaSpan {
    return this.selection;
  }

  /** Builds the source Structure page from actual formula tokens. @returns Native structure roots. */
  GetStructure(): readonly ScFormulaTreeNode[] {
    return GetFormulaStructure(this.document, this.position, this.formula, this.calls);
  }

  /** Checks whether another original call is available in the requested direction. @param back - Navigate backward. @returns Native navigation state. */
  CanNavigate(back: boolean): boolean {
    const index = this.currentCall ? this.calls.indexOf(this.currentCall) : -1;
    return !!this.calls[index + (back ? -1 : 1)];
  }

  /** Reads the current function call and its argument offsets. @returns Active call. */
  GetCurrentCall(): FormulaCall | undefined {
    return this.currentCall;
  }

  /** Returns the current catalog selection. @returns Function descriptor. */
  GetSelectedFunction(): ScFuncDesc | undefined {
    return this.selectionDesc;
  }

  /** Borrows the descriptor for the active call. @returns Active function metadata. */
  GetActiveFunction(): ScFuncDesc | undefined {
    return this.currentCall && nativeFunctions.get(this.currentCall.name.toUpperCase());
  }

  /** Selects the source category and remembers it for the next dialog. @param category - FuncPage list position. @returns Nothing. */
  SetCategory(category: number): void {
    rememberedCategory = category;
    this.category = category;
    this.selectionDesc = undefined;
  }

  /** Lists the source category or the matching represented function names. @param query - Search entry contents. @param similar - Similarity search mode. @returns Displayed descriptors. */
  GetFunctions(query: string, similar: boolean): readonly ScFuncDesc[] {
    return GetFunctionList(this.module.GetAppOptions(), this.category, query, similar);
  }

  /** Selects a source descriptor before inserting it. @param description - Selected function. @returns Nothing. */
  SelectFunction(description: ScFuncDesc | undefined): void {
    this.selectionDesc = description;
  }

  /** Tests whether a descriptor belongs to the original favorites set. @param description - Native function metadata. @returns Favorite state. */
  IsFavourite(description: ScFuncDesc): boolean {
    return this.module.GetAppOptions().GetFavouritesList().has(description.opcode);
  }

  /** Toggles the source application-wide favorites state. @param description - Native function metadata. @returns Nothing. */
  ToggleFavourite(description: ScFuncDesc): void {
    this.module.InsertOrEraseFavouritesListEntry(
      description.opcode,
      !this.IsFavourite(description),
    );
  }

  /** Replaces and parses the live formula draft. @param text - Current expression. @param start - Selection anchor. @param end - Selection focus. @returns Nothing. */
  ChangeFormula(text: string, start: number, end: number): void {
    const prefix = text.startsWith("=") ? "" : "=";
    this.formula = prefix + text;
    this.calls = GetFunctionCalls(this.formula, this.separator);
    this.SetSelection(start + prefix.length, end + prefix.length);
  }

  /** Selects the innermost function under the actual UTF-16 cursor. @param start - Selection anchor. @param end - Selection focus. @returns Nothing. */
  SetSelection(start: number, end: number): void {
    this.selection = {
      start: Math.min(this.formula.length, Math.max(1, Math.min(start, end))),
      end: Math.min(this.formula.length, Math.max(1, start, end)),
    };
    this.currentCall = undefined;
    for (const call of this.calls) {
      if (call.start <= this.selection.start && call.end >= this.selection.end)
        this.currentCall = call;
    }
  }

  /** Inserts the selected native function and opens its argument editor. @returns Whether a function was inserted. */
  InsertFunction(): boolean {
    const entry = this.selectionDesc;
    if (!entry) return false;
    this.module.InsertEntryToLRUList(entry.opcode);
    const { start, end } = this.selection;
    const name = entry.name + "()";
    const caret = start + name.length - 1;
    this.ChangeFormula(this.formula.slice(0, start) + name + this.formula.slice(end), caret, caret);
    return true;
  }

  /** Returns the current function argument text. @param index - Original argument position. @returns Editable argument. */
  GetArgument(index: number): string {
    const span = this.currentCall?.arguments[index];
    return span ? this.formula.slice(span.start, span.end) : "";
  }

  /** Changes one native argument while preserving the other parts of the formula. @param index - Original argument position. @param value - New argument text. @returns Nothing. */
  SetArgument(index: number, value: string): void {
    const call = this.currentCall;
    if (!call) return;
    const argument = call.arguments[index];
    if (argument) {
      this.ReplaceArgument(argument, value);
      return;
    }
    const end = call.end - Number(call.closed);
    this.ReplaceArgument(
      { start: end, end },
      this.separator.repeat(index + 1 - call.arguments.length) + value,
    );
  }

  /** Selects an original formula-tree call. @param call - Existing formula call span. @returns Nothing. */
  ShowFunction(call: FormulaCall): void {
    this.selection = { start: call.start, end: call.end };
    this.currentCall = call;
    this.selectionDesc = this.GetActiveFunction();
    if (this.selectionDesc) this.category = this.selectionDesc.category + ALL_FUNCTION_CATEGORY;
  }

  /** Navigates to the previous or next call in expression order. @param back - Backward navigation. @returns Whether the selection changed. */
  NavigateFunction(back: boolean): boolean {
    const index = this.currentCall ? this.calls.indexOf(this.currentCall) : -1;
    const next = this.calls[index + (back ? -1 : 1)];
    if (!next) return false;
    this.ShowFunction(next);
    return true;
  }

  /** Evaluates transient function or formula results through the original document interpreter. @param onlyFunction - Evaluate the current function only. @returns Formatted formula result. */
  GetResult(onlyFunction = false): string {
    const call = this.currentCall;
    const formula = onlyFunction
      ? call && "=" + this.formula.slice(call.start, call.end)
      : this.formula;
    if (!formula || formula.length <= 1) return "";
    const source = unicode(formula);
    try {
      const result = CalculateSimpleFormula(this.document, this.position, source, this.matrix);
      if (result.kind === "error") return FormatFormulaError(result.error);
      if (result.kind !== "number") return result.value;
      const formatter = this.document.GetFormatTable();
      const format = formatter.GetStandardFormat(result.value, 0, result.format, LANGUAGE_SYSTEM);
      const printed = new OUString();
      try {
        formatter.GetOutputString(result.value, format, printed, [null]);
        return text(printed);
      } finally {
        printed.dispose();
      }
    } catch (failure) {
      if (failure instanceof Error && failure.message.includes("not implemented"))
        return FormatFormulaError(FormulaError.NoName);
      throw failure;
    } finally {
      source.dispose();
    }
  }

  /** Returns the original matrix checkbox state. @returns Whether to accept a matrix formula. */
  IsMatrix(): boolean {
    return this.matrix;
  }

  /** Updates the original Array checkbox state. @param matrix - Whether to use matrix formula entry. @returns Nothing. */
  SetMatrix(matrix: boolean): void {
    this.matrix = matrix;
  }

  /** Captures the source dispatch arguments to accept the wizard. @returns Formula text and array flag. */
  GetResultItem(): ScFormulaDialogResult {
    return { formula: this.formula, matrix: this.matrix };
  }

  /** Replaces one argument span and places the draft selection at the end of it. @param span - Original argument bounds. @param value - Updated argument. @returns Nothing. */
  private ReplaceArgument(span: FormulaSpan, value: string): void {
    const caret = span.start + value.length;
    this.ChangeFormula(
      this.formula.slice(0, span.start) + value + this.formula.slice(span.end),
      caret,
      caret,
    );
  }
}

/** Resolves the source error symbol for the result field. @param error - Formula evaluation error. @returns Localized formula error. */
function FormatFormulaError(error: FormulaError): string {
  const symbol = ScGlobal.GetErrorString(error);
  try {
    return text(symbol);
  } finally {
    symbol.dispose();
  }
}
