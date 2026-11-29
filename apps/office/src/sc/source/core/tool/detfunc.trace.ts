/** @fileoverview Native Calc Detective traversal over formulas and represented draw-page connectors. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { ScAddress, ScRange, MAXCOLCOUNT } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScFormulaCell } from "../../../inc/formulacell";
import { ScHorizontalCellIterator } from "../data/dociter";
import type { ScDetectiveArrow, ScDetectivePoint } from "../data/drwlayer";
import { ScDetectiveRefIter } from "../data/formulaiter";

const maximumLevel = 1000;

/** Formula reference link before its endpoints are projected to the active draw page. */
interface TraceLink {
  readonly formula: ScAddress;
  readonly reference: ScRange;
}

/** Direction of the original Detective command. */
export type ScTraceDirection = "precedents" | "dependents";

/** Reads the represented formulas in a source range through the sparse cell iterator. @param doc - Actual document. @param range - Original referenced area. @returns Sparse formula owners. */
function* formulas(doc: ScDocument, range: ScRange): IterableIterator<ScFormulaCell> {
  const { aStart, aEnd } = range;
  for (let tab = aStart.Tab(); tab <= aEnd.Tab(); tab++) {
    if (!doc.FetchTable(tab)) continue;
    const iter = new ScHorizontalCellIterator(
      doc,
      tab,
      aStart.Col(),
      aStart.Row(),
      aEnd.Col(),
      aEnd.Row(),
    );
    const column: [number] = [0];
    const row: [number] = [0];
    for (let cell = iter.GetNext(column, row); cell; cell = iter.GetNext(column, row)) {
      const formula = cell.getFormula();
      if (formula) yield formula;
    }
  }
}

/** Visits valid original RPN reference operands for a formula. @param doc - Workbook. @param formula - Original cell. @returns Reference links. */
function* references(doc: ScDocument, formula: ScFormulaCell): IterableIterator<TraceLink> {
  const it = new ScDetectiveRefIter(doc, formula);
  const range = new ScRange();
  while (it.GetNextRef(range)) {
    const reference = new ScRange(range);
    reference.PutInOrder();
    yield { formula: formula.aPos, reference };
  }
}

/** Encodes a unique cell anchor on the current page. @param point - Cell coordinates. @returns Key. */
function anchorKey(point: ScDetectivePoint): number {
  return point[1] * MAXCOLCOUNT + point[0];
}

/** Identifies arrows using their source start and target. Alien endpoints share one marker. @param arrow - Drawing object. @returns Native anchor identity. */
function arrowKey(arrow: ScDetectiveArrow): string {
  return `${arrow.source ? anchorKey([arrow.source[0], arrow.source[1]]) : -1}:${arrow.destination ? anchorKey(arrow.destination) : -1}`;
}

/** Builds the native same-sheet or alien arrow before calculating its error colour. @param link - Formula link. @param tab - Drawing page. @returns Drawing endpoints. */
function project(link: TraceLink, tab: number): ScDetectiveArrow {
  const { reference, formula } = link;
  return {
    source:
      reference.aStart.Tab() <= tab && reference.aEnd.Tab() >= tab
        ? [
            reference.aStart.Col(),
            reference.aStart.Row(),
            reference.aEnd.Col(),
            reference.aEnd.Row(),
          ]
        : null,
    destination: formula.Tab() === tab ? [formula.Col(), formula.Row()] : null,
    error: false,
  };
}

/** Recursively expands one displayed level at a time and removes the deepest existing level. */
export class ScDetectiveTrace {
  private readonly tab: number;
  private readonly page: readonly ScDetectiveArrow[];
  private readonly present: ReadonlySet<string>;
  private readonly dependentLinks: readonly TraceLink[];

  /** Binds a single native command and its current drawing page. @param doc - Workbook. @param origin - Cursor position. @param direction - Precedent or dependent tracing. @param deleting - Whether only same-sheet dependent targets are searched. @returns Trace command. */
  constructor(
    private readonly doc: ScDocument,
    private readonly origin: ScAddress,
    private readonly direction: ScTraceDirection,
    deleting = false,
  ) {
    this.tab = origin.Tab();
    this.page = doc.FetchTable(this.tab)?.drawPage.GetDetectiveArrows() ?? [];
    this.present = new Set(this.page.map(arrowKey));
    const first = deleting ? this.tab : 0;
    const last = deleting ? this.tab : doc.GetTableCount() - 1;
    this.dependentLinks =
      direction === "dependents" ? Array.from(this.ScanDependents(first, last)) : [];
  }

