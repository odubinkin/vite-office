/** @fileoverview Original Calc sort-criteria and sort-options page data exchange. */
import { LANGUAGE_DONTKNOW, LANGUAGE_SYSTEM } from "../../../../i18nlangtag/inc/lang";
import { LanguageTag } from "../../../../i18nlangtag/inc/languagetag";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { languageEntries } from "../../../../svtools/source/misc/langtab";
import { GetSortCollations } from "../../core/data/sortcollator";
import { ScAddress, ScRefFlags } from "../../../inc/address";
import { ScSortKeyState, ScSortNumberBehavior, type ScSortParam } from "../../core/data/sortparam";
import { ScAreaNameIterator, ScRangeStringConverter } from "../../core/tool/rangeutl";
import type { ScUserList } from "../../core/tool/userlist";
import type { ScViewData } from "../view/viewdata";

/** Original Criteria page: sheet-derived field choices and an expandable ordered list of keys. */
export class ScTabPageSortFields {
  /** Reads native sort keys and initializes the cursor-derived default when no previous key was active. @param view - Active sheet view. @param data - Dialog's shared values. @returns Criteria page. */
  constructor(
    private readonly view: ScViewData,
    readonly data: ScSortParam,
  ) {
    while (data.maKeyState.length < 3) data.maKeyState.push(new ScSortKeyState());
    if (!data.maKeyState[0]?.bDoSort) {
      const key = new ScSortKeyState();
      const offset = Math.max(0, Math.min(view.GetCurX(), data.nCol2) - data.nCol1);
      key.nField = data.bByRow ? data.nCol1 + offset : data.nRow1 + offset;
      key.bDoSort = key.nField <= (data.bByRow ? data.nCol2 : data.nRow2);
      data.maKeyState[0] = key;
      for (const next of data.maKeyState.slice(1)) {
        next.bDoSort = false;
        next.bAscending = true;
      }
    }
    this.UpdateKeyCount();
  }

  /** Supplies original field captions from the actual header or coordinate label. @returns Available source fields. */
  GetFields(): readonly { index: number; label: string }[] {
    const { nCol1, nCol2, nRow1, nRow2, nSourceTab, bByRow, bHasHeader } = this.data;
    const doc = this.view.GetDocument();
    const first = bByRow ? nCol1 : nRow1;
    const last = Math.min(
      first + doc.GetSheetLimits().GetMaxColCount() - 1,
      bByRow ? (doc.FetchTable(nSourceTab)?.ClampToAllocatedColumns(nCol2) ?? nCol2) : nRow2,
    );
    const fields = [];
    for (let index = first; index <= last; index++) {
      const address = new ScAddress(bByRow ? index : nCol1, bByRow ? nRow1 : index, nSourceTab);
      const header = bHasHeader ? doc.GetString(address) : undefined;
      const label =
        header && !header.isEmpty()
          ? header
          : address.Format(bByRow ? ScRefFlags.COL_VALID : ScRefFlags.ROW_VALID);
      fields.push({ index, label: text(label) });
      if (label !== header) label.dispose();
      header?.dispose();
    }
    return fields;
  }

  /** Preserves the selected menu positions while switching the original sort direction. @param byRow - Whether to sort rows. @returns Nothing. */
  SetDirection(byRow: boolean): void {
    const data = this.data;
    if (byRow === data.bByRow) return;
    const oldStart = data.bByRow ? data.nCol1 : data.nRow1;
    data.bByRow = byRow;
    const first = byRow ? data.nCol1 : data.nRow1;
    const fields = new Set(
      this.GetFields().map(
        /** Reads the native ordinal field. @param field - Original field. @returns Coordinate. */
        (field) => field.index,
      ),
    );
    for (const key of data.maKeyState) {
      key.nField += first - oldStart;
      key.bDoSort &&= fields.has(key.nField);
    }
  }

  /** Sets one active field and clears following keys when the source field becomes undefined. @param index - Sort key position. @param field - Absolute row or column, when selected. @returns Nothing. */
  SetField(index: number, field: number | undefined): void {
    const key = this.data.maKeyState[index];
    if (!key) return;
    key.bDoSort = field !== undefined;
    key.nField = field ?? 0;
    if (field === undefined)
      for (const next of this.data.maKeyState.slice(index + 1)) {
        next.nField = 0;
        next.bDoSort = false;
      }
    this.UpdateKeyCount();
  }

  /** Sets the native header checkbox. @param value - Whether the range has labels. @returns Nothing. */
  SetHeader(value: boolean): void {
    this.data.bHasHeader = value;
  }

  /** Sets the original key's direction radio. @param index - Sort key position. @param value - Whether the key is ascending. @returns Nothing. */
  SetAscending(index: number, value: boolean): void {
    const key = this.data.maKeyState[index];
    if (key) key.bAscending = value;
  }

  /** Keeps the original last undefined criterion. @returns Nothing. */
  private UpdateKeyCount(): void {
    const keys = this.data.maKeyState;
    if (keys.at(-1)?.bDoSort) keys.push(new ScSortKeyState());
  }
}

/** Original options-page values, native named targets and copy-address verification. */
export class ScTabPageSortOptions {
  destination = "";
  naturalMode = ScSortNumberBehavior.DOUBLE;
  readonly destinations: readonly { name: string; address: string }[];
  readonly lists: readonly string[];

