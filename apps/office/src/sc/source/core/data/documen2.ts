/** @fileoverview Native document lifetime, clipboard initialization and sheet data bounds from documen2.cxx. */
import { CellAttributeHelper } from "../../../inc/patattr";
import { ScChartListenerCollection } from "../../../inc/chartlis";
import type { SfxObjectShell } from "../../../../sfx2/source/doc/objsh";
import { ScFieldEditEngine } from "../tool/editutil";
import { ScPoolHelper } from "../inc/poolhelp";
import { ScBroadcastAreaSlotMachine } from "../inc/bcaslot";
import { SharedStringPool } from "../../../../svl/inc/sharedstringpool";
import { uppercase } from "../../../../unotools/inc/charclass";
import type { SfxItemPool } from "../../../../svl/source/items/itempool";
import type { SvNumberFormatter } from "../../../../svl/source/numbers/zforlist";
import type { ScDocument } from "./document";
import { ScTable } from "../../../inc/table";
import { HasDataStart } from "./table1";
import { ScValidationDataList } from "./validat.list";
import { GetNextTablePosition } from "./table1.next-position";
import { SC_TABSTART_NONE } from "../../../inc/address";
import { ScMarkData } from "../../../inc/markdata";
import { OUString, OUStringLiteral } from "../../../../sal/inc/rtl/ustring";

/** Releases consumed native document observer lifetime,starting with area destruction before formula-cell destruction as in documen2. GC owns physical stores. @param this - Actual document instance. @returns Nothing. */
export function Dispose(this: ScDocument): void {
  this["bInDtorClear"] = true;
  this["externalReferences"]?.clear();
  this["externalReferences"] = undefined;
  const charts = this["pChartListenerCollection"];
  this["pChartListenerCollection"] = null;
  charts?.Dispose();
  const machine = this["pBASM"];
  this["pBASM"] = null;
  machine?.Dispose();
  const uno = this["pUnoBroadcaster"];
  this["pUnoBroadcaster"] = null;
  uno?.Dispose();
  this.Clear();
  this.GetRangeName()?.clear();
  this.GetDBCollection().clear();
  this["mpEditEngine"]?.Dispose();
  this["mpEditEngine"] = null;
  if (this["mxPoolHelper"] && !this.IsClipOrUndo()) this["mxPoolHelper"].SourceDocumentGone();
  this["mxPoolHelper"]?.release();
  this["mxPoolHelper"] = null;
  this["aDocName"].dispose();
  this["maCalcConfig"].dispose();
  this["mpShell"] = null;
}

/** Releases actual attribute registrations at document closure. @param this - Actual document instance. @returns Nothing. */
export function DisposeAttributes(this: ScDocument): void {
  this["pSelectionAttr"]?.Dispose();
  this["pSelectionAttr"] = undefined;
  for (const table of this["maTabs"]) table?.DisposeAttributes();
}

/** Original clipboard initialization for represented scalar documents;options are actual value copies. @param this - Clipboard. @param source - Source owner. @returns Nothing. */
export function InitClipPtrs(this: ScDocument, source: ScDocument): void {
  this["pValidationList"]?.Dispose();
  this["pValidationList"] = undefined;
  this.Clear();
  this.SharePooledResources(source);
  const validation = source.GetValidationList();
  if (validation) {
    const list = new ScValidationDataList();
    list.Assign(this, [...validation]);
    this["pValidationList"] = list;
  }
  this.SetDocOptions(source.GetDocOptions());
  this.SetViewOptions(source.GetViewOptions());
}
/** Original ResetClip overloads retain null slots and actual sheet indexes. @param this - Clipboard. @param source - Source document. @param selection - Marks,all-source null,or explicit sheet. @returns Nothing. */
export function ResetClip(
  this: ScDocument,
  source: ScDocument,
  selection: ScMarkData | number | null,
): void {
  if (!this.IsClipboard()) return;
  this.InitClipPtrs(source);
  const tabs = this["maTabs"];
  if (typeof selection === "number") {
    while (tabs.length <= selection) tabs.push(null);
    const table = new ScTable(
      this,
      selection,
      new OUString(new OUStringLiteral(new Uint16Array([98, 97, 101, 104, 0]))),
    );
    tabs[selection] = table;
    const original = source.FetchTable(selection);
    if (original) table.SetLayoutRTL(original.IsLayoutRTL());
    return;
  }
  for (let index = 0; index < source.GetTableCount(); ++index) {
    const original = source.FetchTable(index);
    if (!original || (selection && !selection.GetTableSelect(index))) continue;
    while (tabs.length <= index) tabs.push(null);
    const table = new ScTable(this, index, original.GetName());
    tabs[index] = table;
    table.SetLayoutRTL(original.IsLayoutRTL());
  }
}

