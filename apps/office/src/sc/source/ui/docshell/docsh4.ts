/** @fileoverview Page style setup and application from the native Calc document shell. */
import { SfxUInt16Item } from "../../../../svl/source/items/intitem";
import { ATTR_PAGE_SCALE, ATTR_PAGE_SCALETOPAGES } from "../../../inc/scitems";
import { ScUndoPrintZoom } from "../undo/undocell.print-zoom";
import { ScPrintFunc } from "../view/printfun";
import type { ScDocument } from "../../../inc/document";
import { ScFlatBoolRowSegments } from "../../core/data/segmenttree";
import { ScAddress, ScRange } from "../../../inc/address";
import { SfxHint, SfxHintId } from "../../../../svl/inc/hint";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { OUString } from "../../../../sal/inc/rtl/ustring";
import { DecodeMechanism } from "../../../../tools/inc/urlobj";
import { INetURLObject } from "../../../../tools/source/fsys/urlobj.object";
import type { SfxItemSet } from "../../../../svl/source/items/itemset";
import type { ScHeaderFieldData } from "../../core/tool/editutil";
import type { SfxStyleSheetBase } from "../../../../svl/source/items/style-model";
import type { ScDocShell } from "./docsh";
import { ScStyleSaveData, ScUndoModifyStyle } from "../undo/undostyl";
import type { ScStyleDlgRequest, ScStyleDlgResult } from "../styleui/styledlg";

/** Adjusts original used rows and resets deleted style usage before the pool removes it. @param shell - Workbook shell. @param style - Affected cell style. @param removed - Whether the style is being removed. @returns Nothing. */
export function CellStyleChanged(
  shell: ScDocShell,
  style: SfxStyleSheetBase,
  removed = false,
): void {
  const doc = shell.GetDocument();
  const standard = removed ? doc.GetStyleSheetPool()?.GetDefaultStyle() : null;
  for (let tab = 0; tab < doc.GetTableCount(); tab++) {
    const sheet = doc.FetchTable(tab);
    if (!sheet) continue;
    const rows = new ScFlatBoolRowSegments(doc.MaxRow());
    for (let col = 0; col < sheet.GetAllocatedColumnsCount(); col++)
      sheet.GetColumnData(col).FindStyleSheet(style, rows, standard ?? undefined);
    const span = { mnRow1: 0, mnRow2: 0, mbValue: false };
    for (let row = 0; row <= doc.MaxRow() && rows.getRangeData(row, span); row = span.mnRow2 + 1) {
      if (!span.mbValue) continue;
      sheet.SetStreamValid(false);
      shell
        .GetDocFunc()
        .AdjustRowHeight(new ScRange(0, row, tab, doc.MaxCol(), span.mnRow2, tab), true, true);
    }
  }
  if (removed) doc.getCellAttributeHelper().CellStyleDeleted(style);
}

/** Invalidates actual sheets whose layout uses the changed page style. @param shell - Source document shell. @param oldName - Current usage name. @param newName - Name after the transaction. @returns Nothing. */
export function PageStyleModified(shell: ScDocShell, oldName: string, newName: string): void {
  const document = shell.GetDocument();
  for (let tab = 0; tab < document.GetTableCount(); tab++) {
    if (document.GetPageStyle(tab) !== oldName) continue;
    const sheet = document.FetchTable(tab);
    if (!sheet) continue;
    if (newName !== oldName) sheet.SetPageStyle(newName);
    sheet.SetStreamValid(false);
    sheet.InvalidatePageBreaks();
  }
}

/** Gets the original two print zoom items of the current sheet's page style. @param shell - Workbook shell. @param tab - Data tab. @returns Print scale and scale-to-pages values. */
export function GetPrintZoom(
  shell: ScDocShell,
  tab: number,
): readonly [number, number] | undefined {
  const document = shell.GetDocument();
  if (!document.FetchTable(tab)) return undefined;
  const items = document
    .GetStyleSheetPool()
    ?.GetPageStyle(document.GetPageStyle(tab))
    ?.GetItemSet();
  if (!items) return undefined;
  return [
    (items.Get(ATTR_PAGE_SCALE) as SfxUInt16Item).GetValue(),
    (items.Get(ATTR_PAGE_SCALETOPAGES) as SfxUInt16Item).GetValue(),
  ];
}

/** Applies the source percentage and number-of-pages items, retaining the distinct fit dimensions item. @param shell - Workbook shell. @param tab - Data tab. @param scale - New print scale. @param pages - Target page count. @returns Whether the style exists. */
export function ApplyPrintZoom(
  shell: ScDocShell,
  tab: number,
  scale: number,
  pages: number,
): boolean {
  const document = shell.GetDocument();
  const name = document.GetPageStyle(tab);
  const items = document.GetStyleSheetPool()?.GetPageStyle(name)?.GetItemSet();
  const table = document.FetchTable(tab);
  if (!items || !table) return false;
  items.Put(new SfxUInt16Item(ATTR_PAGE_SCALE, scale));
  items.Put(new SfxUInt16Item(ATTR_PAGE_SCALETOPAGES, pages));
  PageStyleModified(shell, name, name);
  new ScPrintFunc(table).UpdatePages();
  return true;
}

