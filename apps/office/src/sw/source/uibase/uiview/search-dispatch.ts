/** @fileoverview Writer adapter for the named Sfx formal arguments of ExecuteSearch. */
import type { SearchOptionsConfiguration } from "../../../../unotools/source/config/searchopt";
import { Any } from "../../../../cppu/inc/com/sun/star/uno/Any";
import { TransliterationFlags } from "../../../../i18nutil/inc/transliteration";
import { APPROXIMATE, REGEXP } from "../../../../offapi/com/sun/star/util/SearchAlgorithms2";
import { LEV_RELAXED, NORM_WORD_ONLY } from "../../../../offapi/com/sun/star/util/SearchFlags";
import * as MID from "../../../../svl/inc/memberid";
import { SvxSearchCmd } from "../../../../svl/inc/srchitem";
import { SvxSearchItem } from "../../../../svl/source/items/srchitem";
import { PropertyValue } from "../../../../udkapi/com/sun/star/beans/PropertyValue";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { getWriterSlotId } from "../../../sdi/swriter";
import { text } from "../../core/unocore/unocrsrhelper";
import type { SearchOptions2 } from "../../../../i18nutil/inc/searchopt";
import { Point, type ReadonlyPoint } from "../../../../tools/inc/gen";
import type { SearchAttrItemList } from "../../../../svx/source/dialog/srchdlg";

/** Native options accepted by the Similarity Search dialog. */
export interface WriterSimilarityOptions {
  readonly changedChars: number;
  readonly insertedChars: number;
  readonly deletedChars: number;
  readonly relaxed: boolean;
}

/** The browser-supported values carried by the native search item. */
export interface WriterSearchItem {
  readonly search: string;
  readonly replacement: string;
  readonly matchCase: boolean;
  readonly matchDiacritics: boolean;
  readonly matchKashida: boolean;
  readonly matchCharacterWidth: boolean;
  readonly useAsianOptions: boolean;
  readonly japaneseFlags: number;
  readonly wholeWords: boolean;
  readonly regularExpression: boolean;
  readonly similaritySearch: boolean;
  readonly styleSearch: boolean;
  readonly searchStyle: string;
  readonly replaceStyle: string;
  readonly similarity: WriterSimilarityOptions;
  readonly selection: boolean;
  readonly searchOptions?: SearchOptions2;
  readonly startPoint?: ReadonlyPoint | undefined;
  readonly searchInNotes?: boolean;
  readonly searchAttributes?: SearchAttrItemList | undefined;
  readonly replaceAttributes?: SearchAttrItemList | undefined;
}

/** The represented SvxSearchItem value exchanged by Writer search slots. */
export interface WriterSearchSlotItem extends WriterSearchItem {
  readonly command: SvxSearchCmd;
  readonly backward: boolean;
}

/** Arguments of FID_SEARCH_NOW. */
export interface WriterExecuteSearchArguments {
  readonly SearchItem: WriterSearchSlotItem;
  readonly Quiet?: boolean;
  readonly UseAttrItemList?: boolean;
}

const searchMembers = new Map<string, number>([
  ["StyleFamily", MID.MID_SEARCH_STYLEFAMILY],
  ["CellType", MID.MID_SEARCH_CELLTYPE],
  ["RowDirection", MID.MID_SEARCH_ROWDIRECTION],
  ["AllTables", MID.MID_SEARCH_ALLTABLES],
  ["SearchFiltered", MID.MID_SEARCH_SEARCHFILTERED],
  ["Backward", MID.MID_SEARCH_BACKWARD],
  ["Pattern", MID.MID_SEARCH_PATTERN],
  ["Content", MID.MID_SEARCH_CONTENT],
  ["AsianOptions", MID.MID_SEARCH_ASIANOPTIONS],
  ["AlgorithmType", MID.MID_SEARCH_ALGORITHMTYPE],
  ["SearchFlags", MID.MID_SEARCH_FLAGS],
  ["SearchString", MID.MID_SEARCH_SEARCHSTRING],
  ["ReplaceString", MID.MID_SEARCH_REPLACESTRING],
  ["Locale", MID.MID_SEARCH_LOCALE],
  ["ChangedChars", MID.MID_SEARCH_CHANGEDCHARS],
  ["DeletedChars", MID.MID_SEARCH_DELETEDCHARS],
  ["InsertedChars", MID.MID_SEARCH_INSERTEDCHARS],
  ["TransliterateFlags", MID.MID_SEARCH_TRANSLITERATEFLAGS],
  ["Command", MID.MID_SEARCH_COMMAND],
  ["SearchStartPointX", MID.MID_SEARCH_STARTPOINTX],
  ["SearchStartPointY", MID.MID_SEARCH_STARTPOINTY],
  ["SearchFormatted", MID.MID_SEARCH_SEARCHFORMATTED],
  ["AlgorithmType2", MID.MID_SEARCH_ALGORITHMTYPE2],
]);

/** Reads the named browser properties or an actual UNO property sequence in caller order. @param value - Request payload. @returns Named values. */
function* properties(value: object): Iterable<readonly [name: string, value: unknown]> {
  if (!Array.isArray(value)) {
    yield* Object.entries(value);
    return;
  }
  for (const property of value) {
    if (property instanceof PropertyValue) yield [text(property.Name), property.Value];
  }
}

