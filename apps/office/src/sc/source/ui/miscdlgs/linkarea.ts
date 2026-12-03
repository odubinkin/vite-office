/** @fileoverview Native External Data dialog's source range list. */
import type { ScDocument } from "../../../inc/document";
import { CSV_ALL } from "../docshell/arealink.source";

/** Lists the source file's global and database names in the original dialog order. @param source - Actual loaded document. @param csv - Whether the CSV filter supplied the file. @returns Native source rows. */
export function UpdateSourceRanges(source: ScDocument, csv: boolean): string[] {
  const result = csv ? [CSV_ALL] : [];
  const names = [...(source.GetRangeName() ?? [])];
  names.sort(
    /** Uses the source insertion indices rather than alphabetic map order. @param left - First name. @param right - Second name. @returns Original order. */
    (left, right) => left.GetIndex() - right.GetIndex(),
  );
  for (const entry of names) result.push(entry.name);
  for (const entry of source.GetDBCollection().getNamedDBs()) result.push(entry.GetName());
  return result;
}
