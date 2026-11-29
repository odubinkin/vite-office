/** @fileoverview Native database-range replacement and hybrid formula recompilation. */
import { OpCode } from "../../../../formula/inc/opcode";
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, type ScRange } from "../../../inc/address";
import { ScMF } from "../../../inc/attrib";
import type { ScDocument } from "../../../inc/document";
import { ScHorizontalCellIterator } from "../../../inc/dociter";
import { AutoCalcSwitch } from "../../../inc/scopetools";
import type { ScDBCollection } from "../tool/dbdata";
import { ReplaceHybridFormulas, type ScRangeNameFormula } from "./document10.rangenames";

const databaseOpcodes = new Set<OpCode>([
  OpCode.ocBad,
  OpCode.ocColRowName,
  OpCode.ocDBArea,
  OpCode.ocTableRef,
]);

/** Captures formula text with the old database indexes still resolvable. @param document - Live workbook. @returns Formulas selected by the original opcode set. */
export function PreprocessDBDataUpdate(document: ScDocument): ScRangeNameFormula[] {
  const affected: ScRangeNameFormula[] = [];
  const grammar = document.GetGrammar();
  for (let tab = 0; tab < document.GetTableCount(); tab++) {
    const cells = new ScHorizontalCellIterator(
      document,
      tab,
      0,
      0,
      document.MaxCol(),
      document.MaxRow(),
    );
    const column: [number] = [0];
    const row: [number] = [0];
    for (let entry = cells.GetNext(column, row); entry; entry = cells.GetNext(column, row)) {
      const cell = entry.getFormula();
      if (
        !cell
          ?.GetCode()
          .GetArray()
          ?.some(
            /** Checks the native set of name and table tokens. @param token - Compiled formula token. @returns Whether the formula needs rebinding. */ (
              token,
            ) => databaseOpcodes.has(token.GetOpCode()),
          )
      )
        continue;
      const value = cell.GetFormula(grammar);
      try {
        const spelling = text(value);
        const formula =
          spelling.startsWith("{") && spelling.endsWith("}") ? spelling.slice(1, -1) : spelling;
        affected.push({
          position: new ScAddress(column[0], row[0], tab),
          before: formula,
          after: formula,
        });
      } finally {
        value.dispose();
      }
    }
  }
  return affected;
}

/** Removes the Autofilter attribute from the first row of a removed database area. @param document - Workbook. @param range - Previous area. @returns Nothing. */
export function RemoveDBHeaderFlags(document: ScDocument, { aStart, aEnd }: ScRange): void {
  document.RemoveFlagsTab(
    aStart.Col(),
    aStart.Row(),
    aEnd.Col(),
    aStart.Row(),
    aStart.Tab(),
    ScMF.Auto,
  );
}

/** Replaces the source collection between listener teardown and hybrid compilation. @param document - Live workbook. @param names - Detached collection. @param formulas - Recorded formula spellings. @param removeAutoFilter - Native undo mode. @returns Nothing. */
export function SetDBCollection(
  document: ScDocument,
  names: ScDBCollection,
  formulas: readonly ScRangeNameFormula[] = PreprocessDBDataUpdate(document),
  removeAutoFilter = false,
): void {
  const calc = new AutoCalcSwitch(document, false);
  try {
    ReplaceHybridFormulas(
      document,
      formulas,
      true,
      /** Installs the original indexed collection and removes obsolete buttons on history replay. @returns Nothing. */ () => {
        const live = document.GetDBCollection();
        if (removeAutoFilter) {
          for (const previous of live.getNamedDBs()) {
            if (!previous.HasAutoFilter()) continue;
            const next = names.getNamedDBs().findByUpperName(previous.GetUpperName());
            const area = previous.GetArea();
            if (!next?.HasAutoFilter() || !next.GetArea().aStart.equals(area.aStart))
              RemoveDBHeaderFlags(document, area);
          }
        }
        live.Assign(names);
      },
    );
  } finally {
    calc.Dispose();
  }
}
