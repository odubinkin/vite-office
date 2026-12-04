/** @fileoverview Original Calc consolidation accumulator and linked output from consoli.cxx. */
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { OpCode } from "../../../../formula/inc/opcode";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScFormulaCell } from "../../../inc/formulacell";
import { ScSubTotalFunc as Func } from "../../../inc/global";
import { ScComplexRefData, ScSingleRefData } from "../../../inc/refdata";
import { ScTokenArray } from "../../../inc/tokenarray";
import {
  element_type_empty,
  element_type_formula,
  element_type_numeric,
} from "../../../inc/mtvelements";
import { ParseBlock, type CellStoreNode } from "../../../inc/mtvfunctions";
import type { ScConsolidateParam } from "../data/global2";
import { ScCellFormat } from "./cellform";
import type { ScArea } from "./rangeutl";
import { ScFunctionData } from "./subtotal";

const opcodes = [
  OpCode.ocBad,
  OpCode.ocAverage,
  OpCode.ocCount,
  OpCode.ocCount2,
  OpCode.ocMax,
  OpCode.ocMin,
  OpCode.ocProduct,
  OpCode.ocStDev,
  OpCode.ocStDevP,
  OpCode.ocSum,
  OpCode.ocVar,
  OpCode.ocVarP,
];

/** Stores the original scalar or linked accumulators for one output row. */
interface ConsolidationRow {
  readonly functions: Map<number, ScFunctionData>;
  readonly references: Map<number, (ScAddress | undefined)[]>;
  readonly titlePositions: number[];
  referenceCount: number;
}

/** Formats a source header using the original document cell string contract. @param doc - Source document. @param position - Header position. @returns Displayed header. */
function GetString(doc: ScDocument, position: ScAddress): string {
  const cell = doc.GetRefCellValue(position);
  if (cell.isEmpty()) return "";
  cell.getFormula()?.GetErrCode();
  const context = doc.GetNonThreadedContext();
  const format = doc.GetPattern(position)?.GetNumberFormat(context) ?? 0;
  const value = ScCellFormat.GetString(cell, format, [null], context, doc);
  try {
    return text(value);
  } finally {
    value.dispose();
  }
}

/** Writes original header text through the document's normal string admission. @param doc - Destination document. @param position - Output cell. @param value - Header text. @returns Nothing. */
function SetString(doc: ScDocument, position: ScAddress, value: string): void {
  const input = unicode(value);
  try {
    doc.SetString(position, input);
  } finally {
    input.dispose();
  }
}

/** Collects the original field order and value/reference accumulators before changing the document. */
export class ScConsData {
  private readonly colHeaders = new Map<string, number>();
  private readonly rowHeaders = new Map<string, number>();
  private readonly rows = new Map<number, ConsolidationRow>();
  private readonly titles: string[] = [];
  private corner: string | undefined;

  /** Captures the original SetSize and SetFlags inputs. @param cols - Largest source width. @param height - Largest source height. @param param - Consolidation options. @returns Consolidation accumulator. */
  constructor(
    private readonly cols: number,
    private readonly height: number,
    private readonly param: Readonly<ScConsolidateParam>,
  ) {}

  /** Returns the source result dimensions before headings or linked detail rows. @returns Width and height. */
  GetSize(): readonly [number, number] {
    return [
      this.param.bByCol ? this.colHeaders.size : this.cols,
      this.param.bByRow ? this.rowHeaders.size : this.height,
    ];
  }

  /** Collects case-sensitive, nonempty labels in first-seen order. @param doc - Source document. @param area - Source region. @returns Nothing. */
  AddFields(doc: ScDocument, area: ScArea): void {
    const { nTab, nColStart, nColEnd, nRowStart, nRowEnd } = area;
    if (this.param.bByCol) {
      for (let col = nColStart + Number(this.param.bByRow); col <= nColEnd; ++col) {
        const label = GetString(doc, new ScAddress(col, nRowStart, nTab));
        if (label && !this.colHeaders.has(label)) this.colHeaders.set(label, this.colHeaders.size);
      }
    }
    if (this.param.bByRow) {
      for (let row = nRowStart + Number(this.param.bByCol); row <= nRowEnd; ++row) {
        const label = GetString(doc, new ScAddress(nColStart, row, nTab));
        if (label && !this.rowHeaders.has(label)) this.rowHeaders.set(label, this.rowHeaders.size);
      }
    }
  }

