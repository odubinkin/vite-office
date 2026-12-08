/** @fileoverview Original worksheet formula and fill reference lifecycle and quick help. */
import { IsFillModeCopy, HasAttrFlags } from "../../../inc/global";
import { ScRange } from "../../../inc/address";
import type { ScTabView } from "../inc/tabview";
import type { ScUserList } from "../../../inc/userlist";
import { scFillResourcesEnglish } from "../../../inc/globstr";
import { GetAutoFillPreview } from "../../core/data/documen3";
import { ScFillMode, ScRefType, type ScViewData } from "../inc/viewdata";
/** Original formula reference initialization does not alter the editing cursor or ordinary marks. @param this - Actual view. @param col - Pointed column. @param row - Pointed row. @param tab - Pointed sheet. @param type - Reference kind. @returns Nothing. */
export function InitRefMode(
  this: ScTabView,
  col: number,
  row: number,
  tab: number,
  type: ScRefType,
): void {
  const data = this.GetViewData();
  if (data.IsRefMode()) return;
  if (type !== ScRefType.SC_REFTYPE_REF && type !== ScRefType.SC_REFTYPE_FILL)
    throw new Error("Embedded reference modes are not implemented");
  data.SetRefMode(true, type);
  data.SetRefStart(col, row, tab);
  data.SetRefEnd(col, row, tab);
  if (type === ScRefType.SC_REFTYPE_REF && tab === data.GetTabNumber())
    this["referenceModule"]?.SetReference(new ScRange(col, row, tab), data.GetDocument());
}
/** Original reference update creates continuation when no active drag exists and inserts the ordered native range. @param this - Actual view. @param col - Pointed column. @param row - Pointed row. @param tab - Pointed sheet. @returns Nothing. */
export function UpdateRef(this: ScTabView, col: number, row: number, tab: number): void {
  const data = this.GetViewData(),
    module = this["referenceModule"];
  if (!data.IsRefMode()) {
    if (module?.IsFormulaMode()) module.AddRefEntry();
    this.InitRefMode(col, row, tab, ScRefType.SC_REFTYPE_REF);
  }
  if (col === data.GetRefEndX() && row === data.GetRefEndY() && tab === data.GetRefEndZ()) return;
  const doc = data.GetDocument();
  const startCol = data.GetRefStartX(),
    startRow = data.GetRefStartY();
  const endCol: [number] = [col],
    endRow: [number] = [row];
  if (doc.HasAttrib(new ScRange(col, row, tab), HasAttrFlags.Merged))
    doc.ExtendMerge(startCol, startRow, endCol, endRow, tab);

  data.SetRefEnd(endCol[0], endRow[0], tab);
  const currentTab = data.CurrentTabForData();
  if (startCol === endCol[0] && startRow === endRow[0])
    doc.ExtendMerge(startCol, startRow, endCol, endRow, currentTab);
  const firstCol: [number] = [startCol],
    firstRow: [number] = [startRow];
  if (
    (startCol > endCol[0] || startRow > endRow[0]) &&
    doc.HasAttrib(new ScRange(startCol, startRow, currentTab), HasAttrFlags.Merged)
  )
    doc.ExtendMerge(startCol, startRow, firstCol, firstRow, currentTab);

  if (data.GetRefType() === ScRefType.SC_REFTYPE_REF)
    module?.SetReference(
      new ScRange(firstCol[0], firstRow[0], data.GetRefStartZ(), endCol[0], endRow[0], tab),
      doc,
    );
}
/** Original completion optionally starts another native argument before clearing the drag lifetime. @param this - Actual view. @param continued - Add another reference argument. @returns Nothing. */
export function DoneRefMode(this: ScTabView, continued: boolean): void {
  const data = this.GetViewData();
  if (data.GetRefType() === ScRefType.SC_REFTYPE_REF && continued)
    this["referenceModule"]?.AddRefEntry();
  data.SetRefMode(false, ScRefType.SC_REFTYPE_NONE);
}

/** Returns the original quick-help string for expansion, shrink or fixed array resize. @param data - Active view reference data. @param source - Original marked source range. @param lists - Application sort lists. @returns Preview text or empty. */
export function GetFillQuickHelp(data: ScViewData, source: ScRange, lists?: ScUserList): string {
  if (data.GetRefType() !== ScRefType.SC_REFTYPE_FILL) return "";
  const column = data.GetRefEndX();
  const row = data.GetRefEndY();
  if (data.GetFillMode() === ScFillMode.MATRIX && !IsFillModeCopy())
    return scFillResourcesEnglish.STR_TIP_RESIZEMATRIX.replace(
      "%1",
      String(row + 1 - data.GetRefStartY()),
    ).replace("%2", String(column + 1 - data.GetRefStartX()));
  if (data.GetDelMark()) return scFillResourcesEnglish.STR_QUICKHELP_DELETE;
  return GetAutoFillPreview(data.GetDocument(), source, column, row, lists);
}
