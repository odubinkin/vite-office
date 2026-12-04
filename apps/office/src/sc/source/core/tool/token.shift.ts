/** @fileoverview Native Calc reference adjustment for cell insertion and deletion. */
import { OpCode } from "../../../../formula/inc/opcode";
import { FormulaIndexToken, type FormulaToken } from "../../../../formula/inc/token";
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScSheetLimits } from "../../../inc/sheetlimits";
import type { ScComplexRefData, ScSingleRefData } from "../../../inc/refdata";
import type { RefUpdateContext } from "../data/refupdatecontext";
import {
  ScDoubleRefToken,
  ScExternalDoubleRefToken,
  ScExternalSingleRefToken,
  ScSingleRefToken,
  ScTableRefToken,
} from "./token.references";

/** Effects returned to the formula owner after a native reference adjustment. */
export interface ScShiftRefUpdateResult {
  mbReferenceModified: boolean;
  mbValueChanged: boolean;
  mbNameModified: boolean;
}

/** Native selected cell area differs from the set of surviving cells being displaced. @param context - Original reference update context. @returns Inserted or removed area. */
export function GetSelectedRange(context: RefUpdateContext): ScRange {
  const { maRange: shifted, mnColDelta: dx, mnRowDelta: dy, mnTabDelta: dz } = context;
  const range = new ScRange(ScAddress.INITIALIZE_INVALID);
  const [col, row, tab, right, bottom, lastTab] = shifted.GetVars();
  if (dx < 0) return new ScRange(col + dx, row, tab, col - 1, bottom, lastTab);
  if (dy < 0) return new ScRange(col, row + dy, tab, right, row - 1, lastTab);
  if (dz < 0) return range;
  if (dx > 0) return new ScRange(col, row, tab, col + dx - 1, bottom, lastTab);
  if (dy > 0) return new ScRange(col, row, tab, right, row + dy - 1, lastTab);
  return range;
}

/** Sets or clears the deleted flag only on the original displacement axis. @param ref - Actual endpoint token. @param context - Structural operation. @param deleted - Requested flag. @returns Nothing. */
function SetRefDeleted(ref: ScSingleRefData, context: RefUpdateContext, deleted: boolean): void {
  if (context.mnColDelta) ref.SetColDeleted(deleted);
  else if (context.mnRowDelta) ref.SetRowDeleted(deleted);
  else if (context.mnTabDelta) ref.SetTabDeleted(deleted);
}

/** Records only the first newly invalid formula position. @param context - Structural operation. @param position - Destination of the formula cell. @param before - Original error state. @param after - Resulting error state. @returns Nothing. */
function AccumulateRefError(
  context: RefUpdateContext,
  position: ScAddress,
  before: boolean,
  after: boolean,
): void {
  if (before || !after || context.maRefErrors.mbErrorCreated) return;
  context.maRefErrors.mbErrorCreated = true;
  context.maRefErrors.maFormulaCell.assign(position);
}

/** Native range shrink result, including the stable whole-axis and trailing edge case. */
type ShrinkResult = "unchanged" | "shrunk" | "sticky";

/** Reads both axes in displacement order so rows and columns follow identical native rules. @param range - Absolute area. @param column - Displacement uses the column axis. @returns Shift and perpendicular bounds. */
function Bounds(range: ScRange, column: boolean): [number, number, number, number] {
  const [left, top, , right, bottom] = range.GetVars();
  return column ? [left, right, top, bottom] : [top, bottom, left, right];
}

