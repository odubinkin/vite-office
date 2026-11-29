/** @fileoverview Native AutoFilter member list for the represented scalar values. */
import { LANGUAGE_SYSTEM } from "../../../../i18nlangtag/inc/lang";
import { LanguageTag } from "../../../../i18nlangtag/inc/languagetag";
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScQueryConnect } from "../../../inc/global";
import {
  GetFilterValue,
  ScQueryEvaluator,
  ScQueryFilterSearch,
  type ScFilterValue,
} from "../../core/data/queryevaluator";
import { GetCollator } from "../../core/tool/queryentry";
import { PrepareQuery } from "../../core/data/table3.topten";
import { GetCellFilterColors } from "../../core/data/table5.filtercolors";
import { isQueryColorItem, type ScQueryParam } from "../../core/tool/queryparam";

/** One unique value and its native selection/availability flags. */
export interface ScCheckListMember {
  readonly id: string;
  readonly value: ScFilterValue;
  readonly selected: boolean;
  readonly available: boolean;
}

/** Finds the native set of filter values, including values hidden by a different field. @param doc - Live document. @param query - Database descriptor. @param col - Worksheet field. @returns Ordered checklist members. */
export function GetFilterEntries(
  doc: ScDocument,
  query: ScQueryParam,
  col: number,
): ScCheckListMember[] {
  const values = new Map<string, ScCheckListMember>();
  const prepared = PrepareQuery(doc, query);
  const criteria = prepared.entries.filter(
    /** Finds the active field criteria. @param entry - Native criterion. @returns Whether it belongs to the current column. */ (
      entry,
    ) => entry.nField === col,
  );
  const filterEntries = query.entries.every(
    /** Allows filtering member availability for conjunctions. @param entry - Criterion. @returns Whether the row uses AND. */ (
      entry,
    ) => entry.eConnect === ScQueryConnect.SC_AND,
  );
  const search = new ScQueryFilterSearch(doc, prepared);
  const hasColor = criteria.some(
    /** Checks for color-dependent selection when displayed values coincide. @param entry - Current field condition. @returns Whether it reads cell colors. */ (
      entry,
    ) => entry.items.some(isQueryColorItem),
  );
  const position = new ScAddress(col, query.nRow1, query.nTab);
  for (
    let row = query.nRow1 + Number(query.bHasHeader);
    row <= query.nRow2 - Number(query.bHasTotals);
    row++
  ) {
    position.SetRow(row);
    const value = GetFilterValue(doc, position, true);
    const id = value.date
      ? "date:" + value.text
      : value.value !== undefined
        ? "number:" + value.value
        : "text:" + (query.bCaseSens ? value.text : value.text.toLocaleUpperCase());
    const previous = values.get(id);
    if (previous?.available && (!hasColor || previous.selected)) continue;
    const available =
      !filterEntries || ScQueryEvaluator.ValidQuery(doc, prepared, row, col, search);
    const colors = hasColor ? GetCellFilterColors(doc, position) : undefined;
    const selected = criteria.length
      ? criteria.some(
          /** Checks the value against applied field criteria. @param entry - Field criterion. @returns Whether selected. */ (
            entry,
          ) => ScQueryEvaluator.ValidQueryValue(value, entry, query.bCaseSens, search, colors),
        )
      : available;
    values.set(id, {
      id,
      value,
      available: available || !!previous?.available,
      selected: selected || !!previous?.selected,
    });
  }
  return [...values.values()].sort(
    /** Puts the visible empty row first and sorts native numbers before strings. @param left - First member. @param right - Second member. @returns List order. */ (
      left,
      right,
    ) => {
      if (left.available !== right.available) return left.available ? -1 : 1;
      if (left.value.empty !== right.value.empty) return left.value.empty ? -1 : 1;
      if (left.value.value !== undefined && right.value.value !== undefined)
        return left.value.value - right.value.value;
      if (left.value.value !== undefined || right.value.value !== undefined)
        return left.value.value !== undefined ? -1 : 1;
      return GetCollator(!query.bCaseSens).compare(left.value.text, right.value.text);
    },
  );
}

/** Source calendar grouping for date-only checklist leaves. */
export interface ScFilterYear {
  readonly year: number;
  readonly months: ReadonlyMap<number, readonly ScCheckListMember[]>;
}

let monthFormatter: Intl.DateTimeFormat | undefined;

/** Gets the month caption in the workbook's system calendar language. @param month - Original one-based month. @returns Localized full name. */
export function GetFilterMonthName(month: number): string {
  if (!monthFormatter) {
    const language = new LanguageTag(LANGUAGE_SYSTEM);
    try {
      monthFormatter = new Intl.DateTimeFormat(text(language.getBcp47()), {
        month: "long",
        calendar: "gregory",
        timeZone: "UTC",
      });
    } finally {
      language.dispose();
    }
  }
  return monthFormatter.format(Date.UTC(2000, month - 1, 1));
}

/** Matches an original date leaf by ISO spelling or localized month name. @param member - Checklist leaf. @param lowered - Search term in lower case. @returns Whether the source label matches. */
export function FilterMemberMatches(member: ScCheckListMember, lowered: string): boolean {
  const { date, empty, text } = member.value;
  const name = empty ? "(empty)" : date ? text + GetFilterMonthName(date.month) : text;
  return name.toLocaleLowerCase().includes(lowered);
}

/** Groups dates into the original parent and leaf levels. @param members - Checklist entries shown for the search. @returns Years and their bounded date leaves. */
export function GroupFilterDates(members: readonly ScCheckListMember[]): ScFilterYear[] {
  const years = new Map<number, Map<number, ScCheckListMember[]>>();
  for (const member of members) {
    const date = member.value.date;
    if (!date) continue;
    let months = years.get(date.year);
    if (!months) years.set(date.year, (months = new Map()));
    let leaves = months.get(date.month);
    if (!leaves) months.set(date.month, (leaves = []));
    leaves.push(member);
  }
  return [...years].map(
    /** Exposes the year and month branches. @param node - Native date group. @returns Hierarchy root. */ ([
      year,
      months,
    ]) => ({ year, months }),
  );
}
