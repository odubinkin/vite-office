/** @fileoverview ScInputHandler formula completion and argument quick help from inputhdl.cxx. */
import { ESelection } from "../../../../editeng/inc/ESelection";
import type { ScDocument } from "../../../inc/document";
import { ScFormulaEntryType, type ScFormulaEntry } from "../../core/data/documen3";
import { ScFunctionList, type ScFuncDesc } from "../../core/data/funcdesc";
import type { ScInputReferenceInput } from "./inputhdl";
import { MatchesInputPrefix } from "./inputhdl.autoinput";

/** Quick help anchored to the active formula editor. */
export interface ScInputTip {
  readonly text: string;
  readonly below: boolean;
}

/** One typed formula-name entry and its optional function descriptor. */
interface ScFormulaCandidate extends ScFormulaEntry {
  readonly function?: ScFuncDesc;
}

/** Tracks the active argument within one open call, grouping or array. */
interface ScFormulaArgument {
  readonly function?: ScFuncDesc | undefined;
  readonly end: ")" | "}";
  index: number;
}

const functions = new Map(
  ScFunctionList.map(
    /** Indexes localized names for argument lookup. @param entry - Native descriptor. @returns Descriptor index entry. */
    (entry) => [entry.name, entry] as const,
  ),
);

/** Clips the actual one-paragraph edit to the end of its adjusted selection. @param input - Edit view. @returns Prefix up to the caret. */
function GetSelectedText(input: ScInputReferenceInput): string {
  const selection = input.GetSelection();
  selection.Adjust();
  const value = input.GetText();
  return /[\r\n]/u.test(value) ? "" : value.slice(0, selection.end.nIndex);
}

/** Finds the quote state at the end of the selected text. @param text - Formula prefix. @returns Open quote character or empty string. */
function GetOpenQuote(text: string): string {
  let quote = "";
  for (const char of text) {
    if (char === quote) quote = "";
    else if (!quote && (char === '"' || char === "'")) quote = char;
  }
  return quote;
}

/** Locates the nearest recognized call and its parameter at the current caret. @param text - Formula prefix. @param separator - Original argument separator. @returns Argument quick help. */
function ShowArgumentsTip(text: string, separator: string): string {
  const levels: ScFormulaArgument[] = [];
  let quote = "";
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quote) {
      if (char === quote) quote = "";
    } else if (char === '"' || char === "'") {
      quote = char;
    } else if (char === "(") {
      const name = /[\p{L}\p{N}._]+\s*$/u.exec(text.slice(0, i))?.[0].trimEnd();
      levels.push({
        end: ")",
        function: name ? functions.get(name.toUpperCase()) : undefined,
        index: 0,
      });
    } else if (char === "{") {
      levels.push({ end: "}", index: 0 });
    } else {
      const current = levels.at(-1);
      if (current?.end === char) levels.pop();
      else if (current?.end === ")" && char === separator) current.index++;
    }
  }
  for (let i = levels.length - 1; i >= 0; i--) {
    const level = levels[i];
    if (level?.function) return level.function.GetSignature(separator, level.index);
  }
  return "";
}

/** Owns the original formula completion data for one edit. */
export class ScFormulaAutoInput {
  private readonly entries: ScFormulaCandidate[];
  private readonly characters = new Set<string>();
  private matches: readonly ScFormulaCandidate[] = [];
  private argumentsTip = "";
  private autoPar = 0;

  /** Loads formula names and the original recent/function/name entry groups. @param doc - Workbook. @param recent - Recent function opcodes. @returns AutoInput data. */
  constructor(doc: ScDocument, recent: readonly number[]) {
    this.entries = doc.GetFormulaEntries();
    for (const entry of ScFunctionList)
      this.entries.push({
        name: entry.name,
        type: recent.includes(entry.opcode)
          ? ScFormulaEntryType.Recent
          : ScFormulaEntryType.Function,
        function: entry,
      });
    this.entries.sort(
      /** Orders candidates by the native typed set priority and spelling. @param left - First entry. @param right - Second entry. @returns Sort order. */
      (left, right) =>
        left.type - right.type || (left.name < right.name ? -1 : Number(left.name > right.name)),
    );
    for (const entry of this.entries)
      for (const char of entry.name.toUpperCase()) this.characters.add(char);
  }

