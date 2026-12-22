/** @fileoverview Document-bound ScViewData cursor, pane and zoom settings. */
import type { SvxAdjust } from "../../../../editeng/inc/svxenum";
import { GetDocumentPageBreakPreview, SetDocumentPageBreakPreview } from "./viewdata.page-break";
import type { SvxZoomType } from "../../../../sfx2/inc/zoomitem";
import { ScViewOptions, ViewOption } from "../../../inc/viewopti";
import type { ScTabViewShell } from "../inc/tabvwsh";
import type { ScDocument } from "../../../inc/document";
import { ScMarkData } from "../../../inc/markdata";
import { ScViewUtil } from "./viewutil";
import type { ScExtDocOptions } from "./scextopt";
import { ScMergeAttr } from "../../../inc/attrib";
import { ATTR_MERGE } from "../../../inc/scitems";
import { SfxItemState } from "../../../../svl/inc/itemset";
import { ScRangeList } from "../../../inc/rangelst";
import { ScAddress, ScRange, SC_TABSTART_NONE, ValidTab } from "../../../inc/address";
import {
  defaultSheetZoom,
  getSheetZoom,
  setSheetZoom,
  type SheetZoomSettings,
  getSheetCursor,
  setSheetCursor,
  getSheetPaneLayout,
  getSheetTabSelected,
  setSheetPaneLayout,
  sanitizeSheetPane,
  SheetPane,
  SheetSplitMode,
  type SheetPaneLayout,
} from "../../core/data/document.sheet-visibility";
import { GetDocumentFormulaBarLines, SetDocumentFormulaBarLines } from "./viewdata.formula-bar";
/** Original fill and grid drag mode identities. */
export enum ScFillMode {
  NONE = 0,
  FILL = 1,
  EMBED_LT = 2,
  EMBED_RB = 3,
  MATRIX = 4,
  DBEXPAND = 5,
}
/** Native viewdata.hxx pane identities; the supported unsplit view starts bottom-left. */
export const ScSplitPos = {
  SC_SPLIT_TOPLEFT: 0,
  SC_SPLIT_TOPRIGHT: 1,
  SC_SPLIT_BOTTOMLEFT: 2,
  SC_SPLIT_BOTTOMRIGHT: 3,
  SC_SPLIT_POS_MAX_ENUM: 3,
} as const;
/** Native pane value domain; the maximum enumerator aliases bottom-right. */
export type ScSplitPos = (typeof ScSplitPos)[keyof typeof ScSplitPos];
/** Column origins in the native order. */
export enum ScHSplitPos {
  SC_SPLIT_LEFT,
  SC_SPLIT_RIGHT,
}
/** Row origins in the native order. */
export enum ScVSplitPos {
  SC_SPLIT_TOP,
  SC_SPLIT_BOTTOM,
}
/** Original copy and cut state on the Calc view. */
export enum ScPasteFlags {
  NONE = 0,
  Mode = 1,
  Border = 2,
}

/** Original viewdata.hxx mark-type bit values;NONE is internal only. */
export enum ScMarkType {
  SC_MARK_NONE = 0,
  SC_MARK_SIMPLE = 1,
  SC_MARK_FILTERED = 2,
  SC_MARK_SIMPLE_FILTERED = 3,
  SC_MARK_MULTI = 4,
}
/** Original viewdata.hxx reference mode identities. */
export enum ScRefType {
  SC_REFTYPE_NONE = 0,
  SC_REFTYPE_REF = 1,
  SC_REFTYPE_FILL = 2,
  SC_REFTYPE_EMBED_LT = 3,
  SC_REFTYPE_EMBED_RB = 4,
}
/** Represented native per-sheet cursor fields. Physical ownership is managed by JS; no split/geometry services are claimed. */
class ScViewDataTable {
  bShowGrid = true;
  zoom = defaultSheetZoom;
  nCurX = 0;
  nCurY = 0;
  nOldCurX = 0;
  nOldCurY = 0;
  mbOldCursorValid = false;
  eWhichActive: ScSplitPos = ScSplitPos.SC_SPLIT_BOTTOMLEFT;
}
/** Native document-bound cursor/selection ownership, shared by browser view consumers. Only the declared cursor operations are ported. */
export class ScViewData {
  private editAdjust: SvxAdjust | undefined;
  private editAdjustIsForNumber = false;
  /** Retains the standard adjustment for the current draft. @param adjust - Initial alignment. @param forNumber - Numeric input grows to the right even when right aligned. @returns Nothing. */
  SetEditAdjust(adjust: SvxAdjust | undefined, forNumber = false): void {
    this.editAdjust = adjust;
    this.editAdjustIsForNumber = forNumber;
  }
  /** Reads the initial alignment during editing. @returns Standard edit adjustment. */
  GetEditAdjust(): SvxAdjust | undefined {
    return this.editAdjust;
  }
  /** Distinguishes numeric adjustment from RTL text. @returns Whether the draft started as a number. */
  GetEditAdjustIsForNumber(): boolean {
    return this.editAdjustIsForNumber;
  }