  /** Collects candidates from the original sheet scope. @param first - First worksheet. @param last - Last worksheet. @returns Formula references whose source intersects the visible page. */
  private *ScanDependents(first: number, last: number): IterableIterator<TraceLink> {
    const bounds = new ScRange(0, 0, first, this.doc.MaxCol(), this.doc.MaxRow(), last);
    for (const formula of formulas(this.doc, bounds))
      for (const link of references(this.doc, formula))
        if (link.reference.aStart.Tab() <= this.tab && link.reference.aEnd.Tab() >= this.tab)
          yield link;
  }

  /** Finds the actual reference edges that the native command follows from an anchor. @param point - Local worksheet cell. @returns Formula links. */
  private *Links(point: ScDetectivePoint): IterableIterator<TraceLink> {
    if (this.direction === "precedents") {
      const formula = this.doc.GetFormulaCell(new ScAddress(...point, this.tab));
      if (formula) yield* references(this.doc, formula);
    } else {
      const pos = new ScAddress(...point, this.tab);
      for (const link of this.dependentLinks) if (link.reference.Contains(pos)) yield link;
    }
  }

  /** Locates the next cells in the source direction for a displayed edge. @param link - Displayed link. @returns Local traversal coordinates. */
  private *NextCells(link: TraceLink): IterableIterator<ScDetectivePoint> {
    if (this.direction === "dependents") {
      yield [link.formula.Col(), link.formula.Row()];
      return;
    }
    if (link.reference.aStart.equals(link.reference.aEnd)) {
      yield [link.reference.aStart.Col(), link.reference.aStart.Row()];
      return;
    }
    for (const formula of formulas(this.doc, link.reference))
      yield [formula.aPos.Col(), formula.aPos.Row()];
  }

  /** Adds the first level containing a new link while retaining existing arrows. @returns Replacement objects when the command adds a level. */
  Show(): readonly ScDetectiveArrow[] | undefined {
    let cells: ScDetectivePoint[] = [[this.origin.Col(), this.origin.Row()]];
    const visited = new Set<number>();
    for (let level = 0; cells.length && level < maximumLevel; level++) {
      const next: ScDetectivePoint[] = [];
      const added = new Map<string, ScDetectiveArrow>();
      for (const cell of cells) {
        const id = anchorKey(cell);
        if (visited.has(id)) continue;
        visited.add(id);
        for (const link of this.Links(cell)) {
          const arrow = project(link, this.tab);
          const key = arrowKey(arrow);
          if (this.present.has(key)) {
            for (const child of this.NextCells(link)) next.push(child);
            continue;
          }
          if (added.has(key)) continue;
          let error = false;
          for (const source of formulas(this.doc, link.reference))
            if (source.GetErrCode() !== FormulaError.NONE) {
              error = true;
              break;
            }
          added.set(key, { ...arrow, error });
        }
      }
      if (added.size) return [...this.page, ...added.values()];
      cells = next;
    }
    return undefined;
  }

  /** Removes arrows at the deepest displayed dependency level while preserving the earlier levels. @returns Replacement objects when the command removes a level. */
  Delete(): readonly ScDetectiveArrow[] | undefined {
    const path = new Set<number>();
    const endpoints = new Set<number>();
    let deepest = -1;
    const precedents = this.direction === "precedents";

    const visit =
      /** Finds the longest currently displayed path from one native anchor. @param cell - Local worksheet anchor. @param depth - Current displayed level. @returns Nothing. */
      (cell: ScDetectivePoint, depth: number): void => {
        const id = anchorKey(cell);
        if (depth >= maximumLevel || path.has(id)) return;
        path.add(id);
        for (const link of this.Links(cell)) {
          const arrow = project(link, this.tab);
          if (!this.present.has(arrowKey(arrow))) continue;
          if (depth > deepest) {
            deepest = depth;
            endpoints.clear();
          }
          if (depth === deepest)
            endpoints.add(
              precedents
                ? id
                : anchorKey([link.reference.aStart.Col(), link.reference.aStart.Row()]),
            );
          for (const child of this.NextCells(link)) visit(child, depth + 1);
        }
        path.delete(id);
      };

    visit([this.origin.Col(), this.origin.Row()], 0);
    if (deepest < 0) return undefined;
    return this.page.filter(
      /** Retains arrows outside the native deletion anchors. @param arrow - Existing draw object. @returns Whether it survives. */
      (arrow) => {
        const point = precedents ? arrow.destination : arrow.source;
        return !point || !endpoints.has(anchorKey([point[0], point[1]]));
      },
    );
  }
}