/** Original documen2 construction of mode-dependent native resources and the independent string pool. @param this - Actual document. @returns Nothing. */
export function InitializeResources(this: ScDocument): void {
  this["pUnoBroadcaster"] = null;
  if (this.GetAutoCalc()) {
    const helper = new ScPoolHelper(this);
    helper.acquire(); // Original rtl::Reference assignment from the newly constructed raw pointer.
    this["mxPoolHelper"] = helper;
    this["pBASM"] = new ScBroadcastAreaSlotMachine(this);
    this["pChartListenerCollection"] = new ScChartListenerCollection(this);
  }
  const locale = this["locale"];
  this["mpCellStringPool"] = new SharedStringPool({
    /** Applies the existing real whole-string classifier field binding. @param value - Unicode source. @returns Uppercase value. */
    uppercase(value) {
      return uppercase(value, locale);
    },
  });
}

/** Original documen2 GetFormatTable borrows its actual pool owner. A helper must exist,as required by the native dereference;threaded group calculation is outside this slice. @param this - Actual document. @returns Borrowed actual formatter. */
export function GetFormatTable(this: ScDocument): SvNumberFormatter {
  const helper = this["mxPoolHelper"];
  if (!helper) throw new Error("Document pool helper assertion");
  return helper.GetFormTable();
}

/** Original document accessor uses the shared pool helper. @param this - Actual document. @returns Borrowed edit-engine item pool. */
export function GetEditEnginePool(this: ScDocument): SfxItemPool {
  const helper = this["mxPoolHelper"];
  if (!helper) throw new Error("Document pool helper assertion");
  return helper.GetEditEnginePool();
}

/** Original borrowed document shell. @param this - Actual document. @returns Owning shell or null for detached documents. */
export function GetDocumentShell(this: ScDocument): SfxObjectShell | null {
  return this["mpShell"];
}

/** Binds the original shell reference when the browser shell adopts a document graph. @param this - Actual document. @param shell - Owning shell. @returns Nothing. */
export function SetDocumentShell(this: ScDocument, shell: SfxObjectShell): void {
  this["mpShell"] = shell;
}

/** Original document editor creation with layout and undo disabled. @param this - Actual document. @returns Borrowed editor. */
export function GetEditEngine(this: ScDocument): ScFieldEditEngine {
  const engine = new ScFieldEditEngine(this, this.GetEditEnginePool());
  engine.SetUpdateLayout(false);
  engine.EnableUndo(false);
  return engine;
}

/** Original actual cell-attribute resource helper,partitioned unchanged from the facade. @param this - Actual document. @returns Borrowed canonical helper. */
export function getCellAttributeHelper(this: ScDocument): CellAttributeHelper {
  if (!this["mpCellAttributeHelper"]) {
    if (this.IsClipOrUndo())
      throw new Error(
        "CellAttributeHelper needs to be shared using SharePooledResources, not created",
      );
    const pool = this.GetPool();
    if (!pool) throw new Error("No SfxItemPool for this ScDocument");
    this["mpCellAttributeHelper"] = new CellAttributeHelper(pool);
  }
  return this["mpCellAttributeHelper"];
}

/** Admits native document data at the start of a sheet, including its represented drawing page. @param doc - Workbook. @param tab - Native sheet index. @returns Whether sheet data or printable objects exist. */
export function HasSheetDataStart(doc: ScDocument, tab: number): boolean {
  const sheet = doc.FetchTable(tab);
  if (!sheet) return false;
  return (
    HasDataStart(sheet) ||
    sheet.drawPage.GetDetectiveArrows().length > 0 ||
    sheet.drawPage.GetValidationCircles().length > 0
  );
}

/** Original printable-area query for the represented sheet content. @param this - Document. @param tab - Worksheet. @param col - Last printable column output. @param row - Last printable row output. @param includeNotes - Include notes as printable content. @returns Whether anything is printable. */
export function GetPrintArea(
  this: ScDocument,
  tab: number,
  col: [number],
  row: [number],
  includeNotes = true,
): boolean {
  return this.FetchTable(tab)?.GetPrintArea(col, row, includeNotes) ?? false;
}

/** Original document forwarding to an allocated sheet's cursor area query. @param this - Document. @param col - Column. @param row - Row. @param tab - Worksheet. @param horizontal - Scan columns. @param step - Direction. @returns Endpoint on the moving axis. */
export function FindAreaPos(
  this: ScDocument,
  col: number,
  row: number,
  tab: number,
  horizontal: boolean,
  step: 1 | -1,
): number {
  return this.FetchTable(tab)?.FindAreaPos(col, row, horizontal, step) ?? (horizontal ? col : row);
}

/** Original document forwarding converts a private selection copy to multi marks. @param this - Document. @param col - Column input and output. @param row - Row input and output. @param tab - Data sheet. @param dx - Horizontal direction. @param dy - Vertical direction. @param marked - Restrict traversal to marks. @param unlocked - Search unlocked cells on a protected sheet. @param marks - View selection. @param tabStart - Optional Tab sequence origin. @returns Nothing. */
export function GetNextPos(
  this: ScDocument,
  col: [number],
  row: [number],
  tab: number,
  dx: number,
  dy: number,
  marked: boolean,
  unlocked: boolean,
  marks: ScMarkData,
  tabStart = SC_TABSTART_NONE,
): void {
  const table = this.FetchTable(tab);
  if (!table) return;
  const copy = new ScMarkData(marks);
  copy.SetMarking(false);
  copy.MarkToMulti();
  GetNextTablePosition(table, col, row, dx, dy, marked, unlocked, copy, tabStart);
}
