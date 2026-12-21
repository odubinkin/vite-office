/** @fileoverview Original ScInputHandler text completion, case correction and candidate travel. */
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ESelection } from "../../../../editeng/inc/ESelection";
import { ScGlobal } from "../../../inc/global";
import type { ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScInputReferenceInput } from "./inputhdl";

/** Replaces line ends as required by the native single-line completion edit. @param value - Candidate text. @returns Displayable text. */
function RemoveLineEnd(value: string): string {
  return value.replace(/\r\n?|\n/gu, " ");
}

/** Tests one prefix with the original case-insensitive transliteration service. @param prefix - Actual input. @param value - Original candidate. @returns Whether it matches. */
export function MatchesInputPrefix(prefix: string, value: string): boolean {
  const start = unicode(prefix),
    candidate = unicode(value);
  try {
    return ScGlobal.GetTransliteration().isMatch(start, candidate);
  } finally {
    candidate.dispose();
    start.dispose();
  }
}

/** Column entries from one native edit session, separate from formula suggestions. */
export class ScColumnAutoInput {
  private entries: readonly string[] = [];
  private matches: readonly string[] = [];
  private prefix = "";
  private current = -1;
  private partialPrefix = false;

  /** Loads only column text when entering input, excluding the cell being edited. @param doc - Workbook. @param position - Edited cell. @returns Nothing. */
  GetColData(doc: ScDocument, position: ScAddress): void {
    this.entries = doc.GetDataEntries(position).map(
      /** Reads the original text candidate. @param entry - Native column entry. @returns Column text. */
      (entry) => entry.input,
    );
    this.prefix = "";
    this.ResetTravel();
  }

  /** Clears candidate travel after a key that does not produce a suggestion. @returns Nothing. */
  ResetTravel(): void {
    this.partialPrefix = false;
    this.matches = [];
    this.current = -1;
  }

  /** Projects the native partial prefix or full candidate into the edit with a selected suffix. @param input - Actual edit bindings. @returns Nothing. */
  UseColData(input: ScInputReferenceInput): void {
    this.ResetTravel();
    const value = input.GetText();
    const selection = input.GetSelection();
    selection.Adjust();
    if (!value || selection.end.nIndex !== value.length) return;
    const matches = this.entries.filter(
      /** Looks up matching column candidates with the original transliterator. @param candidate - Column text. @returns Match. */
      (candidate) => MatchesInputPrefix(value, candidate),
    );
    const first = matches[0];
    if (!first) return;
    this.prefix = value;
    const last = matches.at(-1) as string;
    let length = first.length;
    if (matches.length > 1) {
      this.partialPrefix = true;
      this.matches = matches;
      length = Math.min(first.length, last.length);
      while (length > value.length && !MatchesInputPrefix(first.slice(0, length), last)) length--;
    }
    this.SelectSuffix(input, first.slice(0, length), value.length, value.length);
  }

  /** Consumes one Right key for the common prefix before the grid can move. @param input - Active draft. @returns Whether a partial suggestion was pending. */
  AcceptPartialPrefix(input: ScInputReferenceInput): boolean {
    if (!this.partialPrefix) return false;
    this.partialPrefix = false;
    input.SetSelection(new ESelection(0, input.GetText().length));
    return true;
  }

  /** Applies the next original matching text during Ctrl+Tab or Ctrl+Shift+Tab. @param input - Actual edit. @param backward - Reverse direction. @returns Whether the key belongs to AutoInput. */
  NextAutoEntry(input: ScInputReferenceInput, backward: boolean): boolean {
    if (this.matches.length < 2) return false;
    const selection = input.GetSelection();
    selection.Adjust();
    const length = input.GetText().length;
    if (selection.start.nIndex !== this.prefix.length || selection.end.nIndex !== length)
      return true;
    const next = backward
      ? (this.current < 0 ? this.matches.length : this.current) - 1
      : this.current + 1;
    const candidate = this.matches[next];
    if (candidate !== undefined) {
      this.partialPrefix = false;
      this.current = next;
      this.SelectSuffix(input, candidate, this.prefix.length, length);
    }
    return true;
  }

  /** Returns native candidate casing when the accepted entry extends the typed prefix. @param value - Accepted draft. @returns Resolved text. */
  GetExactMatch(value: string): string {
    if (this.prefix.length >= value.length) return value;
    const input = unicode(value);
    try {
      for (const candidate of this.entries) {
        const label = unicode(RemoveLineEnd(candidate));
        try {
          if (ScGlobal.GetTransliteration().isEqual(label, input)) return candidate;
        } finally {
          label.dispose();
        }
      }
      return value;
    } finally {
      input.dispose();
    }
  }

  /** Replaces and backward-selects the original autocompleted tail. @param input - Actual edit. @param candidate - Full suggested value. @param start - Typed prefix length. @param end - Old draft length. @returns Nothing. */
  private SelectSuffix(
    input: ScInputReferenceInput,
    candidate: string,
    start: number,
    end: number,
  ): void {
    const suffix = RemoveLineEnd(candidate).slice(start);
    if (!suffix && start === end) return;
    input.SetSelection(new ESelection(0, start, 0, end));
    input.InsertText(suffix, true);
    input.SetSelection(new ESelection(0, start + suffix.length, 0, start));
  }
}
