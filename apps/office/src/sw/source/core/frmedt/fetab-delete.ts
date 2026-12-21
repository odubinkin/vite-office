/** @fileoverview Resolves the native shell selection, protection and caret for table area deletion. */
import {
  CollectTableDeleteRedlines,
  type SwTableDeleteRedlines,
} from "../doc/DocumentRedlineManager-table-delete";
import { isContentProtected } from "../crsr/trvltbl";
import type { SwTableNode } from "../docnode/node";
import { SplitBoxMasters } from "../table/swnewtable";
import { SwTable, type SwTableBox, type SwTableLine } from "../table/swtable";
import {
  ExpandColumnSelection,
  FindSuperfluousRows,
  type SwTableDeleteSelection,
} from "../table/swnewtable-delete";
import type { SwTextNode } from "../txtnode/ndtxt";
import { SwPosition } from "../crsr/pam";
import { SwNodes } from "../docnode/nodes";
import { SwUndoTableDeleteRedline } from "../undo/unredln-table-delete";
import { GetTableBoxRedlineType, IsTableDeleted } from "../table/swtable-redline";
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { SwUndoDeleteTable } from "../undo/undel-table";
import { SwUndoTableDelete } from "../undo/untbl-delete";
import type { SwFEShell } from "./fetab";

/** Native physical or recorded table deletion selected by the document's recording mode. */
type TableDeletion =
  | { readonly table: SwTableNode; readonly selection: SwTableDeleteSelection }
  | { readonly table: SwTableNode; readonly tracked: SwTableDeleteRedlines };

/** Resolves the writable shell selection through the native row or column contracts. @param shell - Writer editing shell. @param columns - Whether to delete columns. @param complete - Whether the selected whole table is deleted. @returns Native deletion selection when admitted. */
export function GetTableDeleteSelection(
  shell: SwFEShell,
  columns: boolean,
  complete = false,
): TableDeletion | undefined {
  const table = shell.IsCursorInTable();
  if (
    !table?.GetTable().IsNewModel() ||
    shell.GetViewOptions().IsReadonly() ||
    shell.HasReadonlyTableSelection()
  )
    return undefined;
  const model = table.GetTable(),
    protectedSearch = columns ? SwTable.SEARCH_COL : SwTable.SEARCH_ROW,
    current = complete
      ? model.GetTabLines().flatMap(
          /** Reads every physical row of the selected table. @param line - Native line. @returns Effective cells. */
          (line) => line.GetTabBoxes(),
        )
      : shell.GetTableSel(protectedSearch);
  for (const box of current) if (isContentProtected(box.GetFrameFormat())) return undefined;
  const access = table.GetDoc().GetIDocumentRedlineAccess();
  if ((columns || complete) && !access.IsHideRedlines() && IsTableDeleted(model)) return undefined;
  if (access.IsRedlineOn()) {
    const tracked = CollectTableDeleteRedlines(current, columns);
    return tracked ? { table, tracked } : undefined;
  }
  const boxes = new Set(columns ? shell.GetTableSel() : current);
  if (!boxes.size) return undefined;
  const selection = columns ? ExpandColumnSelection(model, boxes) : { boxes };
  FindSuperfluousRows(model, selection.boxes);
  return { table, selection };
}

