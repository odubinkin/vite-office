/** @fileoverview Original Calc private cell-drop geometry for a block within one worksheet. */
import { ScRange, type ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScViewFunc } from "./viewfunc";
import type { ScCellDragSource } from "./select";
import { ScViewUtil } from "./viewutil";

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

/** Resolves the original private drop frame, handle displacement and filtered-row admission. @param doc - Active workbook. @param source - Original drag transfer geometry. @param point - Native cell below the pointer. @param move - Whether the drop is a move. @returns Native drop rectangle when admitted. */
export function AcceptPrivateDrop(
  doc: ScDocument,
  source: ScCellDragSource,
  point: ScAddress,
  move: boolean,
): ScRange | undefined {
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
  return new ScRange(targetCol, targetRow, tab, targetCol + width - 1, targetRow + height - 1, tab);
}

/** Commits a local block drop and restores the source cursor's offset in the result. @param view - Actual worksheet view. @param source - Original transfer. @param destination - Accepted drop frame. @param move - Whether to move the source. @returns Whether the worksheet changed. */
export function DropTransferObj(
  view: ScViewFunc,
  source: ScCellDragSource,
  destination: ScRange,
  move: boolean,
): boolean {
  if (source.range.aStart.equals(destination.aStart)) return false;
  if (!view.MoveBlockTo(source.range, destination.aStart, move)) return false;
  const { aStart } = destination;
  const cursor = source.cursor;
  const inside = source.range.Contains(cursor);
  view.SetCursor(
    aStart.Col() + (inside ? cursor.Col() - source.range.aStart.Col() : 0),
    aStart.Row() + (inside ? cursor.Row() - source.range.aStart.Row() : 0),
  );
  return true;
}