/** Applies the native left/top, middle or right/bottom deletion for a covered perpendicular span. @param context - Structural update. @param range - Absolute reference being modified. @param removed - Native selected rectangle. @param reference - Original endpoint flags. @returns Shrink classification. */
function ShrinkRange(
  context: RefUpdateContext,
  range: ScRange,
  removed: ScRange,
  reference: ScComplexRefData,
): ShrinkResult {
  const { mrDoc: doc, mnColDelta, mnRowDelta } = context;
  if (mnColDelta >= 0 && mnRowDelta >= 0) return "unchanged";
  const column = mnColDelta < 0;
  if (
    column
      ? reference.IsEntireRow(doc.GetSheetLimits())
      : reference.IsEntireCol(doc.GetSheetLimits())
  )
    return "sticky";
  const [first, last, crossFirst, crossLast] = Bounds(range, column);
  const [start, stop, crossStart, crossStop] = Bounds(removed, column);
  if (crossFirst < crossStart || crossLast > crossStop) return "unchanged";
  if (start <= first) {
    if (last <= stop) range.SetInvalid();
    else if (column) {
      range.IncEndColSticky(doc, start - stop - 1);
      range.aStart.SetCol(start);
    } else {
      range.IncEndRowSticky(doc, start - stop - 1);
      range.aStart.SetRow(start);
    }
  } else {
    if (column ? range.IsEndColSticky(doc) : range.IsEndRowSticky(doc)) return "sticky";
    const delta = start - Math.min(stop, last) - 1;
    if (column) range.IncEndColSticky(doc, delta);
    else range.IncEndRowSticky(doc, delta);
  }
  return "shrunk";
}

/** Expands either an overlapping reference or its immediately adjacent positive edge. @param context - Original insertion. @param range - Absolute reference. @param inserted - Native selected range. @param reference - Original endpoint flags. @returns Whether expanded. */
function ExpandRange(
  context: RefUpdateContext,
  range: ScRange,
  inserted: ScRange,
  reference: ScComplexRefData,
): boolean {
  const { mrDoc: doc, mnColDelta, mnRowDelta } = context;
  if (mnColDelta <= 0 && mnRowDelta <= 0) return false;
  const column = mnColDelta > 0;
  if (
    column
      ? reference.IsEntireRow(doc.GetSheetLimits())
      : reference.IsEntireCol(doc.GetSheetLimits())
  )
    return false;
  const [first, last, crossFirst, crossLast] = Bounds(range, column);
  const [start, stop, crossStart, crossStop] = Bounds(inserted, column);
  if (crossFirst < crossStart || crossLast > crossStop) return false;
  const expandEdges = doc.IsExpandRefs();
  if (inserted.Intersects(range)) {
    if (expandEdges ? last === first : start <= first) return false;
  } else if (
    !expandEdges ||
    last === first ||
    start - last !== 1 ||
    inserted.aStart.Tab() > range.aStart.Tab() ||
    range.aEnd.Tab() > inserted.aEnd.Tab()
  )
    return false;
  if (column ? range.IsEndColSticky(doc) : range.IsEndRowSticky(doc)) return false;
  const size = stop - start + 1;
  if (column) range.IncEndColSticky(doc, size);
  else range.IncEndRowSticky(doc, size);
  return true;
}

