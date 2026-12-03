/** @fileoverview Native external area source resolution and range placement. */
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange, ScRefFlags } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";

/** Native synthetic total-range entry for CSV data. */
export const CSV_ALL = "CSV_all";

/** Finds a source range using the native global-name, database-name and address precedence. @param source - Detached source workbook. @param name - External range expression. @returns Native range, when resolved. */
export function FindExtRange(source: ScDocument, name: string): ScRange | undefined {
  const key = name.toUpperCase();
  const result = new ScRange();
  const named = source.GetRangeName()?.findByUpperName(key);
  if (named?.IsValidReference(result)) return result;
  const database = source.GetDBCollection().getNamedDBs().findByUpperName(key);
  if (database) return new ScRange(database.GetArea());
  const value = unicode(name);
  try {
    const details = new ScAddress.Details(source.GetAddressConvention(), 0, 0);
    return result.ParseAny(value, source, details) & ScRefFlags.VALID ? result : undefined;
  } finally {
    value.dispose();
  }
}

/** Associates a source range with the destination where the native link copies it. */
export interface ScLinkedAreaPlacement {
  readonly source: ScRange;
  readonly destination: ScRange;
}

/** Resolves the supplied range list and computes external data placement including the one blank row between source ranges. @param source - Detached source workbook. @param names - Original semicolon-delimited range list. @param csv - Source is loaded through the CSV filter. @param origin - Worksheet destination. @returns The resolved paste areas and their enclosing range. */
export function GetLinkedAreaLayout(
  source: ScDocument,
  names: string,
  csv: boolean,
  origin: ScAddress,
): Readonly<{ area: ScRange; placements: readonly ScLinkedAreaPlacement[] }> | undefined {
  const ranges: ScRange[] = [];
  if (csv && names === CSV_ALL) {
    const col: [number] = [0];
    const row: [number] = [0];
    if (source.GetCellArea(0, col, row)) ranges.push(new ScRange(0, 0, 0, col[0], row[0], 0));
  } else {
    for (const name of names.split(";")) {
      const range = FindExtRange(source, name);
      if (range && range.aStart.Tab() === range.aEnd.Tab()) ranges.push(range);
    }
  }
  if (!ranges.length) return undefined;
  const placements: ScLinkedAreaPlacement[] = [];
  const [col, startRow, tab] = origin.GetVars();
  let row = startRow;
  let lastCol = col;
  for (const range of ranges) {
    const right = col + range.aEnd.Col() - range.aStart.Col();
    const bottom = row + range.aEnd.Row() - range.aStart.Row();
    if (!source.FetchTable(range.aStart.Tab())) return undefined;
    placements.push({ source: range, destination: new ScRange(col, row, tab, right, bottom, tab) });
    lastCol = Math.max(lastCol, right);
    row = bottom + 2;
  }
  return { area: new ScRange(origin, new ScAddress(lastCol, row - 2, tab)), placements };
}
