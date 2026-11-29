/** @fileoverview Calc note caption editing and native draw-text completion at the browser boundary. */
import { ESelection } from "../../../../editeng/inc/ESelection";
import type { EditTextObject } from "../../../../editeng/inc/editobj";
import { ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScPostIt } from "../../../inc/postit";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScEditEngineDefaulter } from "../../core/tool/editutil";
import type { ScDocShell } from "../docshell/docsh";
import { isNoteEditable, recordNoteReplacement } from "../operation/ReplaceNoteTextOperation";

/** One change delimited by the unchanged prefix and suffix of a native text input event. */
interface CaptionChange {
  readonly span: ESelection;
  readonly text: string;
}

/** Maps a browser text offset onto the native paragraph and UTF-16 offset. @param value - Text before the input event. @param offset - Browser offset. @returns Paragraph and offset. */
function paragraphOffset(value: string, offset: number): readonly [number, number] {
  const lines = value.slice(0, offset).split("\n");
  return [lines.length - 1, lines.at(-1)?.length ?? 0];
}

/** Browser owner for the draft of one native temporarily visible caption. */
export class ScNoteEditSession {
  readonly position: ScAddress;
  readonly initialText: string;
  private readonly doc: ScDocument;
  private readonly note: ScPostIt | null;
  private value: string;
  private readonly changes: CaptionChange[] = [];

  /** Captures a note address and current caption without writing the document. @param shell - Document shell. @param position - Cursor address. @returns Edit session. */
  constructor(
    private readonly shell: ScDocShell,
    position: ScAddress,
  ) {
    this.position = new ScAddress(position);
    this.doc = shell.GetDocument();
    this.note = this.doc.GetNote(position);
    this.value = this.initialText = this.note?.GetText() ?? "";
  }

  /** Tracks each platform edit as a native replacement range for rich captions. @param next - New browser value. @returns Nothing. */
  SetText(next: string): void {
    const old = this.value;
    if (next === old) return;
    this.value = next;
    if (!this.note?.GetEditTextObject()) return;
    let first = 0;
    let last = old.length;
    let end = next.length;
    while (first < last && first < end && old[first] === next[first]) first++;
    while (last > first && end > first && old[last - 1] === next[end - 1]) {
      last--;
      end--;
    }
    this.changes.push({
      span: new ESelection(...paragraphOffset(old, first), ...paragraphOffset(old, last)),
      text: next.slice(first, end),
    });
  }

  /** Applies changed text through the existing Calc EditEngine so unaffected spans are retained. @param original - Stored edit object. @returns Owned updated caption. */
  private EditRichCaption(original: EditTextObject): EditTextObject {
    const engine = new ScEditEngineDefaulter(original.GetPool());
    try {
      engine.EnableUndo(false);
      engine.SetUpdateLayout(false);
      engine.SetText(original);
      for (const change of this.changes) {
        const input = unicode(change.text);
        try {
          engine.InsertText(engine.CreateSelection(change.span), input);
        } finally {
          input.dispose();
        }
      }
      return engine.CreateTextObject();
    } finally {
      engine.Dispose();
    }
  }

  /** Ends caption editing and records the native insert, edit or removal. @returns Nothing. */
  Finish(): void {
    const pos = this.position;
    if (
      this.shell.GetDocument() !== this.doc ||
      this.doc.GetNote(pos) !== this.note ||
      !isNoteEditable(this.shell, pos)
    )
      return;
    if (!this.value) {
      if (this.note) recordNoteReplacement(this.shell, pos, null);
      return;
    }
    if (this.value === this.initialText) {
      this.note?.AutoStamp();
      this.doc.FetchTable(pos.Tab())?.SetStreamValid(false);
      return;
    }
    const original = this.note?.GetEditTextObject();
    const rich = original ? this.EditRichCaption(original) : null;
    const next = this.note?.Clone() ?? new ScPostIt(false);
    if (rich) next.SetEditTextObject(rich);
    else next.SetText(pos, this.value);
    next.AutoStamp();
    recordNoteReplacement(this.shell, pos, next);
  }
}

/** Owns the current view's native note caption edit mode. */
export class ScNoteEditor {
  private active: ScNoteEditSession | null = null;
  private readonly listeners = new Set<() => void>();

  /** Returns the active browser caption snapshot. @returns Session. */
  GetSnapshot = (): ScNoteEditSession | null => this.active;

  /** Subscribes the grid to caption lifecycle changes. @param listener - Grid invalidation. @returns Cleanup. */
  Subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return /** Unsubscribes the grid. @returns Nothing. */ () => {
      this.listeners.delete(listener);
    };
  };

  /** Begins editing at the native cursor after committing the previous caption. @param shell - Document shell. @param position - Cursor cell. @returns Nothing. */
  Open(shell: ScDocShell, position: ScAddress): void {
    if (this.active) this.Close(this.active);
    if (!isNoteEditable(shell, position)) return;
    this.active = new ScNoteEditSession(shell, position);
    for (const listener of this.listeners) listener();
  }

  /** Completes the caption session once. @param session - Ending editor. @returns Nothing. */
  Close(session: ScNoteEditSession): void {
    if (this.active !== session) return;
    this.active = null;
    try {
      session.Finish();
    } finally {
      for (const listener of this.listeners) listener();
    }
  }
}
