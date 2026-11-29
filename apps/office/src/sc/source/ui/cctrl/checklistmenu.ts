/** @fileoverview Native AutoFilter member list for the represented scalar values. */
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
    const value = GetFilterValue(doc, position);
    const id =
      value.value !== undefined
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