/** Absolute range move and relative-anchor adjustment use the existing native address owner. @param refs - Token references with their original owner. @param limits - Reference bounds. @param context - Native shift context. @param oldPosition - Original formula anchor. @returns Reference effects. */
export function AdjustReferenceOnShift(
  refs: Iterable<readonly [FormulaToken, FormulaToken]>,
  limits: ScSheetLimits,
  context: RefUpdateContext,
  oldPosition: ScAddress,
): ScShiftRefUpdateResult {
  const { mrDoc: doc, maRange: shifted, mnColDelta: dx, mnRowDelta: dy, mnTabDelta: dz } = context;
  const selected = GetSelectedRange(context);
  const result: ScShiftRefUpdateResult = {
    mbReferenceModified: false,
    mbValueChanged: false,
    mbNameModified: false,
  };
  const position = new ScAddress(oldPosition);
  const deleting = context.isDeleted();
  if (shifted.Contains(oldPosition)) {
    const invalid = new ScAddress(ScAddress.INITIALIZE_INVALID);
    if (!position.Move(dx, dy, dz, invalid, doc)) throw new Error("Invalid Calc shift position");
  }

  for (const [token, owner] of refs) {
    if (token instanceof ScSingleRefToken) {
      const ref = token.GetSingleRef();
      let range = ref.toAbs(limits, oldPosition);
      if (deleting && selected.Contains(range)) {
        const before = ref.IsDeleted();
        SetRefDeleted(ref, context, true);
        result.mbValueChanged = true;
        AccumulateRefError(context, position, before, ref.IsDeleted());
      } else if (!deleting && ref.IsDeleted() && shifted.Contains(ref.toAbs(limits, position))) {
        SetRefDeleted(ref, context, false);
        result.mbValueChanged = true;
      } else {
        if (shifted.Contains(range)) {
          const invalid = new ScAddress(ScAddress.INITIALIZE_INVALID);
          if (!range.Move(dx, dy, dz, invalid, doc)) range = invalid;
          result.mbReferenceModified = true;
        }
        ref.SetAddress(limits, range, position);
      }
    } else if (token instanceof ScDoubleRefToken) {
      const ref = token.GetDoubleRef();
      let range = ref.toAbs(limits, oldPosition);
      if (deleting && selected.Contains(range)) {
        const before = ref.IsDeleted();
        SetRefDeleted(ref.Ref1, context, true);
        SetRefDeleted(ref.Ref2, context, true);
        result.mbValueChanged = true;
        AccumulateRefError(context, position, before, ref.IsDeleted());
      } else {
        const shrink =
          deleting && selected.Intersects(range)
            ? ShrinkRange(context, range, selected, ref)
            : "unchanged";
        if (shrink !== "unchanged") {
          if (shrink === "shrunk") {
            const before = ref.IsDeleted();
            ref.SetRange(limits, range, position);
            result.mbReferenceModified = true;
            AccumulateRefError(context, position, before, ref.IsDeleted() || !range.IsValid());
          }
          result.mbValueChanged = true;
        } else if (!deleting && ref.IsDeleted() && selected.Contains(ref.toAbs(limits, position))) {
          SetRefDeleted(ref.Ref1, context, false);
          SetRefDeleted(ref.Ref2, context, false);
          result.mbValueChanged = true;
        } else {
          if (context.isInserted() && ExpandRange(context, range, selected, ref)) {
            result.mbReferenceModified = true;
            result.mbValueChanged = true;
          } else if (shifted.Contains(range)) {
            if ((dx && ref.IsEntireRow(limits)) || (dy && ref.IsEntireCol(limits)))
              result.mbValueChanged = true;
            else {
              const invalid = new ScRange(ScAddress.INITIALIZE_INVALID);
              if (!range.MoveSticky(doc, dx, dy, dz, invalid)) range = invalid;
              result.mbReferenceModified = true;
            }
          } else if (shifted.Intersects(range)) result.mbValueChanged = true;
          ref.SetRange(limits, range, position);
        }
      }
    } else if (token instanceof ScExternalSingleRefToken) {
      const ref = token.GetSingleRef();
      ref.SetAddress(limits, ref.toAbs(limits, oldPosition), position);
    } else if (token instanceof ScExternalDoubleRefToken) {
      const ref = token.GetDoubleRef();
      ref.SetRange(limits, ref.toAbs(limits, oldPosition), position);
    }

    const opcode = owner.GetOpCode();
    if (owner instanceof FormulaIndexToken && opcode === OpCode.ocName) {
      const tab = owner.GetSheet();
      if (context.maUpdatedNames.isNameUpdated(tab < 0 ? -1 : tab, owner.GetIndex()))
        result.mbNameModified = true;
      if (dz && shifted.aStart.Tab() <= tab && tab <= shifted.aEnd.Tab()) {
        owner.SetSheet(tab + dz);
        result.mbNameModified = true;
      }
    } else if (
      (owner instanceof FormulaIndexToken && opcode === OpCode.ocDBArea) ||
      owner instanceof ScTableRefToken
    ) {
      const database = doc.GetDBCollection().getNamedDBs().findByIndex(owner.GetIndex());
      if (!database || database.IsModified()) result.mbNameModified = true;
    }
  }
  return result;
}