  private pasteFlags = ScPasteFlags.NONE;

  /** Reads the source paste mode bit. @returns Whether sheet input may paste the clipboard. */
  IsPasteMode(): boolean {
    return Boolean(this.pasteFlags & ScPasteFlags.Mode);
  }

  /** Reads the source border visibility bit. @returns Whether to draw the copy-source range. */
  ShowPasteSource(): boolean {
    return Boolean(this.pasteFlags & ScPasteFlags.Border);
  }

  /** Updates the original view-local flags. @param flags - Clipboard view state. @returns Nothing. */
  SetPasteMode(flags: ScPasteFlags): void {
    this.pasteFlags = flags;
  }

  private bSelCtrlMouseClick = false;
  /** Original current data sheet query. @returns Actual tab. */
  CurrentTabForData(): number {
    return this.GetTabNumber();
  }
  /** Original simple-area overloads copy view marks unless an explicit mutable mark owner is supplied. @param args - Range/optional marks or six coordinate outputs. @returns Native mark type. */
  GetSimpleArea(
    ...args: [ScRange, ScMarkData?] | [[number], [number], [number], [number], [number], [number]]
  ): ScMarkType {
    if (!(args[0] instanceof ScRange)) {
      const range = new ScRange(),
        type = this.GetSimpleArea(range),
        values = [...range.aStart.GetVars(), ...range.aEnd.GetVars()];
      for (let i = 0; i < 6; ++i) (args[i] as [number])[0] = values[i] as number;
      return type;
    }
    const range = args[0],
      marks = args[1] instanceof ScMarkData ? args[1] : new ScMarkData(this.maMarkData);
    let type = ScMarkType.SC_MARK_NONE;
    if (marks.IsMarked() || marks.IsMultiMarked()) {
      if (marks.IsMultiMarked()) marks.MarkToSimple();
      if (marks.IsMarked() && !marks.IsMultiMarked()) {
        range.assign(marks.GetMarkArea());
        type = ScViewUtil.HasFiltered(range, this.mrDoc)
          ? ScMarkType.SC_MARK_SIMPLE_FILTERED
          : ScMarkType.SC_MARK_SIMPLE;
      } else type = ScMarkType.SC_MARK_MULTI;
    }
    if (type !== ScMarkType.SC_MARK_SIMPLE && type !== ScMarkType.SC_MARK_SIMPLE_FILTERED) {
      if (type === ScMarkType.SC_MARK_NONE) type = ScMarkType.SC_MARK_SIMPLE;
      const col = this.GetCurX(),
        row = this.GetCurY(),
        tab = this.GetTabNumber(),
        pattern = this.mrDoc.GetPattern(new ScAddress(col, row, this.CurrentTabForData()));
      if (pattern && pattern.GetItemSet().GetItemState(ATTR_MERGE, false) === SfxItemState.SET) {
        const merge = pattern.GetItem(ATTR_MERGE) as ScMergeAttr,
          cols = merge.GetColMerge(),
          rows = merge.GetRowMerge();
        if (rows < 1 || cols < 1) range.assign(new ScRange(col, row, tab));
        else {
          range.assign(new ScRange(col, row, tab, col + cols - 1, row + rows - 1, tab));
          if (ScViewUtil.HasFiltered(range, this.mrDoc)) type = ScMarkType.SC_MARK_SIMPLE_FILTERED;
        }
      } else range.assign(new ScRange(col, row, tab));
    }
    return type;
  }
  /** Returns the native current range or the independent fragments of the multi-mark. @returns Selection ranges. */
  GetMultiArea(): ScRangeList {
    const marks = new ScMarkData(this.maMarkData);
    if (marks.IsMultiMarked()) {
      marks.MarkToSimple();
      if (marks.IsMultiMarked()) return marks.GetMarkedRanges();
    }
    const simple = new ScRange();
    this.GetSimpleArea(simple);
    return new ScRangeList(simple);
  }
  /** Original bounded fill heuristic uses integer division and23Mi-cell limit. @param range - Valid native range. @returns Fill is too large. */
  static SelectionFillDOOM(range: ScRange): boolean {
    return (
      range.aEnd.Row() - range.aStart.Row() + 1 >
      Math.trunc((23 * 1024 * 1024) / (range.aEnd.Col() - range.aStart.Col() + 1))
    );
  }
  /** Original fill guard evaluates the actual simple area while preserving multi-selection behavior. @returns Fill forbidden. */
  SelectionForbidsCellFill(): boolean {
    const range = new ScRange(),
      type = this.GetSimpleArea(range);
    return type !== ScMarkType.SC_MARK_MULTI && ScViewData.SelectionFillDOOM(range);
  }
  /** Original explicit-clipboard/dimensions overloads;OS clipboard lookup remains unrepresented. @param args - Actual clipdoc or native dimensions. @returns Paste forbidden by source fill bound. */
  SelectionForbidsPaste(...args: [ScDocument] | [number, number]): boolean {
    if (typeof args[0] !== "number") {
      const range = args[0].GetClipParam().getWholeRange();
      return this.SelectionForbidsPaste(
        range.aEnd.Col() - range.aStart.Col() + 1,
        range.aEnd.Row() - range.aStart.Row() + 1,
      );
    }
    const range = new ScRange(),
      type = this.GetSimpleArea(range);
    if (type === ScMarkType.SC_MARK_MULTI) return false;
    if (range.aEnd.Row() - range.aStart.Row() + 1 === args[1]) return false;
    if (range.aEnd.Col() - range.aStart.Col() + 1 === args[0]) return false;
    return ScViewData.SelectionFillDOOM(range);
  }
  /** Original selection-engine Ctrl-click state. @returns Modifier state. */ IsSelCtrlMouseClick(): boolean {
    return this.bSelCtrlMouseClick;
  }
  /** Original actual mouse modifier assignment. @param value - Modifier state. @returns Nothing. */ SetSelCtrlMouseClick(
    value: boolean,
  ): void {
    this.bSelCtrlMouseClick = value;
  }
  private nFillMode = ScFillMode.NONE;
  private aFillRange = new ScRange();
  private aDelMark: ScRange | undefined;
  /** Captures the marked source using the original fill mode. @param source - Source cells. @returns Nothing. */
  SetFillMode(source: ScRange): void {
    this.SetDragMode(source, ScFillMode.FILL);
  }
  /** Captures the original grid drag range. @param source - Original marked cells. @param mode - Native drag mode. @returns Nothing. */
  SetDragMode(source: ScRange, mode: ScFillMode): void {
    this.nFillMode = mode;
    this.aFillRange.assign(source);
  }
  /** Ends fill mode while retaining source data for the slot request. @returns Nothing. */
  ResetFillMode(): void {
    this.nFillMode = ScFillMode.NONE;
  }
  /** Reads the native fill gesture kind. @returns Current mode. */
  GetFillMode(): ScFillMode {
    return this.nFillMode;
  }
  /** Copies the original source bounds. @returns Captured area. */
  GetFillData(): ScRange {
    return new ScRange(this.aFillRange);
  }
  /** Updates the original trailing area of the shrinking inner mark. @param area - Cells to clear, or absent if expanding. @returns Nothing. */
  SetDelMark(area: ScRange | undefined): void {
    this.aDelMark = area && new ScRange(area);
  }
  /** Borrows the current shrink mark. @returns Trailing contents to clear. */
  GetDelMark(): ScRange | undefined {
    return this.aDelMark;
  }
  private bIsRefMode = false;
  private eRefType = ScRefType.SC_REFTYPE_NONE;
  private nRefStartX = 0;
  private nRefStartY = 0;
  private nRefStartZ = 0;
  private nRefEndX = 0;
  private nRefEndY = 0;
  private nRefEndZ = 0;
  /** Original reference selection lifetime. @returns Active reference mode. */ IsRefMode(): boolean {
    return this.bIsRefMode;
  }
  /** Original reference kind. @returns Kind. */ GetRefType(): ScRefType {
    return this.eRefType;
  }
  /** Original reference lifetime and kind assignment. @param active - Reference mode. @param type - Reference kind. @returns Nothing. */ SetRefMode(
    active: boolean,
    type: ScRefType,
  ): void {
    this.bIsRefMode = active;
    this.eRefType = type;
  }
  /** Original reference anchor column. @returns Column. */ GetRefStartX(): number {
    return this.nRefStartX;
  }
  /** Original reference anchor row. @returns Row. */ GetRefStartY(): number {
    return this.nRefStartY;
  }
  /** Original reference anchor sheet. @returns Sheet. */ GetRefStartZ(): number {
    return this.nRefStartZ;
  }
  /** Original reference endpoint column. @returns Column. */ GetRefEndX(): number {
    return this.nRefEndX;
  }
  /** Original reference endpoint row. @returns Row. */ GetRefEndY(): number {
    return this.nRefEndY;
  }
  /** Original reference endpoint sheet. @returns Sheet. */ GetRefEndZ(): number {
    return this.nRefEndZ;
  }
  /** Original reference anchor assignment keeps the editing cursor separate. @param col - Column. @param row - Row. @param tab - Sheet. @returns Nothing. */ SetRefStart(
    col: number,
    row: number,
    tab: number,
  ): void {
    this.nRefStartX = col;
    this.nRefStartY = row;
    this.nRefStartZ = tab;
  }
  /** Original reference endpoint assignment. @param col - Column. @param row - Row. @param tab - Sheet. @returns Nothing. */ SetRefEnd(
    col: number,
    row: number,
    tab: number,
  ): void {
    this.nRefEndX = col;
    this.nRefEndY = row;
    this.nRefEndZ = tab;
  }

