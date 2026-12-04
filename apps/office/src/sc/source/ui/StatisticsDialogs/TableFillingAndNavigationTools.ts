/** @fileoverview Native range vectors, formula substitution and addressed statistical worksheet writer. */
import { ESelection } from "../../../../editeng/inc/ESelection";
import { EE_CHAR_WEIGHT } from "../../../../editeng/inc/eeitem";
import { SvxCellHorJustify } from "../../../../editeng/inc/svxenum";
import { SvxHorJustifyItem } from "../../../../editeng/source/items/justifyitem";
import { SvxWeightItem } from "../../../../editeng/source/items/textitem";
import { FormulaGrammar } from "../../../../formula/inc/grammar";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import type { OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { FontWeight } from "../../../../tools/inc/fontenum";
import { ScAddress, ScRange, ScRefFlags } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScFormulaCell } from "../../../inc/formulacell";
import { ScMarkData } from "../../../inc/markdata";
import { ATTR_HOR_JUSTIFY } from "../../../inc/scitems";
import type { ScDocShell } from "../docshell/docsh";
import type { StatisticsGrouping } from "./StatisticsInputOutputDialog";

/** Projects the native row or column iterator without allocating a list of all vectors. @param range - Input rectangle. @param groupedBy - Original orientation. @returns Input groups in worksheet order. */
export function* IterateDataRange(
  range: ScRange,
  groupedBy: StatisticsGrouping,
): Iterable<ScRange> {
  const { aStart, aEnd } = range;
  if (groupedBy === "columns") {
    for (let col = aStart.Col(); col <= aEnd.Col(); col++)
      yield new ScRange(col, aStart.Row(), aStart.Tab(), col, aEnd.Row(), aEnd.Tab());
  } else {
    for (let row = aStart.Row(); row <= aEnd.Row(); row++)
      yield new ScRange(aStart.Col(), row, aStart.Tab(), aEnd.Col(), row, aEnd.Tab());
  }
}

/** Formats the original precise point inside a statistical formula template. @param doc - Workbook. @param position - Source address. @param threeDimensional - Whether to include the worksheet. @returns Displayed absolute cell reference. */
export function FormatTemplateAddress(
  doc: ScDocument,
  position: ScAddress,
  threeDimensional = false,
): string {
  const details = new ScAddress.Details(doc.GetAddressConvention(), 0, 0);
  const value = position.Format(
    threeDimensional ? ScRefFlags.ADDR_ABS_3D : ScRefFlags.ADDR_ABS,
    doc,
    details,
  );
  try {
    return text(value);
  } finally {
    value.dispose();
  }
}

/** Iterates the original individual cells of a series. @param range - Single row or column vector. @param groupedBy - Original grouping. @returns Positions in source worksheet order. */
export function* IterateDataCells(
  range: ScRange,
  groupedBy: StatisticsGrouping,
): Iterable<ScAddress> {
  const { aStart, aEnd } = range;
  if (groupedBy === "columns") {
    for (let row = aStart.Row(); row <= aEnd.Row(); row++)
      yield new ScAddress(aStart.Col(), row, aStart.Tab());
  } else {
    for (let col = aStart.Col(); col <= aEnd.Col(); col++)
      yield new ScAddress(col, aStart.Row(), aStart.Tab());
  }
}

/** Formats one original formula-template range using the workbook address convention. @param doc - Source workbook. @param range - Input vector. @param threeDimensional - Explicit sheet reference flag. @returns Source range text. */
export function FormatTemplateRange(
  doc: ScDocument,
  range: ScRange,
  threeDimensional: boolean,
): string {
  const details = new ScAddress.Details(doc.GetAddressConvention(), 0, 0);
  const value = range.Format(
    doc,
    threeDimensional ? ScRefFlags.RANGE_ABS_3D : ScRefFlags.RANGE_ABS,
    details,
  );
  try {
    return text(value);
  } finally {
    value.dispose();
  }
}

/** Writes native worksheet values and keeps the original incremented repaint bounds. */
export class AddressWalkerWriter {
  private readonly doc: ScDocument;
  private readonly current: ScAddress;
  private readonly maximum: ScAddress;
  private readonly origin: ScAddress;
  private formulaRow: number;

  /** Establishes the source output origin and document. @param position - Output start. @param shell - Original document functions owner. @returns Writer. */
  constructor(
    position: ScAddress,
    private readonly shell: ScDocShell,
  ) {
    this.doc = shell.GetDocument();
    this.origin = new ScAddress(position);
    this.current = new ScAddress(position);
    this.maximum = new ScAddress(position);
    this.formulaRow = position.Row();
  }

  /** Moves the writer and includes its current endpoint in the native repaint range. @param columnOffset - Zero-based output column offset. @param rowOffset - Zero-based output row offset. @returns Whether the cell is inside the worksheet. */
  MoveTo(columnOffset: number, rowOffset: number): boolean {
    const col = this.origin.Col() + columnOffset;
    const row = this.formulaRow + rowOffset;
    this.current.SetCol(col);
    this.current.SetRow(row);
    this.maximum.SetCol(Math.max(this.maximum.Col(), col));
    this.maximum.SetRow(Math.max(this.maximum.Row(), row));
    return this.doc.ValidColRow(col, row) && !!this.doc.FetchTable(this.current.Tab());
  }

