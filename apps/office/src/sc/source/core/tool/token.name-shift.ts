/** @fileoverview Original named-expression token adjustment for structural edits. */
import type { FormulaToken } from "../../../../formula/inc/token";
import { ScAddress, ScRange } from "../../../inc/address";
import { UpdateRefMode } from "../../../inc/global";
import type { ScComplexRefData, ScSingleRefData } from "../../../inc/refdata";
import type { RefUpdateContext } from "../data/refupdatecontext";
import type { ScTokenArray } from "./token";
import { ScDoubleRefToken, ScSingleRefToken } from "./token.references";
import { GetSelectedRange, type ScShiftRefUpdateResult } from "./token.shift";

/** Moves the absolute axes of a named endpoint, retaining relative axes and sticky range ends. @param ref - Endpoint. @param context - Edit context. @param pos - Name origin. @param dx - Effective column delta. @param dy - Effective row delta. @param end - Whole reference for its second endpoint. @returns Changed flag. */
function adjustSingleRefInName(
  ref: ScSingleRefData,
  context: RefUpdateContext,
  pos: ScAddress,
  dx: number,
  dy: number,
  end?: ScComplexRefData,
): boolean {
  const { mrDoc: doc, maRange: shifted, mnTabDelta: dz } = context;
  if (!shifted.Contains(ref.toAbs(doc, pos))) return false;
  let changed = false;
  if (dx && !ref.IsColRel()) {
    if (end) changed = end.IncEndColSticky(doc, dx, pos);
    else {
      ref.IncCol(dx);
      changed = true;
    }
  }
  if (dy && !ref.IsRowRel()) {
    if (end) changed = end.IncEndRowSticky(doc, dy, pos) || changed;
    else {
      ref.IncRow(dy);
      changed = true;
    }
  }
  if (dz && !ref.IsTabRel()) {
    ref.IncTab(dz);
    changed = true;
  }
  return changed;
}

/** Adjusts both endpoints in native order or expands the ending edge where insertion intersects. @param ref - Named reference. @param context - Edit context. @param pos - Name origin. @returns Changed flag. */
function adjustDoubleRefInName(
  ref: ScComplexRefData,
  context: RefUpdateContext,
  pos: ScAddress,
): boolean {
  const { mrDoc: doc, mnColDelta: dx, mnRowDelta: dy } = context;
  const absolute = ref.toAbs(doc, pos);
  if (doc.IsExpandRefs() && GetSelectedRange(context).Intersects(absolute)) {
    if (
      dy > 0 &&
      !ref.Ref1.IsRowRel() &&
      !ref.Ref2.IsRowRel() &&
      absolute.aStart.Row() < absolute.aEnd.Row()
    ) {
      ref.IncEndRowSticky(doc, dy, pos);
      return true;
    }
    if (
      dx > 0 &&
      !ref.Ref1.IsColRel() &&
      !ref.Ref2.IsColRel() &&
      absolute.aStart.Col() < absolute.aEnd.Col()
    ) {
      ref.IncEndColSticky(doc, dx, pos);
      return true;
    }
  }
  const limits = doc.GetSheetLimits();
  const columns = dx && !ref.IsEntireRow(limits) ? dx : 0;
  const rows = dy && !ref.IsEntireCol(limits) ? dy : 0;
  const end = adjustSingleRefInName(ref.Ref2, context, pos, columns, rows, ref);
  return adjustSingleRefInName(ref.Ref1, context, pos, columns, rows) || end;
}

/** Native coordinate/member pairing for row and column deletions. */
const deletionAxes = {
  column: {
    at: "Col",
    across: "Row",
    relative: "IsColRel",
    deleted: "SetColDeleted",
    set: "SetAbsCol",
    inc: "IncCol",
  },
  row: {
    at: "Row",
    across: "Col",
    relative: "IsRowRel",
    deleted: "SetRowDeleted",
    set: "SetAbsRow",
    inc: "IncRow",
  },
} as const;