  /** Accumulates source values in native column order, matching labels when requested. @param doc - Source document. @param area - Source region. @returns Nothing. */
  AddData(doc: ScDocument, area: ScArea): void {
    const { nTab, nColStart, nColEnd, nRowStart, nRowEnd } = area;
    const { bByCol, bByRow, bReferenceData, eFunction } = this.param;
    const left = nColStart + Number(bByRow);
    const top = nRowStart + Number(bByCol);
    if (bByCol && bByRow) {
      const corner = GetString(doc, new ScAddress(nColStart, nRowStart, nTab));
      this.corner = this.corner === undefined || this.corner === corner ? corner : "";
    }
    const rowIndices: (number | undefined)[] = [];
    if (bByRow) {
      for (let row = top; row <= nRowEnd; ++row)
        rowIndices.push(this.rowHeaders.get(GetString(doc, new ScAddress(nColStart, row, nTab))));
    }
    const table = doc.FetchTable(nTab);
    if (!table || top > nRowEnd) return;
    const last = table.ClampToAllocatedColumns(nColEnd);
    for (let col = left; col <= last; ++col) {
      const x = bByCol
        ? this.colHeaders.get(GetString(doc, new ScAddress(col, nRowStart, nTab)))
        : col - left;
      const column = table.FetchColumn(col);
      if (x === undefined || !column) continue;
      const cells = column.GetCellStore();
      const action = {
        /** Visits occupied source cells within one column block. @param node - Borrowed block. @param offset - Offset inside the block. @param count - Number of occupied slots to visit. @returns Nothing. */
        call: (node: CellStoreNode, offset: number, count: number) => {
          const any = eFunction === Func.CNT2;
          if (
            node.type === element_type_empty ||
            (!any && node.type !== element_type_numeric && node.type !== element_type_formula)
          )
            return;
          for (let row = node.position + offset; row < node.position + offset + count; ++row) {
            const y = bByRow ? rowIndices[row - top] : row - top;
            if (y === undefined || (!any && !column.GetCellValue(row).hasNumeric())) continue;
            const position = new ScAddress(col, row, nTab);
            this.AddValue(doc, position, x, y, bReferenceData, eFunction);
          }
        },
      };
      ParseBlock(cells.cbegin(), cells, action, top, nRowEnd);
    }
  }

  /** Adds one source result at its matched output coordinates. @param doc - Source document. @param position - Source cell. @param x - Output column index. @param y - Output row index. @param linked - Whether to retain a reference. @param func - Original aggregate function. @returns Nothing. */
  private AddValue(
    doc: ScDocument,
    position: ScAddress,
    x: number,
    y: number,
    linked: boolean,
    func: Func,
  ): void {
    let output = this.rows.get(y);
    if (!output) {
      output = {
        functions: new Map(),
        references: new Map(),
        titlePositions: new Array(this.titles.length).fill(0),
        referenceCount: 0,
      };
      this.rows.set(y, output);
    }
    if (linked) {
      let references = output.references.get(x);
      if (!references) {
        references = new Array(output.referenceCount).fill(undefined);
        output.references.set(x, references);
      }
      references.push(position);
    } else {
      let accumulator = output.functions.get(x);
      if (!accumulator) {
        accumulator = new ScFunctionData(func);
        output.functions.set(x, accumulator);
      }
      accumulator.update(doc.GetValue(position));
    }
  }

  /** Aligns each source's linked contributions and records its detail caption position. @param name - Source area name. @returns Nothing. */
  AddName(name: string): void {
    if (!this.param.bReferenceData) return;
    this.titles.push(name);
    for (const output of this.rows.values()) {
      output.titlePositions.push(output.referenceCount);
      for (const refs of output.references.values())
        output.referenceCount = Math.max(output.referenceCount, refs.length);
      for (const refs of output.references.values()) refs.length = output.referenceCount;
    }
  }

