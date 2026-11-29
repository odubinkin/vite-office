/** @fileoverview ODF table:detective context for worksheet drawings and ordered trace operations. */
import { FormulaGrammar } from "../../../../formula/inc/grammar";
import { SvXMLImportContext, type FastAttributeList } from "../../../../xmloff/source/core/xmlimp";
import { XMLToken } from "../../../../xmloff/source/core/xmltoken";
import { escapeXml } from "../../../../xmloff/source/text/txtparae";
import { MAXCOLCOUNT, ScRange, type ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScDetectiveArea } from "../../core/data/drwlayer";
import { ScDetOpData, ScDetOpType } from "../../core/tool/detdata";
import { ScRangeStringConverter } from "../../core/tool/rangeutl";
import { ScXMLImportContext } from "./importcontext";

const operationNames: readonly string[] = [
  "trace-dependents",
  "remove-dependents",
  "trace-precedents",
  "remove-precedents",
  "trace-errors",
];

const convention = FormulaGrammar.AddressConvention.CONV_OOO;

/** One ODF highlighted dependency range before the enclosing cell is applied. */
interface HighlightedArrow {
  readonly source: ScDetectiveArea | null;
  readonly outgoing: boolean;
  readonly error: boolean;
}

/** Imported operation with its explicit ODF index, before the workbook is complete. */
interface ScMyImpDetectiveOp {
  readonly index: number;
  readonly type: ScDetOpType;
}

/** Merges Detective operations from multiple sheets into their original replay sequence. */
export class ScMyImpDetectiveOpArray {
  private readonly pending: { index: number; operation: ScDetOpData }[] = [];

  /** Queues a cell operation for workbook-order import. @param position - Original cell. @param value - ODF command and index. @returns Nothing. */
  AddDetectiveOp(position: ScAddress, value: ScMyImpDetectiveOp): void {
    this.pending.push({ index: value.index, operation: new ScDetOpData(position, value.type) });
  }

  /** Stores the sorted original commands in the workbook. @param document - Native workbook. @returns Nothing. */
  Apply(document: ScDocument): void {
    this.pending.sort(
      /** Orders commands by their stored indices. @param left - First command. @param right - Second command. @returns Replay order. */
      (left, right) => left.index - right.index,
    );
    for (const { operation } of this.pending) document.AddDetectiveOperation(operation);
    this.pending.length = 0;
  }
}

/** Indexed export traversal of recorded commands, including operations at empty cells. */
export class ScMyDetectiveOpContainer {
  private readonly sheets = new Map<number, Map<number, ScMyImpDetectiveOp[]>>();

  /** Reads replay order while grouping operations by their output sheet and cell. @param document - Native workbook. @returns Ordered export index. */
  constructor(document: ScDocument) {
    const operations = document.GetDetOpList()?.GetDataVector() ?? [];
    for (const [index, entry] of operations.entries()) {
      const [col, row, tab] = entry.GetPos().GetVars();
      if (!document.FetchTable(tab)) continue;
      let cells = this.sheets.get(tab);
      if (!cells) this.sheets.set(tab, (cells = new Map()));
      const key = row * MAXCOLCOUNT + col;
      let cell = cells.get(key);
      if (!cell) cells.set(key, (cell = []));
      cell.push({ index, type: entry.GetOperation() });
    }
  }

  /** Reads indexed cell positions on a sheet. @param tab - Sheet. @returns Ordered export stream input. */
  GetSheetAnchors(tab: number): readonly number[] {
    return [...(this.sheets.get(tab)?.keys() ?? [])];
  }

  /** Writes the operation children belonging to a single sheet cell. @param position - Current export anchor. @returns ODF operation children. */
  Write(position: ScAddress): string {
    const [col, row, tab] = position.GetVars();
    let content = "";
    for (const { index, type } of this.sheets.get(tab)?.get(row * MAXCOLCOUNT + col) ?? [])
      content += `<table:operation table:name="${operationNames[type]}" table:index="${index}"/>`;
    return content;
  }
}

/** Native cell-local Detective context. */
export class ScXMLDetectiveContext extends ScXMLImportContext {
  private markedInvalid = false;
  private readonly operations: ScMyImpDetectiveOp[] = [];
  private readonly arrows: HighlightedArrow[] = [];