  /** Original viewdata.hxx pixel conversion, preserving a nonzero twip extent. @param twips - Native extent. @param factor - Pixels per twip. @returns Pixels. */
  static ToPixel(twips: number, factor: number): number {
    const result = Math.trunc(twips * factor);
    return !result && twips ? 1 : result;
  }
  /** Original borrowed pView,absent in the standalone headless view-data constructor. */
  private pView: ScTabViewShell | undefined;
  /** Original native view-shell borrow. @returns Actual owner or absence for headless fixtures. */
  GetViewShell(): ScTabViewShell | undefined {
    return this.pView;
  }
  private readonly maOptions: ScViewOptions;
  private readonly maMarkData: ScMarkData;
  private readonly maTabData: (ScViewDataTable | undefined)[] = [new ScViewDataTable()];
  private mnTabNumber = 0;
  private nFormulaBarLines: number;
  private defaultZoom: SheetZoomSettings;
  private zoomRevision = 0;
  private bPagebreak: boolean;

  /** Reads the formula bar height for this view. @returns Number of visible lines. */
  GetFormulaBarLines(): number {
    return this.nFormulaBarLines;
  }
  /** Changes the native view height and updates saved view settings. @param lines - Requested number of lines. @returns Nothing. */
  SetFormulaBarLines(lines: number): void {
    this.nFormulaBarLines = SetDocumentFormulaBarLines(this.mrDoc, lines);
  }
  private pThisTab = this.maTabData[0] as ScViewDataTable;
  /** Uses the real document limits and native initial selected tab0. @param mrDoc - Borrowed canonical document. @param zoom - Configured default zoom. @returns View data. */
  constructor(
    private readonly mrDoc: ScDocument,
    zoom: SheetZoomSettings = defaultSheetZoom,
  ) {
    this.defaultZoom = zoom;
    this.bPagebreak = GetDocumentPageBreakPreview(mrDoc);
    this.pThisTab.zoom = getSheetZoom(mrDoc, 0) ?? zoom;
    this.nFormulaBarLines = GetDocumentFormulaBarLines(mrDoc);
    this.maOptions = new ScViewOptions(mrDoc.GetViewOptions());
    this.pThisTab.bShowGrid = mrDoc.GetSheetShowGrid(0);
    this.maMarkData = new ScMarkData(mrDoc.GetSheetLimits());
    this.maMarkData.SelectOneTable(0);
  }
  /** Loads saved sheet view properties after the actual document view is attached. @returns Nothing. */
  ReadCursorPositions(): void {
    const selected = new Set(this.maMarkData.GetSelectedTabs());
    for (let tab = 0; tab < this.mrDoc.GetTableCount(); ++tab) {
      const importedSelection = getSheetTabSelected(this.mrDoc, tab);
      if (importedSelection === true) selected.add(tab);
      else if (importedSelection === false) selected.delete(tab);
      const [column, row] = getSheetCursor(this.mrDoc, tab);
      const panes = getSheetPaneLayout(this.mrDoc, tab);
      const zoom = getSheetZoom(this.mrDoc, tab);
      if (column || row || panes || zoom || importedSelection === true) this.CreateTabData(tab);
      const data = this.FetchTableData(tab);
      if (data) {
        [data.nCurX, data.nCurY] = [column, row];
        if (zoom) data.zoom = zoom;
        data.eWhichActive = panes?.activePane ?? ScSplitPos.SC_SPLIT_BOTTOMLEFT;
      }
    }
    this.maMarkData.SetSelectedTabs(selected);
  }
  /** Reads whether the worksheet is in the native Page Break Preview. @returns Current mode. */
  IsPagebreakMode(): boolean {
    return this.bPagebreak;
  }

