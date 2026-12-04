/** @fileoverview Builds the original Writer AutoSum formula over selected native table boxes. */
import { RES_BOXATR_FORMULA, RES_BOXATR_VALUE } from "../../../inc/hintids";
import { SwTableBoxFormula } from "../attr/cellatr";
import type { SwTable, SwTableBox } from "../table/swtable";
import type { SwFEShell } from "./fetab";
import { GetAutoSumSel } from "./tblsel";

/** Describes the native formula without changing the cell, selection, or history. @param shell - Actual frame-editing shell. @returns AutoSum formula for the current table. */
export function GetAutoSum(shell: SwFEShell): string {
  const table = shell.IsCursorInTable()?.GetTable();
  if (!table) return "";
  const cells = GetAutoSumSel(shell);
  if (!cells) return "sum";
  const selected = new Set(cells);
  const fields: SwTableBox[] = [];
  let mode: number = 0;
  for (let index = cells.length - 1; index >= 0; --index) {
    const cell = cells[index] as SwTableBox;
    const kind = cell.IsFormulaOrValueBox();
    if (kind === 0) break;
    const formula = kind === RES_BOXATR_FORMULA && IsFormulaSelBoxes(table, cell, selected);
    if (!mode) {
      if (kind === 0xffff) continue;
      mode = kind;
      if (kind === RES_BOXATR_FORMULA && !formula) {
        mode = RES_BOXATR_VALUE;
        RestoreTrailingBoxes(fields, cells, index);
      }
    } else if (mode === RES_BOXATR_VALUE) {
      if (formula || kind === 0xffff) break;
    } else if (mode === RES_BOXATR_FORMULA) {
      if (kind === 0xffff) break;
      if (kind !== RES_BOXATR_FORMULA) continue;
      if (!formula) {
        mode = RES_BOXATR_VALUE;
        RestoreTrailingBoxes(fields, cells, index);
      }
    }
    fields.push(cell);
  }
  if (!fields.length) return "sum";
  const references = fields.reverse().map(
    /** Uses the canonical external box identifier. @param box - Native box. @returns Writer reference. */
    (box) => "<" + box.GetName() + ">",
  );
  return "sum(" + references.join("|") + ")";
}

/** Rebuilds source values to the right of a subtotal when its references leave the selection. @param fields - Reverse-ordered output boxes. @param cells - Original ordered candidates. @param index - Current box index. @returns Nothing. */
function RestoreTrailingBoxes(
  fields: SwTableBox[],
  cells: readonly SwTableBox[],
  index: number,
): void {
  fields.length = 0;
  for (let trailing = cells.length - 1; trailing > index; --trailing)
    fields.push(cells[trailing] as SwTableBox);
}

/** Admits an existing subtotal only if all of its native input boxes occur in the selection. @param table - Current table. @param cell - Formula box. @param selected - Native candidate set. @returns Whether the original subtotal is contained. */
function IsFormulaSelBoxes(
  table: SwTable,
  cell: SwTableBox,
  selected: ReadonlySet<SwTableBox>,
): boolean {
  const formula = cell.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_FORMULA, false);
  if (!(formula instanceof SwTableBoxFormula)) return false;
  for (const box of formula.GetBoxesOfFormula(table)) if (!selected.has(box)) return false;
  return true;
}
