/** @fileoverview Calc Navigator source tree collection over real sheet, range and note owners. */
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { NoteEntry } from "../../../inc/postit";
import { ScAreaLink } from "../docshell/arealink";

/** One sheet in the native Navigator, including scenario entries routed to their base tab. */
export interface ScNavigatorSheet {
  readonly tab: number;
  readonly destination: number;
  readonly name: string;
}

/** Lists all original sheets while retaining an owning base for scenario navigation. @param doc - Active workbook. @returns Sheet nodes in native order. */
export function GetTableNames(doc: ScDocument): ScNavigatorSheet[] {
  const sheets: ScNavigatorSheet[] = [];
  let destination = 0;
  for (let tab = 0; tab < doc.GetTableCount(); tab++) {
    const table = doc.FetchTable(tab);
    if (!table) continue;
    if (!table.IsScenario()) destination = tab;
    sheets.push({ tab, destination, name: text(table.GetName()) });
  }
  return sheets;
}

/** Projects distinct valid range references with the native visible scope suffix. @param doc - Active workbook. @param sheets - Current sheet names. @returns Sorted display names. */
export function GetAreaNames(doc: ScDocument, sheets: readonly ScNavigatorSheet[]): string[] {
  const names = new Set<string>();
  const range = new ScRange();
  for (const entry of doc.GetRangeName() ?? [])
    if (entry.IsValidReference(range)) names.add(entry.name);
  for (const sheet of sheets)
    for (const entry of doc.GetRangeName(sheet.tab) ?? [])
      if (entry.IsValidReference(range)) names.add(`${entry.name} (${sheet.name})`);
  return [...names].sort();
}

/** Collects native comments in tab and cell order. @param doc - Active workbook. @returns Borrowed note entries. */
export function GetNoteStrings(doc: ScDocument): NoteEntry[] {
  const notes: NoteEntry[] = [];
  for (let tab = 0; tab < doc.GetTableCount(); tab++) doc.GetAllNoteEntries(tab, notes);
  return notes;
}

/** Enumerates the linked area entries in native registration order. @param doc - Active workbook. @returns Native linked areas. */
export function GetLinkNames(doc: ScDocument): readonly ScAreaLink[] {
  const links = doc.GetDocLinkManager().getExistingLinkManager()?.GetLinks() ?? [];
  return links.filter(
    /** Includes only areas from the shared link manager. @param link - Registered client. @returns Whether it owns an area. */
    (link): link is ScAreaLink => link instanceof ScAreaLink,
  );
}
