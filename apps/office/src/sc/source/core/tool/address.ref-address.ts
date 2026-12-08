/** @fileoverview Original local reference conversion into ScRefAddress with independent relative flags. */
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import {
  ScAddress,
  ScRange,
  ScRefAddress,
  ScRefFlags,
  type ScAddressDetails,
} from "../../../inc/address";
import type { ScAddressDocument } from "./address";

/** Converts a source reference only when no external file qualifier was given. @param doc - Workbook address owner. @param source - Entered reference. @param defaultTab - Unqualified reference sheet. @param details - Address convention. @param first - First reference output. @param last - Optional end reference output. @returns Whether conversion succeeded. */
function ConvertRef(
  doc: ScAddressDocument,
  source: string,
  defaultTab: number,
  details: ScAddressDetails,
  first: ScRefAddress,
  last?: ScRefAddress,
): boolean {
  let quoted = false;
  for (const char of source) {
    if (char === "'") quoted = !quoted;
    else if (!quoted && char === "#") return false;
  }
  const start = new ScAddress(0, 0, defaultTab);
  const range = last ? new ScRange(start) : undefined;
  const value = unicode(source);
  let flags: ScRefFlags;
  try {
    flags = (range ?? start).Parse(value, doc, details);
  } finally {
    value.dispose();
  }
  if (!(flags & ScRefFlags.VALID)) return false;
  first.Set(
    range?.aStart ?? start,
    !(flags & ScRefFlags.COL_ABS),
    !(flags & ScRefFlags.ROW_ABS),
    !(flags & ScRefFlags.TAB_ABS),
  );
  if (last && range)
    last.Set(
      range.aEnd,
      !(flags & ScRefFlags.COL2_ABS),
      !(flags & ScRefFlags.ROW2_ABS),
      !(flags & ScRefFlags.TAB2_ABS),
    );
  return true;
}

/** Converts an internal single cell. @param doc - Workbook address owner. @param source - Reference. @param defaultTab - Unqualified reference sheet. @param result - Reference output. @param details - Address convention. @returns Whether conversion succeeded. */
export function ConvertSingleRef(
  doc: ScAddressDocument,
  source: string,
  defaultTab: number,
  result: ScRefAddress,
  details: ScAddressDetails,
): boolean {
  return ConvertRef(doc, source, defaultTab, details, result);
}

/** Converts an internal range preserving both endpoints' relative flags. @param doc - Workbook address owner. @param source - Reference. @param defaultTab - Unqualified reference sheet. @param first - First cell. @param last - Last cell. @param details - Address convention. @returns Whether conversion succeeded. */
export function ConvertDoubleRef(
  doc: ScAddressDocument,
  source: string,
  defaultTab: number,
  first: ScRefAddress,
  last: ScRefAddress,
  details: ScAddressDetails,
): boolean {
  return ConvertRef(doc, source, defaultTab, details, first, last);
}