  /** Projects the desktop function list and secondary argument quick help. @param top - Whether the formula line owns the draft. @returns Visible tips. */
  GetTips(top: boolean): readonly ScInputTip[] {
    const tips: ScInputTip[] = [];
    const selected = this.matches[0];
    if (selected) {
      const others = this.matches.slice(1, 3).map(
        /** Displays the bare formula candidate. @param entry - Candidate. @returns Displayed name. */
        (entry) => entry.name,
      );
      let text = [`[${selected.name}]`, ...others].join(", ");
      if (this.matches.length > 3) text += ` and ${this.matches.length - 3} more`;
      if (selected.function) text += " : " + selected.function.description;
      tips.push({ text, below: false });
    }
    if (this.argumentsTip && (!top || !selected))
      tips.push({ text: this.argumentsTip, below: !top });
    return tips;
  }

  /** Refreshes the signature after input or caret movement and optionally checks the typed word. @param input - Current editor. @param suggest - Whether to search formula names after this key. @returns Nothing. */
  Refresh(input: ScInputReferenceInput, suggest: boolean): void {
    const selected = GetSelectedText(input);
    this.matches = [];
    this.argumentsTip = ShowArgumentsTip(selected, ";");
    if (!suggest || !selected || /^[\p{L}\p{N}_.$]/u.test(input.GetText().slice(selected.length)))
      return;
    const word = Array.from(selected.toUpperCase());
    let start = word.length;
    while (start > 0 && this.characters.has(word[start - 1] ?? "")) start--;
    if (start === word.length || GetOpenQuote(selected)) return;
    const prefix = word.slice(start).join("");
    this.matches = this.entries.filter(
      /** Tests one candidate with native case-insensitive matching. @param entry - Formula candidate. @returns Whether to include it. */
      (entry) => MatchesInputPrefix(prefix, entry.name),
    );
  }

  /** Clears function names and argument quick help before manual preview. @returns Nothing. */
  ClearTips(): void {
    this.matches = [];
    this.argumentsTip = "";
  }

  /** Hides primary quick help before dismissing the secondary argument tip. @param top - Whether both tips share the primary position. @returns Whether Escape was consumed. */
  HideTip(top: boolean): boolean {
    if (this.matches.length) {
      this.matches = [];
      if (top) this.ClearTips();
      return true;
    }
    if (!this.argumentsTip) return false;
    this.argumentsTip = "";
    return true;
  }

  /** Cycles the native candidate ring. @param backward - Reverse traversal. @returns Whether a formula list was visible. */
  NextFormulaEntry(backward: boolean): boolean {
    if (!this.matches.length) return false;
    const split = backward ? this.matches.length - 1 : 1;
    this.matches = [...this.matches.slice(split), ...this.matches.slice(0, split)];
    return true;
  }

  /** Inserts the accepted formula word and optional parentheses into the native selection. @param input - Current editor. @returns Whether a candidate was accepted. */
  PasteFunctionData(input: ScInputReferenceInput): boolean {
    const selected = this.matches[0];
    if (!selected) return false;
    const value = input.GetText();
    const selection = input.GetSelection();
    selection.Adjust();
    const { nIndex: end } = selection.end;
    const minimum = Math.max(end - selection.start.nIndex, 1);
    let start = 0;
    while (start <= end - minimum && !MatchesInputPrefix(value.slice(start, end), selected.name))
      start++;
    if (start > end - minimum) start = end;
    const addPar = !!selected.function && value[end] !== "(";
    input.SetSelection(new ESelection(0, start, 0, end));
    input.InsertText(selected.name + (addPar ? "()" : ""), false);
    if (addPar) {
      const caret = start + selected.name.length + 1;
      input.SetSelection(new ESelection(0, caret, 0, caret));
      this.autoPar++;
    }
    this.Refresh(input, false);
    return true;
  }

  /** Ends native auto-parenthesis behavior after an explicit opening parenthesis or caret move. @returns Nothing. */
  ResetAutoPar(): void {
    this.autoPar = 0;
  }

  /** Advances past a closing parenthesis inserted by completion. @param input - Current editor. @returns Whether the typed closer was consumed. */
  SkipClosingPar(input: ScInputReferenceInput): boolean {
    const selection = input.GetSelection();
    const { nIndex: caret } = selection.end;
    if (!this.autoPar || selection.start.nIndex !== caret || input.GetText()[caret] !== ")")
      return false;
    input.SetSelection(new ESelection(0, caret + 1, 0, caret + 1));
    this.autoPar--;
    this.Refresh(input, false);
    return true;
  }
}
