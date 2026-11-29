/** @fileoverview Native Validity dialog data, Criteria transformations and source-position ownership. */
import { FormulaDoubleToken } from "../../../../formula/inc/token";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { SvNumFormatType } from "../../../../svl/inc/zforlist";
import { ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScGlobal } from "../../../inc/global";
import { ScConditionMode } from "../../core/data/conditio.entry";
import { GetCellValidation } from "../../core/data/documen3";
import {
  ScValidationData,
  ScValidationMode,
  ScValidErrorStyle,
  TableValidationVisibility,
} from "../../core/data/validat";
import type { ScViewData } from "../inc/viewdata";

/** The two Criteria choices represented by one native list validation mode. */
export type ScValidationAllow = ScValidationMode | "literal-list";

/** Criteria and message page values carried by the original FID_VALID_* items. */
export interface ScValidationDraft {
  readonly allow: ScValidationAllow;
  readonly operation: ScConditionMode;
  readonly first: string;
  readonly second: string;
  readonly list: string;
  readonly ignoreBlank: boolean;
  readonly caseSensitive: boolean;
  readonly showList: boolean;
  readonly sortList: boolean;
  readonly showHelp: boolean;
  readonly helpTitle: string;
  readonly helpText: string;
  readonly showError: boolean;
  readonly errorStyle: ScValidErrorStyle;
  readonly errorTitle: string;
  readonly errorText: string;
}

/** Converts a fully quoted formula list to the original line-separated editor text. @param formula - Serialized formula expression. @returns List text or absence for a formula. */
export function GetStringListFromFormula(formula: string): string | undefined {
  if (!formula) return undefined;
  const entries: string[] = [];
  let index = 0;
  const token = / *(?:"((?:[^"]|"")*)")? *(?:;|$)/uy;
  while (index < formula.length) {
    token.lastIndex = index;
    const match = token.exec(formula);
    if (!match || token.lastIndex === index) return undefined;
    if (match[1] !== undefined) entries.push(match[1].replaceAll('""', '"'));
    index = token.lastIndex;
  }
  return entries.join("\n");
}

/** Quotes each line using the original Calc Criteria text-list representation. @param list - Editor text. @returns Native formula list. */
export function GetFormulaFromStringList(list: string): string {
  return list
    .split("\n")
    .map(
      /** Quotes a list entry and escapes embedded quotes. @param entry - Input line. @returns Quoted token. */
      (entry) => '"' + entry.replaceAll('"', '""') + '"',
    )
    .join(";");
}

/** Copies current validation attributes while retaining the original formula base cell. */
export class ScValidationDlg {
  readonly document: ScDocument;
  readonly position: ScAddress;
  readonly hasRule: boolean;
  readonly initial: ScValidationDraft;

  /** Reads the native cursor validation and prepares the original Criteria defaults. @param view - Actual Calc view. @returns Validity model. */
  constructor(view: ScViewData) {
    this.document = view.GetDocument();
    this.position = new ScAddress(view.GetCurX(), view.GetCurY(), view.CurrentTabForData());
    const rule = GetCellValidation(this.document, this.position);
    this.hasRule = !!rule;
    const mode = rule?.GetDataMode() ?? ScValidationMode.Any;
    const first = this.ReadExpression(rule, mode, 0);
    const list = mode === ScValidationMode.List ? GetStringListFromFormula(first) : undefined;
    const visibility = rule?.GetListType() ?? TableValidationVisibility.Unsorted;
    const [showHelp, helpTitle, helpText] = rule?.GetInput() ?? [false, "", ""];
    const [showError, errorTitle, errorText, errorStyle] = rule?.GetErrMsg() ?? [
      false,
      "",
      "",
      ScValidErrorStyle.Stop,
    ];
    this.initial = {
      allow: list === undefined ? mode : "literal-list",
      operation: rule?.GetOperation() ?? ScConditionMode.Equal,
      first: list === undefined ? first : "",
      second: this.ReadExpression(rule, mode, 1),
      list: list ?? "",
      ignoreBlank: rule?.IsIgnoreBlank() ?? true,
      caseSensitive: rule?.IsCaseSensitive() ?? false,
      showList: visibility !== TableValidationVisibility.Invisible,
      sortList: visibility === TableValidationVisibility.SortedAscending,
      showHelp,
      helpTitle,
      helpText,
      showError,
      errorTitle,
      errorText,
      errorStyle,
    };
  }