  /** Switches the primary view and activates its corresponding native zoom fraction. @param enabled - Preview mode to apply. @returns Nothing. */
  SetPagebreakMode(enabled: boolean): void {
    if (enabled === this.bPagebreak) return;
    this.bPagebreak = enabled;
    SetDocumentPageBreakPreview(this.mrDoc, enabled);
    this.zoomRevision++;
  }

  /** Reads the active worksheet's zoom in its selected view mode. @returns Percentage. */
  GetZoomPercent(): number {
    const { value, pageValue } = this.pThisTab.zoom;
    return this.bPagebreak ? pageValue : value;
  }

  /** Reads the current native view mode. @returns Zoom type. */
  GetZoomType(): SvxZoomType {
    return this.pThisTab.zoom.type;
  }

  /** Reads the browser device factor for the original grid values. @returns CSS pixels per twip. */
  GetZoomedPixelsPerTwip(): number {
    return (1 / 15) * (this.GetZoomPercent() / 100);
  }

  /** Identifies application of native zoom, including reapplying the current factor after a fitted origin changes. @returns Zoom revision. */
  GetZoomRevision(): number {
    return this.zoomRevision;
  }

  /** Applies the native view zoom factor. @param value - New percentage. @param synchronize - Target every sheet or the selected sheets. @returns Nothing. */
  SetZoom(value: number, synchronize: boolean): void {
    this.UpdateZoom(this.bPagebreak ? { pageValue: value } : { value }, synchronize);
    this.zoomRevision++;
  }

