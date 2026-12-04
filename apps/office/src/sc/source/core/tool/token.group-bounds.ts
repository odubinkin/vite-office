/** @fileoverview Original formula-group boundary detection for structural reference updates. */
import { StackVar, type FormulaToken } from "../../../../formula/inc/token";
import { ScAddress, ScRange } from "../../../inc/address";
import { UpdateRefMode } from "../../../inc/global";
import type { ScSingleRefData } from "../../../inc/refdata";
import type { ScSheetLimits } from "../../../inc/sheetlimits";
import type { RefUpdateContext } from "../data/refupdatecontext";
import { ScDoubleRefToken, ScSingleRefToken } from "./token.references";
import { GetSelectedRange } from "./token.shift";

/** Adds native split rows where a relative reference enters or leaves the changed areas. @param limits - Actual sheet limits. @param position - Group top position. @param length - Group length. @param shifted - Shifted area. @param ref - One reference endpoint. @param bounds - Output split rows. @param deleted - Deleted or move-destination area. @returns Nothing. */
function checkBounds(
  limits: ScSheetLimits,
  position: ScAddress,
  length: number,
  shifted: ScRange,
  ref: ScSingleRefData,
  bounds: number[],
  deleted: ScRange | null,
): void {
  if (!ref.IsRowRel()) return;
  const absolute = new ScRange(ref.toAbs(limits, position));
  absolute.aEnd.IncRow(length - 1);
  if (!shifted.Intersects(absolute) && !deleted?.Intersects(absolute)) return;

  const first = absolute.aStart.Row(),
    last = absolute.aEnd.Row();
  const row = position.Row(),
    shiftStart = shifted.aStart.Row(),
    shiftEnd = shifted.aEnd.Row();
  if (last < shiftStart && (!deleted || last < deleted.aStart.Row())) return;
  if (first <= shiftStart && shiftStart < limits.GetMaxRowCount())
    bounds.push(row + shiftStart - first);
  if (deleted && first <= deleted.aStart.Row()) {
    const bound = row + deleted.aStart.Row() - first;
    if (limits.ValidRow(bound)) bounds.push(bound);
  }
  if (last >= shiftEnd) bounds.push(row + shiftEnd + 1 - first);
  if (deleted && last >= deleted.aEnd.Row()) {
    const bound = row + deleted.aEnd.Row() + 1 - first;
    if (limits.ValidRow(bound)) bounds.push(bound);
  }
}

/** Original context overload over distinct code and RPN references. @param tokens - Native token traversal. @param context - Structural operation. @param position - Group top. @param length - Group length. @param bounds - Output split rows. @returns Nothing. */
export function CheckRelativeReferenceBounds(
  tokens: Iterable<[FormulaToken, FormulaToken]>,
  context: RefUpdateContext,
  position: ScAddress,
  length: number,
  bounds: number[],
): void {
  const { maRange: range, mnColDelta: dx, mnRowDelta: dy, mnTabDelta: dz, mrDoc: doc } = context;
  const shifted = new ScRange(range);
  let deleted: ScRange | null = null;
  if (context.meMode === UpdateRefMode.URM_MOVE) {
    const error = new ScRange();
    shifted.Move(-dx, -dy, -dz, error, doc);
    deleted = range;
  } else if (
    context.meMode === UpdateRefMode.URM_INSDEL &&
    ((dx < 0 && range.aStart.Col() > 0) || (dy < 0 && range.aStart.Row() > 0))
  ) {
    deleted = GetSelectedRange(context);
  }
  const limits = doc.GetSheetLimits();
  for (const [token] of tokens) {
    if (token.GetType() === StackVar.svSingleRef) {
      checkBounds(
        limits,
        position,
        length,
        shifted,
        (token as ScSingleRefToken).GetSingleRef(),
        bounds,
        deleted,
      );
    } else if (token.GetType() === StackVar.svDoubleRef) {
      const ref = (token as ScDoubleRefToken).GetDoubleRef();
      checkBounds(limits, position, length, shifted, ref.Ref1, bounds, deleted);
      checkBounds(limits, position, length, shifted, ref.Ref2, bounds, deleted);
    }
  }
}

/** Original edge expansion split rules for ranges whose relative endpoints can touch inserted rows. @param tokens - Native token traversal. @param limits - Actual sheet limits. @param context - Structural operation. @param position - Group top. @param length - Group length. @param bounds - Output split rows. @returns Nothing. */
export function CheckExpandReferenceBounds(
  tokens: Iterable<[FormulaToken, FormulaToken]>,
  limits: ScSheetLimits,
  context: RefUpdateContext,
  position: ScAddress,
  length: number,
  bounds: number[],
): void {
  const inserted = context.maRange.aStart.Row();
  for (const [token] of tokens) {
    if (token.GetType() !== StackVar.svDoubleRef) continue;
    const ref = (token as ScDoubleRefToken).GetDoubleRef();
    let relativeStart = ref.Ref1.IsRowRel(),
      relativeEnd = ref.Ref2.IsRowRel();
    if (!relativeStart && !relativeEnd) continue;
    const first = ref.toAbs(limits, position);
    const after = new ScAddress(position);
    after.IncRow(length);
    const last = ref.toAbs(limits, after);
    let start = first.aStart.Row(),
      end = first.aEnd.Row();
    const lastStart = last.aStart.Row(),
      lastEnd = last.aEnd.Row();
    if (end - start < 1 && lastEnd - lastStart < 1) continue;
    if (!((start <= inserted && inserted <= lastStart) || (end <= inserted && inserted <= lastEnd)))
      continue;

    let offset = 0;
    if (end + 1 < inserted) {
      if (relativeEnd) {
        offset = inserted - end - 1;
        end += offset;
        if (relativeStart) start += offset;
      } else {
        offset = inserted - start;
        start += offset;
        relativeStart = false;
        relativeEnd = true;
      }
    }
    for (let index = offset; index < length; ++index) {
      const split = start === inserted || end + 1 === inserted;
      if (split) bounds.push(position.Row() + index);
      if (relativeEnd) ++end;
      if (relativeStart) {
        ++start;
        if (!relativeEnd && start === end) {
          relativeStart = false;
          relativeEnd = true;
        }
      }
      if (inserted < start || (!relativeStart && inserted <= end)) {
        if (split && index + 1 < length) bounds.push(position.Row() + index + 1);
        break;
      }
    }
  }
}
