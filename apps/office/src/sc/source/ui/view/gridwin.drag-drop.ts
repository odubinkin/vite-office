/** @fileoverview Original Calc private cell-drop geometry for a block within one worksheet. */
import { ScRange, type ScAddress } from "../../../inc/address";
import { InsCellCmd } from "../../../inc/global";
import type { ScDocShell } from "../docshell/docsh";
import { DragDropMark } from "../undo/undoblk.drag-drop";
import type { ScDocument } from "../../../inc/document";
import type { ScViewFunc } from "./viewfunc";
import type { ScCellDragSource } from "./select";
import { ScViewUtil } from "./viewutil";

/** Native actions admitted by a local cell transfer. */
export type ScDropAction = "move" | "copy" | "link";

/** Original private drop frame, action and insertion direction. */
export interface ScPrivateDrop {
  readonly range: ScRange;
  readonly action: ScDropAction;
  readonly insert: InsCellCmd.INS_NONE | InsCellCmd.INS_CELLSRIGHT | InsCellCmd.INS_CELLSDOWN;
}

/** Checks the original same-sheet scenario restriction while change tracking is active. @param doc - Source and destination workbook. @param area - Original or proposed transfer range. @returns Whether the drop crosses a tracked scenario range. */
function testScenarioRedliningDrop(doc: ScDocument, area: ScRange): boolean {
  if (!doc.GetChangeTrack()) return false;
  const tab = area.aStart.Tab();
  const scenario = doc.IsScenario(tab);
  for (let index = scenario ? tab : tab + 1; doc.IsScenario(index); index++) {
    const range = new ScRange(area);
    range.aStart.SetTab(index);
    range.aEnd.SetTab(index);
    for (const saved of doc.FetchTable(index)?.GetScenarioRanges() ?? [])
      if (saved.Intersects(range)) return true;
    if (scenario) break;
  }
  return false;
}

/** Resolves the original private drop frame, handle displacement and filtered-row admission. @param doc - Active workbook. @param source - Original drag transfer geometry. @param point - Native cell below the pointer. @param action - Drop action supplied by the browser platform. @param insert - Whether the original secondary modifier is active. @returns Native drop rectangle and mode when admitted. */
export function AcceptPrivateDrop(
  doc: ScDocument,
  source: ScCellDragSource,
  point: ScAddress,
  action: ScDropAction,
  insert = false,
): ScPrivateDrop | undefined {
  const move = action === "move";
  const [left, top, tab, right, bottom] = source.range.GetVars();
  if (point.Tab() !== tab || (move && !source.moveAllowed)) return undefined;
  const sourceHeight = bottom - top + 1;
  const copiedHeight = Math.max(1, doc.CountNonFilteredRows(top, bottom, tab));
  if (move && copiedHeight < sourceHeight) return undefined;
  const width = right - left + 1;
  const height = move ? sourceHeight : copiedHeight;
  const targetCol = Math.min(
    Math.max(0, point.Col() - source.columnOffset),
    doc.MaxCol() - width + 1,
  );
  const targetRow = Math.min(
    Math.max(0, point.Row() - source.rowOffset),
    doc.MaxRow() - height + 1,
  );
  // AcceptPrivateDrop checks the original full, uncompressed range, aligned within sheet limits.
  const testedRow = Math.min(targetRow, doc.MaxRow() - sourceHeight + 1);
  const tested = new ScRange(
    targetCol,
    testedRow,
    tab,
    targetCol + width - 1,
    testedRow + sourceHeight - 1,
    tab,
  );
  if (
    ScViewUtil.HasFiltered(tested, doc) ||
    testScenarioRedliningDrop(doc, tested) ||
    testScenarioRedliningDrop(doc, source.range)
  )
    return undefined;
  const range = new ScRange(
    targetCol,
    targetRow,
    tab,
    targetCol + width - 1,
    targetRow + height - 1,
    tab,
  );
  if (!insert) return { range, action, insert: InsCellCmd.INS_NONE };
  const down = Math.abs(targetCol - left) <= Math.abs(targetRow - top);
  const crossesStrip = down
    ? targetRow <= bottom &&
      range.aEnd.Col() >= left &&
      targetCol <= right &&
      (targetCol !== left || targetRow >= top)
    : targetCol <= right &&
      range.aEnd.Row() >= top &&
      targetRow <= bottom &&
      (targetRow !== top || targetCol >= left);
  if (crossesStrip) return undefined;
  return { range, action, insert: down ? InsCellCmd.INS_CELLSDOWN : InsCellCmd.INS_CELLSRIGHT };
}

/** Moves both ends of an admitted native block by the computed cell displacement. @param range - Block to move. @param dx - Column displacement. @param dy - Row displacement. @returns Nothing. */
function moveRange(range: ScRange, dx: number, dy: number): void {
  range.aStart.IncCol(dx);
  range.aEnd.IncCol(dx);
  range.aStart.IncRow(dy);
  range.aEnd.IncRow(dy);
}

/** Commits a local block drop with the original optional structural edits and cursor correction. @param view - Actual worksheet view. @param shell - Actual document shell. @param source - Original transfer before insertion. @param drop - Accepted drop entry. @returns Whether the operation reported success. */
export function DropTransferObj(
  view: ScViewFunc,
  shell: ScDocShell,
  source: ScCellDragSource,
  drop: ScPrivateDrop,
): boolean {
  const original = new ScRange(source.range);
  const destination = new ScRange(drop.range);
  const start = destination.aStart;
  if (original.aStart.equals(start)) return false;
  const move = drop.action === "move";
  const doc = shell.GetDocument();
  const func = shell.GetDocFunc();
  const history = shell.GetUndoManager();
  const insert = drop.insert !== InsCellCmd.INS_NONE;
  const down = drop.insert === InsCellCmd.INS_CELLSDOWN;
  const sameLane =
    insert &&
    (down ? start.Col() === original.aStart.Col() : start.Row() === original.aStart.Row());
  const dx = down ? 0 : destination.aEnd.Col() - start.Col() + 1;
  const dy = down ? destination.aEnd.Row() - start.Row() + 1 : 0;
  let corrected = false;
  history.EnterListAction(move ? "Move" : "Copy");
  try {
    if (insert) {
      if (!func.ShiftCells(destination, DragDropMark(doc, destination), drop.insert, true, true))
        return false;
      corrected =
        sameLane &&
        (down ? start.Row() < original.aStart.Row() : start.Col() < original.aStart.Col());
      if (corrected) {
        moveRange(original, dx, dy);
        if (!doc.GetSheetLimits().ValidRange(original)) return false;
      }
    }
    const transferred =
      drop.action === "link"
        ? view.LinkBlock(original, start)
        : view.MoveBlockTo(original, start, move);
    if (!transferred) return false;
    if (sameLane && move) {
      const deleteMode = down ? "CellsUp" : "CellsLeft";
      if (!func.ShiftCells(original, DragDropMark(doc, original), deleteMode, true, true))
        return false;
      const afterSource = down
        ? start.Row() > original.aEnd.Row()
        : start.Col() > original.aEnd.Col();
      if (afterSource) moveRange(destination, -dx, -dy);
    }
    const cursor = source.cursor;
    const inside = source.range.Contains(cursor);
    view.MarkRange(destination, false);
    view.SetCursor(
      start.Col() + (inside ? cursor.Col() - original.aStart.Col() + (corrected ? dx : 0) : 0),
      start.Row() + (inside ? cursor.Row() - original.aStart.Row() + (corrected ? dy : 0) : 0),
    );
    return true;
  } finally {
    history.LeaveListAction();
  }
}