  /** Formats scalar date and time operands for editing and renders formulas relative to the cursor. @param rule - Stored document rule. @param mode - Validation mode. @param index - Operand index. @returns Criteria operand. */
  private ReadExpression(
    rule: ScValidationData | undefined,
    mode: ScValidationMode,
    index: number,
  ): string {
    if (!rule) return "";
    if (mode === ScValidationMode.Date || mode === ScValidationMode.Time) {
      const code = rule.CreateFlatCopiedTokenArray(index);
      try {
        const token = code?.GetLen() === 1 ? code.TokenAt(0) : undefined;
        if (token instanceof FormulaDoubleToken) {
          const formatter = this.document.GetFormatTable();
          const key = formatter.GetStandardFormat(
            mode === ScValidationMode.Date ? SvNumFormatType.DATE : SvNumFormatType.TIME,
            ScGlobal.eLnge,
          );
          const display = formatter.GetInputLineString(token.GetDouble(), key);
          try {
            return text(display);
          } finally {
            display.dispose();
          }
        }
      } finally {
        code?.Clear();
      }
    }
    return rule.GetExpression(this.position, index, this.document.GetGrammar());
  }

  /** Parses a formatted date or time into the native General operand text. @param value - Editable operand. @returns Source formula expression. */
  private NormalizeDateTime(value: string): string {
    const formatter = this.document.GetFormatTable();
    const source = unicode(value);
    const number: [number] = [0];
    try {
      if (!formatter.IsNumberFormat(source, [0], number)) return value;
      const display = formatter.GetInputLineString(number[0], 0);
      try {
        return text(display);
      } finally {
        display.dispose();
      }
    } finally {
      source.dispose();
    }
  }

  /** Creates native rule data from accepted page values. @param draft - Accepted dialog fields. @returns Owned temporary validation definition. */
  CreateValidation(draft: ScValidationDraft): ScValidationData {
    const mode = draft.allow === "literal-list" ? ScValidationMode.List : draft.allow;
    let first = draft.allow === "literal-list" ? GetFormulaFromStringList(draft.list) : draft.first;
    let second = draft.second;
    let operation =
      mode === ScValidationMode.Custom
        ? ScConditionMode.Direct
        : draft.operation === ScConditionMode.Direct
          ? ScConditionMode.Equal
          : draft.operation;
    if (mode === ScValidationMode.Date || mode === ScValidationMode.Time) {
      first = this.NormalizeDateTime(first);
      second = this.NormalizeDateTime(second);
      if (mode === ScValidationMode.Time && first > second) {
        if (operation === ScConditionMode.Between || operation === ScConditionMode.NotBetween) {
          operation =
            operation === ScConditionMode.Between
              ? ScConditionMode.NotBetween
              : ScConditionMode.Between;
          [first, second] = [second, first];
        }
      }
    }
    const rule = new ScValidationData(
      mode,
      operation,
      [first, second],
      this.document,
      this.position,
      this.document.GetGrammar(),
    );
    rule.SetIgnoreBlank(draft.ignoreBlank);
    rule.SetCaseSensitive(draft.caseSensitive);
    rule.SetListType(
      draft.showList
        ? draft.sortList
          ? TableValidationVisibility.SortedAscending
          : TableValidationVisibility.Unsorted
        : TableValidationVisibility.Invisible,
    );
    rule.SetInput(draft.helpTitle, draft.helpText);
    if (!draft.showHelp) rule.ResetInput();
    rule.SetError(draft.errorTitle, draft.errorText, draft.errorStyle);
    if (!draft.showError) rule.ResetError();
    return rule;
  }
}
