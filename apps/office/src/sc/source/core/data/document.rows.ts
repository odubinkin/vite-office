/** @fileoverview Original Calc document InsertRow/DeleteRow operation phases and selected sheet strips. */
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScRange, type ScAddress } from "../../../inc/address";
import { ScHint } from "../../../inc/brdcst";
import type { ScDocument } from "../../../inc/document";
import { UpdateRefMode } from "../../../inc/global";
import { EndListeningContext } from "../../../inc/listenercontext";
import type { ScMarkData } from "../../../inc/markdata";
import { RefUpdateContext } from "../../../inc/refupdatecontext";
import { AutoCalcSwitch, DelayDeletingBroadcasters } from "../../../inc/scopetools";
import { ScBulkBroadcast } from "./bcaslot";
import { BroadcastRecalcOnRefMove, EndListeningGroup } from "./column.structural";
import { GetDocumentShell } from "./documen2";
import {
  EndListeningIntersectedGroups,
  SetNeedsListeningGroups,
  StartNeededListeners,
} from "./document10";
import { TestInsertRow } from "./table2.rows";

/** Original row operation coordinate arguments. */
type RowGeometry = [
  left: number,
  tab: number,
  right: number,
  lastTab: number,
  row: number,
  count: number,
];

/** Expands the original ScRange overload to scalar geometry. @param range - Selection. @returns Native geometry. */
function fromRange(range: ScRange): RowGeometry {
  const [left, row, tab, right, end, lastTab] = range.GetVars();
  return [left, tab, right, lastTab, row, end - row + 1];
}

/** Orders the independent bounds in the same way as PutInOrder. @param geometry - Original coordinates. @returns Ordered geometry. */
function putInOrder(geometry: RowGeometry): RowGeometry {
  const [left, tab, right, lastTab, first, count] = geometry;
  return [
    Math.min(left, right),
    Math.min(tab, lastTab),
    Math.max(left, right),
    Math.max(tab, lastTab),
    first,
    count,
  ];
}

/** Builds the ordered consecutive sheet ranges used for importing a structural delta. @param doc - Actual document. @param first - First tab or mark interval start. @param last - Last tab or mark interval end. @param marks - Optional selected sheets. @returns Original target chunks. */
export function GetStructuralTabRanges(
  doc: ScDocument,
  first: number,
  last: number,
  marks: ScMarkData | null,
): [number, number][] {
  if (!marks) return [[first, last]];
  const ranges: [number, number][] = [];
  for (let tab = 0; tab < doc.GetTableCount(); ++tab) {
    if (!marks.GetTableSelect(tab)) continue;
    const start = tab;
    while (tab + 1 < doc.GetTableCount() && marks.GetTableSelect(tab + 1)) ++tab;
    ranges.push([start, tab]);
  }
  return ranges.length ? ranges : [[first, last]];
}

/** Ends the surviving group subscriptions collected during deletion before rebuilding them. @param doc - Actual document. @param groups - Resulting member positions. @returns Nothing. */
function endListeningGroups(doc: ScDocument, groups: readonly ScAddress[]): void {
  const context = new EndListeningContext(doc);
  for (const address of groups) {
    const table = doc.FetchTable(address.Tab());
    if (!table) return;
    const column = table.FetchColumn(address.Col());
    if (column) EndListeningGroup.call(column, context, address.Row());
  }
  context.purgeEmptyBroadcasters();
}

/** Flushes postponed calculation and broadcasts reference-sensitive results in native order. @param doc - Actual document. @returns Nothing. */
export function FinishStructuralReferenceUpdate(doc: ScDocument): void {
  StartNeededListeners.call(doc);
  for (const table of doc["maTabs"])
    if (table)
      for (let col = 0; col < table.GetAllocatedColumnsCount(); ++col)
        table.FetchColumn(col)?.SetDirtyIfPostponed();

  const calc = new AutoCalcSwitch(doc, false);
  const bulk = new ScBulkBroadcast(doc.GetBASM(), SfxHintId.ScDataChanged);
  try {
    for (const table of doc["maTabs"])
      if (table)
        for (let col = 0; col < table.GetAllocatedColumnsCount(); ++col) {
          const column = table.FetchColumn(col);
          if (column) BroadcastRecalcOnRefMove.call(column);
        }
  } finally {
    bulk.Dispose();
    calc.Dispose();
  }
}

