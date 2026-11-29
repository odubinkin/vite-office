/** @fileoverview Original scenario sheet duplication and structural formula maintenance. */
import { OpCode } from "../../../../formula/inc/opcode";
import { FormulaIndexToken } from "../../../../formula/source/core/api/token.values";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import type { OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import { MAXTAB, ScRange, ValidTab } from "../../../inc/address";
import { CopyToDocContext } from "../../../inc/clipcontext";
import { InsertDeleteFlags, ScCloneFlags, ScGlobal, UpdateRefMode } from "../../../inc/global";
import type { ScMarkData } from "../../../inc/markdata";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import type { ScTokenArray } from "../../../inc/tokenarray";
import {
  RefUpdateContext,
  RefUpdateDeleteTabContext,
  RefUpdateInsertTabContext,
  SetFormulaDirtyContext,
} from "../../../inc/refupdatecontext";
import { ScHorizontalCellIterator } from "../../../inc/dociter";
import type { ScDocument } from "../../../inc/document";
import { CopyCaptionsToTable } from "./table2.copydata";
import type { ScDBData } from "../tool/dbdata";
import { UpdateTabReferences } from "../tool/token.tab";

/** Adjusts existing formulas, names and condition owners across a structural sheet change. @param doc - Workbook. @param position - Changed sheet index. @param insertion - Whether inserting. @param count - Contiguous insertion size. @returns Nothing. */
export function UpdateScenarioTabReferences(
  doc: ScDocument,
  position: number,
  insertion: boolean,
  count = 1,
): void {
  const context = insertion
    ? new RefUpdateInsertTabContext(doc, position, count)
    : new RefUpdateDeleteTabContext(doc, position, 1);

  /** Maps surviving sheet indices through the original inserted or removed tab. @param tab - Previous tab. @returns Sheet after the operation or null. */
  function map(tab: number): number | null {
    if (tab < position) return tab;
    if (!insertion && tab === position) return null;
    return tab + (insertion ? count : -1);
  }

  const databases = doc.GetDBCollection();
  const named = databases.getNamedDBs();
  const anonymous = databases.getAnonDBs();
  for (const entry of [...named]) {
    if (!UpdateDatabaseTabs(entry, map)) named.erase(entry);
  }
  for (const entry of [...anonymous]) {
    if (!UpdateDatabaseTabs(entry, map)) anonymous.erase(entry);
  }
  for (const name of doc.GetRangeName() ?? []) name.UpdateTabReferences(map);
  for (let tab = 0; tab < doc.GetTableCount(); tab++) {
    const next = map(tab);
    const table = doc.FetchTable(tab);
    if (next === null || !table) continue;
    const local = doc.GetAnonymousDBData(tab);
    if (local) UpdateDatabaseTabs(local, map);
    for (const name of table.GetRangeName()) name.UpdateTabReferences(map);
    const iterator = new ScHorizontalCellIterator(doc, tab, 0, 0, doc.MaxCol(), doc.MaxRow());
    const col: [number] = [0],
      row: [number] = [0];
    const codes = new Set<ScTokenArray>();
    for (let cell = iterator.GetNext(col, row); cell; cell = iterator.GetNext(col, row)) {
      const formula = cell.getFormula();
      if (!formula) continue;
      formula.EndListeningTo(doc);
      codes.add(formula.GetCode());
    }
    for (const code of codes) UpdateTabReferences(code, tab, next, map);
    for (let index = 0; index < table.GetPrintRangeCount(); index++) {
      table.GetPrintRange(index)?.aStart.SetTab(next);
      table.GetPrintRange(index)?.aEnd.SetTab(next);
    }
    for (const format of table.GetCondFormList()) {
      for (const range of format.GetRange()) {
        range.aStart.SetTab(next);
        range.aEnd.SetTab(next);
      }
      for (let index = 0; index < format.size(); index++) {
        const entry = format.GetEntry(index);
        if (context instanceof RefUpdateInsertTabContext) entry?.UpdateInsertTab(context);
        else entry?.UpdateDeleteTab(context);
      }
    }
  }
}

/** Moves one stored database descriptor through a tab change. @param entry - Native descriptor. @param map - Sheet mapping. @returns Whether the source area survives. */
function UpdateDatabaseTabs(entry: ScDBData, map: (tab: number) => number | null): boolean {
  const area = entry.GetArea();
  const tab = map(area.aStart.Tab());
  if (tab === null) return false;
  area.aStart.SetTab(tab);
  area.aEnd.SetTab(tab);
  entry.SetArea(area);
  const criteria = entry.GetAdvancedQuerySource();
  const query = entry.GetQueryParam();
  if (!query.bInplace) {
    const target = map(query.nDestTab);
    if (target === null) query.bInplace = true;
    else query.nDestTab = target;
    entry.SetQueryParam(query);
  }
  if (criteria) {
    const start = map(criteria.aStart.Tab()),
      end = map(criteria.aEnd.Tab());
    if (start === null || end === null) entry.SetAdvancedQuerySource(null);
    else {
      criteria.aStart.SetTab(start);
      criteria.aEnd.SetTab(end);
      entry.SetAdvancedQuerySource(criteria);
    }
  }
  const sort = entry.GetSortParam();
  if (!sort.bInplace) {
    const target = map(sort.nDestTab);
    if (target === null) sort.bInplace = true;
    else sort.nDestTab = target;
    entry.SetSortParam(sort);
  }
  return true;
}

/** Copies the sheet's named database ranges with the original incremented suffix. @param doc - Workbook. @param source - Base sheet. @param target - Scenario sheet. @returns Mapping from original database token indices. */
function CopyScenarioDatabases(
  doc: ScDocument,
  source: number,
  target: number,
): Map<number, number> {
  const tables = doc.GetDBCollection().getNamedDBs();
  const indices = new Map<number, number>();
  for (const original of [...tables]) {
    const area = original.GetArea();
    if (area.aStart.Tab() !== source) continue;
    const name = original.GetName();
    const parts = /^(.*_)(-?(?:0|[1-9][0-9]*))$/u.exec(name);
    const prefix = parts?.[1] ?? name + "_";
    let index = Number(parts?.[2] ?? 1);
    if (!Number.isSafeInteger(index) || index >= 2147483647) index = 1;
    let replacement: string;
    do replacement = prefix + ++index;
    while (tables.findByUpperName(replacement.toUpperCase()));
    const copy = original.Clone(replacement);
    area.aStart.SetTab(target);
    area.aEnd.SetTab(target);
    copy.SetArea(area);
    copy.SetIndex(0);
    if (tables.insert(copy)) indices.set(original.GetIndex(), copy.GetIndex());
    else copy.Dispose();
  }
  return indices;
}

/** Inserts and copies the selected or complete source table using the native table copy owners. @param doc - Workbook. @param source - Base sheet index. @param target - Inserted sheet index. @param name - Temporary valid copy name. @param marks - Marked content restriction. @returns Whether copied. */
export function CopyScenarioTab(
  doc: ScDocument,
  source: number,
  target: number,
  name: OUStringConstReference,
  marks: ScMarkData | null,
): boolean {
  const base = doc.FetchTable(source);
  if (!base || !doc.ValidNewTabName(name) || !ValidTab(doc.GetTableCount())) return false;
  const autoCalc = new AutoCalcSwitch(doc, false);
  const oldListening = doc.GetNoListening();
  try {
    if (target < doc.GetTableCount()) UpdateScenarioTabReferences(doc, target, true);
    doc.SetNoListening(true);
    if (!doc.InsertTab(target, name)) return false;
    const copy = doc.FetchTable(target);
    if (!copy) return false;
    try {
      base.CopyToTable(
        new CopyToDocContext(doc),
        0,
        0,
        doc.MaxCol(),
        doc.MaxRow(),
        InsertDeleteFlags.CONTENTS | InsertDeleteFlags.ATTRIB | InsertDeleteFlags.EDITATTR,
        marks !== null,
        copy,
        marks,
        false,
        true,
        ScCloneFlags.Default,
        false,
      );
      copy.SetLayoutRTL(base.IsLayoutRTL());
      copy.SetLoadingRTL(base.IsLoadingRTL());
      copy.SetTabBgColor(base.GetTabBgColor());
      copy.SetPageStyle(base.GetPageStyle());
      if (base.IsPrintEntireSheet()) copy.SetPrintEntireSheet();
      /** Moves a copied print reference to the new tab. @param range - Original print setting. @returns Copied reference. */
      function printRange(range: ScRange): ScRange {
        return new ScRange(
          range.aStart.Col(),
          range.aStart.Row(),
          target,
          range.aEnd.Col(),
          range.aEnd.Row(),
          target,
        );
      }
      for (let index = 0; index < base.GetPrintRangeCount(); index++) {
        const range = base.GetPrintRange(index);
        if (range) copy.AddPrintRange(printRange(range));
      }
      const repeatCol = base.GetRepeatColRange();
      const repeatRow = base.GetRepeatRowRange();
      if (repeatCol) copy.SetRepeatColRange(printRange(repeatCol));
      if (repeatRow) copy.SetRepeatRowRange(printRange(repeatRow));
      CopyCaptionsToTable.call(base, 0, 0, doc.MaxCol(), doc.MaxRow(), copy);

      const indices = CopyScenarioDatabases(doc, source, target);
      const names = copy.GetRangeName();
      const imported = new Map<string, number>();
      /** Localizes named tokens used by copied formulas and their dependent definitions. @param code - Copied token array. @returns Nothing. */
      function localizeNames(code: ScTokenArray): void {
        for (const token of new Set([...code.Tokens(), ...code.RPNTokens()])) {
          if (!(token instanceof FormulaIndexToken)) continue;
          if (token.GetOpCode() === OpCode.ocDBArea) {
            const index = indices.get(token.GetIndex());
            if (index !== undefined) token.SetIndex(index);
            continue;
          }
          if (token.GetOpCode() !== OpCode.ocName) continue;
          const sheet = token.GetSheet();
          if (sheet !== -1 && sheet !== source) continue;
          const key = `${sheet}:${token.GetIndex()}`;
          let index = imported.get(key);
          if (index === undefined) {
            const original = doc.GetRangeName(sheet)?.findByIndex(token.GetIndex());
            if (!original) continue;
            const entry = original.CloneForTab(source, target);
            const prior = names.findByUpperName(entry.GetUpperName());
            if (prior) index = prior.GetIndex();
            else {
              entry.SetIndex(0);
              if (!names.insert(entry)) continue;
              index = entry.GetIndex();
              imported.set(key, index);
              localizeNames(entry.GetCode());
            }
            imported.set(key, index);
          }
          token.SetIndex(index);
          token.SetSheet(target);
        }
      }

      const reference = new RefUpdateContext(doc);
      reference.meMode = UpdateRefMode.URM_COPY;
      reference.maRange.assign(new ScRange(0, 0, target, doc.MaxCol(), doc.MaxRow(), target));
      reference.mnTabDelta = target - source;
      copy.UpdateReference(reference);
      const cells = new ScHorizontalCellIterator(doc, target, 0, 0, doc.MaxCol(), doc.MaxRow());
      const column: [number] = [0],
        row: [number] = [0];
      for (let value = cells.GetNext(column, row); value; value = cells.GetNext(column, row)) {
        const formula = value.getFormula();
        if (formula) {
          localizeNames(formula.GetCode());
          formula.UpdateCompile(true);
        }
      }
      doc.SetAllFormulasDirty(new SetFormulaDirtyContext());
      return true;
    } catch (error) {
      DeleteTabWithReferences(doc, target);
      throw error;
    }
  } finally {
    doc.SetNoListening(oldListening);
    doc.StartAllListeners();
    autoCalc.Dispose();
  }
}

/** Deletes a sheet while updating surviving reference indices. @param doc - Workbook. @param tab - Original inserted tab. @returns Whether removed. */
export function DeleteTabWithReferences(doc: ScDocument, tab: number): boolean {
  return DeleteTabsWithReferences(doc, [tab]);
}

/** Deletes ordered sheet positions in reverse while retaining one recalculation scope. @param doc - Workbook. @param tabs - Unique, ascending original tab indices. @returns Whether removed. */
export function DeleteTabsWithReferences(doc: ScDocument, tabs: readonly number[]): boolean {
  if (!tabs.length || tabs.length >= doc.GetTableCount()) return false;
  for (let index = 0; index < tabs.length; index++) {
    const tab = tabs[index] as number;
    if (!doc.FetchTable(tab) || (index > 0 && tab <= (tabs[index - 1] as number))) return false;
  }
  const auto = new AutoCalcSwitch(doc, false);
  try {
    for (let index = tabs.length - 1; index >= 0; index--) {
      const tab = tabs[index] as number;
      UpdateScenarioTabReferences(doc, tab, false);
      doc.DeleteTab(tab);
    }
    return true;
  } finally {
    doc.StartAllListeners();
    auto.Dispose();
  }
}

/** Inserts a contiguous group with the existing native reference owners and one listener restart. @param doc - Workbook. @param position - First new sheet index. @param names - Requested sheet names in order. @returns Whether the group was inserted. */
export function InsertTabsWithReferences(
  doc: ScDocument,
  position: number,
  names: readonly string[],
): boolean {
  if (
    !names.length ||
    !ValidTab(position) ||
    position > doc.GetTableCount() ||
    doc.GetTableCount() + names.length > (names.length === 1 ? MAXTAB + 1 : MAXTAB)
  )
    return false;
  const values = names.map(unicode);
  const seen = new Set<string>();
  try {
    for (const value of values) {
      if (!doc.ValidNewTabName(value)) return false;
      const key = ScGlobal.getCharClass().uppercase(value);
      try {
        const upper = text(key);
        if (seen.has(upper)) return false;
        seen.add(upper);
      } finally {
        key.dispose();
      }
    }
    const auto = new AutoCalcSwitch(doc, false);
    try {
      if (position < doc.GetTableCount())
        UpdateScenarioTabReferences(doc, position, true, values.length);
      return values.length === 1
        ? doc.InsertTab(position, values[0] as ReturnType<typeof unicode>)
        : doc.InsertTabs(position, values);
    } finally {
      doc.StartAllListeners();
      auto.Dispose();
    }
  } finally {
    for (const value of values) value.dispose();
  }
}
