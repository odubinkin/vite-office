/** @fileoverview ScInterpreter calculation-table evaluation over the actual formula dependency graph. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { StackVar } from "../../../../formula/inc/token";
import { ScRefCellValue } from "../../../inc/cellvalue";
import { ScInterpreterTableOpParams } from "../../../inc/tabopparams";
import type { ScInterpreter } from "./interpr4";

/** Evaluates one three- or five-reference MULTIPLE.OPERATIONS formula. @param this - Running interpreter. @param count - Native function parameter count. @returns Nothing. */
export function ScTableOp(this: ScInterpreter, count: number): void {
  if (count !== 3 && count !== 5) {
    this["SetError"](FormulaError.IllegalParameter);
    return;
  }
  const stack = this["pStack"];
  for (let index = 1; index <= count; index++) {
    if (stack.at(-index)?.GetType() !== StackVar.svSingleRef) {
      this["SetError"](FormulaError.IllegalParameter);
      return;
    }
  }
  const operation = new ScInterpreterTableOpParams();
  if (count === 5) {
    operation.aNew2 = this["PopSingleRef"]();
    operation.aOld2 = this["PopSingleRef"]();
  }
  operation.aNew1 = this["PopSingleRef"]();
  operation.aOld1 = this["PopSingleRef"]();
  operation.aFormulaPos = this["PopSingleRef"]();
  if (this.GetError() !== FormulaError.NONE) return;
  operation.bValid = true;

  const doc = this["mrDoc"];
  const state = doc.tableOp;
  const reuse = state.last.equals(operation);
  state.list.push(operation);
  state.level++;
  let target = null;
  try {
    if (reuse) {
      operation.aNotifiedFormulaPos = state.last.aNotifiedFormulaPos.slice();
      operation.bRefresh = true;
      for (const address of operation.aNotifiedFormulaPos)
        doc.GetFormulaCell(address)?.SetTableOpDirty();
    } else {
      state.SetTableOpDirty(doc, operation.aOld1);
      if (count === 5) state.SetTableOpDirty(doc, operation.aOld2);
    }
    operation.bCollectNotifications = false;

    const value = new ScRefCellValue(doc, operation.aFormulaPos);
    target = value.getFormula();
    target?.SetDirtyVar();
    if (value.hasNumeric()) this["PushDouble"](this["GetCellValue"](operation.aFormulaPos, value));
    else this["PushString"](this["GetCellString"](value));
  } finally {
    state.list.pop();
    try {
      for (const cell of operation.aNotifiedFormulaCells) cell.SetTableOpDirty();
      if (!reuse) state.last = operation.Copy();
      target?.SetDirtyVar();
      target?.GetErrCode();
    } finally {
      for (const cell of operation.aNotifiedFormulaCells) cell.ResetTableOpDirtyVar();
      state.level--;
    }
  }
}