/** Records the native print zoom operation and updates the shared page style. @param this - Workbook shell. @param tab - Data tab. @param scale - New print scale. @param pages - Target page count. @returns Whether applied. */
export function SetPrintZoom(this: ScDocShell, tab: number, scale: number, pages: number): boolean {
  const before = GetPrintZoom(this, tab);
  if (!before) return false;
  this.GetUndoManager().AddUndoAction(new ScUndoPrintZoom(tab, before, [scale, pages]));
  ApplyPrintZoom(this, tab, scale, pages);
  this.SetDocumentModified();
  return true;
}

/** Updates the source style name and respects the pool's collision checks. @param style - Actual style. @param name - Requested name. @returns Whether accepted. */
export function RenamePageStyle(style: SfxStyleSheetBase, name: string): boolean {
  const value = unicode(name);
  try {
    return style.SetName(value);
  } finally {
    value.dispose();
  }
}

/** Initializes the original page style dialog using a retained snapshot. @param shell - Workbook shell. @param style - Active page style. @param snapshot - Original style snapshot. @param tab - Index of the sheet supplying the page context. @returns Dialog request. */
export function CreatePageStyleRequest(
  shell: ScDocShell,
  style: SfxStyleSheetBase,
  snapshot: ScStyleSaveData,
  tab: number,
): ScStyleDlgRequest {
  return {
    name: snapshot.name,
    canRename: style.IsUserDefined(),
    items: snapshot.items,
    fieldData: FillHeaderFieldData(shell, tab),
    nameAvailable:
      /** Checks screen input for a usable native cell style name. @param name - Name supplied by the caller. @returns Whether the style can be used. */ (
        name,
      ) => {
        if (!name) return false;
        const existing = shell.GetDocument().GetStyleSheetPool()?.GetPageStyle(name);
        return !existing || existing === style;
      },
  };
}

/** Applies the original asynchronous page style result and transfers the old items into history. @param shell - Workbook shell. @param style - Active page style. @param before - Original snapshot. @param result - Accepted Sfx item changes. @returns Whether the result was applied. */
export function ApplyPageStyle(
  shell: ScDocShell,
  style: SfxStyleSheetBase,
  before: ScStyleSaveData,
  result: ScStyleDlgResult,
): boolean {
  if (
    result.name !== before.name &&
    (!style.IsUserDefined() || !RenamePageStyle(style, result.name))
  )
    return false;
  style.GetItemSet().PutSet(result.items);
  shell.GetUndoManager().AddUndoAction(new ScUndoModifyStyle(before, new ScStyleSaveData(style)));
  PageStyleModified(shell, before.name, result.name);
  shell.SetDocumentModified();
  return true;
}

/** Collects source print-preview field values from the current workbook and its browser medium. @param shell - Live document shell. @param tab - Active sheet. @returns Original field snapshot. */
export function FillHeaderFieldData(shell: ScDocShell, tab: number): ScHeaderFieldData {
  const workbook = shell.GetDocument();
  const title = shell.GetTitle();
  const name = new OUString();
  const medium = shell.GetMedium();
  const location = medium.kind === "untitled" ? "" : medium.name;
  const uri = new INetURLObject(location);
  const decoded = uri.GetMainURL(DecodeMechanism.WithCharset);
  const shortName = decoded
    ? uri.GetURLPath(DecodeMechanism.WithCharset).split("/").pop()
    : location;
  try {
    workbook.GetName(tab, name);
    return {
      date: new Date(),
      title,
      shortName: shortName || title,
      longName: decoded || location || title,
      sheet: text(name),
      page: 1,
      pages: 99,
    };
  } finally {
    name.dispose();
  }
}

/** Applies source standalone header/footer output, which marks the style modified without adding a page-style history action. @param shell - Live shell. @param style - Current page style. @param result - Accepted content items. @returns Nothing. */
export function ApplyHeaderFooter(
  shell: ScDocShell,
  style: SfxStyleSheetBase,
  result: SfxItemSet,
): void {
  style.GetItemSet().PutSet(result);
  const name = text(style.GetName());
  PageStyleModified(shell, name, name);
  shell.SetDocumentModified();
}

/** Guard for original document-shell recalculation, shared by all views of the document. */
const shellRecalculation = new WeakSet<ScDocument>();

/** Runs ordinary dirty-tree calculation and forces the cursor formula from tdf97897. @param shell - Active document shell. @param cursor - Input handler position. @returns Nothing. */
export function DoRecalc(shell: ScDocShell, cursor: ScAddress): void {
  const doc = shell.GetDocument();
  if (shellRecalculation.has(doc)) return;
  shellRecalculation.add(doc);
  try {
    doc.GetFormulaCell(cursor)?.SetDirty();
    doc.CalcFormulaTree();
    shell.Broadcast(new SfxHint(SfxHintId.DataChanged));
  } finally {
    shellRecalculation.delete(doc);
  }
}

/** Recalculates all formulas and invalidates existing sheet streams. @param shell - Active document shell. @returns Nothing. */
export function DoHardRecalc(shell: ScDocShell): void {
  const doc = shell.GetDocument();
  if (shellRecalculation.has(doc)) return;
  shellRecalculation.add(doc);
  try {
    doc.CalcAll();
    shell.Broadcast(new SfxHint(SfxHintId.ScCalcAll));
    shell.Broadcast(new SfxHint(SfxHintId.DataChanged));
    for (let tab = 0; tab < doc.GetTableCount(); ++tab) doc.FetchTable(tab)?.SetStreamValid(false);
  } finally {
    shellRecalculation.delete(doc);
  }
}
