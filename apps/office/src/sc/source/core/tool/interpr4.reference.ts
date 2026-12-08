/** @fileoverview Native reference resolution, including active calculation-table substitutions. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScSingleRefData } from "../../../inc/refdata";
import type { ScSingleRefToken, ScDoubleRefToken } from "../../../inc/token";
import type { ScInterpreter } from "./interpr4";

/** Resolves actual initialized reference data through its original owner. @param this - Active interpreter. @returns Absolute address. */
export function PopSingleRef(this: ScInterpreter): ScAddress {
  const reference = (this["pStack"].pop() as ScSingleRefToken).GetSingleRef();
  if (reference.IsDeleted()) {
    this["SetError"](FormulaError.NoRef);
    return new ScAddress();
  }
  const address = SingleRefToVars.call(this, reference);
  for (const operation of this["mrDoc"].tableOp.list) {
    if (address.equals(operation.aOld1)) return new ScAddress(operation.aNew1);
    if (address.equals(operation.aOld2)) return new ScAddress(operation.aNew2);
  }
  return address;
}
/** Original absolute coordinate resolution and per-axis error/clamp branches. @param reference - Actual single reference data. @param this - Active interpreter. @returns Absolute native address. */
function SingleRefToVars(this: ScInterpreter, reference: ScSingleRefData): ScAddress {
  const address = reference.toAbs(this["mrDoc"], this["aPos"]);
  if (!this["mrDoc"].GetSheetLimits().ValidCol(address.Col())) {
    this["SetError"](FormulaError.NoRef);
    address.SetCol(0);
  }
  if (!this["mrDoc"].ValidRow(address.Row())) {
    this["SetError"](FormulaError.NoRef);
    address.SetRow(0);
  }
  if (address.Tab() < 0 || address.Tab() >= this["mrDoc"].GetTableCount()) {
    this["SetError"](FormulaError.NoRef);
    address.SetTab(0);
  }
  return address;
}
/** Original ordinary PopDoubleRef/DoubleRefToRange branch with real endpoint resolution and ordering. @param this - Active interpreter. @returns Native range. */
export function PopDoubleRef(this: ScInterpreter): ScRange {
  const reference = (this["pStack"].pop() as ScDoubleRefToken).GetDoubleRef();
  if (reference.IsDeleted()) {
    this["SetError"](FormulaError.NoRef);
    return new ScRange();
  }
  const range = new ScRange(
    SingleRefToVars.call(this, reference.Ref1),
    SingleRefToVars.call(this, reference.Ref2),
  );
  if (!range.aStart.equals(range.aEnd))
    for (const operation of this["mrDoc"].tableOp.list)
      if (range.Contains(operation.aOld1) || range.Contains(operation.aOld2)) {
        this["SetError"](FormulaError.IllegalParameter);
        break;
      }
  return range;
}
