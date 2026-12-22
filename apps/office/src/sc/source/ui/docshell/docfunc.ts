/** @fileoverview Consumed Calc document functions and original document-operation dispatch. */
import {
  CreateConditionalFormatUndoData,
  ScUndoConditionalFormat,
  ScUndoConditionalFormatList,
  ScUndoRemoveMerge,
} from "../undo/undoblk";
import {
  ScCondDateFormatEntry,
  ScCondFormatEntry,
  type ScConditionalFormat,
  type ScConditionalFormatList,
} from "../../../inc/conditio";
import type { ScRangeList } from "../../../inc/rangelst";
import { PreprocessAllRangeNamesUpdate } from "../../core/data/document10.rangenames";
import { CloneRangeNameMap, type ScRangeName, type ScRangeNameMap } from "../../core/tool/rangenam";
import { ScUndoAllRangeNames } from "../undo/undorangename";
import type { TransliterationFlags } from "../../../../i18nutil/inc/transliteration";
import { SetValues } from "../../core/data/column4";
import { UndoSetCells } from "../undo/undocell2";
import { MoveBlockOperation } from "../operation/MoveBlockOperation";
import { TransliterateTextOperation } from "../operation/TransliterateTextOperation";
import { InsertNameListOperation } from "../operation/InsertNameListOperation";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { Color } from "../../../../tools/inc/color";
import { CreateNames, type ConfirmCreateName } from "./docfunc.names";
import type { CreateNameFlags } from "../inc/scui_def";
import { ScDetOpData, ScDetOpList, ScDetOpType } from "../../core/tool/detdata";
import { ScUndoDraw, type ScDetectiveDrawingChange } from "../undo/undodraw";
import { MarkInvalid } from "../../core/tool/detfunc";
import { ScDetectiveTrace, type ScTraceDirection } from "../../core/tool/detfunc.trace";
import type { ScTable } from "../../core/data/table";
import type { ScDetectiveArrow, ScDetectiveSnapshot } from "../../core/data/drwlayer";
import {
  ScUndoDetective,
  ScUndoPageBreak,
  ScUndoRangeNames,
  ScUndoShowHideNote,
} from "../undo/undocell";
import { ScUndoTabColor, type ScUndoTabColorInfo } from "../undo/undotab";
import type { OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import { ReplaceNoteTextOperation } from "../operation/ReplaceNoteTextOperation";
import { SetNormalStringOperation } from "../operation/SetNormalStringOperation";
import { SetValueOperation } from "../operation/SetValueOperation";
import type { Grammar } from "../../../../formula/inc/grammar";
import { MultipleOpsOperation } from "../operation/MultipleOpsOperation";
import type { ScTabOpParam } from "../../../inc/paramisc";
import { EnterMatrixOperation } from "../operation/EnterMatrixOperation";
import type { EditTextObjectConstReference } from "../../../../editeng/inc/editobj";
import { OperationType } from "../operation/Operation";
import { SetTextCellOperation } from "../operation/SetTextCellOperation";
import { SetFormulaOperation } from "../operation/SetFormulaOperation";
import type { ScFormulaCell } from "../../../inc/formulacell";
import { createRowHeightContext } from "../view/viewfunc.optimal";
import { RowHeightContext } from "../../../inc/rowheightcontext";
import type { ScTokenArray } from "../../../inc/tokenarray";
import { ScRange, type ScAddress } from "../../../inc/address";
import { ChangeIndentOperation } from "../operation/ChangeIndentOperation";
import { ScDocProtection, type ScTableProtection } from "../../core/data/tabprotection";
import {
  DeleteTabWithReferences,
  InsertTabsWithReferences,
} from "../../core/data/documen2.scenario";
import { ScUndoDeleteTab } from "../undo/undotab.delete";
import {
  ScUndoDocProtect,
  ScUndoInsertTab,
  ScUndoLayoutRTL,
  ScUndoRenameTab,
  ScUndoTabProtect,
} from "../undo/undotab";
import type { ScDocShell } from "./docsh";
import type { ScMarkData } from "../../../inc/markdata";
import {
  type FillDir,
  type FillSeriesOptions,
  HasAttrFlags,
  InsertDeleteFlags,
} from "../../../inc/global";
import { DeleteContentOperation } from "../operation/DeleteContentOperation";
import { DeleteCellOperation } from "../operation/DeleteCellOperation";
import { MergeCellsOperation } from "../operation/MergeCellsOperation";
import { FillAutoOperation } from "../operation/FillAutoOperation";
import { ResizeMatrix } from "./docfunc.matrix";
import { FillSeriesOperation } from "../operation/FillSeriesOperation";
import { FillSimpleOperation } from "../operation/FillSimpleOperation";
import { ScCellMergeOption } from "../view/cellmergeoption";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { ScMF } from "../../../inc/attrib";
import { ATTR_MERGE } from "../../../inc/scitems";
import { ScPatternAttr } from "../../../inc/patattr";
import { RunShiftCellsOperation } from "../operation/ShiftCellsOperation";
import { RunWholeCellsOperation } from "../operation/WholeCellsOperation";
import type { ShiftCellCommand, WholeCellCommand } from "../operation/StructuralEdit";

/** Native document-function owner delegates to concrete original operation classes. */
export class ScDocFunc {
  /** Dispatches the native calculation-table operation. @param range - Selected rectangle. @param marks - Selected sheets. @param input - Source parameters. @param record - Record undo. @param api - Silent API request. @returns Whether filled. */
  TabOp(
    range: ScRange,
    marks: ScMarkData | null,
    input: Readonly<ScTabOpParam>,
    record: boolean,
    api: boolean,
  ): boolean {
    return new MultipleOpsOperation(this.shell, range, marks, input, record, api).run();
  }

  /** Dispatches the source directional fill operation. @param range - Selected area. @param marks - Optional selected sheets. @param direction - Native direction. @param api - Silent API request. @returns Whether filled. */
  FillSimple(range: ScRange, marks: ScMarkData | null, direction: FillDir, api: boolean): boolean {
    return new FillSimpleOperation(this, this.shell, range, marks, direction, api).run();
  }

  /** Dispatches the native Series operation. @param range - Selected block. @param marks - Selected sheets. @param options - Native sequence parameters. @param api - Quiet API mode. @returns Whether filled. */
  FillSeries(
    range: ScRange,
    marks: ScMarkData | null,
    options: FillSeriesOptions,
    api: boolean,
  ): boolean {
    return new FillSeriesOperation(this, this.shell, range, marks, options, api).run();
  }

  /** Dispatches native AutoFill and returns its destination in the supplied range. @param range - Source strip, assigned to the filled block on success. @param marks - Selected sheets. @param direction - Native axis and direction. @param count - Cells outside the source range. @param api - Quiet API mode. @returns Whether filled. */
  FillAuto(
    range: ScRange,
    marks: ScMarkData | null,
    direction: FillDir,
    count: number,
    api: boolean,
  ): boolean {
    return new FillAutoOperation(this, this.shell, range, marks, direction, count, api).run();
  }

  /** Re-enters the original fixed array at its dragged end. @param range - Original array area. @param end - Dragged corner. @returns Whether the native resize applied. */
  ResizeMatrix(range: ScRange, end: ScAddress): boolean {
    return ResizeMatrix(this, this.shell, range, end);
  }

  /** Dispatches the whole-row and whole-column paths of the native cell operations. @param ranges - Selected rows or columns. @param marks - Original sheet selection. @param command - Native structural mode. @param multi - Disjoint or filtered deletion. @param record - Retain undo history. @param extra - Native additional insertion count. @returns First affected position, or absence if rejected. */
  EditWholeCells(
    ranges: readonly ScRange[],
    marks: ScMarkData,
    command: WholeCellCommand,
    multi = false,
    record = true,
    extra = 0,
  ): number | undefined {
    if (!ranges.length) return;
    return RunWholeCellsOperation(this.shell, ranges, marks, command, multi, record, extra);
  }

  /** Shifts the actual perpendicular cell strip. @param range - Selected cells. @param marks - Selected sheets. @param command - Original shift direction. @param record - Retain native history. @param api - Suppress interactive command errors. @returns Whether the document changed. */
  ShiftCells(
    range: ScRange,
    marks: ScMarkData,
    command: ShiftCellCommand,
    record = true,
    api = false,
  ): boolean {
    return RunShiftCellsOperation(this.shell, range, marks, command, record, api);
  }

  /** Deletes one existing sheet and records the native tab undo operation. @param tab - Sheet to remove. @param record - Whether to retain history. @returns Whether deleted. */
  DeleteTable(tab: number, record = true): boolean {
    const doc = this.shell.GetDocument();
    const sheet = doc.FetchTable(tab);
    if (!sheet || doc.GetTableCount() <= 1) return false;
    const history = this.shell.GetUndoManager();
    const undo =
      record && history.GetMaxUndoActionCount() > 0
        ? new ScUndoDeleteTab(doc, [tab], false)
        : undefined;
    if (!DeleteTabWithReferences(doc, tab)) {
      undo?.Dispose();
      return false;
    }
    if (undo) history.AddUndoAction(undo);
    this.shell.SetDocumentModified();
    return true;
  }

  /** Applies native tab rename and records the original name for Undo. @param tab - Target sheet. @param value - Proposed sheet name. @param api - Whether to suppress native UI errors. @returns Whether renamed. */
  RenameTable(tab: number, value: string, api = false): boolean {
    const doc = this.shell.GetDocument();
    const table = doc.FetchTable(tab);
    if (doc.IsDocProtected()) {
      if (!api) this.shell.ErrorMessage("Protected cells can not be modified.");
      return false;
    }
    if (!table) return false;
    const previous = text(table.GetName());
    const name = unicode(value);
    try {
      if (!doc.RenameTab(tab, name)) return false;
    } finally {
      name.dispose();
    }
    this.shell.GetUndoManager().AddUndoAction(new ScUndoRenameTab(tab, previous, value));
    this.shell.SetDocumentModified();
    return true;
  }

  /** Marks the current sheet using its native validation rules. @param tab - Sheet. @returns Whether the native cap was reached. */
  DetectiveMarkInvalid(tab: number): boolean {
    const result = MarkInvalid(this.shell.GetDocument(), tab);
    this.ReplaceDetectiveObjects(
      tab,
      { circles: result.circles },
      "Mark invalid data",
      result.count > 0,
    );
    return result.overflow;
  }

  /** Removes the sheet's Detective objects and clears the workbook list when a drawing was removed. @param tab - Sheet. @returns Nothing. */
  DetectiveDelAll(tab: number): void {
    this.ReplaceDetectiveObjects(
      tab,
      { circles: [], arrows: [] },
      "Remove all Traces",
      false,
      undefined,
      true,
    );
  }

  /** Shows the next dependency level or removes the deepest one. @param pos - Cursor cell. @param direction - Native trace direction. @param deleting - Whether to remove a level. @returns Whether drawings changed. */
  DetectiveTrace(pos: ScAddress, direction: ScTraceDirection, deleting: boolean): boolean {
    const precedents = direction === "precedents";
    const [type, label] = deleting
      ? precedents
        ? [ScDetOpType.SCDETOP_DELPRED, "Remove Precedent"]
        : [ScDetOpType.SCDETOP_DELSUCC, "Remove Dependent"]
      : precedents
        ? [ScDetOpType.SCDETOP_ADDPRED, "Trace Precedents"]
        : [ScDetOpType.SCDETOP_ADDSUCC, "Trace Dependents"];
    return this.ApplyDetectiveOperation(new ScDetOpData(pos, type), label);
  }

  /** Traces the source of the selected cell's formula error. @param pos - Requested cell. @returns Whether the command inserted a drawing. */
  DetectiveAddError(pos: ScAddress): boolean {
    return this.ApplyDetectiveOperation(
      new ScDetOpData(pos, ScDetOpType.SCDETOP_ADDERROR),
      "Trace Error",
    );
  }

  /** Records a command only when it changes the drawing page. @param operation - Requested command. @param comment - Undo label. @returns Whether the command drew or removed arrows. */
  private ApplyDetectiveOperation(operation: ScDetOpData, comment: string): boolean {
    const arrows = this.RunDetectiveOperation(operation);
    if (!arrows) return false;
    this.ReplaceDetectiveObjects(operation.GetPos().Tab(), { arrows }, comment, false, operation);
    return true;
  }

  /** Dispatches one recorded command without altering the replay list. @param operation - Original command. @returns Replacement arrows when the command changes the drawing. */
  private RunDetectiveOperation(operation: ScDetOpData): readonly ScDetectiveArrow[] | undefined {
    const doc = this.shell.GetDocument();
    const pos = operation.GetPos();
    const type = operation.GetOperation();
    if (type === ScDetOpType.SCDETOP_ADDERROR)
      return new ScDetectiveTrace(doc, pos, "precedents").ShowError();
    const dependents = type === ScDetOpType.SCDETOP_ADDSUCC || type === ScDetOpType.SCDETOP_DELSUCC;
    const deleting = type === ScDetOpType.SCDETOP_DELPRED || type === ScDetOpType.SCDETOP_DELSUCC;
    const trace = new ScDetectiveTrace(
      doc,
      pos,
      dependents ? "dependents" : "precedents",
      deleting,
    );
    return deleting ? trace.Delete() : trace.Show();
  }

  /** Rebuilds arrows on every sheet by replaying the workbook list. @param automatic - Whether this is part of a document edit. @returns Whether a replay list was present. */
  DetectiveRefresh(automatic = false): boolean {
    const doc = this.shell.GetDocument();
    const list = doc.GetDetOpList();
    if (!list?.Count()) return false;

    const previous = new Map<ScTable, readonly ScDetectiveArrow[]>();
    for (let tab = 0; tab < doc.GetTableCount(); tab++) {
      const table = doc.FetchTable(tab);
      if (!table) continue;
      previous.set(table, table.drawPage.GetDetectiveArrows());
      table.drawPage.SetDetectiveArrows([]);
    }
    try {
      for (const operation of list.GetDataVector()) {
        const arrows = this.RunDetectiveOperation(operation);
        if (arrows) doc.FetchTable(operation.GetPos().Tab())?.drawPage.SetDetectiveArrows(arrows);
      }
    } catch (error) {
      for (const [table, before] of previous) table.drawPage.SetDetectiveArrows(before);
      throw error;
    }
    const changes: ScDetectiveDrawingChange[] = [];
    for (const [table, before] of previous) {
      const after = table.drawPage.GetDetectiveArrows();
      if (!before.length && !after.length) continue;
      table.SetStreamValid(false);
      changes.push({ table, before, after });
    }
    if (changes.length)
      this.shell.GetUndoManager().AddDetectiveUndo(new ScUndoDraw(changes), automatic);
    if (!automatic) this.shell.SetDrawModified();
    return true;
  }

  /** Records the drawing changes and any native command against the sheet. @param tab - Sheet. @param after - Replacements. @param comment - Undo label. @param counted - Whether an overlapped cell counted toward marking. @param operation - Successful trace operation. @param clear - Whether to clear the operation list. @returns Nothing. */
  private ReplaceDetectiveObjects(
    tab: number,
    after: ScDetectiveSnapshot,
    comment: string,
    counted = false,
    operation?: ScDetOpData,
    clear = false,
  ): void {
    const table = this.shell.GetDocument().FetchTable(tab);
    if (!table) return;
    const page = table.drawPage;
    const before = {
      ...(after.circles ? { circles: page.GetValidationCircles() } : {}),
      ...(after.arrows ? { arrows: page.GetDetectiveArrows() } : {}),
    };
    if (
      !counted &&
      !before.circles?.length &&
      !after.circles?.length &&
      !before.arrows?.length &&
      !after.arrows?.length
    )
      return;
    const doc = this.shell.GetDocument();
    const list = doc.GetDetOpList();
    const cleared = clear && list ? new ScDetOpList(list) : undefined;
    if (clear) doc.ClearDetectiveOperations();
    if (operation) doc.AddDetectiveOperation(operation);
    page.RestoreDetective(after);
    this.shell
      .GetUndoManager()
      .AddUndoAction(new ScUndoDetective(table, before, after, comment, operation, cleared));
    table.SetStreamValid(false);
    this.shell.SetDocumentModified();
  }

  /** Borrows the actual shell. @param shell - Document owner. @returns Function owner. */
  constructor(private readonly shell: ScDocShell) {}

  /** Writes native numeric values in one worksheet column and records their previous cells. @param position - First written cell. @param values - Numeric replacements. @returns Whether the column was written. */
  SetValueCells(position: ScAddress, values: readonly number[]): boolean {
    const doc = this.shell.GetDocument();
    const [col, first, tab] = position.GetVars();
    const table = doc.FetchTable(tab);
    if (
      !table ||
      !values.length ||
      !doc.ValidColRow(col, first) ||
      !doc.ValidRow(first + values.length - 1)
    )
      return false;
    const undo = new UndoSetCells(doc, position, values.length);
    undo.SetNewValues(values);
    try {
      SetValues(table.CreateColumnIfNotExists(col), first, values);
    } catch (error) {
      undo.UndoWithContext(this.shell);
      undo.Dispose();
      throw error;
    }
    this.shell.GetUndoManager().AddUndoAction(undo);
    table.SetStreamValid(false);
    this.shell.SetDocumentModified();
    return true;
  }

  /** Writes prepared formulas in one native block and records the typed previous values. @param position - First cell. @param formulas - Prepared owners. @param interaction - User interaction. @returns Whether inserted. */
  SetFormulaCells(
    position: ScAddress,
    formulas: readonly ScFormulaCell[],
    interaction: boolean,
  ): boolean {
    const doc = this.shell.GetDocument();
    const [col, row, tab] = position.GetVars();
    const table = doc.FetchTable(tab);
    if (
      !table ||
      !formulas.length ||
      !doc.ValidColRow(col, row) ||
      !doc.ValidRow(row + formulas.length - 1)
    )
      return false;
    let undo: UndoSetCells | undefined;
    try {
      undo = new UndoSetCells(doc, position, formulas.length);
      if (!doc.SetFormulaCells(position, formulas)) {
        undo.Dispose();
        return false;
      }
      if (interaction && !doc.GetAutoCalc()) {
        for (const formula of formulas) {
          formula.Interpret();
          formula.SetDirtyVar();
          doc.PutInFormulaTree(formula);
        }
      }
      undo.SetNewFormulas(formulas);
    } catch (error) {
      for (const formula of formulas) {
        if (doc.GetFormulaCell(formula.aPos) !== formula) formula.Dispose();
      }
      undo?.UndoWithContext(this.shell);
      undo?.Dispose();
      throw error;
    }
    this.shell.GetUndoManager().AddUndoAction(undo);
    table.SetStreamValid(false);
    this.shell.ResolveSpilledOutputs();
    this.shell.SetDocumentModified();
    return true;
  }

  /** Runs the original MoveBlock operation for the represented native cells. @param source - Source area. @param target - Destination origin. @param cut - Whether to move instead of copy. @param record - Whether to record history. @param _paint - Native paint flag, consumed by the platform view. @param api - Suppress interactive errors. @returns Whether the block operation completed. */
  MoveBlock(
    source: ScRange,
    target: ScAddress,
    cut: boolean,
    record = true,
    _paint = true,
    api = false,
  ): boolean {
    // Browser repaint follows the actual data and view notifications.
    void _paint;
    return new MoveBlockOperation(this.shell, source, target, cut, record, api).Run();
  }

  /** Runs the native array entry operation over the marked worksheet block. @param range - Original selection. @param marks - Selected worksheets. @param formula - Input formula. @param grammar - Source grammar. @param checkForSpill - Whether the area was inferred. @param tokens - Compiled code from the source clipboard. @returns Whether the operation wrote an array. */
  EnterMatrix(
    range: ScRange,
    marks: ScMarkData,
    formula: OUStringConstReference,
    grammar: Grammar,
    checkForSpill: boolean,
    tokens?: ScTokenArray,
  ): boolean {
    return new EnterMatrixOperation(
      this.shell,
      range,
      marks,
      formula,
      grammar,
      checkForSpill,
      tokens,
    ).run();
  }

  /** Dispatches native transliteration over worksheet marks. @param marks - Original marks. @param mode - Native transliteration. @param api - Silent operation. @returns Whether the source operation was admitted. */
  TransliterateText(marks: ScMarkData, mode: TransliterationFlags, api: boolean): boolean {
    return new TransliterateTextOperation(this.shell, marks, mode, api).run();
  }

  /** Inserts one native named sheet and records the original sheet operation. @param tab - Target position. @param name - Exact valid name. @param record - Whether to record history. @param api - Whether to suppress interactive errors. @returns Whether inserted. */
  InsertTable(tab: number, name: string, record = true, api = false): boolean {
    if (!InsertTabsWithReferences(this.shell.GetDocument(), tab, [name])) {
      if (!api) this.shell.ErrorMessage("The table could not be inserted.");
      return false;
    }
    const history = this.shell.GetUndoManager();
    if (record && history.GetMaxUndoActionCount() > 0)
      history.AddUndoAction(new ScUndoInsertTab(tab, name));
    this.shell.SetDocumentModified();
    return true;
  }

  /** Applies the layout direction to the represented sheet and records its native undo. @param tab - Sheet index. @param rtl - New direction. @returns Whether the sheet is valid. */
  SetLayoutRTL(tab: number, rtl: boolean): boolean {
    const doc = this.shell.GetDocument();
    if (!doc.FetchTable(tab)) return false;
    if (doc.IsLayoutRTL(tab) === rtl) return true;
    doc.SetLayoutRTL(tab, rtl);
    const history = this.shell.GetUndoManager();
    if (history.GetMaxUndoActionCount() > 0) history.AddUndoAction(new ScUndoLayoutRTL(tab, rtl));
    this.shell.SetDocumentModified();
    return true;
  }

  /** Moves the existing caption between the hidden and shown layers. @param position - Note address. @param shown - Desired visibility. @returns Whether visibility changed. */
  ShowNote(position: ScAddress, shown: boolean): boolean {
    const doc = this.shell.GetDocument();
    const note = doc.GetNote(position);
    if (!note || note.IsCaptionShown() === shown) return false;
    note.ShowCaption(position, shown);
    this.shell.GetUndoManager().AddUndoAction(new ScUndoShowHideNote(position, shown));
    doc.FetchTable(position.Tab())?.SetStreamValid(false);
    this.shell.SetDocumentModified();
    return true;
  }

  /** Executes native typed note replacement. @param position - Note cell. @param value - Replacement text. @param author - Optional author. @param date - Optional date. @param api - API request. @returns Whether applied. */
  ReplaceNote(
    position: ScAddress,
    value: string,
    author?: string,
    date?: string,
    api = false,
  ): boolean {
    return new ReplaceNoteTextOperation(this.shell, position, value, author, date, api).run();
  }

  /** Installs native workbook protection and records the original operation. @param protection - Applied protection. @returns Nothing. */
  ProtectDocument(protection: ScDocProtection): void {
    this.shell.GetDocument().SetDocProtection(protection);
    this.shell.GetUndoManager().AddUndoAction(new ScUndoDocProtect(protection));
    this.shell.SetDocumentModified();
  }

  /** Builds and sets document protection using the native model. @param password - Optional password. @param isCurrent - Async origin guard. @returns Whether the change was applied. */
  async ProtectDoc(password: string, isCurrent: () => boolean): Promise<boolean> {
    const protection = new ScDocProtection();
    protection.setProtected(true);
    await protection.setPassword(password);
    if (!isCurrent()) return false;
    this.ProtectDocument(protection);
    return true;
  }

  /** Verifies the original document protection before releasing it. @param password - Entered password. @param isCurrent - Async origin guard. @returns Whether applied and whether verification failed. */
  async UnprotectDocument(
    password: string,
    isCurrent: () => boolean,
  ): Promise<{ changed: boolean; wrongPassword: boolean }> {
    const protection = this.shell.GetDocument().GetDocProtection();
    if (!protection?.isProtected()) return { changed: false, wrongPassword: false };
    const verified = await protection.verifyPassword(password);
    if (!isCurrent() || this.shell.GetDocument().GetDocProtection() !== protection)
      return { changed: false, wrongPassword: false };
    if (!verified) return { changed: false, wrongPassword: true };
    const settings = protection.Clone();
    settings.setProtected(false);
    this.ProtectDocument(settings);
    return { changed: true, wrongPassword: false };
  }

  /** Installs native protection and records the actual sheet mutation. @param tab - Original sheet. @param protection - Requested settings. @returns Whether the sheet was present. */
  ProtectSheet(tab: number, protection: ScTableProtection): boolean {
    const doc = this.shell.GetDocument();
    if (!doc.FetchTable(tab)) return false;
    doc.SetTabProtection(tab, protection);
    this.shell.GetUndoManager().AddUndoAction(new ScUndoTabProtect(tab, protection));
    this.shell.SetDocumentModified();
    return true;
  }

  /** Applies a verified sheet unlock with the source record retained for history. @param tab - Original sheet. @param protection - Actual verified settings. @returns Whether the state changed. */
  UnprotectSheet(tab: number, protection: Readonly<ScTableProtection>): boolean {
    if (this.shell.GetDocument().GetTabProtection(tab) !== protection) return false;
    const settings = protection.Clone();
    settings.setProtected(false);
    return this.ProtectSheet(tab, settings);
  }

  /** Dispatches source merge by rectangle and selected tabs. @param option - Original merge option. @param contents - Move the covered values. @param record - Record history. @param api - Source API mode. @param empty - Clear covered contents. @returns Whether admitted. */
  MergeCells(
    option: ScCellMergeOption,
    contents: boolean,
    record: boolean,
    api: boolean,
    empty = false,
  ): boolean {
    return new MergeCellsOperation(this.shell, option, contents, record, api, empty).run();
  }

  /** Splits source merge anchors and clears overlap only across the affected extended ranges. @param selection - Range or selected-sheet option. @param record - Record history. @returns Whether admitted. */
  UnmergeCells(selection: ScRange | ScCellMergeOption, record: boolean): boolean {
    const option = new ScCellMergeOption(selection);
    if (!option.maTabs.size) return true;
    const doc = this.shell.GetDocument();
    const defaultItem = doc.GetPool()?.GetUserOrPoolDefaultItem(ATTR_MERGE);
    if (!defaultItem) return false;
    const pattern = new ScPatternAttr(doc.getCellAttributeHelper());
    pattern.ItemSetPut(defaultItem);
    let undo: ScDocument | undefined;
    for (const tab of option.maTabs) {
      const range = option.getSingleRange(tab);
      if (!doc.HasAttrib(range, HasAttrFlags.Merged)) continue;
      const extended = new ScRange(range);
      doc.ExtendMergeRange(extended);
      const refresh = new ScRange(extended);
      doc.ExtendOverlapped(refresh);
      if (record) {
        if (!undo) {
          undo = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
          undo.InitUndo(doc, Math.min(...option.maTabs), Math.max(...option.maTabs));
        }
        doc.CopyToDocument(extended, InsertDeleteFlags.ATTRIB, false, undo);
      }
      const { aStart, aEnd } = extended;
      doc.ApplyPatternAreaTab(
        range.aStart.Col(),
        range.aStart.Row(),
        range.aEnd.Col(),
        range.aEnd.Row(),
        tab,
        pattern,
      );
      doc.RemoveFlagsTab(
        aStart.Col(),
        aStart.Row(),
        aEnd.Col(),
        aEnd.Row(),
        tab,
        ScMF.Hor | ScMF.Ver,
      );
      doc.ExtendMergeRange(refresh, true);
      this.AdjustRowHeight(extended, true, true);
      doc.FetchTable(tab)?.SetStreamValid(false);
    }
    pattern.Dispose();
    if (undo)
      this.shell.GetUndoManager().AddUndoAction(new ScUndoRemoveMerge(this.shell, option, undo));
    this.shell.SetDocumentModified();
    return true;
  }
  /** Commits an all-scope range manager snapshot as one source history action. @param names - Owned draft map. @returns Nothing. */
  ModifyAllRangeNames(names: ScRangeNameMap): void {
    const document = this.shell.GetDocument();
    const undo = new ScUndoAllRangeNames(
      CloneRangeNameMap(document),
      names,
      PreprocessAllRangeNamesUpdate(document, names),
    );
    undo.RedoWithContext(this.shell);
    this.shell.GetUndoManager().AddUndoAction(undo);
    this.shell.SetDocumentModified();
  }

  /** Creates range names from header labels and installs one native scope snapshot. @param range - Source selection. @param flags - Chosen edges. @param confirm - Existing name prompt. @param signal - Dialog session teardown signal. @param scope - Global or sheet-local names. @returns Whether the operation ran. */
  async CreateNames(
    range: ScRange,
    flags: CreateNameFlags,
    confirm: ConfirmCreateName,
    signal: AbortSignal,
    scope = -1,
  ): Promise<boolean> {
    const document = this.shell.GetDocument();
    const live = document.GetRangeName(scope);
    if (!live || signal.aborted) return false;
    const draft = live.Clone();
    try {
      if (
        !(await CreateNames(document, range, flags, draft, confirm)) ||
        signal.aborted ||
        document !== this.shell.GetDocument()
      )
        return false;
      this.ModifyRangeNames(draft, scope);
      return true;
    } finally {
      draft.clear();
    }
  }

  /** Installs one native scope while preserving existing formula names by spelling. @param names - Replacement definitions. @param scope - Sheet index or global. @returns Nothing. */
  ModifyRangeNames(names: ScRangeName, scope = -1): void {
    const live = this.shell.GetDocument().GetRangeName(scope);
    if (!live) return;
    const history = this.shell.GetUndoManager();
    const undo = new ScUndoRangeNames(live.Clone(), names.Clone(), scope);
    undo.RedoWithContext(this.shell);
    history.AddUndoAction(undo);
    this.shell.SetDocumentModified();
  }

  /** Inserts the native sorted name and definition text block. @param position - Upper-left cell. @returns Whether written. */
  InsertNameList(position: ScAddress): boolean {
    return new InsertNameListOperation(this.shell, position).run();
  }
  /** Replaces one source rule group and updates cell keys before publishing the change. @param oldKey - Existing key or zero for a new format. @param format - Owned replacement, or null for removal. @param tab - Active sheet. @param ranges - Replacement associations. @returns Whether the operation was accepted. */
  ReplaceConditionalFormat(
    oldKey: number,
    format: ScConditionalFormat | null,
    tab: number,
    ranges: ScRangeList,
  ): boolean {
    const doc = this.shell.GetDocument();
    const sheet = doc.FetchTable(tab);
    if (!sheet || doc.IsTabProtected(tab)) {
      format?.Dispose();
      return false;
    }
    const undo = CreateConditionalFormatUndoData(doc, tab);
    if (oldKey) {
      const previous = sheet.GetCondFormList().GetFormat(oldKey);
      if (previous) doc.RemoveCondFormatData(previous.GetRange(), tab, oldKey);
      sheet.DeleteConditionalFormat(oldKey);
    }
    if (format) {
      this.EnsureConditionStyles(format);
      doc.AddCondFormatData(ranges, tab, doc.AddCondFormat(format, tab));
    }
    sheet.SetStreamValid(false);
    const redo = CreateConditionalFormatUndoData(doc, tab);
    this.shell.GetUndoManager().AddUndoAction(new ScUndoConditionalFormat(undo, redo, tab));
    this.shell.SetDocumentModified();
    return true;
  }

  /** Replaces the manager's complete rule list with native undo. @param list - Owned accepted list. @param tab - Active sheet. @returns Whether the operation was accepted. */
  SetConditionalFormatList(list: ScConditionalFormatList, tab: number): boolean {
    const doc = this.shell.GetDocument();
    const sheet = doc.FetchTable(tab);
    if (!sheet || doc.IsTabProtected(tab)) {
      list.Dispose();
      return false;
    }
    const undo = CreateConditionalFormatUndoData(doc, tab);
    sheet.GetCondFormList().RemoveFromDocument(doc);
    for (const format of list) this.EnsureConditionStyles(format);
    list.AddToDocument(doc);
    sheet.SetCondFormList(list);
    sheet.SetStreamValid(false);
    const redo = CreateConditionalFormatUndoData(doc, tab);
    this.shell.GetUndoManager().AddUndoAction(new ScUndoConditionalFormatList(undo, redo, tab));
    this.shell.SetDocumentModified();
    return true;
  }

  /** Ensures accepted rules referring to a native stock style bind a real owner. @param format - Accepted rules. @returns Nothing. */
  private EnsureConditionStyles(format: ScConditionalFormat): void {
    const pool = this.shell.GetDocument().GetStyleSheetPool();
    for (let index = 0; index < format.size(); index++) {
      const rule = format.GetEntry(index);
      if (rule instanceof ScCondFormatEntry) pool?.EnsureStandardCellStyle(rule.GetStyleName());
      if (rule instanceof ScCondDateFormatEntry)
        pool?.EnsureStandardCellStyle(text(rule.GetStyleName()));
    }
  }

  /** Changes one sheet color with the native undo and API flags. @param tab - Sheet. @param color - Native color. @param record - Record history. @param api - Suppress interactive error. @returns Success. */
  SetTabBgColor(tab: number, color: Readonly<Color>, record: boolean, api: boolean): boolean;
  /** Changes a group of sheet colors as one history action. @param colors - Requested colors by tab. @param api - Suppress interactive error. @returns Success. */
  SetTabBgColor(
    colors: readonly { tab: number; newColor: Readonly<Color> }[],
    api: boolean,
  ): boolean;
  /** Dispatches the native single-sheet and grouped color operations. @param target - Sheet or group. @param value - Color or group API flag. @param record - Single-sheet recording flag. @param api - Single-sheet API flag. @returns Success. */
  SetTabBgColor(
    target: number | readonly { tab: number; newColor: Readonly<Color> }[],
    value: Readonly<Color> | boolean,
    record = true,
    api = false,
  ): boolean {
    const doc = this.shell.GetDocument();
    const colors =
      typeof target === "number" ? [{ tab: target, newColor: value as Readonly<Color> }] : target;
    const changes: ScUndoTabColorInfo[] = [];
    for (const { tab, newColor } of colors) {
      if (doc.IsTabProtected(tab)) continue;
      const oldColor = doc.GetTabBgColor(tab);
      doc.SetTabBgColor(tab, newColor);
      if (!doc.GetTabBgColor(tab).equals(newColor)) return false;
      changes.push({ tab, oldColor, newColor: new Color(newColor) });
    }
    if (changes.length === 0) {
      if (!(typeof value === "boolean" ? value : api))
        this.shell.ErrorMessage("Protected cells can not be modified.");
      return false;
    }
    if (record) this.shell.GetUndoManager().AddUndoAction(new ScUndoTabColor(changes));
    this.shell.SetDocumentModified();
    return true;
  }
  /** Inserts the original manual print break before the addressed row or column. @param columns - Column axis. @param position - Native break address. @param record - Whether to record history. @param setModified - Whether to notify the document shell. @returns Success. */
  InsertPageBreak(
    columns: boolean,
    position: ScAddress,
    record: boolean,
    setModified: boolean,
  ): boolean {
    return this.SetPageBreak(columns, position, true, record, setModified);
  }
  /** Removes only the source manual break flag. @param columns - Column axis. @param position - Native break address. @param record - Whether to record history. @param setModified - Whether to notify the document shell. @returns Success. */
  RemovePageBreak(
    columns: boolean,
    position: ScAddress,
    record: boolean,
    setModified: boolean,
  ): boolean {
    return this.SetPageBreak(columns, position, false, record, setModified);
  }
  /** Updates the axis break flag, stream state, and history in native order. @param columns - Column axis. @param position - Native break address. @param insert - Add or remove. @param record - Whether to record history. @param setModified - Whether to notify the document shell. @returns Success. */
  private SetPageBreak(
    columns: boolean,
    position: ScAddress,
    insert: boolean,
    record: boolean,
    setModified: boolean,
  ): boolean {
    const doc = this.shell.GetDocument();
    const sheet = doc.FetchTable(position.Tab());
    const index = columns ? position.Col() : position.Row();
    if (!sheet || !(columns ? doc.ValidCol(index) : doc.ValidRow(index)) || (insert && index === 0))
      return false;
    const manual = columns ? sheet.HasColManualBreak(index) : sheet.HasRowManualBreak(index);
    if (manual === insert) return insert;
    if (record)
      this.shell.GetUndoManager().AddUndoAction(new ScUndoPageBreak(position, columns, insert));
    if (columns) {
      if (insert) sheet.SetColBreak(index, false, true);
      else sheet.RemoveColBreak(index, false, true);
    } else {
      if (insert) sheet.SetRowBreak(index, false, true);
      else sheet.RemoveRowBreak(index, false, true);
    }
    sheet.SetStreamValid(false);
    if (setModified) this.shell.SetDocumentModified();
    return true;
  }
  /** Dispatches normal cell input and returns the source number-format overwrite flag.
   * @param formatSet - Native output cell.
   * @param position - Cell position.
   * @param source - Plain input text.
   * @param api - API invocation.
   * @returns Whether the input was written.
   */
  SetNormalString(
    formatSet: [boolean],
    position: ScAddress,
    source: OUStringConstReference,
    api: boolean,
  ): boolean {
    const operation = new SetNormalStringOperation(this, this.shell, position, source, api);
    const accepted = operation.run();
    if (accepted) formatSet[0] = operation.isNumberFormatSet();
    return accepted;
  }
  /** Dispatches the original numeric value operation. @param position - Cell position. @param value - Numeric cell value. @param interaction - User interaction. @returns Success. */
  SetValueCell(position: ScAddress, value: number, interaction: boolean): boolean {
    return new SetValueOperation(this, this.shell, position, value, !interaction).run();
  }
  /** Writes a literal string through the source document operation. @param position - Cell position. @param value - Source text. @param interaction - User interaction. @returns Success. */
  SetStringCell(position: ScAddress, value: OUStringConstReference, interaction: boolean): boolean {
    return new SetTextCellOperation(
      this,
      this.shell,
      position,
      { kind: OperationType.SetString, value },
      !interaction,
    ).run();
  }
  /** Copies native rich text through the source document operation. @param position - Cell position. @param value - Borrowed edit object. @param interaction - User interaction. @returns Success. */
  SetEditCell(
    position: ScAddress,
    value: EditTextObjectConstReference,
    interaction: boolean,
  ): boolean {
    return new SetTextCellOperation(
      this,
      this.shell,
      position,
      { kind: OperationType.SetTextEdit, value },
      !interaction,
    ).run();
  }
  /** Original formula dispatch consumes the prepared cell through its concrete operation. @param position - Cell position. @param cell - Transferred formula. @param interaction - User interaction. @returns Success. */
  SetFormulaCell(position: ScAddress, cell: ScFormulaCell, interaction: boolean): boolean {
    return new SetFormulaOperation(this, this.shell, position, cell, !interaction).run();
  }
  /** Original default document/sheet height path with current browser96CSSdpi context;unrepresented import locks,device layout and painting remain outside this slice. @param range - Affected rows. @param paint - Native repaint request,projected by existing React invalidation. @param api - Source shrink policy. @returns Changed. */
  AdjustRowHeight(range: ScRange, paint: boolean, api: boolean): boolean {
    void paint;
    const doc = this.shell.GetDocument(),
      context = range.aStart.equals(range.aEnd)
        ? createRowHeightContext(this.shell, range.aStart.Tab())
        : new RowHeightContext(doc.MaxRow(), 1 / 15, 1 / 15, 1, 1, null);
    return (
      doc
        .FetchTable(range.aStart.Tab())
        ?.SetOptimalHeight(context, range.aStart.Row(), range.aEnd.Row(), api) ?? false
    );
  }
  /** Original indent operation dispatch. @param marks - Native marks. @param increment - Direction. @param api - API. @returns Result. */
  ChangeIndent(marks: ScMarkData, increment: boolean, api: boolean): boolean {
    return new ChangeIndentOperation(this.shell, marks, increment, api).run();
  }
  /** Original marked DeleteContents operation dispatch. @param marks - Selected marks. @param flags - Attribute-only flags. @param record - Record history. @param api - API request. @returns Actual result. */
  DeleteContents(
    marks: ScMarkData,
    flags: InsertDeleteFlags,
    record: boolean,
    api: boolean,
  ): boolean {
    return new DeleteContentOperation(this.shell, marks, flags, record, api).run();
  }
  /** Original cursor DeleteCell operation dispatch. @param position - Cursor. @param marks - Selected sheets. @param flags - Attribute-only flags. @param record - Record history. @param api - API request. @returns Actual result. */
  DeleteCell(
    position: ScAddress,
    marks: ScMarkData,
    flags: InsertDeleteFlags,
    record: boolean,
    api: boolean,
  ): boolean {
    return new DeleteCellOperation(this.shell, position, marks, flags, record, api).run();
  }
}