  /** Applies the native view zoom type independently of the fraction. @param type - New mode. @param synchronize - Target every sheet or the selected sheets. @returns Nothing. */
  SetZoomType(type: SvxZoomType, synchronize: boolean): void {
    this.UpdateZoom({ type }, synchronize);
  }

  /** Updates the native zoom properties for existing view entries. @param zoom - Fields to update. @param synchronize - Target every sheet or the selected sheets. @returns Nothing. */
  private UpdateZoom(zoom: Partial<SheetZoomSettings>, synchronize: boolean): void {
    const all = synchronize || this.maMarkData.GetSelectCount() === 0;
    if (all) this.defaultZoom = { ...this.defaultZoom, ...zoom };
    const tabs = all ? this.maTabData.keys() : this.maMarkData;
    for (const tab of tabs) {
      if (!all) this.CreateTabData(tab);
      const sheet = this.maTabData[tab];
      if (!sheet) continue;
      sheet.zoom = { ...sheet.zoom, ...zoom };
      setSheetZoom(this.mrDoc, tab, sheet.zoom);
    }
  }

  private paneLayoutRevision = 0;

  /** Returns the layout change counter used when rebuilding physical grid windows. @returns Revision. */
  GetPaneLayoutRevision(): number {
    return this.paneLayoutRevision;
  }

  /** Applies new split modes, boundaries, origins and the active grid as one native view change. @param layout - Updated per-sheet view layout. @returns Nothing. */
  SetPaneLayout(layout: SheetPaneLayout): void {
    setSheetPaneLayout(this.mrDoc, this.GetTabNumber(), layout);
    this.pThisTab.eWhichActive = this.GetPaneLayout()?.activePane ?? SheetPane.BOTTOMLEFT;
    this.paneLayoutRevision++;
  }

