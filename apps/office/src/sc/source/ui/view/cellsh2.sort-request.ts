/** @fileoverview Original DataSort Basic and UNO slot argument decoding. */
import type { SfxRequest } from "../../../../sfx2/source/control/request";
import { FN_PARAM_1 } from "../../../../sfx2/source/doc/objserv";
import { SfxUnoAnyItem } from "../../../../sfx2/source/view/frame";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SfxInt32Item, SfxUInt16Item } from "../../../../svl/source/items/intitem";
import { ScSortKeyState, ScSortNumberBehavior, type ScSortParam } from "../../core/data/sortparam";

export const SID_SORT = 26330;
const parameter = 26300;

/** Reads original Basic slot items and equivalent UNO dispatch properties. @param request - Sfx request with arguments. @param sort - Native parameter to update. @returns Nothing. */
export function ReadSortRequest(request: SfxRequest, sort: ScSortParam): void {
  const items = request.GetArgs();
  const uno = items
    .find(
      /** Reads the dispatch property owner. @param item - Original argument. @returns Whether it is a UNO payload. */
      (item): item is SfxUnoAnyItem => item instanceof SfxUnoAnyItem,
    )
    ?.GetValue();
  const properties = uno && typeof uno === "object" ? (uno as Record<string, unknown>) : {};

  /** Reads a named or typed numeric sort argument. @param name - Native property name. @param which - Native WhichId. @returns Integer when provided. */
  function number(name: string, which: number): number | undefined {
    const item = items.find(
      /** Locates the original argument by WhichId. @param field - Pool item. @returns Matching argument. */
      (field) => field.Which() === which,
    );
    if (item instanceof SfxInt32Item || item instanceof SfxUInt16Item) return item.GetValue();
    const value = properties[name];
    const parsed =
      typeof value === "number" || (typeof value === "string" && value.trim())
        ? Number(value)
        : NaN;
    return Number.isInteger(parsed) && parsed >= -2147483648 && parsed <= 2147483647
      ? parsed
      : undefined;
  }

  /** Reads the original typed or URL boolean argument. @param name - Native property name. @param which - Native WhichId. @returns Boolean when provided. */
  function flag(name: string, which: number): boolean | undefined {
    const item = items.find(
      /** Locates the original boolean item. @param field - Pool item. @returns Matching argument. */
      (field) => field.Which() === which,
    );
    if (item instanceof SfxBoolItem) return item.GetValue();
    const value = properties[name];
    if (value === true || value === "true") return true;
    if (value === false || value === "false") return false;
  }

  sort.bInplace = true;
  sort.bByRow = flag("ByRows", parameter) ?? sort.bByRow;
  sort.bHasHeader = flag("HasHeader", parameter + 1) ?? sort.bHasHeader;
  sort.bCaseSens = flag("CaseSensitive", parameter + 2) ?? sort.bCaseSens;
  const extras = sort.aDataAreaExtras;
  extras.mbCellFormats = flag("IncludeAttribs", parameter + 3) ?? extras.mbCellFormats;
  extras.mbCellNotes = flag("IncludeComments", parameter + 6) ?? extras.mbCellNotes;
  extras.mbCellDrawObjects = flag("IncludeImages", parameter + 7) ?? extras.mbCellDrawObjects;
  const list = number("UserDefIndex", parameter + 4);
  if (list !== undefined) {
    sort.bUserDef = list !== 0;
    if (list > 0) sort.nUserIndex = list - 1;
  }
  const natural = flag("NaturalSort", parameter + 5);
  if (natural !== undefined)
    sort.eSortNumberBehavior = natural
      ? ScSortNumberBehavior.DOUBLE
      : ScSortNumberBehavior.ALPHA_NUMERIC;
  const mode = number("NumberBehavior", parameter + 8);
  if (mode !== undefined)
    sort.eSortNumberBehavior = mode >= 0 && mode <= 2 ? mode : ScSortNumberBehavior.ALPHA_NUMERIC;
  for (let index = 0; index < 3; index++) {
    const key = (sort.maKeyState[index] ??= new ScSortKeyState());
    const field = number("Col" + (index + 1), FN_PARAM_1 + index * 2) ?? 0;
    key.bDoSort = field !== 0;
    key.nField = Math.max(0, field - 1);
    key.bAscending = flag("Ascending" + (index + 1), FN_PARAM_1 + index * 2 + 1) ?? key.bAscending;
  }
}
