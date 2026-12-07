/** @fileoverview Sheet-index updates for native Calc reference and name tokens. */
import { OpCode } from "../../../../formula/inc/opcode";
import { FormulaIndexToken } from "../../../../formula/source/core/api/token.values";
import { SCTAB_MAX } from "../../../inc/address";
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
  /** Reads a native endpoint before sheet displacement. @param ref - Original endpoint. @returns Absolute sheet. */
  function originalTab(ref: ScSingleRefData): number {
    return ref.Tab() + (ref.IsTabRel() ? prior : 0);
  }

  for (const token of new Set([...code.Tokens(), ...code.RPNTokens()])) {
    if (token instanceof ScSingleRefToken) update(token.GetSingleRef());
    else if (token instanceof ScDoubleRefToken) {
      const range = token.GetDoubleRef();
      const first = originalTab(range.Ref1);
      const last = originalTab(range.Ref2);
      if (!range.Ref1.IsTabDeleted() && first < last && map(first) === null) {
        if (range.Ref1.IsTabRel() && first < prior) range.Ref1.SetRelTab(range.Ref1.Tab() + 1);
      } else update(range.Ref1);
      if (!range.Ref2.IsTabDeleted() && first < last && map(last) === null) {
        if (range.Ref2.IsTabRel() && prior < last) range.Ref2.SetRelTab(range.Ref2.Tab() - 1);
        if (!range.Ref2.IsTabRel()) range.Ref2.SetAbsTab(last - 1);
      } else update(range.Ref2);
    } else if (
      token instanceof FormulaIndexToken &&
      token.GetOpCode() === OpCode.ocName &&
      token.GetSheet() >= 0 &&
      token.GetSheet() !== SCTAB_MAX
    ) {
      const sheet = map(token.GetSheet());
      if (sheet === null) token.SetSheet(SCTAB_MAX);
      else token.SetSheet(sheet);
    }
  }
}

/** Retains explicit relative references to other sheets when copying a sheet whose insertion was already applied. @param code - Copied formula code. @param source - Source tab after insertion. @param target - Receiving tab. @returns Nothing. */
export function AdjustRelativeTabRefs(code: ScTokenArray, source: number, target: number): void {
  /** Rebases nonzero sheet offsets without changing an unqualified local address. @param reference - Owned endpoint. @returns Nothing. */
  function adjust(reference: ScSingleRefData): void {
    if (!reference.IsTabDeleted() && reference.IsTabRel() && reference.Tab() !== 0)
      reference.SetRelTab(reference.Tab() + source - target);
  }
  for (const token of new Set([...code.Tokens(), ...code.RPNTokens()])) {
    if (token instanceof ScSingleRefToken) adjust(token.GetSingleRef());
    else if (token instanceof ScDoubleRefToken) {
      const range = token.GetDoubleRef();
      adjust(range.Ref1);
      adjust(range.Ref2);
    }
  }
}