/** Applies deleted-region handling to an absolute named range that crosses the shift boundary. @param ref - Named reference. @param absolute - Resolved range. @param context - Structural operation. @returns Changed flag. */
function deleteFromDouble(
  ref: ScComplexRefData,
  absolute: ScRange,
  context: RefUpdateContext,
): boolean {
  const { mrDoc: doc, maRange: shifted, mnRowDelta: dy, mnColDelta: dx } = context;
  const column = dy >= 0;
  const delta = column ? dx : dy;
  const coordinates = column ? deletionAxes.column : deletionAxes.row;
  if (
    (column ? ref.IsEntireRow(doc.GetSheetLimits()) : ref.IsEntireCol(doc.GetSheetLimits())) ||
    ref.Ref1[coordinates.relative]() ||
    ref.Ref2[coordinates.relative]()
  )
    return false;
  if (
    absolute.aStart[coordinates.across]() < shifted.aStart[coordinates.across]() ||
    absolute.aEnd[coordinates.across]() > shifted.aEnd[coordinates.across]()
  )
    return false;
  const first = absolute.aStart[coordinates.at](),
    last = absolute.aEnd[coordinates.at]();
  const cutLast = shifted.aStart[coordinates.at]() - 1,
    cutFirst = cutLast + 1 + delta;
  if (last < cutFirst || cutLast < first) return false;
  if (cutFirst <= first && last <= cutLast) {
    ref.Ref1[coordinates.deleted](true);
    ref.Ref2[coordinates.deleted](true);
    return true;
  }
  const sticky = column ? absolute.IsEndColSticky(doc) : absolute.IsEndRowSticky(doc);
  if (first < cutFirst) {
    if (!sticky) {
      if (cutLast < last) ref.Ref2[coordinates.inc](delta);
      else ref.Ref2[coordinates.set](cutFirst - 1);
    }
  } else {
    ref.Ref1[coordinates.set](cutLast + 1);
    ref.Ref1[coordinates.inc](delta);
    if (!sticky) ref.Ref2[coordinates.inc](delta);
  }
  return true;
}

/** Processes one named-expression token for native insertion/deletion. @param token - Handled token. @param context - Structural edit. @param pos - Name origin. @returns Changed flag. */
function shiftNameToken(token: FormulaToken, context: RefUpdateContext, pos: ScAddress): boolean {
  const { mrDoc: doc, maRange: shifted, mnRowDelta: dy, mnColDelta: dx } = context;
  if (token instanceof ScSingleRefToken) {
    const ref = token.GetSingleRef();
    if (dy < 0 || dx < 0) {
      const column = dy >= 0,
        coordinates = column ? deletionAxes.column : deletionAxes.row;
      if (ref[coordinates.relative]()) return false;
      const absolute = ref.toAbs(doc, pos);
      const first = shifted.aStart,
        last = shifted.aEnd;
      if (
        absolute.Tab() < first.Tab() ||
        absolute.Tab() > last.Tab() ||
        absolute[coordinates.across]() < first[coordinates.across]() ||
        absolute[coordinates.across]() > last[coordinates.across]()
      )
        return false;
      const boundary = first[coordinates.at](),
        current = absolute[coordinates.at]();
      if (boundary + (column ? dx : dy) <= current && current < boundary) {
        ref[coordinates.deleted](true);
        return true;
      }
    }
    return adjustSingleRefInName(ref, context, pos, dx, dy);
  }

  if (!(token instanceof ScDoubleRefToken)) return false;
  const ref = token.GetDoubleRef();
  const absolute = ref.toAbs(doc, pos);
  if (absolute.aStart.Tab() > shifted.aEnd.Tab() || absolute.aEnd.Tab() < shifted.aStart.Tab())
    return false;
  if (shifted.Contains(absolute)) return adjustDoubleRefInName(ref, context, pos);
  if (dy < 0 || dx < 0) return deleteFromDouble(ref, absolute, context);
  if (shifted.Intersects(absolute)) {
    let changed = false;
    if (
      dx &&
      shifted.aStart.Row() <= absolute.aStart.Row() &&
      absolute.aEnd.Row() <= shifted.aEnd.Row()
    )
      changed = adjustDoubleRefInName(ref, context, pos);
    if (
      dy &&
      shifted.aStart.Col() <= absolute.aStart.Col() &&
      absolute.aEnd.Col() <= shifted.aEnd.Col()
    )
      changed = adjustDoubleRefInName(ref, context, pos) || changed;
    return changed;
  }
  if (!doc.IsExpandRefs()) return false;
  if (dy > 0) {
    if (
      !ref.Ref1.IsRowRel() &&
      !ref.Ref2.IsRowRel() &&
      absolute.aStart.Row() < absolute.aEnd.Row() &&
      absolute.aEnd.Row() + 1 === shifted.aStart.Row()
    ) {
      ref.Ref2.IncRow(dy);
      return true;
    }
  } else if (
    dx > 0 &&
    !ref.Ref1.IsColRel() &&
    !ref.Ref2.IsColRel() &&
    absolute.aStart.Col() < absolute.aEnd.Col() &&
    absolute.aEnd.Col() + 1 === shifted.aStart.Col()
  ) {
    ref.Ref2.IncCol(dx);
    return true;
  }
  return false;
}

