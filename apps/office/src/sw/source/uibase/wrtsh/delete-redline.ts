/** @fileoverview Resolves ordinary tracked Backspace and Delete through the native shell. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { SwPaM, SwPosition } from "../../core/crsr/pam";
import { CollectRecordDeletion } from "../../core/doc/DocumentRedlineManager-delete";
import { collectDeleteRanges } from "../../core/edit/eddel";
import type { SwTableNode } from "../../core/docnode/node";
import type { SwTextNode } from "../../core/txtnode/ndtxt";
import type { SwUndoDeleteDirection } from "../../core/undo/undel";
import { SwUndoRecordedDelete } from "../../core/undo/unredln-delete";
import type { SwWrtShell } from "./wrtsh1";

/** Records the selected text or one adjacent text or paragraph boundary. @param shell - Writer editing shell. @param direction - Native delete direction. @param grapheme - Existing grapheme boundary resolver. @param table - Actual structural start of extended Select All. @returns Whether deletion was recorded. */
export function RecordDeletionAtCursor(
  shell: SwWrtShell,
  direction: SwUndoDeleteDirection,
  grapheme: (text: string, offset: number) => number,
  table?: SwTableNode,
): boolean {
  if (shell.GetViewOptions().IsReadonly() || shell.HasReadonlyTableSelection()) return false;
  const cursor = shell.GetCursor(),
    ranges = collectDeleteRanges(cursor);
  if (table) ranges[0]?.Start().Assign(table);
  if (!ranges.length && !cursor.HasMark() && !cursor.IsMultiSelection()) {
    const adjacent = AdjacentDeleteRange(shell, cursor.GetPoint(), direction, grapheme);
    if (adjacent) ranges.push(adjacent);
  }
  try {
    const access = shell.GetDoc().GetIDocumentRedlineAccess();
    // SwCursorShell::ClearMark keeps the displayed point, independently of
    // the order in which the per-cell editing ranges are deleted.
    const display = shell.GetTableCrs();
    if (display && !ranges.length) {
      shell.EnterStdMode();
      return true;
    }
    const caret =
      display?.GetPoint() ??
      (table
        ? direction === "backspace" && !access.IsHideRedlines()
          ? cursor.Start()
          : cursor.End()
        : undefined);
    const plan = CollectRecordDeletion(ranges, caret);
    if (!plan) return false;
    const before = shell.CaptureCursorState();
    try {
      return shell.ApplyAction(new SwUndoRecordedDelete(plan, before));
    } finally {
      before.pendingCharacterItems.Dispose();
    }
  } finally {
    for (const range of ranges) range.Dispose();
  }
}

/** Builds the native adjacent range, skipping deletions hidden by the active layout. @param shell - Current shell. @param point - Original caret. @param direction - Backspace or Delete. @param grapheme - Existing grapheme boundary resolver. @param table - Actual structural start of extended Select All. @returns Actual native range if a visible boundary exists. */
function AdjacentDeleteRange(
  shell: SwWrtShell,
  point: SwPosition,
  direction: SwUndoDeleteDirection,
  grapheme: (text: string, offset: number) => number,
): SwPaM | undefined {
  const backward = direction === "backspace",
    manager = shell.GetDoc().GetIDocumentRedlineAccess();
  let anchor = point;
  if (manager.IsHideRedlines()) {
    const entries = manager.GetRedlineTable().entries();
    for (const change of backward ? [...entries].reverse() : entries) {
      if (change.GetRedlineData().GetType() !== RedlineType.Delete || !change.HasMark()) continue;
      if (
        backward
          ? change.Start().compare(anchor) < 0 && anchor.compare(change.End()) <= 0
          : change.Start().compare(anchor) <= 0 && anchor.compare(change.End()) < 0
      )
        anchor = backward ? change.Start() : change.End();
    }
  }
  const node = anchor.GetNode().GetTextNode();
  if (!node) return undefined;
  const offset = anchor.GetContentIndex(),
    atBoundary = backward ? offset === 0 : offset === node.Len();
  let other: SwTextNode = node,
    otherOffset: number;
  if (atBoundary) {
    const nodes = node.GetNodes(),
      index = node.GetIndex() + (backward ? -1 : 1),
      next = nodes.at(index).GetTextNode();
    if (!next || next.StartOfSectionNode() !== node.StartOfSectionNode()) return undefined;
    other = next;
    otherOffset = backward ? other.Len() : 0;
  } else {
    otherOffset = grapheme(node.GetText(), offset);
    if (otherOffset === offset) return undefined;
  }
  const end = new SwPosition(other, otherOffset);
  try {
    return new SwPaM(end, anchor);
  } finally {
    end.Dispose();
  }
}