/** Reads the source boolean argument, with fallback when it is absent or unconvertible. @param value - Argument value. @param fallback - Original default. @returns Boolean value. */
function readBool(value: unknown, fallback: boolean): boolean {
  if (value instanceof Any) {
    const output: [boolean] = [fallback];
    return value.extract(output, "bool") ? output[0] : fallback;
  }
  return typeof value === "boolean" ? value : fallback;
}

/** Reconstructs SID_SEARCH_ITEM from its formal arguments, retaining their native order. @param value - Request from Sfx. @param dialogDefaults - Current Writer dialog preferences. @param configuration - User search properties. @returns Search request if converted. */
export function TransformWriterSearchParameters(
  value: unknown,
  dialogDefaults: WriterSearchItem,
  configuration?: SearchOptionsConfiguration,
): WriterExecuteSearchArguments | undefined {
  if (typeof value !== "object" || value === null) return undefined;
  const args = [...properties(value)];
  const whole = args.filter(
    /** Finds the complete formal SearchItem arguments. @param property - Named argument. @returns Whether it carries the whole item. */
    ([name]) => name === "SearchItem",
  );
  const item = new SvxSearchItem(
    getWriterSlotId(WRITER_COMMAND_IDS.searchProperties),
    configuration,
  );
  let projected: WriterSearchSlotItem | undefined;
  if (whole.length > 0) {
    for (const [, argument] of whole) {
      if (argument instanceof SvxSearchItem)
        projected = ProjectWriterSearchItem(argument, dialogDefaults);
      else if (argument instanceof Any || Array.isArray(argument)) {
        if (item.PutValue(argument, 0)) projected = ProjectWriterSearchItem(item, dialogDefaults);
      } else if (typeof argument === "object" && argument !== null && "search" in argument)
        projected = argument as WriterSearchSlotItem;
    }
  } else {
    let converted = false;
    for (const [name, argument] of args) {
      if (!name.startsWith("SearchItem.")) continue;
      const member = searchMembers.get(name.slice("SearchItem.".length));
      // TransformParameters retains the result from the last recognized member.
      if (member !== undefined) converted = item.PutValue(argument, member);
    }
    if (converted) projected = ProjectWriterSearchItem(item, dialogDefaults);
  }
  const quiet = args.find(
    /** Finds the first Quiet formal argument. @param property - Named argument. @returns Whether it supplies Quiet. */
    ([name]) => name === "Quiet",
  );
  const useAttrItemList = args.find(
    /** Finds the first attribute-list formal argument. @param property - Named argument. @returns Whether it controls attribute-list use. */
    ([name]) => name === "UseAttrItemList",
  );
  return projected
    ? {
        SearchItem: projected,
        Quiet: readBool(quiet?.[1], false),
        UseAttrItemList: readBool(useAttrItemList?.[1], true),
      }
    : undefined;
}

/** Copies a native pooled search item into the represented Writer execution options. @param item - Native search item. @param dialogDefaults - Current Writer dialog preferences. @returns Accepted execution item. */
export function ProjectWriterSearchItem(
  item: SvxSearchItem,
  dialogDefaults: WriterSearchItem,
): WriterSearchSlotItem | undefined {
  const command = item.GetCommand();
  if (command < SvxSearchCmd.FIND || command > SvxSearchCmd.REPLACE_ALL) return undefined;
  const options = item.GetSearchOptions();
  const pattern = item.QueryValue(MID.MID_SEARCH_PATTERN) === true;
  const search = text(options.searchString),
    replacement = text(options.replaceString);
  const flags = options.transliterateFlags;
  return {
    ...dialogDefaults,
    search,
    replacement,
    command,
    backward: item.QueryValue(MID.MID_SEARCH_BACKWARD) === true,
    matchCase: !(flags & TransliterationFlags.IGNORE_CASE),
    matchDiacritics: !(flags & TransliterationFlags.IGNORE_DIACRITICS_CTL),
    matchKashida: !(flags & TransliterationFlags.IGNORE_KASHIDA_CTL),
    matchCharacterWidth: !(flags & TransliterationFlags.IGNORE_WIDTH),
    useAsianOptions: item.QueryValue(MID.MID_SEARCH_ASIANOPTIONS) === true,
    wholeWords: Boolean(options.searchFlag & NORM_WORD_ONLY),
    regularExpression: options.AlgorithmType2 === REGEXP,
    similaritySearch: options.AlgorithmType2 === APPROXIMATE,
    similarity: {
      changedChars: options.changedChars,
      deletedChars: options.deletedChars,
      insertedChars: options.insertedChars,
      relaxed: Boolean(options.searchFlag & LEV_RELAXED),
    },
    styleSearch: pattern,
    searchStyle: pattern ? search : "",
    replaceStyle: pattern ? replacement : "",
    selection: item.GetSelection(),
    searchOptions: options,
    startPoint: item.HasStartPoint()
      ? new Point(item.GetStartPointX(), item.GetStartPointY())
      : undefined,
    searchInNotes: item.GetNotes(),
  };
}