  /** Starts the source calculations one row below the headers. @returns Nothing. */
  StartCalculations(): void {
    this.formulaRow++;
  }

  /** Returns the original occupied navigation bounds, including the incremented endpoint. @returns Repaint range. */
  GetRange(): ScRange {
    return new ScRange(this.origin, this.maximum);
  }

  /** Writes the current label through ScDocFunc. @param value - Source label. @returns Nothing. */
  WriteString(value: string): void {
    const string = unicode(value);
    try {
      this.shell.GetDocFunc().SetStringCell(this.current, string, true);
    } finally {
      string.dispose();
    }
  }

  /** Stores the source styled header as a native edit cell. @param value - Formatted source cell label. @returns Nothing. */
  WriteBoldString(value: string | OUStringConstReference): void {
    if (typeof value === "string") {
      const label = unicode(value);
      try {
        this.WriteBoldString(label);
      } finally {
        label.dispose();
      }
      return;
    }
    const engine = this.doc.GetEditEngine();
    engine.SetTextCurrentDefaults(value);
    const attributes = new SfxItemSet(engine.GetEmptyItemSet());
    try {
      attributes.Put(new SvxWeightItem(FontWeight.WEIGHT_BOLD, EE_CHAR_WEIGHT), true);
      attributes.Put(new SvxHorJustifyItem(SvxCellHorJustify.Center, ATTR_HOR_JUSTIFY), true);
      engine.QuickSetAttribs(attributes, new ESelection(0, 0, 0, value.getLength()));
      const edit = engine.CreateTextObject();
      try {
        this.shell.GetDocFunc().SetEditCell(this.current, edit, true);
      } finally {
        edit.dispose();
      }
    } finally {
      attributes.Dispose();
    }
  }

  /** Writes a numeric value at the original current address. @param value - Worksheet value. @returns Nothing. */
  WriteValue(value: number): void {
    this.shell.GetDocFunc().SetValueCell(this.current, value, true);
  }

  /** Compiles the source English formula and consumes it through the native document function. @param value - Worksheet formula. @returns Nothing. */
  WriteFormula(value: string): void {
    this.shell
      .GetDocFunc()
      .SetFormulaCell(this.current, this.CreateFormulaCell(this.current, value), true);
  }

  /** Writes a fixed-size original array formula at the current address. @param value - Worksheet formula. @param columns - Array width. @param rows - Array height. @returns Nothing. */
  WriteMatrixFormula(value: string, columns = 1, rows = 1): void {
    const end = new ScAddress(
      this.current.Col() + columns - 1,
      this.current.Row() + rows - 1,
      this.current.Tab(),
    );
    if (!this.doc.ValidColRow(end.Col(), end.Row())) return;
    const marks = new ScMarkData(this.doc.GetSheetLimits());
    marks.SelectTable(this.current.Tab(), true);
    const formula = unicode(value);
    try {
      this.shell
        .GetDocFunc()
        .EnterMatrix(
          new ScRange(this.current, end),
          marks,
          formula,
          this.GetFormulaGrammar(),
          false,
        );
    } finally {
      formula.dispose();
    }
  }

  /** Compiles the bounded formula vector and writes it as one native column operation. The writer remains at the first row. @param values - Source formula series. @returns Nothing. */
  WriteFormulas(values: Iterable<string>): void {
    const cells: ScFormulaCell[] = [];
    const address = new ScAddress(this.current);
    let transferred = false;
    try {
      for (const value of values) {
        if (!this.doc.ValidRow(address.Row())) break;
        cells.push(this.CreateFormulaCell(address, value));
        address.IncRow();
      }
      if (cells.length) {
        transferred = true;
        transferred = this.shell.GetDocFunc().SetFormulaCells(this.current, cells, true);
      }
    } finally {
      if (!transferred) for (const cell of cells) cell.Dispose();
    }
  }

  /** Prepares an actual original Calc formula cell with the document address convention. @param position - Destination. @param value - Source formula. @returns Compiled formula owner. */
  private CreateFormulaCell(position: ScAddress, value: string): ScFormulaCell {
    const formula = unicode(value);
    try {
      return new ScFormulaCell(this.doc, position, formula, this.GetFormulaGrammar());
    } finally {
      formula.dispose();
    }
  }

  /** Selects the native English worksheet grammar with the document's address convention. @returns Original writer grammar. */
  private GetFormulaGrammar(): ReturnType<typeof FormulaGrammar.mergeToGrammar> {
    return FormulaGrammar.mergeToGrammar(
      FormulaGrammar.Grammar.GRAM_ENGLISH,
      this.doc.GetAddressConvention(),
    );
  }
}