/** Tests the strictly absolute mode for named-expression moves. @param ref - Native endpoint. @returns Whether absolute on all three axes. */
function isAbsolute(ref: ScSingleRefData): boolean {
  return !(ref.IsColRel() || ref.IsRowRel() || ref.IsTabRel());
}

/** Rewrites an absolute name reference after a move, preserving the later transpose owner. @param token - Actual operand. @param source - Original location of the moved cells. @param context - Move operation. @param pos - Name origin. @returns Reference changed. */
function moveNameToken(
  token: FormulaToken,
  source: ScRange,
  context: RefUpdateContext,
  pos: ScAddress,
): boolean {
  const { mrDoc: doc, mnColDelta: dx, mnRowDelta: dy, mnTabDelta: dz, mbTransposed } = context;
  const limits = doc.GetSheetLimits();
  if (token instanceof ScSingleRefToken) {
    const ref = token.GetSingleRef();
    if (!isAbsolute(ref)) return false;
    const location = ref.toAbs(doc, pos),
      moved = source.Contains(location);
    if (moved && mbTransposed) return false;
    const error = new ScAddress();
    ref.SetAddress(limits, moved && !location.Move(dx, dy, dz, error, doc) ? error : location, pos);
    return moved;
  }
  if (!(token instanceof ScDoubleRefToken)) return false;
  const ref = token.GetDoubleRef();
  if (!isAbsolute(ref.Ref1) || !isAbsolute(ref.Ref2)) return false;
  const location = ref.toAbs(doc, pos),
    moved = source.Contains(location);
  if (moved && mbTransposed) return false;
  const error = new ScRange();
  ref.SetRange(limits, moved && !location.Move(dx, dy, dz, error, doc) ? error : location, pos);
  return moved;
}

/** Adjusts the real named token array with the original fixed definition origin. @param this - Actual code owner. @param context - Reference update. @param pos - Definition origin. @returns Native name update result. */
export function AdjustReferenceInName(
  this: ScTokenArray,
  context: RefUpdateContext,
  pos: ScAddress,
): ScShiftRefUpdateResult {
  const result = { mbReferenceModified: false, mbValueChanged: false, mbNameModified: false };
  if (context.meMode === UpdateRefMode.URM_COPY) return result;
  const source = context.meMode === UpdateRefMode.URM_MOVE ? new ScRange(context.maRange) : null;
  if (source)
    source.Move(
      -context.mnColDelta,
      -context.mnRowDelta,
      -context.mnTabDelta,
      new ScRange(),
      context.mrDoc,
    );
  for (const [token] of this["shiftTokens"]()) {
    const changed = source
      ? moveNameToken(token, source, context, pos)
      : shiftNameToken(token, context, pos);
    result.mbReferenceModified ||= changed;
  }
  return result;
}
