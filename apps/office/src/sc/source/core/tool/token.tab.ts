/** @fileoverview Sheet-index updates for native Calc reference and name tokens. */
import { OpCode } from "../../../../formula/inc/opcode";
import { FormulaIndexToken } from "../../../../formula/source/core/api/token.values";
import type { ScSingleRefData } from "../../../inc/refdata";
import { ScDoubleRefToken, ScSingleRefToken } from "../../../inc/token";
import type { ScTokenArray } from "../../../inc/tokenarray";

/** Applies a native sheet insertion or deletion to both lexical and compiled references. @param code - Formula token array. @param prior - Previous base sheet. @param next - Current base sheet. @param map - Original sheet remap or deletion. @returns Nothing. */
export function UpdateTabReferences(
  code: ScTokenArray,
  prior: number,
  next: number,
  map: (tab: number) => number | null,
): void {
  /** Remaps the absolute position while preserving its native relative flag. @param ref - Owned endpoint. @returns Nothing. */
  function update(ref: ScSingleRefData): void {
    if (ref.IsTabDeleted()) return;
    const relative = ref.IsTabRel();
    const sheet = map(ref.Tab() + (relative ? prior : 0));
    if (sheet === null) ref.SetTabDeleted(true);
    else if (relative) ref.SetRelTab(sheet - next);
    else ref.SetAbsTab(sheet);
  }
  for (const token of new Set([...code.Tokens(), ...code.RPNTokens()])) {
    if (token instanceof ScSingleRefToken) update(token.GetSingleRef());
    else if (token instanceof ScDoubleRefToken) {
      const range = token.GetDoubleRef();
      update(range.Ref1);
      update(range.Ref2);
    } else if (
      token instanceof FormulaIndexToken &&
      token.GetOpCode() === OpCode.ocName &&
      token.GetSheet() >= 0
    ) {
      const sheet = map(token.GetSheet());
      if (sheet === null) token.SetIndex(0);
      else token.SetSheet(sheet);
    }
  }
}