  /** Initializes the original available named areas, locale options and custom lists. @param view - Active sheet view. @param data - Dialog's shared values. @param custom - Original application lists. @returns Options page. */
  constructor(
    private readonly view: ScViewData,
    readonly data: ScSortParam,
    custom?: ScUserList,
  ) {
    const doc = view.GetDocument();
    const convention = doc.GetAddressConvention();
    this.destinations = Array.from(
      ScAreaNameIterator(doc),
      /** Projects the original first cell of each named area. @param entry - Native named range. @returns Destination name and reference. */
      ([name, range]) => ({
        name,
        address: ScRangeStringConverter.GetStringFromAddress(range.aStart, doc, convention),
      }),
    );
    this.lists = Array.from(
      custom ?? [],
      /** Exposes original list text. @param list - Active list. @returns Caption. */ (list) =>
        list.GetString(),
    );
    if (!data.bInplace) {
      const address = new ScAddress(data.nDestCol, data.nDestRow, data.nDestTab);
      const value = address.Format(
        view.CurrentTabForData() === data.nDestTab ? ScRefFlags.ADDR_ABS : ScRefFlags.ADDR_ABS_3D,
        doc,
        new ScAddress.Details(convention),
      );
      this.destination = text(value);
      value.dispose();
    }
    if (!data.bUserDef) data.nUserIndex = 0;
    if (data.eSortNumberBehavior !== ScSortNumberBehavior.ALPHA_NUMERIC)
      this.naturalMode = data.eSortNumberBehavior;
  }

  /** Sets a native option on the shared sort item. @param name - Sort option. @param value - Accepted control value. @returns Nothing. */
  SetOption<K extends "bCaseSens" | "bInplace" | "bUserDef" | "nUserIndex" | "aCollatorAlgorithm">(
    name: K,
    value: ScSortParam[K],
  ): void {
    this.data[name] = value;
  }

  /** Updates one inclusion control. @param name - Original inclusion flag. @param value - Checked state. @returns Nothing. */
  SetExtra(name: keyof ScSortParam["aDataAreaExtras"], value: boolean): void {
    this.data.aDataAreaExtras[name] = value;
  }

  /** Enables natural numbers using the currently selected interpretation. @param enabled - Checkbox state. @returns Nothing. */
  SetNatural(enabled: boolean): void {
    this.data.eSortNumberBehavior = enabled ? this.naturalMode : ScSortNumberBehavior.ALPHA_NUMERIC;
  }

  /** Stores the selected natural numeric interpretation. @param value - Original sort enum. @returns Nothing. */
  SetNaturalMode(value: ScSortNumberBehavior): void {
    this.naturalMode = value;
    this.data.eSortNumberBehavior = value;
  }

  /** Retains the destination text until the original Options page validates it. @param value - Typed or selected target. @returns Nothing. */
  SetDestination(value: string): void {
    this.destination = value;
  }

  /** Gets the current native language selection. @returns Language identifier. */
  GetLanguage(): number {
    const language = LanguageTag.convertToLanguageType(this.data.aCollatorLocale, false);
    return language === LANGUAGE_DONTKNOW ? LANGUAGE_SYSTEM : language;
  }

  /** Stores the native locale selected on the Options page. @param language - Language identifier. @returns Nothing. */
  SetLanguage(language: number): void {
    const locale = LanguageTag.convertToLocale(language, false);
    this.data.aCollatorLocale.assign(locale);
    locale.dispose();
    this.data.aCollatorAlgorithm = "";
  }

  /** Lists known original language captions for locale selection. @returns Native language choices. */
  GetLanguages(): readonly (readonly [number, string])[] {
    return languageEntries.filter(
      /** Removes native non-locale sentinels and the separately presented default. @param entry - Language table row. @returns Whether to include it. */
      ([id]) => id > 0x03ff && id < 0xffe0,
    );
  }

  /** Supplies the current locale's original collation option names. @returns Algorithm choices. */
  GetAlgorithms(): readonly (readonly [string, string])[] {
    if (this.GetLanguage() === LANGUAGE_SYSTEM) return [];
    const tag = new LanguageTag(this.data.aCollatorLocale);
    try {
      return GetSortCollations(text(tag.getBcp47()));
    } finally {
      tag.dispose();
    }
  }

  /** Records the original default algorithm and the inactive custom-list index on acceptance. @param result - Copied native output descriptor. @returns Nothing. */
  FillItemSet(result: ScSortParam): void {
    if (!result.bUserDef) result.nUserIndex = 0;
    const algorithms = this.GetAlgorithms();
    if (!algorithms.length) result.aCollatorAlgorithm = "";
    else if (!result.aCollatorAlgorithm) result.aCollatorAlgorithm = algorithms[0]?.[0] ?? "";
  }

  /** Validates and retains the original first copy destination endpoint. @returns Whether the Options page can be left. */
  ValidateDestination(): boolean {
    if (this.data.bInplace) return true;
    const doc = this.view.GetDocument();
    const position = new ScAddress(0, 0, this.view.CurrentTabForData());
    const address = this.destination.split(":", 1)[0] ?? "";
    const spelling = unicode(address);
    try {
      if (
        !(
          position.Parse(spelling, doc, new ScAddress.Details(doc.GetAddressConvention())) &
          ScRefFlags.VALID
        )
      )
        return false;
      [this.data.nDestCol, this.data.nDestRow, this.data.nDestTab] = position.GetVars();
      this.destination = address;
      return true;
    } finally {
      spelling.dispose();
    }
  }
}
