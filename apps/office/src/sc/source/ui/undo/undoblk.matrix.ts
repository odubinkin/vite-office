/** @fileoverview Source Calc matrix insertion block history. */
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import type { OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { InsertDeleteFlags } from "../../../inc/global";
import type { ScTokenArray } from "../../../inc/tokenarray";
import { ScMarkData } from "../../../inc/markdata";
import type { ScDocShell } from "../docshell/docsh";
import type { ScTabViewShell } from "../view/tabvwsh4";
import { ScSimpleUndo } from "./undobase";

/** Native rectangle snapshot excludes cell notes. */
export const matrixUndoFlags = InsertDeleteFlags.ALL & ~InsertDeleteFlags.NOTE;

/** Owns the matrix block undo document and original input text. */
export class ScUndoEnterMatrix extends ScSimpleUndo {
  private readonly range: ScRange;
  private readonly formula: string;
  private readonly tokens: ScTokenArray | undefined;

  /** Keeps the saved block and an independent copy of the input. @param area - Original area. @param undo - Owned native undo document. @param formula - Original formula. @param tokens - Optional original compiled code. @returns History action. */
  constructor(
    area: ScRange,
    private readonly undo: ScDocument,
    formula: OUStringConstReference,
    tokens?: ScTokenArray,
  ) {
    super();
    this.range = new ScRange(area);
    this.formula = text(formula);
    this.tokens = tokens?.Clone();
  }

  /** Reinstates saved cells without clearing their notes. @param shell - Workbook owner. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    const { aStart, aEnd } = this.range;
    const marks = new ScMarkData(doc.GetSheetLimits());
    for (let tab = aStart.Tab(); tab <= aEnd.Tab(); tab++) marks.SelectTable(tab, true);
    doc.DeleteArea(aStart.Col(), aStart.Row(), aEnd.Col(), aEnd.Row(), marks, matrixUndoFlags);
    this.undo.CopyToDocument(this.range, matrixUndoFlags, false, doc);
  }

  /** Reexecutes the source insertion over the recorded tab and block. @param shell - Workbook owner. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    const marks = new ScMarkData(doc.GetSheetLimits());
    marks.SelectOneTable(this.range.aStart.Tab());
    marks.SetMarkArea(this.range);
    const formula = unicode(this.formula);
    try {
      doc.InsertMatrixFormula(this.range, marks, formula, doc.GetGrammar(), false, this.tokens);
    } finally {
      formula.dispose();
    }
  }

  /** Repeats the saved formula on the live selection. @param view - Worksheet view. @returns Whether the new formula was inserted. */
  Repeat(view: ScTabViewShell): boolean {
    const formula = unicode(this.formula);
    try {
      return view.EnterMatrix(formula, view.GetViewData().GetDocument().GetGrammar());
    } finally {
      formula.dispose();
    }
  }

  /** Returns the source Undo menu caption. @returns Caption. */
  override GetComment(): string {
    return "Insert Array Formula";
  }

  /** Releases the owned snapshot. @returns Nothing. */
  override Dispose(): void {
    this.undo.Dispose();
    this.tokens?.Clear();
  }
}
