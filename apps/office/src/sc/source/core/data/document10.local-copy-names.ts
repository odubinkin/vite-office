/** @fileoverview Sheet-local name ownership for copies within one Calc document. */
import { OpCode } from "../../../../formula/inc/opcode";
import { FormulaIndexToken, type FormulaToken } from "../../../../formula/inc/token";
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScTokenArray } from "../../../inc/tokenarray";
import { getRangeFromToken } from "../tool/reftokenhelper";
import type { ScRangeData } from "../tool/rangenam";
import { ScDoubleRefToken, ScSingleRefToken } from "../tool/token.references";

/** Identifies a native name token among lexical and compiled expressions. @param token - Workbook token. @returns Whether it owns a name index. */
function isName(token: FormulaToken): token is FormulaIndexToken {
  return token instanceof FormulaIndexToken && token.GetOpCode() === OpCode.ocName;
}

/** Copies the source-local names and global names whose definitions reach the source sheet. @param doc - Workbook. @param source - Source tab after insertion. @param target - Receiving tab. @returns Formula name-index adjustment for that copy. */
export function CopySheetLocalNames(
  doc: ScDocument,
  source: number,
  target: number,
): (code: ScTokenArray) => boolean {
  const names = doc.GetRangeName(target);
  const mapped = new Map<ScRangeData, ScRangeData>();
  const range = new ScRange();

  /** Follows a name definition through its native scoped indexes. @param definition - Starting name. @param path - Already visited names on this path. @returns Whether the definition reaches the copied sheet. */
  function referencesSheet(definition: ScRangeData, path: Set<ScRangeData>): boolean {
    if (path.has(definition)) return false;
    path.add(definition);
    try {
      for (const token of definition.GetCode().Tokens()) {
        if (isName(token)) {
          const nested = doc.GetRangeName(token.GetSheet())?.findByIndex(token.GetIndex());
          if (nested && referencesSheet(nested, path)) return true;
        } else if (
          (token instanceof ScSingleRefToken || token instanceof ScDoubleRefToken) &&
          getRangeFromToken(doc, range, token, definition.pos) &&
          range.aStart.Tab() <= source &&
          source <= range.aEnd.Tab()
        )
          return true;
      }
      return false;
    } finally {
      path.delete(definition);
    }
  }

  for (const scope of [source, -1]) {
    for (const original of doc.GetRangeName(scope) ?? []) {
      if (scope < 0 && !referencesSheet(original, new Set())) continue;
      const existing = names?.findByUpperName(original.GetUpperName());
      if (existing) {
        mapped.set(original, existing);
        continue;
      }
      const origin = new ScAddress(original.pos);
      origin.SetTab(target);
      const copy = original.Clone(doc, origin);
      copy.SetIndex(0);
      for (const token of new Set([...copy.GetCode().Tokens(), ...copy.GetCode().RPNTokens()])) {
        const ref = token instanceof ScSingleRefToken ? token.GetSingleRef() : undefined;
        const pair = token instanceof ScDoubleRefToken ? token.GetDoubleRef() : undefined;
        for (const endpoint of [ref, pair?.Ref1, pair?.Ref2])
          if (endpoint && !endpoint.IsTabRel() && endpoint.Tab() === source)
            endpoint.SetAbsTab(target);
        if (
          pair &&
          !pair.Ref1.IsTabRel() &&
          !pair.Ref2.IsTabRel() &&
          pair.Ref1.Tab() > pair.Ref2.Tab()
        ) {
          const first = pair.Ref1.Tab();
          pair.Ref1.SetAbsTab(pair.Ref2.Tab());
          pair.Ref2.SetAbsTab(first);
        }
      }
      if (names?.insert(copy)) mapped.set(original, copy);
    }
  }

  /** Retargets name tokens to the definitions installed on the copy. @param code - Copied code. @returns Whether a name token changed. */
  function adjust(code: ScTokenArray): boolean {
    let changed = false;
    for (const token of new Set([...code.Tokens(), ...code.RPNTokens()])) {
      if (!isName(token)) continue;
      const original = doc.GetRangeName(token.GetSheet())?.findByIndex(token.GetIndex());
      const replacement = original && mapped.get(original);
      if (!replacement) continue;
      token.SetSheet(target);
      token.SetIndex(replacement.GetIndex());
      changed = true;
    }
    return changed;
  }

  for (const copy of new Set(mapped.values())) adjust(copy.GetCode());
  return adjust;
}
