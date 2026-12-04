/** @fileoverview Native formula listener and token updates for ScDocument area growth. */
import { FormulaIndexToken } from "../../../../formula/inc/token";
import { OpCode } from "../../../../formula/inc/opcode";
import type { ScRange } from "../../../inc/address";
import { GrowReference } from "../tool/token.grow";
import type { ScFormulaCell } from "./formulacell";

/** Grows native formula references and recompiles formulas affected by a global name. @param this - Stored formula. @param area - Original referenced area. @param x - Added columns. @param y - Added rows. @returns Nothing. */
export function UpdateGrow(this: ScFormulaCell, area: ScRange, x: number, y: number): void {
  const doc = this["rDocument"];
  this.EndListeningTo(doc);
  let changed = false;
  for (const token of this.GetCode().Tokens()) {
    if (token instanceof FormulaIndexToken && token.GetOpCode() === OpCode.ocName)
      changed =
        !!doc.GetRangeName(token.GetSheet())?.findByIndex(token.GetIndex())?.IsModified() ||
        changed;
    else changed = GrowReference(token, doc, this.aPos, area, x, y) || changed;
  }
  if (changed) {
    this.SetCompile(true);
    this.CompileTokenArray();
    this.SetDirty();
  } else this.StartListeningTo(doc);
}
