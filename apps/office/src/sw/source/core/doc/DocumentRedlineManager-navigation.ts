/** @fileoverview Selection of native tracked ranges following DocumentRedlineManager.cxx. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { SwPosition, type SwPaM } from "../crsr/pam";
import type { SwRangeRedline } from "./docredln";

/** Returns the first visible expanded redline containing a position, with the original directional bounds. @param ranges - Sorted table. @param point - Original document position. @param forward - Uses the leading-inclusive rather than trailing-inclusive lookup. @returns Index in the native table or -1. */
export function FindAtPosition(
  ranges: readonly SwRangeRedline[],
  point: SwPosition,
  forward = true,
): number {
  return ranges.findIndex(
    /** Applies the native directional range containment check. @param entry - Original redline. @returns Whether it contains the position. */
    (entry) =>
      entry.HasMark() &&
      (forward
        ? entry.Start().compare(point) <= 0 && point.compare(entry.End()) < 0
        : entry.Start().compare(point) < 0 && point.compare(entry.End()) <= 0),
  );
}

/** Tests consecutive tracked portions, including the preceding paragraph's final character boundary. @param end - Previous end. @param start - Next start. @returns Whether adjacent. */
function IsPrevPos(end: SwPosition, start: SwPosition): boolean {
  return (
    end.compare(start) === 0 ||
    (start.GetContentIndex() === 0 &&
      end.GetNodeIndex() + 1 === start.GetNodeIndex() &&
      end.GetNode().GetTextNode()?.Len() === end.GetContentIndex())
  );
}

/** Admits structural endpoints by moving to text within the original selected range. @param from - Endpoint toward the other bound. @param to - Opposite endpoint. @param forward - Scans toward the trailing side. @returns Owned native position or absence. */
function GetRedlineContentPosition(
  from: SwPosition,
  to: SwPosition,
  forward: boolean,
): SwPosition | undefined {
  if (from.GetNode().IsTextNode()) return from.clone();
  const nodes = from.GetNode().GetNodes();
  const step = forward ? 1 : -1;
  for (
    let index = from.GetNodeIndex() + step;
    forward ? index <= to.GetNodeIndex() : index >= to.GetNodeIndex();
    index += step
  ) {
    const node = nodes.at(index).GetTextNode();
    if (node) return new SwPosition(node, forward ? 0 : node.Len());
  }
  return undefined;
}

/** Applies the source structural clamps and selects the represented native text range. @param cursor - Destination cursor. @param start - Original leading bound. @param end - Original trailing bound. @param forward - Direction of point placement. @param allowCollapsed - Direct Goto can land at a single text position. @returns Whether a valid selection exists. */
function SetRedlineSelection(
  cursor: SwPaM,
  start: SwPosition,
  end: SwPosition,
  forward: boolean,
  allowCollapsed = false,
): boolean {
  const first = GetRedlineContentPosition(start, end, true);
  const last = GetRedlineContentPosition(end, start, false);
  try {
    if (!first || !last) return false;
    const comparison = first.compare(last);
    if (comparison > 0 || (comparison === 0 && !allowCollapsed)) return false;
    cursor.Assign(forward ? last : first, comparison === 0 ? undefined : forward ? first : last);
    return true;
  } finally {
    first?.Dispose();
    last?.Dispose();
  }
}

/** Selects the source record at a direct slot ID, including full paragraph style selection. @param cursor - Destination cursor. @param redline - Original tracked range. @returns Whether selection succeeded. */
export function GotoRedline(cursor: SwPaM, redline: SwRangeRedline): boolean {
  const text = redline.Start().GetNode().GetTextNode();
  if (text && redline.GetRedlineData().GetType() === RedlineType.FmtColl) {
    const start = new SwPosition(text);
    const end = new SwPosition(text, text.Len());
    try {
      return SetRedlineSelection(cursor, start, end, true, true);
    } finally {
      end.Dispose();
      start.Dispose();
    }
  }
  return SetRedlineSelection(cursor, redline.Start(), redline.End(), true, true);
}

/** Selects the next native author/type run in the requested direction, without the shell's wrap. @param ranges - Ordered redline table. @param cursor - Native working PaM. @param forward - True for next, false for previous. @returns First change of the selected run in traversal order. */
export function SelectRedline(
  ranges: readonly SwRangeRedline[],
  cursor: SwPaM,
  forward: boolean,
): SwRangeRedline | undefined {
  const origin = cursor.GetPoint();
  const step = forward ? 1 : -1;
  const selected = FindAtPosition(ranges, origin, forward);
  let index = selected;
  if (index < 0) {
    index = forward ? 0 : ranges.length - 1;
    for (; index >= 0 && index < ranges.length; index += step) {
      const change = ranges[index] as SwRangeRedline;
      if (forward ? origin.compare(change.Start()) <= 0 : change.End().compare(origin) <= 0) break;
    }
  }
  while (index >= 0 && index < ranges.length) {
    const change = ranges[index] as SwRangeRedline;
    const inside = index === selected;
    index += step;
    if (!change.HasMark()) continue;
    let start = inside && forward ? origin : change.Start();
    let end = inside && !forward ? origin : change.End();
    const data = change.GetRedlineData();
    for (; index >= 0 && index < ranges.length; index += step) {
      const adjacent = ranges[index] as SwRangeRedline;
      if (!adjacent.HasMark()) continue;
      const other = adjacent.GetRedlineData();
      if (other.GetType() !== data.GetType() || other.GetAuthor() !== data.GetAuthor()) break;
      if (forward ? !IsPrevPos(end, adjacent.Start()) : !IsPrevPos(adjacent.End(), start)) break;
      if (forward) end = adjacent.End();
      else start = adjacent.Start();
    }
    if (SetRedlineSelection(cursor, start, end, forward)) return change;
  }
  return undefined;
}
