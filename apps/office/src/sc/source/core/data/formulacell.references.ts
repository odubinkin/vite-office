/** @fileoverview Reference-list reduction for the original Calc formula cell. */
import type { FormulaToken } from "../../../../formula/inc/token";
import { StackVar } from "../../../../formula/inc/token";
import { ScRange, type ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import {
  ScDoubleRefToken,
  ScExternalDoubleRefToken,
  ScExternalSingleRefToken,
  ScSingleRefToken,
} from "../../../inc/token";

/** Resolves both source token endpoints with the formula's relative position. @param doc - Worksheet document. @param position - Formula address. @param token - RPN token. @returns Local or external reference endpoints. */
function ResolveReference(
  doc: ScDocument,
  position: ScAddress,
  token: FormulaToken,
): ScRange | undefined {
  if (token instanceof ScSingleRefToken || token instanceof ScExternalSingleRefToken)
    return new ScRange(token.GetSingleRef().toAbs(doc, position));
  if (token instanceof ScDoubleRefToken || token instanceof ScExternalDoubleRefToken) {
    const range = new ScRange();
    const reference = token.GetDoubleRef();
    range.aStart.assign(reference.Ref1.toAbs(doc, position));
    range.aEnd.assign(reference.Ref2.toAbs(doc, position));
    return range;
  }
  return undefined;
}

/** Collapses references to one range if they are the sole arguments of one function and contiguous on one axis. @param doc - Worksheet document. @param position - Formula address. @param code - Original RPN tokens. @returns Combined reference if admitted. */
export function HasRefListExpressibleAsOneReference(
  doc: ScDocument,
  position: ScAddress,
  code: Iterable<FormulaToken>,
): ScRange | undefined {
  const tokens = Array.from(code);
  const references: ScRange[] = [];
  let first = -1;
  let consecutive = true;
  for (const [index, token] of tokens.entries()) {
    const type = token.GetType();
    if (
      type !== StackVar.svSingleRef &&
      type !== StackVar.svDoubleRef &&
      type !== StackVar.svExternalSingleRef &&
      type !== StackVar.svExternalDoubleRef
    )
      continue;
    if (!references.length) first = index;
    else if (index !== first + references.length || token.IsExternalRef()) consecutive = false;
    const reference = ResolveReference(doc, position, token);
    if (!reference) return undefined;
    references.push(reference);
  }
  const [anchor, second] = references;
  if (!second) return anchor;
  if (!anchor || !consecutive) return undefined;
  const functionToken = tokens[first + references.length];
  if (!functionToken?.IsFunction() || functionToken.GetParamCount() !== references.length)
    return undefined;

  const bounds = anchor.GetVars();
  const other = second.GetVars();
  const axes = [
    [0, 3],
    [1, 4],
    [2, 5],
  ] as const;
  const different = axes.filter(
    /** Finds a dimension with different endpoints. @param axis - Endpoint indices. @returns Different. */
    ([start, end]) => bounds[start] !== other[start] || bounds[end] !== other[end],
  );
  const [along] = different;
  if (!along || different.length !== 1) return undefined;
  const [start, end] = along;
  const ordered = references.map(
    /** Reads both endpoints from a native range. @param reference - Resolved range. @returns Bounds. */
    (reference) => reference.GetVars(),
  );
  for (const candidate of ordered.slice(1))
    for (const [firstCoordinate, lastCoordinate] of axes) {
      const same =
        bounds[firstCoordinate] === candidate[firstCoordinate] &&
        bounds[lastCoordinate] === candidate[lastCoordinate];
      if (same === (firstCoordinate === start)) return undefined;
    }

  ordered.sort(
    /** Uses the source ascending start-coordinate order. @param left - First bounds. @param right - Second bounds. @returns Comparison. */
    (left, right) => left[start] - right[start],
  );
  const [leading] = ordered;
  if (!leading) return undefined;
  let previous = leading;
  for (const range of ordered.slice(1)) {
    if (range[start] - previous[end] !== 1) return undefined;
    previous = range;
  }
  const [col1, row1, tab1] = leading;
  const [, , , col2, row2, tab2] = previous;
  return new ScRange(col1, row1, tab1, col2, row2, tab2);
}
