/** @fileoverview Native ScDocument horizontal structural entry points and reference phases. */
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScRange } from "../../../inc/address";
import { ScHint } from "../../../inc/brdcst";
import type { ScDocument } from "../../../inc/document";
import { UpdateRefMode } from "../../../inc/global";
import type { ScMarkData } from "../../../inc/markdata";
import { RefUpdateContext } from "../../../inc/refupdatecontext";
import { AutoCalcSwitch, DelayDeletingBroadcasters } from "../../../inc/scopetools";
import { ScBulkBroadcast } from "./bcaslot";
import { GetDocumentShell } from "./documen2";
import { FinishStructuralReferenceUpdate, GetStructuralTabRanges } from "./document.rows";
import { TestInsertCol } from "./table2.columns";

/** Native scalar horizontal edit arguments shared by the overloads. */
type ColumnGeometry = [
  top: number,
  tab: number,
  bottom: number,
  lastTab: number,
  first: number,
  count: number,
];

/** Reduces native range or scalar input to the original ordered row and tab bounds. @param input - Source overload. @returns Actual column geometry. */
function columnGeometry(input: ScRange | ColumnGeometry): ColumnGeometry {
  if (input instanceof ScRange) {
    const [first, top, tab, last, bottom, lastTab] = input.GetVars();
    return columnGeometry([top, tab, bottom, lastTab, first, last - first + 1]);
  }
  const [top, tab, bottom, lastTab, first, count] = input;
  return [
    Math.min(top, bottom),
    Math.min(tab, lastTab),
    Math.max(top, bottom),
    Math.max(tab, lastTab),
    first,
    count,
  ];
}

/** Tests native bounds and the nonempty column count. @param doc - Actual workbook. @param geometry - Operation bounds. @returns Whether a real strip is present. */
function validGeometry(doc: ScDocument, geometry: ColumnGeometry): boolean {
  const [top, , bottom, , first, count] = geometry;
  return (
    count > 0 &&
    doc.ValidRow(top) &&
    doc.ValidRow(bottom) &&
    doc.ValidCol(first) &&
    doc.ValidCol(first + count - 1)
  );
}

/** Captures a scalar tuple without carrying the optional reference and selection owners into its geometry. @param args - Input arguments. @returns Native operation bounds. */
function bounds(args: readonly unknown[]): ColumnGeometry {
  return columnGeometry(
    args[0] instanceof ScRange ? args[0] : (args.slice(0, 6) as ColumnGeometry),
  );
}

/** Updates references using the range stored by the native horizontal operation for its entire loop. @param doc - Actual workbook. @param range - First marked sheet run. @param chunks - Count of selected sheet runs. @param delta - Horizontal displacement. @param undo - Optional sparse formula snapshot. @returns Reference update context including regroup requests. */
function updateColumnReferences(
  doc: ScDocument,
  range: ScRange,
  chunks: number,
  delta: number,
  undo: ScDocument | null,
): RefUpdateContext {
  const context = new RefUpdateContext(doc);
  context.mnColDelta = delta;
  context.maRange.assign(range);
  for (let run = 0; run < chunks; ++run) doc.UpdateReference(context, undo, true, false);
  return context;
}

