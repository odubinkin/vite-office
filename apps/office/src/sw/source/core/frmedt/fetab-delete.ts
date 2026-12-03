/** @fileoverview Resolves the native shell selection, protection and caret for table area deletion. */
import { RedlineFlags } from "../../../inc/IDocumentRedlineAccess";
import { isContentProtected } from "../crsr/trvltbl";
import type { SwTableNode } from "../docnode/node";
import { SwTable } from "../table/swtable";
import {
  ExpandColumnSelection,
  FindSuperfluousRows,
  type SwTableDeleteSelection,
} from "../table/swnewtable-delete";
import type { SwTextNode } from "../txtnode/ndtxt";
import { SwPosition } from "../crsr/pam";
import { SwNodes } from "../docnode/nodes";
import { SwUndoDeleteTable } from "../undo/undel-table";
import { SwUndoTableDelete } from "../undo/untbl-delete";
import type { SwFEShell } from "./fetab";

/** Resolves the writable shell selection through the native row or column contracts. @param shell - Writer editing shell. @param columns - Whether to delete columns. @returns Table and expanded physical selection, when admitted. */
export function GetTableDeleteSelection(
  shell: SwFEShell,
  columns: boolean,
): { table: SwTableNode; selection: SwTableDeleteSelection } | undefined {
  const table = shell.IsCursorInTable();
  if (
    !table?.GetTable().IsNewModel() ||
    shell.GetViewOptions().IsReadonly() ||
    shell.HasReadonlyTableSelection() ||
    (shell.GetDoc().GetIDocumentRedlineAccess().GetRedlineFlags() & RedlineFlags.On) !== 0
  )
    return undefined;
  const model = table.GetTable(),
    protectedSearch = columns ? SwTable.SEARCH_COL : SwTable.SEARCH_ROW,
    current = shell.GetTableSel(protectedSearch);
  for (const box of current) if (isContentProtected(box.GetFrameFormat())) return undefined;
  const boxes = new Set(columns ? shell.GetTableSel() : current);
  if (!boxes.size) return undefined;
  const selection = columns ? ExpandColumnSelection(model, boxes) : { boxes };
  FindSuperfluousRows(model, selection.boxes);
  return { table, selection };
}

/** Applies table deletion and moves the visible caret to the next surviving cell. @param shell - Writer editing shell. @param columns - Whether to delete columns. @returns Whether the command executed. */
export function DeleteTableSelection(shell: SwFEShell, columns: boolean): boolean {
  const admitted = GetTableDeleteSelection(shell, columns);
  if (!admitted) return false;
  const { table, selection } = admitted,
    model = table.GetTable();
  const before = shell.CaptureCursorState();
  try {
    if (selection.boxes.size === model.GetTabSortBoxes().size())
      return shell.ApplyAction(new SwUndoDeleteTable(table, before));
    let preferPrevious = false;
    let first = Infinity,
      last = -Infinity;
    for (const box of selection.boxes) {
      first = Math.min(first, box.GetSttIdx());
      last = Math.max(last, box.GetSttIdx());
    }
    if (columns) {
      const point = before.point.node.GetTableBox(),
        mark = before.mark?.node.GetTableBox() ?? point;
      if (point && mark) {
        first = Math.min(point.GetSttIdx(), mark.GetSttIdx());
        last = Math.max(point.GetSttIdx(), mark.GetSttIdx());
        const end = point.GetSttIdx() === last ? point : mark;
        preferPrevious = end.GetUpper()?.GetTabBoxes().at(-1) === end;
      }
    }
    let next: SwTextNode | undefined, previous: SwTextNode | undefined;
    for (const line of model.GetTabLines()) {
      for (const box of line.GetTabBoxes()) {
        if (
          selection.boxes.has(box) ||
          (columns && box.getRowSpan() < 1) ||
          isContentProtected(box.GetFrameFormat())
        )
          continue;
        const paragraph = box.GetParagraphs()[0];
        if (box.GetSttIdx() < first) previous = paragraph;
        if (box.GetSttIdx() > last) next ??= paragraph;
      }
    }
    let target = preferPrevious ? (previous ?? next) : (next ?? previous);
    if (!target) {
      const end = new SwPosition(table.EndOfSectionNode());
      try {
        target = SwNodes.GoNext(end)?.GetTextNode() ?? undefined;
      } finally {
        end.Dispose();
      }
    }
    return target
      ? shell.ApplyAction(
          new SwUndoTableDelete(table, selection.columns, selection.boxes, target, before),
        )
      : false;
  } finally {
    before.pendingCharacterItems.Dispose();
  }
}
