/** @fileoverview Shared catalog selection for the Calc Function Wizard and Functions sidebar. */
import { TextSearch } from "../../../../unotools/source/i18n/textsearch";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import type { ScAppOptions } from "../../../inc/appoptio";
import { ScFunctionList, type ScFuncDesc } from "../../core/data/funcdesc";

/** Category choices in the source FuncPage and ScFunctionMgr order. */
export const ScFunctionCategories = [
  "Last Used",
  "Favorites",
  "All",
  "Database",
  "Date&Time",
  "Financial",
  "Information",
  "Logical",
  "Mathematical",
  "Array",
  "Statistical",
  "Spreadsheet",
  "Text",
  "Add-in",
] as const;

/** Sidebar and Wizard position of the original All entry. */
export const ALL_FUNCTION_CATEGORY = 2;

/** Lists the original category using the source catalog and weighted search. @param options - Calc application options. @param index - Native category control position. @param query - Search field contents. @param similar - Native similarity mode. @returns Ordered function descriptors. */
export function GetFunctionList(
  options: ScAppOptions,
  index: number,
  query: string,
  similar: boolean,
): readonly ScFuncDesc[] {
  if (index === 0)
    return options.GetLRUFuncList().flatMap(
      /** Resolves available functions in native history order. @param id - Stored opcode. @returns Represented function. */
      (id) =>
        ScFunctionList.filter(
          /** Matches the application-wide stored function ID. @param entry - Native descriptor. @returns Whether selected. */
          (entry) => entry.opcode === id,
        ),
    );
  const find = query.toUpperCase();
  const results: { entry: ScFuncDesc; score: [number, number] }[] = [];
  for (const entry of ScFunctionList) {
    if (index === 1 && !options.GetFavouritesList().has(entry.opcode)) continue;
    if (index > ALL_FUNCTION_CATEGORY && entry.category !== index - ALL_FUNCTION_CATEGORY) continue;
    const score: [number, number] = [0, 0];
    if (find && index !== 1 && !MatchFunctionName(entry.name, find, similar, score)) continue;
    results.push({ entry, score });
  }
  return results
    .sort(
      /** Orders the composite native search scores and then the function names. @param left - First result. @param right - Second result. @returns Sort order. */
      (left, right) =>
        left.score[0] - right.score[0] ||
        left.score[1] - right.score[1] ||
        left.entry.name.localeCompare(right.entry.name),
    )
    .map(
      /** Reads the ordered descriptor. @param result - Ranked match. @returns Native function. */
      (result) => result.entry,
    );
}

/** Applies the original literal or weighted function name search. @param name - Native function. @param query - Uppercase search text. @param similar - Whether weighted search is enabled. @param score - Native output scores. @returns Whether to display the function. */
function MatchFunctionName(
  name: string,
  query: string,
  similar: boolean,
  score: [number, number],
): boolean {
  if (!similar) return name.includes(query) || query.includes(name);
  const source = unicode(name),
    key = unicode(query);
  try {
    return TextSearch.SimilaritySearch(source, key, score);
  } finally {
    source.dispose();
    key.dispose();
  }
}