  /** Borrows the geometry of the current native sheet view. @returns Pane geometry or the default view. */
  GetPaneLayout(): SheetPaneLayout | undefined {
    return getSheetPaneLayout(this.mrDoc, this.GetTabNumber());
  }
  /** Reads a native column origin. @param part - Horizontal pane part. @param tab - Actual tab, or active tab by default. @returns First visible column. */
  GetPosX(part: ScHSplitPos, tab = -1): number {
    if (tab !== -1 && !this.mrDoc.FetchTable(tab)) return -1;
    const layout = getSheetPaneLayout(this.mrDoc, tab === -1 ? this.GetTabNumber() : tab);
    return (part === ScHSplitPos.SC_SPLIT_LEFT ? layout?.first[0] : layout?.second[0]) ?? 0;
  }
  /** Reads a native row origin. @param part - Vertical pane part. @param tab - Actual tab, or active tab by default. @returns First visible row. */
  GetPosY(part: ScVSplitPos, tab = -1): number {
    if (tab !== -1 && !this.mrDoc.FetchTable(tab)) return -1;
    const layout = getSheetPaneLayout(this.mrDoc, tab === -1 ? this.GetTabNumber() : tab);
    if (part === ScVSplitPos.SC_SPLIT_TOP)
      return layout && layout.verticalMode !== SheetSplitMode.NONE ? layout.first[1] : 0;
    return layout?.second[1] ?? 0;
  }
  /** Publishes the two measured origins of the unsplit left/bottom grid window together. @param column - First visible column. @param row - First visible row. @returns Nothing. */
  SetUnsplitOrigin(column: number, row: number): void {
    const layout = this.GetPaneLayout();
    if (layout) {
      if (
        layout.horizontalMode !== SheetSplitMode.NONE ||
        layout.verticalMode !== SheetSplitMode.NONE
      )
        return;
      if (column === layout.first[0] && row === layout.first[1]) return;
    } else if (column === 0 && row === 0) return;
    setSheetPaneLayout(this.mrDoc, this.GetTabNumber(), {
      horizontalMode: SheetSplitMode.NONE,
      verticalMode: SheetSplitMode.NONE,
      horizontalPosition: 0,
      verticalPosition: 0,
      activePane: SheetPane.BOTTOMLEFT,
      first: [column, row],
      second: [layout?.second[0] ?? 0, row],
    });
  }
  /** Publishes the measured sheet positions of the left, top, right and bottom pane axes. @param left - Left column. @param top - Top row. @param right - Right column. @param bottom - Bottom row. @returns Nothing. */
  SetPaneOrigins(
    left: number | undefined,
    top: number | undefined,
    right: number | undefined,
    bottom: number | undefined,
  ): void {
    const layout = this.GetPaneLayout();
    if (!layout) return;
    const first: SheetPaneLayout["first"] = [
      left ?? layout.first[0],
      (layout.verticalMode === SheetSplitMode.NONE ? bottom : top) ?? layout.first[1],
    ];
    const second: SheetPaneLayout["second"] = [
      right ?? layout.second[0],
      bottom ?? layout.second[1],
    ];
    if (
      first[0] !== layout.first[0] ||
      first[1] !== layout.first[1] ||
      second[0] !== layout.second[0] ||
      second[1] !== layout.second[1]
    )
      setSheetPaneLayout(this.mrDoc, this.GetTabNumber(), { ...layout, first, second });
  }
  /** Writes live marks to the same tab view records used by the native export filter. @param options - Filter snapshot. @returns Nothing. */
  WriteExtOptions(options: ScExtDocOptions): void {
    for (let tab = 0; tab < this.mrDoc.GetTableCount(); ++tab) {
      const selected = this.maMarkData.GetTableSelect(tab);
      if (!selected && !this.FetchTableData(tab)) continue;
      const settings = options.GetOrCreateTabSettings(tab);
      settings.mbSelected = selected;
      this.maMarkData.FillRangeListWithMarks(settings.maSelection, true);
    }
  }
  /** Original view-owned borrowed option copy. @returns Actual options. */
  GetOptions(): ScViewOptions {
    return this.maOptions;
  }
  /** Original SetOptions assignment;native scrollbar/graphics window notifications remain unported. @param options - New value. @returns Nothing. */
  SetOptions(options: ScViewOptions): void {
    this.maOptions.copy_assign(options);
  }
  /** Original local header option query. @returns Visible. */
  IsHeaderMode(): boolean {
    return this.maOptions.GetOption(ViewOption.HEADER);
  }
  /** Original local header assignment;does not update document options. @param visible - New state. @returns Nothing. */
  SetHeaderMode(visible: boolean): void {
    this.maOptions.SetOption(ViewOption.HEADER, visible);
  }
  /** Reads the original value-highlighting flag for this view. @returns Whether syntax colors are visible. */
  IsSyntaxMode(): boolean {
    return this.maOptions.GetOption(ViewOption.SYNTAX);
  }
  /** Sets the original per-view syntax flag. @param enabled - Whether to paint syntax colors. @returns Nothing. */
  SetSyntaxMode(enabled: boolean): void {
    this.maOptions.SetOption(ViewOption.SYNTAX, enabled);
  }
  /** Original current-sheet grid query. @returns Visible. */
  GetShowGrid(): boolean {
    return this.pThisTab.bShowGrid;
  }
  /** Original current-sheet grid assignment. Other selected sheets retain independent state. @param visible - New state. @returns Nothing. */
  SetShowGrid(visible: boolean): void {
    for (const tab of this.maMarkData) this.CreateTabData(tab);
    this.pThisTab.bShowGrid = visible;
    this.mrDoc.SetSheetShowGrid(this.mnTabNumber, visible);
  }
  /** Borrows the document rather than projecting another cell model. @returns Actual document. */
  GetDocument(): ScDocument {
    return this.mrDoc;
  }
  /** Borrows the original shared selection owner. @returns Mutable mark data. */
  GetMarkData(): ScMarkData {
    return this.maMarkData;
  }
  /** Reads the active table identity. @returns Zero-based sheet number. */
  GetTabNumber(): number {
    return this.mnTabNumber;
  }
  /** Selects a valid native tab-data slot, creating its cursor data lazily. Selection marks are changed by the calling view, not by this method. Unsupported sheet-view/geometry services are not emulated. @param nNewTab - Native tab index; invalid domain is ignored as in source. @returns Nothing. */
  SetTabNo(nNewTab: number): void {
    if (!ValidTab(nNewTab)) return;
    if (this.mnTabNumber !== nNewTab) this.SetTabStartCol(SC_TABSTART_NONE);
    this.mnTabNumber = nNewTab;
    this.CreateTabData(nNewTab);
    this.pThisTab = this.maTabData[nNewTab] as ScViewDataTable;
    if (this.pView) setSheetZoom(this.mrDoc, nNewTab, this.pThisTab.zoom);
  }
  /** Keeps per-tab cursor and selection slots aligned with a scenario tab insertion or deletion. @param index - Changed tab. @param inserted - Whether the sheet was inserted. @returns Nothing. */
  UpdateScenarioTab(index: number, inserted: boolean): void {
    const tab = this.mnTabNumber;
    if (inserted) {
      this.maTabData.splice(index, 0, undefined);
      this.maMarkData.InsertTab(index);
      if (tab >= index) this.SetTabNo(tab + 1);
    } else {
      this.maTabData.splice(index, 1);
      this.maMarkData.DeleteTab(index);
      if (tab >= index) this.SetTabNo(tab - 1);
    }
  }
  /** Copies per-sheet view data and shifts existing tab positions with the inserted worksheet. @param source - Source index before insertion. @param target - Destination index. @returns Nothing. */
  CopyTab(source: number, target: number): void {
    const tab = this.maTabData[source];
    this.UpdateScenarioTab(target, true);
    if (tab) {
      this.maTabData[target] = Object.assign(new ScViewDataTable(), tab);
      setSheetZoom(this.mrDoc, target, tab.zoom);
    }
  }

