/** @fileoverview Calc workbook cell note access and comment-person ownership. */
import type { ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScRangeList } from "../../../inc/rangelst";
import { ScPostIt, type NoteEntry, type ScPersonData } from "../../../inc/postit";

/** Gets the independent cell note. @param this - Actual workbook. @param position - Cell address. @returns Borrowed note. */
export function GetNote(this: ScDocument, position: ScAddress): ScPostIt | null {
  return this.FetchTable(position.Tab())?.GetNote(position.Col(), position.Row()) ?? null;
}

/** Indicates whether the cell owns a note. @param this - Actual workbook. @param position - Cell address. @returns Whether a note exists. */
export function HasNote(this: ScDocument, position: ScAddress): boolean {
  return this.GetNote(position) !== null;
}

/** Places a note in the sheet's native column store. @param this - Actual workbook. @param position - Cell address. @param note - Owned note. @returns Nothing. */
export function SetNote(this: ScDocument, position: ScAddress, note: ScPostIt | null): void {
  const table = this.FetchTable(position.Tab());
  if (table) table.SetNote(position.Col(), position.Row(), note);
  else note?.Dispose();
}

/** Returns the existing note or creates an initially empty one. @param this - Actual workbook. @param position - Cell address. @returns Native note or null for an invalid address. */
export function GetOrCreateNote(this: ScDocument, position: ScAddress): ScPostIt | null {
  if (!this.ValidColRow(position.Col(), position.Row()) || !this.FetchTable(position.Tab()))
    return null;
  const existing = this.GetNote(position);
  if (existing) return existing;
  const note = new ScPostIt();
  this.SetNote(position, note);
  return note;
}

/** Keeps the first native document person with an authored ID. @param this - Actual workbook. @param person - Person data. @returns Nothing. */
export function AddPerson(this: ScDocument, person: ScPersonData): void {
  if (!this.GetPersonById(person.maId)) this["maPersonList"].push({ ...person });
}

/** Borrows one represented comment person by ID. @param this - Actual workbook. @param id - Original person ID. @returns Person or null. */
export function GetPersonById(this: ScDocument, id: string): ScPersonData | null {
  return (
    this["maPersonList"].find(
      /** Matches a person using the original exact ID. @param person - Candidate. @returns Whether the ID matches. */
      (person) => person.maId === id,
    ) ?? null
  );
}

/** Collects borrowed native note entries for a sheet. @param this - Actual workbook. @param tab - Sheet. @param notes - Output vector. @returns Nothing. */
export function GetAllNoteEntries(this: ScDocument, tab: number, notes: NoteEntry[]): void {
  this.FetchTable(tab)?.GetAllNoteEntries(notes);
}

/** Visits the original range list in range and sheet order. @param this - Actual workbook. @param ranges - Native ranges. @param notes - Output vector. @returns Nothing. */
export function GetNotesInRange(this: ScDocument, ranges: ScRangeList, notes: NoteEntry[]): void {
  for (const range of ranges)
    for (let tab = range.aStart.Tab(); tab <= range.aEnd.Tab(); tab++)
      this.FetchTable(tab)?.GetNotesInRange(range, notes);
}

/** Checks only the independent note store for the native overwrite question. @param this - Workbook. @param col1 - First column. @param row1 - First row. @param col2 - Last column. @param row2 - Last row. @param tab - Sheet. @returns Whether the range has no comments. */
export function IsNotesBlockEmpty(
  this: ScDocument,
  col1: number,
  row1: number,
  col2: number,
  row2: number,
  tab: number,
): boolean {
  return this.FetchTable(tab)?.IsNotesBlockEmpty(col1, row1, col2, row2) ?? false;
}