/** Applies table deletion and moves the visible caret to the next surviving cell. @param shell - Writer editing shell. @param columns - Whether to delete columns. @param complete - Whether to delete the whole table. @returns Whether the command executed. */
export function DeleteTableSelection(
  shell: SwFEShell,
  columns: boolean,
  complete = false,
): boolean {
  const admitted = GetTableDeleteSelection(shell, columns, complete);
  if (!admitted) return false;
  const { table } = admitted,
    model = table.GetTable();
  const before = shell.CaptureCursorState();
  try {
    if ("tracked" in admitted) {
      const target = table.GetDoc().GetIDocumentRedlineAccess().IsHideRedlines()
        ? FindTrackedDeletionCaret(
            table,
            admitted.tracked.boxes,
            before.point.node.GetTableBox(),
            columns,
          )
        : admitted.tracked.boxes.values().next().value?.GetParagraphs()[0];
      return shell.ApplyAction(
        new SwUndoTableDeleteRedline(table, admitted.tracked, columns, target, before, complete),
      );
    }
    const { selection } = admitted;
    if (selection.boxes.size === model.GetTabSortBoxes().size())
      return shell.ApplyAction(new SwUndoDeleteTable(table, before));
    let preferPrevious = false;
    let lastDeletedRow: SwTableLine | null = null;
    let first = Infinity,
      last = -Infinity;
    if (columns) {
      // ParkCursorInTab uses the entire cursor ring before column expansion.
      // A diagonal drag can omit both document-order extremes from point and mark.
      for (const cursor of shell.GetCursor().GetRingContainer()) {
        for (const position of [cursor.GetPoint(), cursor.GetMark()]) {
          const box = position.GetNode().GetTableBox();
          if (!box) continue;
          const index = box.GetSttIdx();
          first = Math.min(first, index);
          if (index > last) {
            last = index;
            preferPrevious = box.GetUpper()?.GetTabBoxes().at(-1) === box;
          }
        }
      }
    } else {
      for (const box of selection.boxes) {
        first = Math.min(first, box.GetSttIdx());
        if (box.GetSttIdx() > last) {
          last = box.GetSttIdx();
          lastDeletedRow = box.GetUpper();
        }
      }
    }
    let next: SwTextNode | undefined, previous: SwTextNode | undefined;
    const lines = model.GetTabLines();
    for (const [row, line] of lines.entries()) {
      for (const box of line.GetTabBoxes()) {
        if (selection.boxes.has(box) || isContentProtected(box.GetFrameFormat())) continue;
        const index = box.GetSttIdx();

        if (box.getRowSpan() < 1) {
          // PrepareDelBoxes promotes only the first surviving continuation
          // of a deleted master. Other covers have no editable frame.
          if (columns || index <= last || lines[row - 1] !== lastDeletedRow) continue;
          const master = SplitBoxMasters(model, [box])[0];
          if (!master || !selection.boxes.has(master)) continue;
        }
        if (index < first) previous = box.GetParagraphs()[0];
        if (index > last) {
          next = box.GetParagraphs()[0];
          if (next) break;
        }
      }
      if (next) break;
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

/** Finds a visible caret after the original selected table cells become hidden. @param table - Actual table. @param removed - Cells affected by the tracked deletion. @param active - Original caret cell. @param columns - Whether table deletion targets columns. @returns Visible surviving paragraph when present. */
function FindTrackedDeletionCaret(
  table: SwTableNode,
  removed: ReadonlySet<SwTableBox>,
  active: SwTableBox | null,
  columns: boolean,
): SwTextNode | undefined {
  let preceding: SwTextNode | undefined;
  let first = Infinity,
    last = -Infinity;
  for (const box of removed) {
    first = Math.min(first, box.GetSttIdx());
    last = Math.max(last, box.GetSttIdx());
  }
  if (columns && active) first = last = active.GetSttIdx();
  for (const line of table.GetTable().GetTabLines()) {
    if (line.IsDeleted()) continue;
    for (const box of line.GetTabBoxes()) {
      if (
        removed.has(box) ||
        box.getRowSpan() < 1 ||
        GetTableBoxRedlineType(box) === RedlineType.Delete ||
        isContentProtected(box.GetFrameFormat())
      )
        continue;
      const paragraph = box.GetParagraphs()[0];
      if (!paragraph) continue;
      if (box.GetSttIdx() > last) return paragraph;
      if (box.GetSttIdx() < first) preceding = paragraph;
    }
  }
  if (preceding) return preceding;
  const start = new SwPosition(table),
    end = new SwPosition(table.EndOfSectionNode());
  try {
    return (
      SwNodes.GoNext(end)?.GetTextNode() ?? SwNodes.GoPrevious(start)?.GetTextNode() ?? undefined
    );
  } finally {
    end.Dispose();
    start.Dispose();
  }
}