  /** Relocates the original per-tab view entry during sheet history replay. @param source - Previous view index. @param target - Destination view index. @returns Nothing. */
  MoveTab(source: number, target: number): void {
    const [tab] = this.maTabData.splice(source, 1);
    if (target < this.maTabData.length) this.maTabData.splice(target, 0, tab);
    else this.maTabData[target] = tab;
    this.SetTabNo(this.mnTabNumber);
    this.maMarkData.DeleteTab(source);
    this.maMarkData.InsertTab(target);
  }

  /** Allocates only the requested cursor slot, preserving unvisited holes and prior cursor values. @param nNewTab - Valid tab index, caller precondition. @returns Nothing. */
  private CreateTabData(nNewTab: number): void {
    if (this.maTabData.length <= nNewTab) this.maTabData.length = nNewTab + 1;
    if (!this.maTabData[nNewTab]) {
      const table = new ScViewDataTable();
      table.bShowGrid = this.mrDoc.GetSheetShowGrid(nNewTab);
      table.zoom = getSheetZoom(this.mrDoc, nNewTab) ?? this.defaultZoom;
      this.maTabData[nNewTab] = table;
    }
  }
  /** Fetches native cursor data without allocating a slot. @param nTabIndex - Requested tab. @returns Data or null for invalid/uncreated slots. */
  private FetchTableData(nTabIndex: number): ScViewDataTable | null {
    if (!ValidTab(nTabIndex) || nTabIndex >= this.maTabData.length) return null;
    return this.maTabData[nTabIndex] ?? null;
  }
  /** Reads the active pane of the current sheet view. @returns Pane identity. */
  GetActivePart(): ScSplitPos {
    return this.pThisTab.eWhichActive;
  }
  /** Activates an available grid window and mirrors the pane identity for file export. @param part - Selected pane. @returns Nothing. */
  SetActivePart(part: ScSplitPos): void {
    const layout = this.GetPaneLayout();
    if (!layout) return;
    const activePane = sanitizeSheetPane(
      part,
      layout.horizontalMode !== SheetSplitMode.NONE,
      layout.verticalMode !== SheetSplitMode.NONE,
    );
    this.pThisTab.eWhichActive = activePane;
    if (activePane !== layout.activePane)
      setSheetPaneLayout(this.mrDoc, this.GetTabNumber(), { ...layout, activePane });
  }
  private nTabStartCol = SC_TABSTART_NONE;

