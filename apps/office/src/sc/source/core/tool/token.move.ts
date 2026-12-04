/** @fileoverview Native Calc token reference relocation for URM_MOVE. */
import type { ScTokenArray } from "./token";
import { ScAddress, ScRange } from "../../../inc/address";
import type { RefUpdateContext } from "../data/refupdatecontext";
import {
  ScDoubleRefToken,
  ScExternalDoubleRefToken,
  ScExternalSingleRefToken,
  ScSingleRefToken,
} from "./token.references";

/** Reference effects tracked during move relocation. */
export interface ScMoveRefUpdateResult {
  readonly mbReferenceModified: boolean;
  readonly mbValueChanged: boolean;
}

/** Updates absolute targets in source bounds before rebasing them to the new formula anchor. @param this - Original token array. @param context - Native move context with destination range. @param oldPosition - Prior formula anchor. @param newPosition - Current formula anchor. @returns Original change flags. */
export function AdjustReferenceOnMove(
  this: ScTokenArray,
  context: RefUpdateContext,
  oldPosition: ScAddress,
  newPosition: ScAddress,
): ScMoveRefUpdateResult {
  const { maRange, mrDoc, mnColDelta: cols, mnRowDelta: rows, mnTabDelta: tabs } = context;
  let mbReferenceModified = false;
  let mbValueChanged = false;
  if (!cols && !rows && !tabs) return { mbReferenceModified, mbValueChanged };

  const source = new ScRange(maRange);
  const invalid = new ScRange(ScAddress.INITIALIZE_INVALID);
  if (!source.Move(-cols, -rows, -tabs, invalid, mrDoc))
    throw new Error("Invalid Calc move source range");
  const limits = this.mxSheetLimits;
  for (const [token] of this["shiftTokens"](false)) {
    if (token instanceof ScSingleRefToken || token instanceof ScExternalSingleRefToken) {
      const ref = token.GetSingleRef();
      let absolute = ref.toAbs(limits, oldPosition);
      if (token instanceof ScSingleRefToken) {
        if (context.mbTransposed && (source.Contains(oldPosition) || source.Contains(absolute)))
          continue;
        if (source.Contains(absolute)) {
          const error = new ScAddress(ScAddress.INITIALIZE_INVALID);
          if (!absolute.Move(cols, rows, tabs, error, mrDoc)) absolute = error;
          mbReferenceModified = true;
        } else if (maRange.Contains(absolute)) mbValueChanged = true;
        ref.SetFlag3D(ref.IsFlag3D() || !ref.IsTabRel() || absolute.Tab() !== newPosition.Tab());
      }
      ref.SetAddress(limits, absolute, newPosition);
    } else if (token instanceof ScDoubleRefToken || token instanceof ScExternalDoubleRefToken) {
      const ref = token.GetDoubleRef();
      let absolute = ref.toAbs(limits, oldPosition);
      if (token instanceof ScDoubleRefToken) {
        if (context.mbTransposed && (source.Contains(oldPosition) || source.Contains(absolute)))
          continue;
        if (source.Contains(absolute)) {
          const error = new ScRange(ScAddress.INITIALIZE_INVALID);
          if (!absolute.Move(cols, rows, tabs, error, mrDoc)) absolute = error;
          mbReferenceModified = true;
        } else if (maRange.Contains(absolute)) mbValueChanged = true;

        const firstTab = absolute.aStart.Tab(),
          lastTab = absolute.aEnd.Tab();
        const differentSheets = firstTab !== lastTab;
        const secondExplicit = ref.Ref2.IsFlag3D();
        let second =
          differentSheets ||
          secondExplicit ||
          !ref.Ref2.IsTabRel() ||
          lastTab !== newPosition.Tab();
        const first =
          differentSheets ||
          second ||
          ref.Ref1.IsFlag3D() ||
          !ref.Ref1.IsTabRel() ||
          firstTab !== newPosition.Tab();
        if (
          !differentSheets &&
          first &&
          second &&
          !secondExplicit &&
          ref.Ref1.IsTabRel() === ref.Ref2.IsTabRel()
        )
          second = false;
        ref.Ref1.SetFlag3D(first);
        ref.Ref2.SetFlag3D(second);
      }
      ref.SetRange(limits, absolute, newPosition);
    }
  }
  return { mbReferenceModified, mbValueChanged };
}

/** Preserves cross-sheet and external targets when sorting with reference updates disabled. @param this - Original token array. @param oldPosition - Previous formula anchor. @param newPosition - Moved formula anchor. @returns Nothing. */
export function AdjustReferenceOnMovedOriginIfOtherSheet(
  this: ScTokenArray,
  oldPosition: ScAddress,
  newPosition: ScAddress,
): void {
  const limits = this.mxSheetLimits;
  for (const [token] of this["shiftTokens"]()) {
    if (token instanceof ScSingleRefToken || token instanceof ScExternalSingleRefToken) {
      const reference = token.GetSingleRef();
      const target = reference.toAbs(limits, oldPosition);
      if (token instanceof ScExternalSingleRefToken || target.Tab() !== oldPosition.Tab())
        reference.SetAddress(limits, target, newPosition);
    } else if (token instanceof ScDoubleRefToken || token instanceof ScExternalDoubleRefToken) {
      const reference = token.GetDoubleRef();
      const target = reference.toAbs(limits, oldPosition);
      const tab = oldPosition.Tab();
      if (
        token instanceof ScExternalDoubleRefToken ||
        tab < target.aStart.Tab() ||
        tab > target.aEnd.Tab()
      )
        reference.SetRange(limits, target, newPosition);
    }
  }
}
