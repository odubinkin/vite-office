/** @fileoverview Native in-place column permutation over the selected worksheet row fragment. */
import { EndListeningContext, StartListeningContext } from "../../../inc/listenercontext";
import { SharedFormulaUtil } from "../../../inc/sharedformula";
import { ResetFormulaCellPositions, Swap } from "./column4.sort";
import type { ReorderParam } from "./sortparam";
import type { ScTable } from "./table";

/** Swaps original column fragments, preserving anchors outside the sorted rectangle. @param table - Worksheet. @param order - Original column permutation. @returns Nothing. */
export function ReorderByColumn(table: ScTable, order: ReorderParam): void {
  const { aStart, aEnd } = order.maSortRange;
  const left = aStart.Col();
  const first = aStart.Row();
  const last = aEnd.Row();
  const doc = table.GetDoc();
  const end = new EndListeningContext(doc);
  const start = new StartListeningContext(doc);
  const boundaries = [];
  const columns = [];
  const indices = [...order.maOrderIndices];
  const positions: number[] = [];
  for (const [offset, source] of indices.entries()) {
    const column = table.CreateColumnIfNotExists(left + offset);
    const top: [number] = [first];
    const bottom: [number] = [last];
    column.EndListeningFormulaCells(end, first, last, top, bottom);
    const store = column.GetCellStore();
    SharedFormulaUtil.splitFormulaCellGroup(store.position(first));
    if (doc.ValidRow(last + 1)) SharedFormulaUtil.splitFormulaCellGroup(store.position(last + 1));
    columns.push(column);
    boundaries.push([
      top[0] >= 0 ? Math.min(first, top[0]) : first,
      Math.max(last, bottom[0]),
    ] as const);
    positions[source - left] = offset;
  }
  end.purgeEmptyBroadcasters();

  for (const [offset, destination] of columns.entries()) {
    const index = indices[offset];
    if (index === undefined || index === left + offset) continue;
    const source = columns[index - left];
    const displaced = positions[offset];
    if (!source || displaced === undefined) continue;
    Swap(destination, source, first, last, order.mbCellFormats);
    indices[displaced] = index;
    positions[index - left] = displaced;
  }

  for (const [offset, column] of columns.entries()) {
    ResetFormulaCellPositions(column, first, last);
    column.RegroupFormulaCells();
    const [top, bottom] = boundaries[offset] ?? [first, last];
    column.StartListeningFormulaCells(start, end, top, bottom);
  }
}