  /** Reads the origin of the current Tab sequence. @returns Original column or no-sequence sentinel. */
  GetTabStartCol(): number {
    return this.nTabStartCol;
  }

  /** Stores the origin of the current Tab sequence. @param column - Native column or no-sequence sentinel. @returns Nothing. */
  SetTabStartCol(column: number): void {
    this.nTabStartCol = column;
  }

  /** Reads the active sheet cursor column. @returns Zero-based column. */
  GetCurX(): number {
    return this.pThisTab.nCurX;
  }
  /** Reads the active sheet cursor row. @returns Zero-based row. */
  GetCurY(): number {
    return this.pThisTab.nCurY;
  }
  /** Assigns the native cursor field directly; caller enforces the document coordinate precondition. @param nNewCurX - Column. @returns Nothing. */
  SetCurX(nNewCurX: number): void {
    this.SetTabStartCol(SC_TABSTART_NONE);
    this.pThisTab.nCurX = nNewCurX;
    this.PublishCursor(this.mnTabNumber, this.pThisTab);
  }
  /** Assigns the native cursor field directly; caller enforces the document coordinate precondition. @param nNewCurY - Row. @returns Nothing. */
  SetCurY(nNewCurY: number): void {
    this.pThisTab.nCurY = nNewCurY;
    this.PublishCursor(this.mnTabNumber, this.pThisTab);
  }
  /** Reads a created sheet cursor or the source absent-slot sentinel. @param nTabIndex - Tab. @returns Column or -1. */
  GetCurXForTab(nTabIndex: number): number {
    return this.FetchTableData(nTabIndex)?.nCurX ?? -1;
  }
  /** Reads a created sheet cursor or the source absent-slot sentinel. @param nTabIndex - Tab. @returns Row or -1. */
  GetCurYForTab(nTabIndex: number): number {
    return this.FetchTableData(nTabIndex)?.nCurY ?? -1;
  }
  /** Updates a created sheet only, without allocating missing data. @param nNewCurX - Column. @param nTabIndex - Tab. @returns Nothing. */
  SetCurXForTab(nNewCurX: number, nTabIndex: number): void {
    const data = this.FetchTableData(nTabIndex);
    if (!data) return;
    data.nCurX = nNewCurX;
    this.PublishCursor(nTabIndex, data);
  }
  /** Updates a created sheet only, without allocating missing data. @param nNewCurY - Row. @param nTabIndex - Tab. @returns Nothing. */
  SetCurYForTab(nNewCurY: number, nTabIndex: number): void {
    const data = this.FetchTableData(nTabIndex);
    if (!data) return;
    data.nCurY = nNewCurY;
    this.PublishCursor(nTabIndex, data);
  }
  /** Mirrors the attached view's cursor into the detached storage properties. @param tab - Actual sheet. @param data - View-owned cursor. @returns Nothing. */
  private PublishCursor(tab: number, data: ScViewDataTable): void {
    if (this.pView) setSheetCursor(this.mrDoc, tab, data.nCurX, data.nCurY);
  }
  /** Uses the saved old column only while valid. @returns Saved or current column. */
  GetOldCurX(): number {
    return this.pThisTab.mbOldCursorValid ? this.pThisTab.nOldCurX : this.pThisTab.nCurX;
  }
  /** Uses the saved old row only while valid. @returns Saved or current row. */
  GetOldCurY(): number {
    return this.pThisTab.mbOldCursorValid ? this.pThisTab.nOldCurY : this.pThisTab.nCurY;
  }
  /** Saves both source fields and enables old-cursor fallback. @param nNewX - Column. @param nNewY - Row. @returns Nothing. */
  SetOldCursor(nNewX: number, nNewY: number): void {
    this.pThisTab.nOldCurX = nNewX;
    this.pThisTab.nOldCurY = nNewY;
    this.pThisTab.mbOldCursorValid = true;
  }
  /** Invalidates the saved old cursor without changing current coordinates. @returns Nothing. */
  ResetOldCursor(): void {
    this.pThisTab.mbOldCursorValid = false;
  }
}
