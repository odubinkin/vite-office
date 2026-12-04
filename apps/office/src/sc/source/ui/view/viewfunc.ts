/** @fileoverview Consumed native ScViewFunc selection formatting,frame operations and explicit sheet geometry;device/rich-edit/alternate-view services remain unported. */
import { ImportTables } from "./viewfun2.import-tables";
import { FillSimple } from "./viewfun2";
import { FillSeries, type FillSeriesOptions } from "./viewfun2.fill-series";
import type { EditTextObject } from "../../../../editeng/inc/editobj";
import { ScCellValue } from "../../../inc/cellvalue";
import { ScUndoEnterData } from "../inc/undocell";
import { ScPasteFlags } from "../inc/viewdata";
import { CreateValidTabNames } from "../../core/data/document.sheet-names";
import { ScUndoInsertTables } from "../undo/undotab";
import {
  DeleteTabsWithReferences,
  InsertTabsWithReferences,
} from "../../core/data/documen2.scenario";
import { ScUndoDeleteTab, visibleTabBefore } from "../undo/undotab.delete";
import type { ScScenarioData } from "../dbgui/scendlg";
import { CreateScenarioPattern } from "./viewfun2.scenario";
import * as numberFormat from "./viewfunc.numformat";
import { CutToClip } from "./viewfun3.cut";
import { PasteFromClip } from "./viewfun3";
import {
  EnterBlock,
  EnterAutoSum,
  HideTable,
  ShowTable,
  SetPrintRanges,
  SetValidation,
} from "./viewfun2";
import type { ScModule } from "../../../inc/scmod";
import type { ScTableProtection } from "../../core/data/tabprotection";
import type { ScDocumentPool } from "../../core/data/docpool";
import {
  SvxBoxItem,
  SvxBoxInfoItem,
  SvxBoxItemLine as Edge,
  SvxBoxInfoItemLine as Inner,
  SvxBoxInfoItemValidFlags as Valid,
} from "../../../../editeng/source/items/frmitems";
import { ScUndoSelectionAttr } from "../undo/undoblk3";
import {
  ApplyAttributesWithChangedRangeOperation,
  ApplyAttributesToCellOperation,
} from "../operation/ApplyAttributesOperation";
import { SfxItemSet, SfxItemState } from "../../../../svl/inc/itemset";
import { SfxPoolItem } from "../../../../svl/inc/poolitem";
import { SvxBorderLine } from "../../../../editeng/source/items/borderline";
import { SvxLineItem } from "../../../../editeng/inc/lineitem";
import {
  AutoSum,
  GetAutoSumArea,
  GetAutoSumFormula,
  AdjustBlockHeight,
  MergeCells,
  RemoveMerge,
  type RunMergeCellsDialog,
} from "./viewfun2";
import { ScViewUtil } from "./viewutil";
import { ViewOption } from "../../core/tool/viewopti";
import { ScTabView } from "./tabview3";
import type { ScDocShell } from "../docshell/docsh";
import {
  type FillDir,
  HasAttrFlags,
  InsertDeleteFlags,
  ScScenarioFlags,
  ScSizeMode,
} from "../../../inc/global";
import { ScPatternAttr, type ScPatternStyleReference } from "../../../inc/patattr";
import { ScUndoSelectionStyle } from "../undo/undoblk";
import { createDeleteContentsUndoDoc } from "../docshell/docfuncutil";
import type { TransliterationFlags } from "../../../../i18nutil/inc/transliteration";
import type { Grammar } from "../../../../formula/inc/grammar";
import { EnterMatrix } from "./viewfunc.matrix";
import { GetOptimalColWidth, SetOptimalRowHeight, ShowFilteredRows } from "./viewfunc.optimal";
import { ScMarkData } from "../../../inc/markdata";
import { ScRange, ScAddress } from "../../../inc/address";
import { ScEditableTester } from "../docshell/editable";
import { ScUndoWidthOrHeight } from "../undo/undoblk2";
import { ScRangeList } from "../../../inc/rangelst";
import { OpCode } from "../../../../formula/inc/opcode";
import { SvNumFormatType } from "../../../../svl/inc/zforlist";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { ScFormulaCell } from "../../../inc/formulacell";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { OUString, type OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import type { ColRowSpan } from "../../../inc/columnspanset";
import type { ScViewData } from "../inc/viewdata";
/** Restricts only an exact whole-sheet simple mark, preserving the source ignored clipping result. @param marks - Copied view marks. @param doc - Actual document. @returns Nothing. */
function ShrinkToDataArea(marks: ScMarkData, doc: ScDocument): void {
  if (!marks.IsMarked()) return;
  if (marks.IsMultiMarked()) return;
  const area = marks.GetMarkArea();
  if (area.aStart.Row() !== 0 || area.aStart.Col() !== 0) return;
  if (area.aEnd.Row() !== doc.MaxRow() || area.aEnd.Col() !== doc.MaxCol()) return;
  if (area.aStart.Tab() !== area.aEnd.Tab()) return;
  const firstCol: [number] = [area.aStart.Col()],
    firstRow: [number] = [area.aStart.Row()],
    lastCol: [number] = [area.aEnd.Col()],
    lastRow: [number] = [area.aEnd.Row()];
  doc.ShrinkToDataArea(area.aStart.Tab(), firstCol, firstRow, lastCol, lastRow);
  area.aStart.SetCol(firstCol[0]);
  area.aStart.SetRow(firstRow[0]);
  area.aEnd.SetCol(lastCol[0]);
  area.aEnd.SetRow(lastRow[0]);
  marks.ResetMark();
  marks.SetMarkArea(area);
}
/** Queries the source default-sheet-view selection without changing actual view marks. @param view - Actual view data. @returns Borrowed native merged pattern. */
export function GetSelectionPattern(view: ScViewData): ScPatternAttr {
  const marks = new ScMarkData(view.GetMarkData()),
    doc = view.GetDocument();
  ShrinkToDataArea(marks, doc);
  if (!marks.IsMarked() && !marks.IsMultiMarked())
    marks.SetMarkArea(
      new ScRange(
        view.GetCurX(),
        view.GetCurY(),
        view.GetTabNumber(),
        view.GetCurX(),
        view.GetCurY(),
        view.GetTabNumber(),
      ),
    );
  return doc.GetSelectionPattern(marks);
}

/** Recognizes a native formula before the number parser claims signed input.
 * @param doc - Source document.
 * @param col - Cell column.
 * @param row - Cell row.
 * @param tab - Source sheet.
 * @param source - User input.
 * @returns Formula admission.
 */
function checkFormula(
  doc: ScDocument,
  col: number,
  row: number,
  tab: number,
  source: OUStringConstReference,
): boolean {
  const format: [number] = [doc.GetNumberFormat(col, row, tab)];
  const formatter = doc.GetFormatTable();
  if (source.getLength() <= 1 || formatter.GetType(format[0]) === SvNumFormatType.TEXT)
    return false;
  const input = text(source);
  if (input.startsWith("=")) return true;
  if (!input.startsWith("+") && !input.startsWith("-")) return false;
  const test = unicode(input.replace(/^([+-])[+-]+/u, "$1"));
  try {
    return test.getLength() > 1 && !formatter.IsNumberFormat(test, format, [0]);
  } finally {
    test.dispose();
  }
}

/** Native view-function layer owns the cursor-versus-mark deletion decision. */
export class ScViewFunc extends ScTabView {
  /** Runs the original worksheet fill and refreshes document-backed views. @param direction - Native fill direction. @returns Whether accepted. */
  FillSimple(direction: FillDir): boolean {
    return FillSimple(this.data, this.shell, direction);
  }

  /** Applies the original Series operation on the current selection. @param options - Sequence options. @returns Whether filled. */
  FillSeries(options: FillSeriesOptions): boolean {
    return FillSeries(this.data, this.shell, options);
  }
  /** Borrows actual source view/document owners. @param data - View. @param shell - Document shell. @param module - Actual active input reference receiver. @returns View functions. */
  constructor(
    private readonly data: ScViewData,
    private readonly shell: ScDocShell,
    module: ScModule | null = null,
  ) {
    super(data, true, module);
  }

  /** Builds the native cursor mark when no worksheet range is selected. @returns Original selection or cursor mark. */
  TransliterationMark(): ScMarkData {
    const marks = new ScMarkData(this.data.GetMarkData());
    if (!marks.IsMarked() && !marks.IsMultiMarked())
      marks.SetMarkArea(
        new ScRange(this.data.GetCurX(), this.data.GetCurY(), this.data.CurrentTabForData()),
      );
    return marks;
  }

  /** Runs the original CellShell conversion against worksheet selection. @param mode - Native transliteration. @returns Whether the source operation was admitted. */
  TransliterateText(mode: TransliterationFlags): boolean {
    return this.shell.GetDocFunc().TransliterateText(this.TransliterationMark(), mode, false);
  }

  /** Applies a saved scenario from the original worksheet cursor and block state. @param name - Selected scenario name. @returns Whether applied. */
  UseScenario(name: string): boolean {
    const tab = this.data.CurrentTabForData();
    this.DoneBlockMode();
    this.InitOwnBlockMode(new ScRange(this.data.GetCurX(), this.data.GetCurY(), tab));
    return this.shell.UseScenario(tab, name);
  }

  /** Creates a scenario from the view selection and displays a whole-sheet copy when selected. @param data - Accepted scenario attributes. @returns Whether created. */
  MakeScenario(data: ScScenarioData): boolean {
    const marks = this.data.GetMarkData();
    const target = this.shell.MakeScenario(this.data.CurrentTabForData(), data, marks);
    if (target === undefined) return false;
    this.data.UpdateScenarioTab(target, true);
    if (data.flags & ScScenarioFlags.CopyAll) this.SetTabNo(target, true);
    return true;
  }

  /** Removes the named tab through the document function and reconciles the view. @param tab - Existing sheet. @returns Whether deleted. */
  DeleteTable(tab: number): boolean {
    if (!this.shell.GetDocFunc().DeleteTable(tab)) return false;
    this.data.UpdateScenarioTab(tab, false);
    this.SetTabNo(Math.min(tab, this.data.GetDocument().GetTableCount() - 1), true);
    return true;
  }

  /** Inserts one named sheet through the document function and selects it. @param name - Sheet name. @param tab - Insertion index. @param reportError - Whether the native Insert path reports a failure. @returns Whether inserted. */
  InsertTable(name: string, tab: number, reportError = true): boolean {
    return this.shell.RunDocumentEditGroup(
      /** Publishes the edit after the tab selection is updated. @returns Whether inserted. */ () => {
        if (!this.shell.GetDocFunc().InsertTable(tab, name, true, !reportError)) return false;
        this.data.UpdateScenarioTab(tab, true);
        this.SetTabNo(tab, true);
        return true;
      },
    );
  }

  ImportTables = ImportTables;

  /** Inserts ordered blank worksheets and records one group action. @param tab - First sheet index. @param count - Number of new sheets. @returns Whether inserted. */
  InsertTables(tab: number, count: number): boolean {
    const doc = this.data.GetDocument();
    const names = CreateValidTabNames(doc, count);
    if (!InsertTabsWithReferences(doc, tab, names)) return false;
    for (let offset = 0; offset < count; offset++) this.data.UpdateScenarioTab(tab + offset, true);
    this.SetTabNo(tab, true);
    const history = this.shell.GetUndoManager();
    if (history.GetMaxUndoActionCount() > 0)
      history.AddUndoAction(new ScUndoInsertTables(tab, names));
    this.shell.SetDocumentModified();
    return true;
  }

  /** Appends a sheet through the original active view operation. @param name - Exact sheet name. @returns Whether appended. */
  AppendTable(name: string): boolean {
    return this.InsertTable(name, this.data.GetDocument().GetTableCount(), false);
  }

  /** Deletes ordered sheets as one native action. @param tabs - Unique, ascending original positions. @returns Whether sheets were removed. */
  DeleteTables(tabs: readonly number[]): boolean {
    const doc = this.data.GetDocument();
    if (!tabs.length || tabs.length >= doc.GetTableCount()) return false;
    const selected = visibleTabBefore(doc, tabs[0] as number);
    const history = this.shell.GetUndoManager();
    const action =
      history.GetMaxUndoActionCount() > 0 ? new ScUndoDeleteTab(doc, tabs, true) : undefined;
    if (!DeleteTabsWithReferences(doc, tabs)) {
      action?.Dispose();
      return false;
    }
    for (let index = tabs.length - 1; index >= 0; index--)
      this.data.UpdateScenarioTab(tabs[index] as number, false);
    this.SetTabNo(Math.min(selected, doc.GetTableCount() - 1), true);
    if (action) history.AddUndoAction(action);
    this.shell.SetDocumentModified();
    return true;
  }

  /** Forwards the native view's rename operation to the document function. @param name - Proposed name. @param tab - Target sheet. @param api - Whether this is an API invocation. @returns Whether renamed. */
  RenameTable(name: string, tab: number, api = false): boolean {
    return this.shell.GetDocFunc().RenameTable(tab, name, api);
  }

  /** Adds the current editable selection to the active scenario membership. @returns Whether extended. */
  ExtendScenario(): boolean {
    const pattern = CreateScenarioPattern(this.data.GetDocument());
    try {
      return this.ApplySelectionPattern(pattern);
    } finally {
      pattern.Dispose();
    }
  }

  /** Runs the source view merge against the document shell. @param api - API call mode. @param contents - Move contents. @param center - Center content. @param confirm - Native dialog presenter. @returns Whether applied. */
  MergeCells(
    api: boolean,
    contents: boolean,
    center: boolean,
    confirm: RunMergeCellsDialog,
  ): Promise<boolean> {
    return MergeCells(this, this.shell, api, contents, center, confirm);
  }

  /** Splits the source selection through the actual document shell. @returns Whether admitted. */
  RemoveMerge(): boolean {
    return RemoveMerge(this, this.shell);
  }

  /** Flips selected worksheets to the opposite direction of the active sheet. @returns Whether applied. */
  ToggleSheetRTL(): boolean {
    const doc = this.data.GetDocument();
    const active = this.data.GetTabNumber();
    const marks = this.data.GetMarkData();
    const rtl = !doc.IsLayoutRTL(active);
    const func = this.shell.GetDocFunc();
    return this.shell.RunDocumentEditGroup(
      /** Updates all marked sheets before publishing their common layout. @returns Whether applied. */ () => {
        if (!marks.GetSelectCount()) return func.SetLayoutRTL(active, rtl);
        const history = this.shell.GetUndoManager();
        history.EnterListAction("Flip sheet", "Flip sheet");
        try {
          for (const tab of marks) func.SetLayoutRTL(tab, rtl);
        } finally {
          history.LeaveListAction();
        }
        return true;
      },
    );
  }

  /** Protects the current workbook through its document function. @param password - Optional password. @param isCurrent - Async origin guard. @returns Whether applied. */
  ProtectDoc(password: string, isCurrent: () => boolean): Promise<boolean> {
    return this.shell.GetDocFunc().ProtectDoc(password, isCurrent);
  }

  /** Releases the current workbook's verified protection. @param password - Entered password. @param isCurrent - Async origin guard. @returns Change and verification result. */
  UnprotectDoc(password: string, isCurrent: () => boolean) {
    return this.shell.GetDocFunc().UnprotectDocument(password, isCurrent);
  }

  /** Applies one native protection configuration to all selected sheets. @param protection - Accepted dialog values. @returns Whether a sheet changed. */
  ProtectSheet(protection: ScTableProtection): boolean {
    const undo = this.shell.GetUndoManager();
    const func = this.shell.GetDocFunc();
    const label = "Protect sheet";
    let changed = false;
    undo.EnterListAction(label, label);
    try {
      for (const tab of this.data.GetMarkData()) {
        if (func.ProtectSheet(tab, protection)) changed = true;
      }
    } finally {
      undo.LeaveListAction();
    }
    return changed;
  }

  /** Verifies the requested tabs and unlocks the matching original protection records. @param tab - Active sheet. @param password - Entered value. @param isCurrent - Async view guard. @returns Whether a sheet changed and whether any password failed. */
  async Unprotect(
    tab: number,
    password: string,
    isCurrent: () => boolean,
  ): Promise<{ changed: boolean; wrongPassword: boolean }> {
    const doc = this.data.GetDocument();
    const marks = this.data.GetMarkData();
    const grouped = marks.GetSelectCount() > 1;
    const tabs = grouped ? [...marks] : [tab];
    const verified = await Promise.all(
      tabs.map(
        /** Reads and verifies one original sheet record. @param index - Selected sheet. @returns Native settings and verification. */
        async (index) => {
          const protection = doc.GetTabProtection(index);
          if (!protection?.isProtected()) return undefined;
          return { index, protection, accepted: await protection.verifyPassword(password) };
        },
      ),
    );
    if (!isCurrent() || this.shell.GetDocument() !== doc)
      return { changed: false, wrongPassword: false };

    const undo = this.shell.GetUndoManager();
    const func = this.shell.GetDocFunc();
    const label = "Unprotect sheet";
    let changed = false,
      wrongPassword = false;
    if (grouped) undo.EnterListAction(label, label);
    try {
      for (const result of verified) {
        if (!result) continue;
        if (!result.accepted) wrongPassword = true;
        else if (func.UnprotectSheet(result.index, result.protection)) changed = true;
      }
    } finally {
      if (grouped) undo.LeaveListAction();
    }
    return { changed, wrongPassword };
  }

  /** Reads the source style at the cursor or across the unmodified selection. @returns Uniform cell style or null. */
  GetStyleSheetFromMarked(): ScPatternStyleReference | null {
    const doc = this.data.GetDocument(),
      marks = this.data.GetMarkData();
    if (marks.IsMarked() || marks.IsMultiMarked()) return doc.GetSelectionStyle(marks);
    const position = new ScAddress(
      this.data.GetCurX(),
      this.data.GetCurY(),
      this.data.CurrentTabForData(),
    );
    return doc.GetPattern(position)?.GetStyleSheet() ?? null;
  }

  /** Applies the source style through native editability, filtered marks, and attribute history. @param style - Actual named cell style. @returns Whether applied. */
  SetStyleSheetToMarked(style: ScPatternStyleReference): boolean {
    const doc = this.data.GetDocument(),
      original = this.data.GetMarkData();
    const tab = this.data.CurrentTabForData(),
      col = this.data.GetCurX(),
      row = this.data.GetCurY();
    if (!this.CheckSelectionFormatEditable(true)) return false;

    const marks = new ScMarkData(original);
    ScViewUtil.UnmarkFiltered(marks, doc);
    const marked = marks.IsMarked() || marks.IsMultiMarked();
    if (!marked) marks.SetMarkArea(new ScRange(col, row, tab));
    marks.MarkToMulti();
    const range = new ScRange(marks.GetMultiMarkArea());
    const undo = createDeleteContentsUndoDoc(doc, marks, range, marked, InsertDeleteFlags.ATTRIB);
    this.shell
      .GetUndoManager()
      .AddUndoAction(
        new ScUndoSelectionStyle(this.shell, marks, range, text(style.GetName()), undo),
      );
    if (marked) doc.ApplySelectionStyle(style, marks);
    else for (const selected of marks) doc.ApplyStyleAreaTab(col, row, col, row, selected, style);
    AdjustBlockHeight(doc, marks, range.aStart.Row(), range.aEnd.Row());
    this.shell.SetDocumentModified();
    return true;
  }

  /** Checks selection editability for attributes, including the matrix-only exception. @param checkSelectedTabs - Also test all selected tabs for an unmarked cursor. @returns Whether formatting is admitted. */
  CheckSelectionFormatEditable(checkSelectedTabs = false): boolean {
    const doc = this.data.GetDocument(),
      original = this.data.GetMarkData();
    const col = this.data.GetCurX(),
      row = this.data.GetCurY();
    const tester =
      original.IsMarked() || original.IsMultiMarked()
        ? ScEditableTester.CreateAndTestSelection(doc, original)
        : checkSelectedTabs
          ? ScEditableTester.CreateAndTestSelectedBlock(doc, col, row, col, row, original)
          : ScEditableTester.CreateAndTestBlock(
              doc,
              this.data.CurrentTabForData(),
              col,
              row,
              col,
              row,
            );
    if (tester.IsFormatEditable()) return true;
    this.ErrorMessage(tester.GetMessageId());
    return false;
  }
  /** Inserts the manual break at the original view cursor, or the supplied address. @param columns - Column axis. @param record - Record history. @param position - Explicit cursor override. @param setModified - Mark the document modified. @returns Success. */
  InsertPageBreak(
    columns: boolean,
    record = true,
    position = this.PageBreakCursor(),
    setModified = true,
  ): boolean {
    return this.shell.GetDocFunc().InsertPageBreak(columns, position, record, setModified);
  }
  /** Deletes the manual break at the original view cursor, or the supplied address. @param columns - Column axis. @param record - Record history. @param position - Explicit cursor override. @param setModified - Mark the document modified. @returns Success. */
  DeletePageBreak(
    columns: boolean,
    record = true,
    position = this.PageBreakCursor(),
    setModified = true,
  ): boolean {
    return this.shell.GetDocFunc().RemovePageBreak(columns, position, record, setModified);
  }
  /** Obtains the break position independently of the marked cell range. @returns Native address. */
  private PageBreakCursor(): ScAddress {
    return new ScAddress(this.data.GetCurX(), this.data.GetCurY(), this.data.CurrentTabForData());
  }
  /** Applies native ranges and optional repeated titles to the marked sheets. @param entire - Whole sheet. @param print - Print range string or current selection. @param columns - Repeated columns when supplied. @param rows - Repeated rows when supplied. @param add - Append print areas. @returns Nothing. */
  SetPrintRanges(
    entire: boolean,
    print: string | undefined,
    columns: string | undefined,
    rows: string | undefined,
    add: boolean,
  ): void {
    SetPrintRanges(this, this.shell, entire, print, columns, rows, add);
  }
  /** Original range inference delegates to the native viewfun2 implementation. @param ranges - Ordered output ranges. @returns Found data. */
  GetAutoSumArea(ranges: ScRangeList): boolean {
    return GetAutoSumArea(this.GetViewData(), ranges);
  }
  /** Original aggregate source construction through actual tokens and current document grammar. @param ranges - References. @param subtotal - Filtered request. @param address - Result position. @param code - Function opcode. @returns Formula source. */
  GetAutoSumFormula(
    ranges: ScRangeList,
    subtotal: boolean,
    address: ScAddress,
    code: OpCode,
  ): OUString {
    return GetAutoSumFormula(this.GetViewData(), ranges, subtotal, address, code);
  }
  /** Original selected-block aggregate placement. @param range - Selection. @param subtotal - Filtered request. @param setCursor - Cursor update. @param continueMarks - Previous blocks. @param code - Aggregate. @returns Placement possible. */
  AutoSum(
    range: ScRange,
    subtotal: boolean,
    setCursor: boolean,
    continueMarks: boolean,
    code: OpCode,
  ): boolean {
    return AutoSum(this, range, subtotal, setCursor, continueMarks, code);
  }
  /** Original aggregate block-input orchestration. @param args - Actual ranges,category,position and opcode. @returns Nothing. */
  EnterAutoSum(...args: Parameters<typeof EnterAutoSum>): void {
    EnterAutoSum.apply(this, args);
  }
  /** Commits a prepared clipboard cut through the native view. @param clip - Prepared cut document. @returns Whether the original source was cut. */
  CutToClip(clip: ScDocument): boolean {
    return CutToClip.call(this, clip);
  }
  /** Original internal clipboard paste entry. @param args - Native flags,clipboard and original policy defaults. @returns Pasted. */
  PasteFromClip(...args: Parameters<typeof PasteFromClip>): boolean {
    return PasteFromClip.apply(this, args);
  }
  /** Shows matching sheets via the native view function. @param names - Target names. @returns Nothing. */
  ShowTable(names: readonly OUStringConstReference[]): void {
    ShowTable(this, this.shell, names);
  }

  /** Hides the marked visible sheets via the native view function. @param restore - Tab to restore for a targeted request. @returns Nothing. */
  HideTable(restore?: number): void {
    HideTable(this, this.shell, restore);
  }

  /** Original formula block input. @param source - Formula text. @param rich - Native absent rich object. @returns Nothing. */
  EnterBlock(source: OUStringConstReference, rich: null): void {
    EnterBlock.call(this, source, rich);
  }
  /** Routes plain or native rich entry through native formula admission and the grouped input action.
   * @param col - Column.
   * @param row - Row.
   * @param tab - Source sheet.
   * @param source - User input.
   * @param editData - Optional rich text from the native input status.
   * @returns Whether the input was accepted.
   */
  EnterData(
    col: number,
    row: number,
    tab: number,
    source: OUStringConstReference,
    editData: EditTextObject | null = null,
  ): boolean {
    if (!this.CheckCellInput(col, row)) return false;
    const doc = this.data.GetDocument(),
      manager = this.shell.GetUndoManager(),
      functions = this.shell.GetDocFunc(),
      marks = new ScMarkData(this.data.GetMarkData()),
      formula = checkFormula(doc, col, row, tab, source),
      initial = source.getLength() ? source.getStr()[0] : undefined,
      rich = initial === 43 || initial === 45 || initial === 61 ? null : editData,
      formatSet: [boolean] = [false];
    return this.shell.RunDocumentEditGroup(
      /** Writes the selected sheets in one undo action. @returns Whether every sheet accepted the input. */ () => {
        manager.EnterListAction("Input");
        try {
          for (const selected of marks.GetSelectedTabs()) {
            const position = new ScAddress(col, row, selected);
            if (formula) {
              const cell = new ScFormulaCell(doc, position, source, doc.GetGrammar());
              if (!functions.SetFormulaCell(position, cell, true)) return false;
            } else if (rich) {
              const old = new ScCellValue();
              old.assign(doc, position);
              try {
                if (!doc.SetEditText(position, rich.Clone())) return false;
                manager.AddUndoAction(
                  new ScUndoEnterData(this.shell, position, old, undefined, source, rich),
                );
              } finally {
                old.clear();
              }
              functions.AdjustRowHeight(new ScRange(position), true, false);
              this.shell.ResolveSpilledOutputs();
              this.shell.SetDocumentModified();
            } else if (!functions.SetNormalString(formatSet, position, source, false)) return false;
          }
          return true;
        } finally {
          manager.LeaveListAction();
        }
      },
    );
  }
  /** Enters an original matrix formula at the current range. @param formula - Source text. @param grammar - Workbook grammar. @returns Whether the operation succeeded. */
  EnterMatrix(formula: OUStringConstReference, grammar: Grammar): boolean {
    return EnterMatrix(this, this.shell, formula, grammar);
  }
  /** Applies the native selected-sheet input protection test before entering a cell. @param col - Cell column. @param row - Cell row. @returns Whether the write is allowed. */
  CheckCellInput(col: number, row: number): boolean {
    const doc = this.data.GetDocument();
    const marks = this.data.GetMarkData();
    const tester = ScEditableTester.CreateAndTestSelectedBlock(doc, col, row, col, row, marks);
    const editable =
      marks.IsMarked() || marks.IsMultiMarked()
        ? tester.IsEditable()
        : tester.IsEditableOrMatrixCell(
            doc,
            new ScAddress(col, row, this.data.CurrentTabForData()),
          );
    if (!editable) this.ErrorMessage(tester.GetMessageId());
    return editable;
  }
  /** Original GetSelectionFrame consumes marked-frame query or cloned cursor items with non-table distance flags. @returns Actual outer and inner frame items. */
  GetSelectionFrame(): [SvxBoxItem, SvxBoxInfoItem] {
    const doc = this.data.GetDocument(),
      marks = this.data.GetMarkData();
    if (marks.IsMarked() || marks.IsMultiMarked()) {
      const outer = new SvxBoxItem(150),
        inner = new SvxBoxInfoItem(151);
      doc.GetSelectionFrame(marks, outer, inner);
      return [outer, inner];
    }
    const pattern = doc.GetPattern(
        new ScAddress(this.data.GetCurX(), this.data.GetCurY(), this.data.GetTabNumber()),
      ) as ScPatternAttr,
      outer = (pattern.GetItem(150) as SvxBoxItem).Clone(),
      inner = (pattern.GetItem(151) as SvxBoxInfoItem).Clone();
    inner.SetTable(false);
    inner.SetDist(true);
    inner.SetMinDist(false);
    return [outer, inner];
  }
  SetValidation = SetValidation;
  SetNumberFormat = numberFormat.SetNumberFormat;
  SetNumFmtByStr = numberFormat.SetNumFmtByStr;
  ChangeNumFmtDecimals = numberFormat.ChangeNumFmtDecimals;

  /** Original plain-cell ApplySelectionPattern dispatches marked versus cursor operations after removing filtered working marks. @param attr - Borrowed delta. @param cursorOnly - Restrict to cursor. @returns Native operation result. */
  ApplySelectionPattern(attr: ScPatternAttr, cursorOnly = false): boolean {
    const doc = this.data.GetDocument(),
      marks = new ScMarkData(this.data.GetMarkData());
    ScViewUtil.UnmarkFiltered(marks, doc);
    const multi = marks.IsMultiMarked();
    marks.MarkToMulti();
    const position = new ScAddress(
      this.data.GetCurX(),
      this.data.GetCurY(),
      this.data.GetTabNumber(),
    );
    if (!marks.IsMultiMarked() && !cursorOnly && marks.GetSelectCount() > 1) {
      marks.SetMarkArea(new ScRange(position));
      marks.MarkToMulti();
    }
    return marks.IsMultiMarked() && !cursorOnly
      ? new ApplyAttributesWithChangedRangeOperation(
          this.shell,
          marks,
          multi,
          attr,
          false,
          this.data,
        ).run()
      : new ApplyAttributesToCellOperation(this.shell, position, attr, false, this.data).run();
  }
  /** Original ApplyAttributes separates actual frame items from the remaining native delta. Number-format language/spell services are unported and are not synthesized. @param dialogSet - New actual attributes. @param oldSet - Prior source attributes. @param adjustHeight - Original height adjustment flag. @returns Nothing. */
  ApplyAttributes(dialogSet: SfxItemSet, oldSet: SfxItemSet, adjustHeight = true): void {
    const doc = this.data.GetDocument(),
      old = new ScPatternAttr(doc.getCellAttributeHelper(), oldSet),
      next = new ScPatternAttr(doc.getCellAttributeHelper(), dialogSet);
    try {
      next.DeleteUnchanged(old);
      const oldOuter = oldSet.Get(150) as SvxBoxItem,
        newOuter = dialogSet.Get(150) as SvxBoxItem,
        oldInner = oldSet.Get(151) as SvxBoxInfoItem,
        newInner = dialogSet.Get(151) as SvxBoxInfoItem;
      next.ItemSetClearItem(150);
      next.ItemSetClearItem(151);
      let frame =
        dialogSet.GetItemState(150) !== SfxItemState.DEFAULT ||
        dialogSet.GetItemState(151) !== SfxItemState.DEFAULT;
      if (SfxPoolItem.areSame(newOuter, oldOuter) && SfxPoolItem.areSame(newInner, oldInner))
        frame = false;
      frame =
        frame &&
        [Valid.LEFT, Valid.RIGHT, Valid.TOP, Valid.BOTTOM, Valid.HORI, Valid.VERT].some(
          /** Reads genuine inner validity. @param flag - Source edge flag. @returns Valid. */ (
            flag,
          ) => newInner.IsValid(flag),
        );
      if (frame)
        this.ApplyPatternLines(
          next,
          newOuter.isStaticDefault() ? oldOuter : newOuter,
          newInner.isStaticDefault() ? oldInner : newInner,
        );
      else this.ApplySelectionPattern(next);
      if (adjustHeight) {
        const marks = this.data.GetMarkData(),
          range = marks.IsMultiMarked()
            ? marks.GetMultiMarkArea()
            : marks.IsMarked()
              ? marks.GetMarkArea()
              : new ScRange(
                  new ScAddress(this.data.GetCurX(), this.data.GetCurY(), this.data.GetTabNumber()),
                );
        AdjustBlockHeight(doc, marks, range.aStart.Row(), range.aEnd.Row());
      }
    } finally {
      next.Dispose();
      old.Dispose();
    }
  }
  /** Original UpdateLineAttrs preserves destination geometry for color-only and destination color for style-only. @param line - Mutable output. @param dest - Existing edge. @param source - Requested style/color or absence. @param colorOnly - Color mode. @returns Nothing. */
  private UpdateLineAttrs(
    line: SvxBorderLine,
    dest: Readonly<SvxBorderLine> | undefined,
    source: SvxBorderLine | undefined,
    colorOnly: boolean,
  ): void {
    if (!source || !dest) return;
    line.SetColor(colorOnly ? source.GetColor() : dest.GetColor());
    line.SetBorderLineStyle(colorOnly ? dest.GetBorderLineStyle() : source.GetBorderLineStyle());
    line.SetWidth(colorOnly ? dest.GetWidth() : source.GetWidth());
  }
  /** Original uniform path uses ApplyAttributes;the mixed-item branch directly transforms marked existing lines without adding history. @param line - Requested style/color or absence. @param colorOnly - Color mode. @returns Nothing. */
  SetSelectionFrameLines(line: SvxBorderLine | undefined, colorOnly: boolean): void {
    const doc = this.data.GetDocument(),
      marks = new ScMarkData(this.data.GetMarkData());
    ScViewUtil.UnmarkFiltered(marks, doc);
    const selected = GetSelectionPattern(this.data).GetItemSet(),
      states = [150, 141, 142].map(
        /** Reads original selected item state. @param which - Native item id. @returns State. */ (
          which,
        ) => selected.GetItemState(which),
      );
    if (
      states.every(
        /** Tests native default. @param state - Item state. @returns Default. */ (state) =>
          state === SfxItemState.DEFAULT,
      )
    )
      return;
    if (
      states.every(
        /** Tests original mixed admission. @param state - Item state. @returns Uniform. */ (
          state,
        ) => state !== SfxItemState.INVALID,
      )
    ) {
      const oldSet = new SfxItemSet(doc.GetPool() as ScDocumentPool, [[100, 155]]),
        newSet = new SfxItemSet(doc.GetPool() as ScDocumentPool, [[100, 155]]),
        updated = new SvxBorderLine();
      try {
        const border = selected.Get(150) as SvxBoxItem,
          box = new SvxBoxItem(border),
          inner = new SvxBoxInfoItem(151);
        for (const edge of [Edge.TOP, Edge.BOTTOM, Edge.LEFT, Edge.RIGHT]) {
          const existing = box.GetLine(edge);
          if (existing) {
            if (line) {
              this.UpdateLineAttrs(updated, existing, line, colorOnly);
              box.SetLine(updated, edge);
            } else box.SetLine(undefined, edge);
          }
        }
        inner.SetLine(box.GetTop(), Inner.HORI);
        inner.SetLine(box.GetLeft(), Inner.VERT);
        inner.ResetFlags();
        oldSet.Put(border);
        newSet.Put(box);
        newSet.Put(inner);
        for (const which of [141, 142]) {
          const original = selected.Get(which) as SvxLineItem;
          if (original.GetLine()) {
            const item = original.Clone();
            this.UpdateLineAttrs(updated, item.GetLine() ?? undefined, line, colorOnly);
            item.SetLine(updated);
            oldSet.Put(original);
            newSet.Put(item);
          }
        }
        this.ApplyAttributes(newSet, oldSet);
      } finally {
        newSet.ClearItem();
        oldSet.ClearItem();
      }
    } else {
      marks.MarkToMulti();
      doc.ApplySelectionLineStyle(marks, line, colorOnly);
    }
    this.shell.SetDocumentModified();
  }
  /** Original ApplyPatternLines records the full adjacent envelope and applies frames before pattern deltas. Device painting and rich-text services remain unported. @param attr - Borrowed pattern delta. @param outer - Actual outer frame. @param inner - Actual inner frame and validity. @returns Nothing. */
  ApplyPatternLines(attr: ScPatternAttr, outer: SvxBoxItem, inner: SvxBoxInfoItem): void {
    const doc = this.data.GetDocument(),
      marks = new ScMarkData(this.data.GetMarkData());
    ScViewUtil.UnmarkFiltered(marks, doc);
    marks.MarkToSimple();
    const multi = marks.IsMultiMarked();
    let range: ScRange;
    if (multi) range = new ScRange(marks.GetMultiMarkArea());
    else if (marks.IsMarked()) range = new ScRange(marks.GetMarkArea());
    else {
      range = new ScRange(
        new ScAddress(this.data.GetCurX(), this.data.GetCurY(), this.data.GetTabNumber()),
      );
      this.data.GetMarkData().SetMarkArea(range);
      marks.SetMarkArea(range);
    }
    const removeAdjacent = outer.IsRemoveAdjacentCellBorder(),
      cover = new ScRange(range);
    if (removeAdjacent) marks.GetSelectionCover(cover);
    const undo = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO),
      tab = range.aStart.Tab();
    undo.InitUndo(doc, tab, tab);
    for (const selected of marks) if (selected !== tab) undo.AddUndoTab(selected, selected);
    const copy = new ScRange(cover),
      copyOnlyMarked = !removeAdjacent && multi;
    copy.aStart.SetTab(0);
    copy.aEnd.SetTab(doc.GetTableCount() - 1);
    doc.CopyToDocument(copy, InsertDeleteFlags.ATTRIB, copyOnlyMarked, undo, marks);
    this.shell
      .GetUndoManager()
      .AddUndoAction(
        new ScUndoSelectionAttr(
          this.shell,
          marks,
          range,
          undo,
          attr,
          copyOnlyMarked,
          outer,
          inner,
          cover,
        ),
      );
    doc.ApplySelectionFrame(marks, outer, inner);
    marks.MarkToMulti();
    doc.ApplySelectionPattern(attr, marks);
    this.shell.SetDocumentModified();
  }
  /** Original indentation works on copied marks with filtered rows removed. @param increment - Direction. @returns Operation result. */
  ChangeIndent(increment: boolean): boolean {
    const marks = new ScMarkData(this.data.GetMarkData());
    ScViewUtil.UnmarkFiltered(marks, this.data.GetDocument());
    marks.MarkToMulti();
    if (!marks.IsMultiMarked())
      marks.SetMultiMarkArea(
        new ScRange(
          new ScAddress(this.data.GetCurX(), this.data.GetCurY(), this.data.GetTabNumber()),
        ),
      );
    return this.shell.GetDocFunc().ChangeIndent(marks, increment, false);
  }
  /** Original marked width dispatch converts actual view marks to spans and back. @param width - Column axis. @param mode - Native size mode. @param twips - UInt16 size. @returns Nothing. */
  SetMarkedWidthOrHeight(width: boolean, mode: ScSizeMode, twips: number): void {
    const marks = this.data.GetMarkData();
    marks.MarkToMulti();
    if (!marks.IsMultiMarked())
      marks.SetMultiMarkArea(
        new ScRange(
          new ScAddress(this.data.GetCurX(), this.data.GetCurY(), this.data.GetTabNumber()),
        ),
      );
    this.SetWidthOrHeight(
      width,
      width ? marks.GetMarkedColSpans() : marks.GetMarkedRowSpans(),
      mode,
      twips,
    );
    marks.MarkToSimple();
  }
  /** Original explicit row and column geometry, including optimal sizing. @param width - Column axis. @param ranges - Inclusive source spans. @param mode - Direct, show, original or optimal mode. @param twips - UInt16 size. @param record - Record actual geometry document. @param suppliedMarks - Original redo marks. @returns Nothing. */
  SetWidthOrHeight(
    width: boolean,
    ranges: readonly ColRowSpan[],
    mode: ScSizeMode,
    twips: number,
    record = true,
    suppliedMarks?: ScMarkData,
  ): void {
    if (ranges.length === 0) return;
    if (
      mode !== ScSizeMode.SC_SIZE_DIRECT &&
      mode !== ScSizeMode.SC_SIZE_SHOW &&
      mode !== ScSizeMode.SC_SIZE_ORIGINAL &&
      mode !== ScSizeMode.SC_SIZE_OPTIMAL
    )
      throw new Error("Unsupported Calc geometry mode");
    const marks = new ScMarkData(suppliedMarks ?? this.data.GetMarkData()),
      doc = this.shell.GetDocument(),
      first = (ranges[0] as ColRowSpan).mnStart,
      last = (ranges[ranges.length - 1] as ColRowSpan).mnEnd,
      currentTab = this.data.GetTabNumber();
    if (mode === ScSizeMode.SC_SIZE_OPTIMAL) marks.MarkToMulti();
    twips &= 0xffff;
    let undo: ScDocument | undefined;
    if (record) {
      undo = new ScDocument();
      const name = new OUString();
      for (let tab = 0; tab < doc.GetTableCount(); tab++) {
        doc.GetName(tab, name);
        undo.InsertTab(tab, name);
      }
      name.dispose();
      for (const tab of marks.GetSelectedTabs())
        doc.CopyToDocument(
          width
            ? new ScRange(first, 0, tab, last, doc.MaxRow(), tab)
            : new ScRange(0, first, tab, doc.MaxCol(), last, tab),
          InsertDeleteFlags.NONE,
          false,
          undo,
        );
    }
    const showFormulas = this.data.GetOptions().GetOption(ViewOption.FORMULAS);
    const show = twips > 0 || mode !== ScSizeMode.SC_SIZE_DIRECT;
    let hiddenCursor = false;
    for (const tab of marks.GetSelectedTabs())
      for (const range of ranges) {
        if (width) {
          for (let column = range.mnStart; column <= range.mnEnd; column++) {
            const optimal = mode === ScSizeMode.SC_SIZE_OPTIMAL;
            const wasHidden = optimal && doc.ColHidden(column, tab);
            const size = optimal
              ? (twips + GetOptimalColWidth(this.shell, marks, column, tab, showFormulas)) & 0xffff
              : twips;
            if (size) doc.SetColWidth(column, tab, size);
            doc.ShowCol(column, tab, show && !wasHidden);
            if (!show && column === this.data.GetCurX() && tab === currentTab) hiddenCursor = true;
          }
        } else if (mode === ScSizeMode.SC_SIZE_OPTIMAL)
          SetOptimalRowHeight(this.shell, tab, range.mnStart, range.mnEnd, twips);
        else if (mode === ScSizeMode.SC_SIZE_DIRECT) {
          if (twips) {
            doc.SetRowHeightRange(range.mnStart, range.mnEnd, tab, twips);
            doc.SetManualHeight(range.mnStart, range.mnEnd, tab, true);
          }
          ShowFilteredRows(doc, tab, range.mnStart, range.mnEnd, twips !== 0);
          if (
            !show &&
            range.mnStart <= this.data.GetCurY() &&
            this.data.GetCurY() <= range.mnEnd &&
            tab === currentTab
          )
            hiddenCursor = true;
        } else if (mode === ScSizeMode.SC_SIZE_SHOW)
          doc.ShowRows(range.mnStart, range.mnEnd, tab, true);
      }
    if (undo)
      this.shell
        .GetUndoManager()
        .AddUndoAction(
          new ScUndoWidthOrHeight(
            this.shell,
            marks,
            first,
            last,
            currentTab,
            undo,
            width,
            ranges,
            mode,
            twips,
            this,
          ),
        );
    if (hiddenCursor) {
      if (width) {
        const old = this.data.GetCurX();
        this.data.SetCurX(this.SkipCursorHorizontal(Math.min(old + 1, doc.MaxCol()), old, 1));
      } else {
        const old = this.data.GetCurY();
        this.data.SetCurY(this.SkipCursorVertical(Math.min(old + 1, doc.MaxRow()), old, 1));
      }
      this.Unmark();
    }
    this.shell.SetDocumentModified();
  }
  /** Original DeleteContents clears only unfiltered marks and chooses the cursor or marked-range operation. @param flags - Native deletion categories. @returns Operation result. */
  DeleteContents(flags: InsertDeleteFlags): boolean {
    this.GetViewData().SetPasteMode(ScPasteFlags.NONE);
    const doc = this.data.GetDocument();
    const marks = new ScMarkData(this.data.GetMarkData()),
      docFunc = this.shell.GetDocFunc();
    ScViewUtil.UnmarkFiltered(marks, doc);
    if (!marks.IsMarked() && !marks.IsMultiMarked()) {
      const position = new ScAddress(
        this.data.GetCurX(),
        this.data.GetCurY(),
        this.data.GetTabNumber(),
      );
      const range = new ScRange(position);
      if (!doc.HasAttrib(range, HasAttrFlags.Merged))
        return docFunc.DeleteCell(position, marks, flags, true, false);
      marks.SetMarkArea(range);
    }
    return docFunc.DeleteContents(marks, flags, true, false);
  }
}
