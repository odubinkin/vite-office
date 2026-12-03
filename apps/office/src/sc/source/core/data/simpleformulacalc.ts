/** @fileoverview Transient ScSimpleFormulaCalculator result for interactive validation. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { OpCode } from "../../../../formula/inc/opcode";
import { FormulaDoubleToken, FormulaStringToken } from "../../../../formula/inc/token";
import { OUString, type OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScRange, ScRefFlags, ScAddress } from "../../../inc/address";
import { ScCompiler } from "../../../inc/compiler";
import type { ScDocument } from "../../../inc/document";
import { ScMatrixCellResultToken } from "../../../inc/token";
import { ScTokenArray } from "../../../inc/tokenarray";
import { ScInterpreter } from "../tool/interpr4";

/** The transient result owns no cell or history entry. */
export type ScSimpleFormulaResult =
  | { readonly kind: "error" }
  | { readonly kind: "number"; readonly value: number; readonly format: number }
  | { readonly kind: "string" | "matrix"; readonly value: string; readonly format: number };

/** Evaluates the entered formula for validity and serializes matrix and string results as in the original check. @param doc - Workbook. @param pos - Original input origin. @param input - Entered formula. @returns Transient validation result. */
export function CalculateValidationFormula(
  doc: ScDocument,
  pos: ScAddress,
  input: OUStringConstReference,
): ScSimpleFormulaResult {
  const result = CalculateSimpleFormula(doc, pos, input, true);
  return result.kind === "error" ? { kind: "error" } : result;
}

/** Calculates the native transient value for the Function Wizard or validation. @param doc - Workbook. @param pos - Original input origin. @param input - Entered formula. @param matrixFormula - Native matrix calculation flag. @returns Transient value or actual formula error. */
export function CalculateSimpleFormula(
  doc: ScDocument,
  pos: ScAddress,
  input: OUStringConstReference,
  matrixFormula: boolean,
):
  | Exclude<ScSimpleFormulaResult, { kind: "error" }>
  | { readonly kind: "error"; readonly error: FormulaError } {
  const grammar = doc.GetGrammar();
  /** Compiles the transient formula in matrix mode with the workbook grammar. @param formula - Original or parenthesized source. @returns Owned tokens. */
  function compile(formula: OUStringConstReference): ScTokenArray {
    const code = new ScCompiler(doc, pos, grammar, true, matrixFormula).CompileString(formula);
    try {
      if (code.GetCodeError() === FormulaError.NONE && code.GetLen())
        new ScCompiler(doc, pos, code, grammar, true, matrixFormula).CompileTokenArray();
      return code;
    } catch (failure) {
      code.Clear();
      throw failure;
    }
  }

  let code = compile(input);
  try {
    const labelRange = code.HasOpCode(OpCode.ocColRowName) && code.GetCodeLen() <= 1;
    if (labelRange) {
      const grouped = unicode("(" + text(input) + ")");
      try {
        code.Clear();
        code = compile(grouped);
      } finally {
        grouped.dispose();
      }
    }
    if (code.GetCodeError() !== FormulaError.NONE)
      return { kind: "error", error: code.GetCodeError() };
    const interpreter = new ScInterpreter(
      doc.GetFormulaCell(pos),
      doc,
      doc.GetNonThreadedContext(),
      pos,
      code,
    );
    try {
      if (matrixFormula) interpreter.AssertFormulaMatrix();
      interpreter.Interpret();
      const token = interpreter.GetResultToken();
      const format = interpreter.GetRetFormatType();
      if (token instanceof ScMatrixCellResultToken && token.GetMatrix()) {
        const matrix = new ScTokenArray(doc);
        const value = new OUString();
        try {
          matrix.AddToken(token.Clone());
          new ScCompiler(doc, pos, matrix, grammar).CreateStringFromTokenArray(value);
          const result = text(value);
          const split = result.slice(66).search(/[;|]/u);
          const display = split < 0 ? result : result.slice(0, 67 + split) + "...";
          return { kind: "matrix", value: display, format };
        } finally {
          matrix.Clear();
          value.dispose();
        }
      }
      if (interpreter.GetError() !== FormulaError.NONE)
        return { kind: "error", error: interpreter.GetError() };
      if (token instanceof FormulaDoubleToken)
        return { kind: "number", value: token.GetDouble(), format };
      const value = token instanceof FormulaStringToken ? text(token.GetString().getString()) : "";
      const range =
        labelRange ||
        !!(
          new ScRange(pos).Parse(
            input,
            doc,
            new ScAddress.Details(doc.GetAddressConvention(), pos),
          ) & ScRefFlags.VALID
        );
      return {
        kind: "string",
        value: '"' + value.replaceAll('"', '""') + '"' + (range ? " ..." : ""),
        format,
      };
    } finally {
      interpreter.Dispose();
    }
  } finally {
    code.Clear();
  }
}