/** Inserts a document range as vertical cells. @param this - Actual document. @param range - Rows to insert. @returns Whether admitted. */
export function InsertRow(this: ScDocument, range: ScRange): boolean;
/** Inserts over native scalar bounds and optional selected sheets. @param this - Actual document. @param args - Bounds and optional reference undo and marked sheets. @returns Whether admitted. */
export function InsertRow(
  this: ScDocument,
  ...args: [...RowGeometry, undo?: ScDocument | null, marks?: ScMarkData | null]
): boolean;
/** Updates source references before the actual table insertion, then restarts listeners. @param this - Actual document. @param args - Original overloads. @returns Whether admitted. */
export function InsertRow(
  this: ScDocument,
  ...args: [ScRange] | [...RowGeometry, undo?: ScDocument | null, marks?: ScMarkData | null]
): boolean {
  const geometry = args.length === 1 ? fromRange(args[0]) : args;
  const undo = args.length === 1 ? null : (args[6] ?? null);
  const marks = args.length === 1 ? null : (args[7] ?? null);
  const [left, tab, right, lastTab, first, count] = putInOrder([
    geometry[0],
    geometry[1],
    geometry[2],
    geometry[3],
    geometry[4],
    geometry[5],
  ]);
  if (count < 1 || !this.ValidRow(first) || !this.ValidRow(first + count - 1)) return false;
  const startTab = marks ? 0 : tab,
    endTab = marks ? this.GetTableCount() - 1 : lastTab;
  const calc = new AutoCalcSwitch(this, false);
  const delay = new DelayDeletingBroadcasters(this);
  try {
    for (let sheet = startTab; sheet <= endTab && sheet < this.GetTableCount(); ++sheet) {
      const table = this.FetchTable(sheet);
      if (
        table &&
        (!marks || marks.GetTableSelect(sheet)) &&
        !TestInsertRow.call(table, left, right, first, count)
      )
        return false;
    }

    const ranges = GetStructuralTabRanges(this, startTab, endTab, marks);
    const groups: ScAddress[] = [];
    const end = new EndListeningContext(this);
    const context = new RefUpdateContext(this);
    context.mnRowDelta = count;
    const machine = this.GetBASM();
    for (const [from, to] of ranges) {
      const shifted = new ScRange(left, first, from, right, this.MaxRow(), to);
      EndListeningIntersectedGroups.call(this, end, shifted, groups);
      machine?.UpdateBroadcastAreas(UpdateRefMode.URM_INSDEL, shifted, 0, count, 0);
    }
    for (const [from, to] of ranges) {
      context.maRange.assign(new ScRange(left, first, from, right, this.MaxRow(), to));
      this.UpdateReference(context, undo, false);
    }
    SetNeedsListeningGroups.call(this, groups);
    for (let sheet = startTab; sheet <= endTab && sheet < this.GetTableCount(); ++sheet)
      if (!marks || marks.GetTableSelect(sheet))
        this.FetchTable(sheet)?.InsertRow(left, right, first, count);

    if (this.GetChangeTrack()?.IsInDeleteUndo()) this.StartAllListeners();
    else FinishStructuralReferenceUpdate(this);
    return true;
  } finally {
    delay.Dispose();
    calc.Dispose();
  }
}

/** Deletes a document range and shifts its columns upward. @param this - Actual document. @param range - Selected rows. @returns Nothing. */
export function DeleteRow(this: ScDocument, range: ScRange): void;
/** Deletes over native scalar bounds and optional selected sheets. @param this - Actual document. @param args - Bounds and optional undo and marked sheets. @returns Nothing. */
export function DeleteRow(
  this: ScDocument,
  ...args: [
    ...RowGeometry,
    undo?: ScDocument | null,
    undoOutline?: [boolean] | null,
    marks?: ScMarkData | null,
  ]
): void;
/** Updates live references and broadcast areas before moving values. @param this - Actual document. @param args - Original overloads. @returns Nothing. */
export function DeleteRow(
  this: ScDocument,
  ...args:
    | [ScRange]
    | [
        ...RowGeometry,
        undo?: ScDocument | null,
        undoOutline?: [boolean] | null,
        marks?: ScMarkData | null,
      ]
): void {
  const geometry = args.length === 1 ? fromRange(args[0]) : args;
  const undo = args.length === 1 ? null : (args[6] ?? null);
  const undoOutline = args.length === 1 ? null : (args[7] ?? null);
  const marks = args.length === 1 ? null : (args[8] ?? null);
  const [left, tab, right, lastTab, first, count] = putInOrder([
    geometry[0],
    geometry[1],
    geometry[2],
    geometry[3],
    geometry[4],
    geometry[5],
  ]);
  const next = first + count;
  if (count < 1 || !this.ValidRow(first) || !this.ValidRow(next - 1)) return;
  const startTab = marks ? 0 : tab,
    endTab = marks ? this.GetTableCount() - 1 : lastTab;
  const ranges = GetStructuralTabRanges(this, startTab, endTab, marks);
  const calc = new AutoCalcSwitch(this, false);
  try {
    const normal = this.ValidRow(next);
    const machine = this.GetBASM();
    for (const [from, to] of ranges) {
      machine?.DelBroadcastAreasInRange(new ScRange(left, first, from, right, next - 1, to));
      if (normal)
        machine?.UpdateBroadcastAreas(
          UpdateRefMode.URM_INSDEL,
          new ScRange(left, next, from, right, this.MaxRow(), to),
          0,
          -count,
          0,
        );
    }
    const context = new RefUpdateContext(this);
    context.mnRowDelta = -count;
    for (const [from, to] of ranges) {
      context.maRange.assign(
        new ScRange(left, next, from, right, normal ? this.MaxRow() : next, to),
      );
      this.UpdateReference(context, undo, true, false);
    }
    if (undoOutline) undoOutline[0] = false;
    const groups: ScAddress[] = [];
    for (let sheet = startTab; sheet <= endTab && sheet < this.GetTableCount(); ++sheet)
      if (!marks || marks.GetTableSelect(sheet))
        this.FetchTable(sheet)?.DeleteRow(
          context.maRegroupCols,
          left,
          right,
          first,
          count,
          undoOutline,
          groups,
        );

    endListeningGroups(this, groups);
    SetNeedsListeningGroups.call(this, groups);
    FinishStructuralReferenceUpdate(this);
    if (context.maRefErrors.mbErrorCreated)
      GetDocumentShell.call(this)?.Broadcast(
        new ScHint(SfxHintId.ScRefErrorCreated, context.maRefErrors.maFormulaCell),
      );
  } finally {
    calc.Dispose();
  }
}