  /** Computes the number of detail rows inserted before summary cells. @returns Total extra rows. */
  GetInsertCount(): number {
    let count = 0;
    for (const output of this.rows.values()) count += output.referenceCount;
    return count;
  }

  /** Writes the native headers, aggregated cells and optional linked outline. @param doc - Destination document. @returns Nothing. */
  OutputToDocument(doc: ScDocument): void {
    const { nCol, nRow, nTab, bByCol, bByRow, bReferenceData } = this.param;
    const left = nCol + Number(bByRow);
    const top = nRow + Number(bByCol);
    if (this.corner) SetString(doc, new ScAddress(nCol, nRow, nTab), this.corner);
    for (const [label, x] of this.colHeaders)
      SetString(doc, new ScAddress(left + x, nRow, nTab), label);
    const rowLabels = [...this.rowHeaders.keys()];
    for (const [label, y] of this.rowHeaders)
      SetString(doc, new ScAddress(nCol, top + y, nTab), label);

    let inserted = 0;
    const [width, height] = this.GetSize();
    for (let y = 0; y < height; ++y) {
      const row = this.rows.get(y);
      if (!row) continue;
      if (bReferenceData) {
        this.OutputReferences(doc, row, left, top + y + inserted, nTab, rowLabels[y], width);
        inserted += row.referenceCount;
        continue;
      }
      for (const [x, accumulator] of row.functions) {
        const position = new ScAddress(left + x, top + y, nTab);
        const value = accumulator.getResult();
        if (value === undefined) {
          const cell = new ScFormulaCell(doc, position);
          cell.SetErrCode(FormulaError.NoValue);
          doc.SetFormulaCell(position, cell);
        } else doc.SetValue(position, value);
      }
    }
  }

  /** Inserts absolute detail formulas and the relative summary for one result row. @param doc - Destination document. @param row - Original linked accumulator. @param left - First result column. @param first - First detail row. @param tab - Destination sheet. @param label - Optional row heading. @param width - Result width. @returns Nothing. */
  private OutputReferences(
    doc: ScDocument,
    row: ConsolidationRow,
    left: number,
    first: number,
    tab: number,
    label: string | undefined,
    width: number,
  ): void {
    const count = row.referenceCount;
    if (!count) return;
    doc.InsertRow(0, tab, doc.MaxCol(), tab, first, count);
    const last = first + count - 1;
    for (let x = 0; x < width; ++x) {
      const col = left + x;
      const references = row.references.get(x) ?? [];
      for (let i = 0; i < references.length; ++i) {
        const source = references[i];
        if (!source) continue;
        const destination = new ScAddress(col, first + i, tab);
        const reference = new ScSingleRefData();
        reference.InitAddress(source);
        reference.SetFlag3D(true);
        const code = new ScTokenArray(doc);
        code.AddSingleReference(reference);
        doc.SetFormulaCell(destination, new ScFormulaCell(doc, destination, code));
      }
      const position = new ScAddress(col, last + 1, tab);
      const reference = new ScComplexRefData();
      for (const part of [reference.Ref1, reference.Ref2]) {
        part.SetColRel(true);
        part.SetRowRel(true);
        part.SetTabRel(true);
      }
      reference.SetRange(
        doc.GetSheetLimits(),
        new ScRange(col, first, tab, col, last, tab),
        position,
      );
      const code = new ScTokenArray(doc);
      code.AddOpCode(opcodes[this.param.eFunction] ?? OpCode.ocBad);
      code.AddOpCode(OpCode.ocOpen);
      code.AddDoubleReference(reference);
      code.AddOpCode(OpCode.ocClose);
      doc.SetFormulaCell(position, new ScFormulaCell(doc, position, code));
    }
    const sheet = doc.FetchTable(tab);
    sheet?.StartOutlineTable().GetRowArray().Insert(first, last, true);
    sheet?.SetRowHidden(first, last, true);
    if (!label) return;
    for (let i = 0; i < this.titles.length; ++i) {
      const offset = row.titlePositions[i] ?? 0;
      if (offset < count && offset !== row.titlePositions[i + 1])
        SetString(
          doc,
          new ScAddress(left - 1, first + offset, tab),
          label + " / " + this.titles[i],
        );
    }
  }
}
