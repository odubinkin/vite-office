/** @fileoverview Native SC_DB_MAKE database resolution for worksheet sort commands. */
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { STR_DB_LOCAL_NONAME } from "../../../inc/globalnames";
import { RemoveDBHeaderFlags } from "../../core/data/document10.dbdata";
import { ScDBData } from "../../core/tool/dbdata";
import { HasColHeader } from "../view/dbfunc.autofilter";

/** Detects a contiguous data region using the original document-area expansion. @param doc - Workbook. @param range - Seed. @returns Expanded range. */
export function GetContiguousDataArea(doc: ScDocument, range: ScRange): ScRange {
  const [left, top, tab, right, bottom] = range.GetVars();
  const col1: [number] = [left];
  const row1: [number] = [top];
  const col2: [number] = [right];
  const row2: [number] = [bottom];
  doc.GetDataArea(tab, col1, row1, col2, row2, false, false);
  return new ScRange(col1[0], row1[0], tab, col2[0], row2[0], tab);
}

/** Tracks the source database owner and the old sheet-local range available to CancelAutoDBRange. */
export interface ScMakeDBRange {
  readonly database: ScDBData;
  readonly previous: ScDBData | undefined;
}

/** Looks up a native database from the exact rectangle or nearby cursor. @param doc - Workbook. @param marked - Original selection. @returns Borrowed definition. */
export function FindDBData(doc: ScDocument, marked: ScRange): ScDBData | null {
  const [left, top, tab, right, bottom] = marked.GetVars();
  const collection = doc.GetDBCollection();
  return (
    collection.GetDBAtArea(tab, left, top, right, bottom) ??
    collection.GetDBNearCursor(marked.aStart)
  );
}

/** Gets the named, sheet-local or temporary database range for the marked cells. @param doc - Workbook. @param marked - Original simple selection or cursor. @returns Resolved database and previous unnamed state. */
export function GetDBData(doc: ScDocument, marked: ScRange): ScMakeDBRange {
  const tab = marked.aStart.Tab();
  const candidate = FindDBData(doc, marked);
  const selected = !marked.aStart.equals(marked.aEnd);
  if (candidate) {
    const original = candidate.GetArea();
    if (selected && original.equals(marked)) return { database: candidate, previous: undefined };
    if (!selected) {
      if (candidate.GetName() !== STR_DB_LOCAL_NONAME)
        return { database: candidate, previous: undefined };
      const contiguous = GetContiguousDataArea(doc, marked);
      if (
        original.aStart.equals(contiguous.aStart) &&
        original.aEnd.Col() === contiguous.aEnd.Col()
      ) {
        candidate.SetArea(contiguous);
        return { database: candidate, previous: undefined };
      }
    }
  }

  const area = selected ? marked : GetContiguousDataArea(doc, marked);
  const oldLocal = doc.GetAnonymousDBData(tab);
  const owner = oldLocal?.HasAutoFilter() ? undefined : tab;
  const old = doc.GetAnonymousDBData(owner);
  const previous = owner !== undefined ? old?.Clone() : undefined;
  const original = old?.GetArea();
  if (old && owner !== undefined && original) RemoveDBHeaderFlags(doc, original);
  const header =
    HasColHeader(doc, area) ||
    Boolean(
      old?.HasHeader() &&
      original &&
      original.aStart.Tab() === tab &&
      area.aStart.Row() === original.aStart.Row() &&
      area.aStart.Col() <= original.aEnd.Row() &&
      original.aStart.Row() <= area.aEnd.Col(),
    );
  const database = new ScDBData(STR_DB_LOCAL_NONAME, area, true, header);
  doc.SetAnonymousDBData(owner, database);
  return { database, previous };
}
