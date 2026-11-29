/** @fileoverview Native Calc validation data and indexed rule collection from validat.cxx. */
import { FormulaGrammar, type Grammar } from "../../../../formula/inc/grammar";
import {
  FormulaDoubleToken,
  FormulaIndexToken,
  FormulaStringToken,
} from "../../../../formula/inc/token";
import { approxEqual } from "../../../../sal/inc/rtl/math";
import type { OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { OpCode } from "../../../../formula/inc/opcode";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../../inc/address";
import { CellType, ScGlobal } from "../../../inc/global";
import { GetCollator } from "../tool/queryentry";
import { ScCellValue, ScRefCellValue } from "../../../inc/cellvalue";
import { CalculateValidationFormula } from "./simpleformulacalc";
import { ScCellFormat } from "../tool/cellform";
import { ScMatrix } from "../tool/scmatrix";
import { ScFormulaCell, ScMatrixMode } from "./formulacell";
import type { ScTokenArray } from "../../../inc/tokenarray";
import { ScConditionEntry, ScConditionMode } from "./conditio.entry";
import type { ScDocument } from "./document";
import { TableValidationVisibility } from "./validat.list";
export { TableValidationVisibility } from "./validat.list";

/** Original Calc validation modes. */
export enum ScValidationMode {
  Any,
  Whole,
  Decimal,
  Date,
  Time,
  TextLength,
  List,
  Custom,
}

/** Native validation alert mode. */
export enum ScValidErrorStyle {
  Stop,
  Warning,
  Info,
  Macro,
  None,
}

/** A native validation list item keeps its display input and numeric identity. */
export interface ScValidationListEntry {
  readonly input: string;
  readonly value?: number;
}

/** One Calc validation condition and the attributes associated with the condition. */
export class ScValidationData extends ScConditionEntry {
  private key = 0;
  private listType = TableValidationVisibility.Unsorted;
  private inputTitle = "";
  private inputMessage = "";
  private showInput = false;
  private errorTitle = "";
  private errorMessage = "";
  private showError = false;
  private errorStyle = ScValidErrorStyle.Stop;

  /** Binds native condition operands and rule properties to one workbook. @param dataMode - Validation type. @param operation - Original comparison. @param expressions - Source or tokenized operands. @param document - Owning document. @param position - Formula origin. @param grammar - Formula grammar of string operands. @returns Validation rule. */
  public constructor(
    private readonly dataMode: ScValidationMode,
    operation: ScConditionMode,
    expressions: readonly (string | ScTokenArray)[],
    document: ScDocument,
    position: ScAddress,
    grammar: Grammar,
  ) {
    super(operation, expressions, document, position, grammar);
  }

  /** Reads the key held by the cell pattern. @returns Validation identity. */
  public GetKey(): number {
    return this.key;
  }

  /** Assigns the document-allocated key. @param key - Native rule identity. @returns Nothing. */
  public SetKey(key: number): void {
    this.key = key;
  }

  /** Returns the represented native validation type. @returns Validation mode. */
  public GetDataMode(): ScValidationMode {
    return this.dataMode;
  }

  /** Borrows the raw native list visibility. @returns List visibility. */
  public GetListType(): TableValidationVisibility {
    return this.listType;
  }

  /** Updates the raw native list visibility. @param value - List visibility. @returns Nothing. */
  public SetListType(value: TableValidationVisibility): void {
    this.listType = value;
  }

  /** Tests whether the native cursor gets a validation selection button. @returns List visibility. */
  public HasSelectionList(): boolean {
    return (
      this.dataMode === ScValidationMode.List &&
      this.listType !== TableValidationVisibility.Invisible
    );
  }

  /** Checks source text or stored cell content through the native validation modes. @param input - Text or stored cell. @param pos - Validation position. @returns Admission. */
  public IsDataValid(input: OUStringConstReference | ScRefCellValue, pos: ScAddress): boolean {
    if (input instanceof ScRefCellValue) return this.IsStoredDataValid(input, pos);
    if (this.dataMode === ScValidationMode.Any) return true;
    const source = text(input);
    if (!source) return this.IsIgnoreBlank();
    const formatter = this.mrDoc.GetFormatTable();
    const format: [number] = [this.mrDoc.GetNumberFormat(...pos.GetVars())];
    const numeric: [number] = [0];
    let value: string | number;
    if (source.startsWith("=")) {
      const result = CalculateValidationFormula(this.mrDoc, pos, input);
      if (result.kind === "error") return false;
      value = result.value;
      if (result.kind === "number")
        format[0] = formatter.GetStandardFormat(result.value, 0, result.format, ScGlobal.eLnge);
    } else {
      value = formatter.IsNumberFormat(input, format, numeric) ? numeric[0] : source;
    }

    return this.CheckValue(value, pos, format[0], true);
  }

  /** Reads stored values independently of whether an interactive error alert is enabled. @param cell - Borrowed cell. @param pos - Validation position. @returns Admission. */
  private IsStoredDataValid(cell: ScRefCellValue, pos: ScAddress): boolean {
    if (this.dataMode === ScValidationMode.Custom) return this.IsCellValid(cell, pos);
    switch (cell.getType()) {
      case CellType.CELLTYPE_NONE:
        return this.IsIgnoreBlank();
      case CellType.CELLTYPE_VALUE:
        return this.CheckValue(
          cell.getDouble(),
          pos,
          this.mrDoc.GetNumberFormat(...pos.GetVars()),
          false,
        );
      case CellType.CELLTYPE_FORMULA: {
        const formula = cell.getFormula();
        if (!formula) return this.IsIgnoreBlank();
        const value = formula.IsValue()
          ? formula.GetValue()
          : text(formula.GetString().getString());
        return this.CheckValue(value, pos, this.mrDoc.GetNumberFormat(...pos.GetVars()), false);
      }
      default: {
        const value = ScCellFormat.GetInputString(cell, 0, null, this.mrDoc);
        try {
          return this.CheckValue(text(value), pos, 0, false);
        } finally {
          value.dispose();
        }
      }
    }
  }

  /** Applies the original mode-specific validity rules to a scalar. @param value - Current or candidate value. @param pos - Validation position. @param format - Numeric input format. @param interactive - Whether a custom candidate must be installed. @returns Admission. */
  private CheckValue(
    value: number | string,
    pos: ScAddress,
    format: number,
    interactive: boolean,
  ): boolean {
    const formatter = this.mrDoc.GetFormatTable();
    switch (this.dataMode) {
      case ScValidationMode.Any:
        return true;
      case ScValidationMode.Whole:
        if (typeof value !== "number" || !approxEqual(value, Math.floor(value + 0.5))) return false;
        return this.IsCellValid(new ScRefCellValue(value), pos);
      case ScValidationMode.Decimal:
      case ScValidationMode.Date:
      case ScValidationMode.Time:
        return typeof value === "number" && this.IsCellValid(new ScRefCellValue(value), pos);
      case ScValidationMode.TextLength: {
        const display =
          typeof value === "number" ? formatter.GetInputLineString(value, format) : null;
        try {
          const length = typeof value === "string" ? value.length : (display?.getLength() ?? 0);
          return this.IsCellValid(new ScRefCellValue(length), pos);
        } finally {
          display?.dispose();
        }
      }
      case ScValidationMode.List:
        return this.IsListValid(value, pos);
      case ScValidationMode.Custom:
        return interactive && this.IsDataValidCustom(value, pos);
    }
  }

  /** Evaluates the custom condition with the number or text temporarily installed at the original input position. @param value - Candidate scalar. @param pos - Original edit cell. @returns Whether the rule accepts it. */
  private IsDataValidCustom(value: number | string, pos: ScAddress): boolean {
    const doc = this.mrDoc;
    const original = new ScCellValue(doc.GetRefCellValue(pos));
    const source = typeof value === "string" ? unicode(value) : null;
    const shared = source ? doc.GetSharedStringPool().intern(source) : null;
    const candidate = new ScCellValue(
      new ScRefCellValue(typeof value === "number" ? value : shared),
    );
    try {
      candidate.commit(doc, pos);
      return this.IsCellValid(doc.GetRefCellValue(pos), pos);
    } finally {
      try {
        original.release(doc, pos);
      } finally {
        original.clear();
        candidate.clear();
        shared?.dispose();
        source?.dispose();
      }
    }
  }

  /** Uses the same typed list source as the selection popup, even if the button is hidden. @param value - Candidate input. @param pos - Original edit cell. @returns Whether an entry matched. */
  private IsListValid(value: number | string, pos: ScAddress): boolean {
    const code = this.CreateFlatCopiedTokenArray(0);
    if (!code) return false;
    const matches =
      /** Compares source strings using the rule case option and numbers using native approximate equality. @param entry - Typed list item. @returns Match. */ (
        entry: ScValidationListEntry,
      ) =>
        typeof value === "number"
          ? entry.value !== undefined && approxEqual(value, entry.value)
          : entry.value === undefined &&
            GetCollator(!this.IsCaseSensitive()).compare(value, entry.input) === 0;
    try {
      const entries: ScValidationListEntry[] = [];
      if (this.ReadLiteralList(entries, pos, code) && entries.some(matches)) return true;
      entries.length = 0;
      this.GetSelectionFromFormula(entries, pos, code);
      return entries.some(matches);
    } finally {
      code.Clear();
    }
  }

  /** Collects native literal or formula list entries at the cell's reference origin. @param entries - Appended list entries. @param pos - Validated cell. @returns Whether a list was produced. */
  public FillSelectionList(entries: ScValidationListEntry[], pos: ScAddress): boolean {
    if (!this.HasSelectionList()) return false;
    const code = this.CreateFlatCopiedTokenArray(0);
    if (!code) return true;
    try {
      if (!this.ReadLiteralList(entries, pos, code))
        this.GetSelectionFromFormula(entries, pos, code);
      return true;
    } finally {
      code.Clear();
    }
  }

  /** Visits native quoted tokens, ignoring separators, spaces and explicit empty values. @param entries - Destination. @param pos - Validated cell. @param code - Borrowed list tokens. @returns Whether the entire source is a literal list. */
  private ReadLiteralList(
    entries: ScValidationListEntry[],
    pos: ScAddress,
    code: ScTokenArray,
  ): boolean {
    const formatter = this.mrDoc.GetFormatTable();
    const format = this.mrDoc.GetNumberFormat(...pos.GetVars());
    for (let index = 0; index < code.GetLen(); index++) {
      const token = code.TokenAt(index);
      const opcode = token?.GetOpCode();
      if (opcode === OpCode.ocSep || opcode === OpCode.ocSpaces) continue;
      if (!(token instanceof FormulaStringToken)) return false;
      const input = text(token.GetString().getString());
      if (!input) continue;
      const source = unicode(input);
      const value: [number] = [0];
      try {
        entries.push(
          formatter.IsNumberFormat(source, [format], value)
            ? { input, value: value[0] }
            : { input },
        );
      } finally {
        source.dispose();
      }
    }
    return true;
  }

  /** Evaluates a validation formula in matrix mode and formats numeric reference values at their source. @param entries - Appended result entries. @param pos - Validated cell. @param code - Borrowed operand. @returns Nothing. */
  private GetSelectionFromFormula(
    entries: ScValidationListEntry[],
    pos: ScAddress,
    code: ScTokenArray,
  ): void {
    const doc = this.mrDoc;
    const formatter = doc.GetFormatTable();
    const format = doc.GetNumberFormat(...pos.GetVars());
    const range = new ScRange();
    const token = code.GetLen() === 1 ? code.TokenAt(0) : undefined;
    const reference =
      token instanceof FormulaIndexToken && token.GetOpCode() === OpCode.ocName
        ? doc.GetRangeName(token.GetSheet())?.findByIndex(token.GetIndex())?.IsReference(range)
        : code.IsReference(range, pos);
    const source = new ScFormulaCell(
      doc,
      pos,
      code.CloneValue(),
      FormulaGrammar.Grammar.GRAM_DEFAULT,
      ScMatrixMode.Formula,
    );
    const numeric =
      /** Formats one matrix number or formula error. @param value - Numeric payload. @param error - Encoded formula error. @param col - Result column. @param row - Result row. @returns Typed list entry. */ (
        value: number,
        error: FormulaError,
        col = 0,
        row = 0,
      ): ScValidationListEntry => {
        const origin = new ScAddress(
          range.aStart.Col() + col,
          range.aStart.Row() + row,
          range.aStart.Tab(),
        );
        const display =
          error !== FormulaError.NONE
            ? ScGlobal.GetErrorString(error)
            : reference
              ? ScCellFormat.GetInputString(
                  doc.GetRefCellValue(origin),
                  doc.GetNumberFormat(...origin.GetVars()),
                  null,
                  doc,
                )
              : formatter.GetInputLineString(value, format);
        try {
          return { input: text(display), value: error === FormulaError.NONE ? value : NaN };
        } finally {
          display.dispose();
        }
      };
    try {
      source.SetNeedNumberFormat(false);
      source.Interpret();
      const matrix = source.GetMatrix();
      if (!matrix) {
        const error = source.GetErrCode();
        entries.push(
          error !== FormulaError.NONE || source.IsValue()
            ? numeric(source.GetValue(), error)
            : { input: text(source.GetString().getString()) },
        );
        return;
      }
      const dimensions = { column: 0, row: 0 };
      matrix.GetDimensions(dimensions);
      let haveEmpty = false;
      for (let row = 0; row < dimensions.row; row++) {
        for (let col = 0; col < dimensions.column; col++) {
          const item = matrix.Get(col, row);
          try {
            if (!ScMatrix.IsNonValueType(item.nType)) {
              entries.push(numeric(item.fVal, item.GetError(), col, row));
              continue;
            }
            const input = text(item.GetString().getString());
            if (input || !haveEmpty) entries.push({ input });
            haveEmpty ||= !input;
          } finally {
            item.dispose();
          }
        }
      }
    } finally {
      source.Dispose();
    }
  }

  /** Reads the saved input prompt even when display is disabled. @returns Input visibility and strings. */
  public GetInput(): readonly [boolean, string, string] {
    return [this.showInput, this.inputTitle, this.inputMessage];
  }

  /** Sets and enables the saved input prompt. @param title - Prompt title. @param message - Prompt body. @returns Nothing. */
  public SetInput(title: string, message: string): void {
    this.showInput = true;
    this.inputTitle = title;
    this.inputMessage = message;
  }

  /** Disables the input prompt while retaining its strings. @returns Nothing. */
  public ResetInput(): void {
    this.showInput = false;
  }

  /** Reads the saved error prompt even when display is disabled. @returns Error visibility, strings and alert mode. */
  public GetErrMsg(): readonly [boolean, string, string, ScValidErrorStyle] {
    return [this.showError, this.errorTitle, this.errorMessage, this.errorStyle];
  }

  /** Sets and enables the saved error prompt. @param title - Alert title. @param message - Alert body. @param style - Alert mode. @returns Nothing. */
  public SetError(title: string, message: string, style: ScValidErrorStyle): void {
    this.showError = true;
    this.errorTitle = title;
    this.errorMessage = message;
    this.errorStyle = style;
  }

  /** Disables the error prompt while retaining its strings. @returns Nothing. */
  public ResetError(): void {
    this.showError = false;
  }

  /** Compares the complete validation definition without its attribute key. @param other - Candidate rule. @returns Whether the native entries are equivalent. */
  public EqualEntries(other: ScValidationData): boolean {
    const literal = this.GetCode().every(
      /** Identifies operands held as values by the source condition entry. @param code - Operand tokens. @returns Whether the operand is a scalar literal or empty. */
      (code) =>
        code.GetLen() === 0 ||
        (code.GetLen() === 1 &&
          (code.TokenAt(0) instanceof FormulaDoubleToken ||
            code.TokenAt(0) instanceof FormulaStringToken)),
    );
    return (
      this.dataMode === other.dataMode &&
      this.listType === other.listType &&
      this.showInput === other.showInput &&
      this.inputTitle === other.inputTitle &&
      this.inputMessage === other.inputMessage &&
      this.showError === other.showError &&
      this.errorTitle === other.errorTitle &&
      this.errorMessage === other.errorMessage &&
      this.errorStyle === other.errorStyle &&
      super.IsEqual(other, literal)
    );
  }

  /** Returns whether this is the original default rule represented by key zero. @returns Whether the entry is empty. */
  public IsEmpty(): boolean {
    return (
      this.dataMode === ScValidationMode.Any &&
      this.GetOperation() === ScConditionMode.Equal &&
      this.IsIgnoreBlank() &&
      !this.IsCaseSensitive() &&
      this.listType === TableValidationVisibility.Unsorted &&
      !this.showInput &&
      !this.inputTitle &&
      !this.inputMessage &&
      !this.showError &&
      !this.errorTitle &&
      !this.errorMessage &&
      this.errorStyle === ScValidErrorStyle.Stop &&
      this.GetCode().every(
        /** Finds an absent condition operand. @param code - Operand tokens. @returns Whether empty. */
        (code) => code.GetLen() === 0,
      )
    );
  }

  /** Creates an independent document-owned validation entry. @param document - Destination document. @returns Clone of the complete rule. */
  public override Clone(document: ScDocument): ScValidationData {
    const copy = new ScValidationData(
      this.dataMode,
      this.GetOperation(),
      this.GetCode(),
      document,
      this.GetSrcPos(),
      FormulaGrammar.Grammar.GRAM_ODFF,
    );
    copy.key = this.key;
    copy.nOptions = this.nOptions;
    copy.listType = this.listType;
    copy.inputTitle = this.inputTitle;
    copy.inputMessage = this.inputMessage;
    copy.showInput = this.showInput;
    copy.errorTitle = this.errorTitle;
    copy.errorMessage = this.errorMessage;
    copy.showError = this.showError;
    copy.errorStyle = this.errorStyle;
    return copy;
  }
}