  /** Reads highlighted ranges and records their direction and local endpoint. @param element - ODF child token. @param attributes - Highlighted-range data. @returns Leaf context. */
  override createFastChildContext(
    element: XMLToken,
    attributes: FastAttributeList,
  ): SvXMLImportContext {
    if (element === XMLToken.TABLE_DETECTIVE_OPERATION) {
      const type = operationNames.indexOf(attributes.get(XMLToken.TABLE_NAME) ?? "");
      const raw = attributes.get(XMLToken.TABLE_DETECTIVE_INDEX)?.trim() ?? "";
      const index = /^[+-]?\d+$/.test(raw) ? Number(raw) : -1;
      if (type >= 0 && index >= 0 && index <= 0x7fffffff)
        this.operations.push({ index, type: type as ScDetOpType });
      return new SvXMLImportContext();
    }
    if (element !== XMLToken.TABLE_HIGHLIGHTED_RANGE) return new SvXMLImportContext();
    if (attributes.get(XMLToken.TABLE_MARKED_INVALID) === "true") {
      this.markedInvalid = true;
      return new SvXMLImportContext();
    }
    const error = attributes.get(XMLToken.TABLE_CONTAINS_ERROR) === "true";
    const direction = attributes.get(XMLToken.TABLE_DETECTIVE_DIRECTION);
    if (direction === "from-another-table") {
      this.arrows.push({ source: null, outgoing: false, error });
    } else if (direction === "from-same-table" || direction === "to-another-table") {
      const range = new ScRange();
      const address = attributes.get(XMLToken.TABLE_CELL_RANGE_ADDRESS);
      const doc = this.GetScImport().GetDocument();
      if (
        address &&
        ScRangeStringConverter.GetRangeFromString(range, address, doc, convention, [0])
      ) {
        this.arrows.push({
          source: [range.aStart.Col(), range.aStart.Row(), range.aEnd.Col(), range.aEnd.Row()],
          outgoing: direction === "to-another-table",
          error,
        });
      }
    }
    return new SvXMLImportContext();
  }

  /** Materializes the original drawing objects on the enclosing worksheet cell. @param position - Actual cell. @returns Nothing. */
  SetDetectiveObj(position: ScAddress): void {
    const importer = this.GetScImport();
    if (this.operations.length) {
      importer.consumeCells(this.operations.length);
      for (const value of this.operations)
        importer.detectiveOperations.AddDetectiveOp(position, value);
      this.operations.length = 0;
    }
    if (!this.markedInvalid && !this.arrows.length) return;
    importer.consumeCells(1);
    const page = importer.GetDocument().FetchTable(position.Tab())?.drawPage;
    if (!page) return;
    if (this.markedInvalid) page.InsertValidationCircle(position.Col(), position.Row());
    for (const { source, outgoing, error } of this.arrows) {
      page.InsertDetectiveArrow({
        source,
        destination: outgoing ? null : [position.Col(), position.Row()],
        error,
      });
    }
  }
}

/** Emits the original Detective highlighted-range objects anchored at one cell. @param document - Workbook. @param pos - Anchor cell. @param ops - Original operation indices. @returns ODF element. */
export function WriteDetective(
  document: ScDocument,
  pos: ScAddress,
  ops: ScMyDetectiveOpContainer,
): string {
  const page = document.FetchTable(pos.Tab())?.drawPage;
  if (!page) return "";
  const [column, row, tab] = pos.GetVars();
  let content = page.HasValidationCircle(column, row)
    ? '<table:highlighted-range table:marked-invalid="true"/>'
    : "";
  for (const { source, destination, error } of page.GetDetectiveArrowsAt(column, row)) {
    const direction = source
      ? destination
        ? "from-same-table"
        : "to-another-table"
      : "from-another-table";
    const range = source ? new ScRange(source[0], source[1], tab, source[2], source[3], tab) : null;
    const address = range
      ? ScRangeStringConverter.GetStringFromRange(range, document, convention)
      : "";
    content += `<table:highlighted-range table:direction="${direction}"${address ? ` table:cell-range-address="${escapeXml(address)}"` : ""}${error ? ' table:contains-error="true"' : ""}/>`;
  }
  content += ops.Write(pos);
  return content ? `<table:detective>${content}</table:detective>` : "";
}
