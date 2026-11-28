/** @fileoverview Native document-side note replacement and shared caption history. */
import { ScPostIt } from "../../../inc/postit";
import type { ScAddress } from "../../../inc/address";
import type { ScDocShell } from "../docshell/docsh";
import { Operation, OperationType } from "./Operation";
import { ScUndoReplaceNote } from "../undo/undocell";

/** Tests editability using the same single-cell eligibility as the original note operations. @param shell - Active shell. @param position - Note cell. @returns Whether the note is editable. */
export function isNoteEditable(shell: ScDocShell, position: ScAddress): boolean {
  const [col, row, tab] = position.GetVars();
  return shell.GetDocument().IsBlockEditable(tab, col, row, col, row);
}

/** Installs the new note and records independent source snapshots. @param shell - Document shell. @param position - Note cell. @param replacement - Owned replacement or null. @returns Nothing. */
export function recordNoteReplacement(
  shell: ScDocShell,
  position: ScAddress,
  replacement: ScPostIt | null,
): void {
  const doc = shell.GetDocument();
  const previous = doc.GetNote(position);
  const action = new ScUndoReplaceNote(
    position,
    previous?.Clone() ?? null,
    replacement?.Clone() ?? null,
  );
  doc.SetNote(position, replacement);
  shell.GetUndoManager().AddUndoAction(action);
  doc.FetchTable(position.Tab())?.SetStreamValid(false);
  shell.SetDocumentModified();
}

/** Executes typed ReplaceNote with the original hidden caption and retained note ID. */
export class ReplaceNoteTextOperation extends Operation {
  /** Borrows the document and native command arguments. @param shell - Document shell. @param position - Note cell. @param value - Replacement text. @param author - Optional author. @param date - Optional date. @param api - Original API mode. @returns Operation. */
  constructor(
    private readonly shell: ScDocShell,
    private readonly position: ScAddress,
    private readonly value: string,
    private readonly author?: string,
    private readonly date?: string,
    api = false,
  ) {
    super(OperationType.ReplaceNoteText, false, api);
  }

  /** Applies the original insertion or removal after testing cell editability. @returns Whether the request was editable. */
  protected override runImplementation(): boolean {
    if (!isNoteEditable(this.shell, this.position)) {
      if (!this.mbApi) this.shell.ErrorMessage("Protected cells can not be modified.");
      return false;
    }
    const doc = this.shell.GetDocument();
    const previous = doc.GetNote(this.position);
    if (!this.value && !previous) {
      doc.FetchTable(this.position.Tab())?.SetStreamValid(false);
      this.shell.SetDocumentModified();
      return true;
    }
    const note = this.value ? new ScPostIt(false, this.value, previous?.GetId()) : null;
    if (this.author !== undefined) note?.SetAuthor(this.author);
    if (this.date !== undefined) note?.SetDate(this.date);
    recordNoteReplacement(this.shell, this.position, note);
    return true;
  }
}