/** Inserts a native horizontal strip. @param this - Actual workbook. @param range - Target range. @returns Whether admitted. */
export function InsertCol(this: ScDocument, range: ScRange): boolean;
/** Inserts columns with selected sheets and optional sparse reference snapshots. @param this - Actual workbook. @param args - Original scalar bounds and optional owners. @returns Whether admitted. */
export function InsertCol(
  this: ScDocument,
  ...args: [...ColumnGeometry, undo?: ScDocument | null, marks?: ScMarkData | null]
): boolean;
/** Validates all affected worksheets and moves broadcasters, references and real stores in native order. @param this - Actual workbook. @param args - Native range or scalar overload. @returns Whether admitted. */
export function InsertCol(
  this: ScDocument,
  ...args: [ScRange] | [...ColumnGeometry, undo?: ScDocument | null, marks?: ScMarkData | null]
): boolean {
  const geometry = bounds(args);
  if (!validGeometry(this, geometry)) return false;
  const [top, tab, bottom, lastTab, first, count] = geometry;
  const undo = args.length === 1 ? null : (args[6] ?? null);
  const marks = args.length === 1 ? null : (args[7] ?? null);
  const start = marks ? 0 : tab,
    end = marks ? this.GetTableCount() - 1 : lastTab;
  const calc = new AutoCalcSwitch(this, false);
  const delay = new DelayDeletingBroadcasters(this);
  try {
    for (let sheet = start; sheet <= end && sheet < this.GetTableCount(); ++sheet) {
      const table = this.FetchTable(sheet);
      if (
        table &&
        (!marks || marks.GetTableSelect(sheet)) &&
        !TestInsertCol.call(table, top, bottom, count)
      )
        return false;
    }
    const ranges = GetStructuralTabRanges(this, start, end, marks);
    for (const [from, to] of ranges)
      this.GetBASM()?.UpdateBroadcastAreas(
        UpdateRefMode.URM_INSDEL,
        new ScRange(first, top, from, this.MaxCol(), bottom, to),
        count,
        0,
        0,
      );
    const [from, to] = ranges[0] ?? [start, end];
    const context = updateColumnReferences(
      this,
      new ScRange(first, top, from, this.MaxCol(), bottom, to),
      ranges.length,
      count,
      undo,
    );
    for (let sheet = start; sheet <= end && sheet < this.GetTableCount(); ++sheet)
      if (!marks || marks.GetTableSelect(sheet))
        this.FetchTable(sheet)?.InsertCol(context.maRegroupCols, first, top, bottom, count);
    if (this.GetChangeTrack()?.IsInDeleteUndo()) this.StartAllListeners();
    else FinishStructuralReferenceUpdate(this);
  } finally {
    delay.Dispose();
    calc.Dispose();
  }
  this.GetChartListenerCollection()?.UpdateDirtyCharts();
  return true;
}

/** Deletes a horizontal strip. @param this - Actual workbook. @param range - Target range. @returns Nothing. */
export function DeleteCol(this: ScDocument, range: ScRange): void;
/** Deletes columns with optional sparse reference and outline history. @param this - Actual workbook. @param args - Original scalar bounds and optional owners. @returns Nothing. */
export function DeleteCol(
  this: ScDocument,
  ...args: [
    ...ColumnGeometry,
    undo?: ScDocument | null,
    outline?: [boolean] | null,
    marks?: ScMarkData | null,
  ]
): void;
/** Runs the native broadcaster, reference, storage and recalculation stages for deletion. @param this - Actual workbook. @param args - Native range or scalar overload. @returns Nothing. */
export function DeleteCol(
  this: ScDocument,
  ...args:
    | [ScRange]
    | [
        ...ColumnGeometry,
        undo?: ScDocument | null,
        outline?: [boolean] | null,
        marks?: ScMarkData | null,
      ]
): void {
  const geometry = bounds(args);
  if (!validGeometry(this, geometry)) return;
  const [top, tab, bottom, lastTab, first, count] = geometry;
  const undo = args.length === 1 ? null : (args[6] ?? null);
  const outline = args.length === 1 ? null : (args[7] ?? null);
  const marks = args.length === 1 ? null : (args[8] ?? null);
  const start = marks ? 0 : tab,
    end = marks ? this.GetTableCount() - 1 : lastTab;
  const next = first + count;
  const normal = this.ValidCol(next);
  const ranges = GetStructuralTabRanges(this, start, end, marks);
  const calc = new AutoCalcSwitch(this, false);
  const machine = this.GetBASM();
  const bulk = new ScBulkBroadcast(machine, SfxHintId.ScDataChanged);
  try {
    for (const [from, to] of ranges) {
      machine?.DelBroadcastAreasInRange(new ScRange(first, top, from, next - 1, bottom, to));
      if (normal)
        machine?.UpdateBroadcastAreas(
          UpdateRefMode.URM_INSDEL,
          new ScRange(next, top, from, this.MaxCol(), bottom, to),
          -count,
          0,
          0,
        );
    }
    const [from, to] = ranges[0] ?? [start, end];
    const context = updateColumnReferences(
      this,
      new ScRange(next, top, from, normal ? this.MaxCol() : next, bottom, to),
      ranges.length,
      -count,
      undo,
    );
    if (outline) outline[0] = false;
    for (let sheet = start; sheet <= end && sheet < this.GetTableCount(); ++sheet)
      if (!marks || marks.GetTableSelect(sheet))
        this.FetchTable(sheet)?.DeleteCol(
          context.maRegroupCols,
          first,
          top,
          bottom,
          count,
          outline,
        );
    FinishStructuralReferenceUpdate(this);
    this.GetChartListenerCollection()?.UpdateDirtyCharts();
    if (context.maRefErrors.mbErrorCreated)
      GetDocumentShell.call(this)?.Broadcast(
        new ScHint(SfxHintId.ScRefErrorCreated, context.maRefErrors.maFormulaCell),
      );
  } finally {
    bulk.Dispose();
    calc.Dispose();
  }
}
