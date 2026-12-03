/** @fileoverview Native cross-document range-name and database-token adjustment. */
import { OpCode } from "../../../../formula/inc/opcode";
import { FormulaIndexToken, type FormulaToken } from "../../../../formula/inc/token";
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScTokenArray } from "../../../inc/tokenarray";
import { getRangeFromToken } from "../tool/reftokenhelper";
import type { ScRangeData } from "../tool/rangenam";
import { ScDoubleRefToken, ScSingleRefToken, ScTableRefToken } from "../tool/token.references";
import { ReadjustAbsolute3DReferences, ReinternStrings } from "../tool/token.clone-reference";

/** Copies a native name only when no suitable local or global receiving name exists. @param source - Original workbook. @param target - Receiving workbook. @param oldPosition - Original location. @param newPosition - Receiving location. @param scope - Original token scope. @param definition - Source name data. @returns The resolved name and scope. */
function CopyAdjustRangeName(
  source: ScDocument,
  target: ScDocument,
  oldPosition: ScAddress,
  newPosition: ScAddress,
  scope: number,
  definition: ScRangeData,
): { scope: number; index: number } {
  const localTab = newPosition.Tab();
  const local = target.GetRangeName(localTab);
  const global = target.GetRangeName();
  const name = definition.GetUpperName();
  const existingLocal = local?.findByUpperName(name);
  if (existingLocal) return { scope: localTab, index: existingLocal.GetIndex() };
  const existingGlobal = global?.findByUpperName(name);
  if (existingGlobal) return { scope: -1, index: existingGlobal.GetIndex() };
  const sheet = scope < 0 ? -1 : localTab;
  const names = sheet < 0 ? global : local;
  if (!names) return { scope: sheet, index: 0 };

  const origin = new ScAddress(definition.pos);
  if (sheet >= 0) origin.SetTab(sheet);
  const copy = definition.Clone(target, origin);
  copy.SetIndex(0);
  if (!names.insert(copy)) return { scope: sheet, index: 0 };
  const code = copy.GetCode();
  ReadjustAbsolute3DReferences(code, source, target, origin, true);
  code.AdjustAbsoluteRefs(source, oldPosition, newPosition, true);
  ReinternStrings(code, target);
  AdjustCopiedNames(code, source, target, oldPosition, newPosition);
  return { scope: sheet, index: copy.GetIndex() };
}

/** Reindexes a database range in the destination owner and moves an area on the transferred sheet. @param token - Native database or table reference token. @param source - Original workbook. @param target - Receiving workbook. @param original - Old formula position. @param destination - New formula position. @returns Nothing. */
function AdjustDBRange(
  token: FormulaIndexToken | ScTableRefToken,
  source: ScDocument,
  target: ScDocument,
  original: ScAddress,
  destination: ScAddress,
): void {
  const prior = source.GetDBCollection().getNamedDBs().findByIndex(token.GetIndex());
  if (!prior) return;
  const databases = target.GetDBCollection().getNamedDBs();
  const existing = databases.findByUpperName(prior.GetUpperName());
  if (existing) {
    token.SetIndex(existing.GetIndex());
    return;
  }
  const copy = prior.Clone();
  const range = copy.GetArea();
  if (range.aStart.Tab() === original.Tab()) {
    range.aStart.SetTab(destination.Tab());
    range.aEnd.SetTab(destination.Tab());
    copy.SetArea(range);
  }
  copy.SetIndex(0);
  if (databases.insert(copy)) token.SetIndex(copy.GetIndex());
}

/** Adjusts the name indices and scope in the copied native formula tokens. @param code - Owned cloned formula code. @param source - Old workbook. @param target - Receiving workbook. @param original - Old parent position. @param destination - New parent position. @returns Whether the code needs recompilation. */
export function AdjustCopiedNames(
  code: ScTokenArray,
  source: ScDocument,
  target: ScDocument,
  original: ScAddress,
  destination: ScAddress,
): boolean {
  let changed = false;
  for (const token of new Set<FormulaToken>([...code.Tokens(), ...code.RPNTokens()])) {
    if (token instanceof FormulaIndexToken && token.GetOpCode() === OpCode.ocName) {
      const scope = token.GetSheet();
      const definition = source.GetRangeName(scope)?.findByIndex(token.GetIndex());
      if (!definition) continue;
      const mapped = CopyAdjustRangeName(source, target, original, destination, scope, definition);
      token.SetIndex(mapped.index);
      token.SetSheet(mapped.scope);
      changed = true;
    } else if (
      token instanceof ScTableRefToken ||
      (token instanceof FormulaIndexToken && token.GetOpCode() === OpCode.ocDBArea)
    ) {
      AdjustDBRange(token, source, target, original, destination);
      changed = true;
    }
  }
  return changed;
}

/** Copies original local definitions and workbook names whose formula refers to the outgoing sheet. @param source - Original workbook. @param sourceTab - Original tab. @param target - Receiving workbook. @param targetTab - Inserted target tab. @returns Nothing. */
export function CopyUsedNames(
  source: ScDocument,
  sourceTab: number,
  target: ScDocument,
  targetTab: number,
): void {
  const range = new ScRange();
  for (const scope of [sourceTab, -1]) {
    for (const definition of source.GetRangeName(scope) ?? []) {
      if (
        scope < 0 &&
        ![...definition.GetCode().Tokens()].some(
          /** Determines whether the global name addresses the transferred sheet or a nested name. @param token - Name definition token. @returns Whether it can refer to the sheet. */
          (token) =>
            token.GetOpCode() === OpCode.ocName ||
            ((token instanceof ScSingleRefToken || token instanceof ScDoubleRefToken) &&
              getRangeFromToken(source, range, token, definition.pos) &&
              range.aStart.Tab() <= sourceTab &&
              range.aEnd.Tab() >= sourceTab),
        )
      )
        continue;
      const original = new ScAddress(definition.pos);
      original.SetTab(sourceTab);
      const destination = new ScAddress(original);
      destination.SetTab(targetTab);
      CopyAdjustRangeName(source, target, original, destination, scope, definition);
    }
  }
}
