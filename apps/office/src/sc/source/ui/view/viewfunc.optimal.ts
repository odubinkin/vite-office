/** @fileoverview Optimal worksheet geometry over the native cell formatter, marks and size device. */
import type { SvxHorJustifyItem } from "../../../../editeng/source/items/justifyitem";
import { SvxCellHorJustify } from "../../../../editeng/inc/svxenum";
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import type { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import type { ScRotateValueItem } from "../../../inc/attrib";
import type { SvxMarginItem } from "../../../../svx/source/items/algitem";
import { Font } from "../../../../vcl/source/font/font";
import type { ScDocument } from "../../../inc/document";
import { ScAddress, ScRange } from "../../../inc/address";
import {
  CellType,
  ScSizeMode,
  MAX_COL_WIDTH,
  MAX_ROW_HEIGHT,
  STD_COL_WIDTH,
  STD_EXTRA_WIDTH,
} from "../../../inc/global";
import { getCellTextLayout } from "./output2";
import { ScStringUtil } from "../../../inc/stringutil";
import { ScMarkData } from "../../../inc/markdata";
import { RowHeightContext } from "../../../inc/rowheightcontext";
import {
  ATTR_HOR_JUSTIFY,
  ATTR_FONT_HEIGHT,
  ATTR_STACKED,
  ATTR_ROTATE_VALUE,
  ATTR_CJK_FONT_HEIGHT,
  ATTR_CTL_FONT_HEIGHT,
  ATTR_INDENT,
  ATTR_LINEBREAK,
  ATTR_MARGIN,
  ATTR_MERGE,
  ATTR_MERGE_FLAG,
} from "../../../inc/scitems";
import type { ScIndentItem } from "../../core/data/attrib.values";
import type { ScLineBreakCell, ScMergeAttr, ScMergeFlagAttr } from "../../core/data/attrib";
import { lcl_GetAttribHeight, supportsStandardRowHeight } from "../../core/data/column2";
import { ScHorizontalCellIterator } from "../../core/data/dociter";
import { ScCellFormat } from "../../core/tool/cellform";
import type { XlsxReferenceDevice } from "../../filter/oox/unitconverter";
import type { ScDocShell } from "../docshell/docsh";
import { ViewOption } from "../../core/tool/viewopti";
import { ColRowSpan } from "../../../inc/columnspanset";
import type { ScViewFunc } from "./viewfunc";

/** Measures the live edit buffer without accepting it. @param shell - Workbook. @param address - Edited cell. @param input - Live text. @returns Padded width in twips. */
function editWidth(shell: ScDocShell, address: ScAddress, input: string): number {
  const doc = shell.GetDocument(),
    device = shell.GetSizeDevice(),
    pattern = doc.GetPattern(address);
  if (!device || !pattern) return STD_COL_WIDTH;
  const font = new Font();
  pattern.fillFontOnly(
    font,
    null,
    null,
    doc.GetCondResult(address) ?? null,
    null,
    doc.GetScriptType(address),
  );
  const margin = pattern.GetItem(ATTR_MARGIN) as SvxMarginItem;
  const indent =
    (pattern.GetItem(ATTR_HOR_JUSTIFY) as SvxHorJustifyItem).GetValue() === SvxCellHorJustify.Left
      ? (pattern.GetItem(ATTR_INDENT) as ScIndentItem).GetValue()
      : 0;
  let width = 0;
  for (const line of input.split("\n"))
    width = Math.max(width, device.measureTextWidth(font, line));
  return (
    Math.round(width) + margin.GetLeftMargin() + margin.GetRightMargin() + indent + STD_EXTRA_WIDTH
  );
}

/** ScViewFunc::ModifyCellSize targets the cursor even inside a larger mark. @param view - Active view. @param shell - Workbook. @param width - Column axis. @param grow - Right or down. @param optimal - Shift modifier. @param input - Live editor text when editing. @returns Whether sizing was allowed. */
export function ModifyCellSize(
  view: ScViewFunc,
  shell: ScDocShell,
  width: boolean,
  grow: boolean,
  optimal: boolean,
  input?: string,
): boolean {
  const data = view.GetViewData(),
    doc = shell.GetDocument(),
    col = data.GetCurX(),
    row = data.GetCurY(),
    tab = data.CurrentTabForData();
  const onlyMatrix: [boolean] = [false];
  const allowed = width
    ? doc.IsBlockEditable(tab, col, 0, col, doc.MaxRow(), onlyMatrix)
    : doc.IsBlockEditable(tab, 0, row, doc.MaxCol(), row, onlyMatrix);
  if (!allowed && !onlyMatrix[0]) return false;
  const index = width ? col : row,
    span = [new ColRowSpan(index, index)];
  const step = width ? Math.trunc(STD_COL_WIDTH / 5) : doc.GetSheetOptimalMinRowHeight(tab);
  const size = width ? doc.GetColWidth(col, tab) : doc.GetRowHeight(row, tab);
  const limit = width ? MAX_COL_WIDTH : MAX_ROW_HEIGHT;
  let twips = Math.max(step, Math.min(limit, size + (grow ? step : -step)));
  const address = new ScAddress(col, row, tab);
  if (optimal && width) {
    if (input !== undefined) twips = editWidth(shell, address, input);
    else {
      const marks = new ScMarkData(doc.GetSheetLimits());
      marks.SetMultiMarkArea(new ScRange(address));
      twips =
        GetOptimalColWidth(
          shell,
          marks,
          col,
          tab,
          data.GetOptions().GetOption(ViewOption.FORMULAS),
          false,
        ) + STD_EXTRA_WIDTH;
    }
  }
  const autoHeight = optimal && !width;
  view.SetWidthOrHeight(
    width,
    span,
    autoHeight ? ScSizeMode.SC_SIZE_OPTIMAL : ScSizeMode.SC_SIZE_DIRECT,
    autoHeight ? 0 : Math.min(limit, twips),
  );
  if (width && input === undefined) {
    const pattern = doc.GetPattern(address);
    if (
      pattern &&
      ((pattern.GetItem(ATTR_LINEBREAK) as ScLineBreakCell).GetValue() ||
        (pattern.GetItem(ATTR_HOR_JUSTIFY) as SvxHorJustifyItem).GetValue() ===
          SvxCellHorJustify.Block)
    )
      shell.GetDocFunc().AdjustRowHeight(new ScRange(address), true, true);
  }
  return true;
}

/** Gets the width of the marked cells in one column using the current font device. @param shell - Workbook owner. @param marks - Native marks. @param col - Column. @param tab - Sheet. @param showFormulas - Measure formula expressions when visible. @param columnPadding - Add the two pixels used only by full column fitting. @returns Width before the additional padding, in twips. */
export function GetOptimalColWidth(
  shell: ScDocShell,
  marks: ScMarkData,
  col: number,
  tab: number,
  showFormulas: boolean,
  columnPadding = true,
): number {
  const fallback = STD_COL_WIDTH - STD_EXTRA_WIDTH;
  const device = shell.GetSizeDevice();
  const doc = shell.GetDocument();
  const table = doc.FetchTable(tab);
  if (!device || !table || col >= table.GetAllocatedColumnsCount()) return fallback;

  const area = marks.IsMultiMarked() ? marks.GetMultiMarkArea() : null;
  const first = area?.aStart.Row() ?? 0;
  const last = area?.aEnd.Row() ?? doc.MaxRow();
  const cells = new ScHorizontalCellIterator(doc, tab, col, first, col, last);
  const column: [number] = [col];
  const row: [number] = [first];
  const font = new Font();
  const address = new ScAddress(col, first, tab);
  let largest = 0;
  let cell;
  while ((cell = cells.GetNext(column, row))) {
    if (area && !marks.IsCellMarked(col, row[0])) continue;
    address.SetRow(row[0]);
    const pattern = doc.GetPattern(address);
    if (!pattern) continue;
    if (
      (pattern.GetItem(ATTR_MERGE_FLAG) as ScMergeFlagAttr).IsHorOverlapped() ||
      (pattern.GetItem(ATTR_MERGE) as ScMergeAttr).GetColMerge() > 1
    )
      continue;
    const condition = doc.GetCondResult(address);
    const alignment = (
      (condition?.GetItemIfSet(ATTR_HOR_JUSTIFY) ??
        pattern.GetItem(ATTR_HOR_JUSTIFY)) as SvxHorJustifyItem
    ).GetValue();
    if (
      alignment === SvxCellHorJustify.Block ||
      (
        (condition?.GetItemIfSet(ATTR_LINEBREAK) ??
          pattern.GetItem(ATTR_LINEBREAK)) as ScLineBreakCell
      ).GetValue()
    )
      continue;
    pattern.fillFontOnly(font, null, null, condition ?? null, null, doc.GetScriptType(address));
    const output =
      showFormulas && cell.getFormula()
        ? ScCellFormat.GetString(cell, 0, [null], null, doc, true, true)
        : ScCellFormat.GetOutputString(doc, address, cell);
    try {
      const margin = pattern.GetItem(ATTR_MARGIN) as SvxMarginItem;
      const indent =
        alignment === SvxCellHorJustify.Left
          ? (pattern.GetItem(ATTR_INDENT) as ScIndentItem).GetValue()
          : 0;
      for (const line of text(output).split("\n")) {
        if (!line) continue;
        const width =
          device.measureTextWidth(font, line) +
          margin.GetLeftMargin() +
          margin.GetRightMargin() +
          indent;
        if (Number.isFinite(width)) largest = Math.max(largest, width);
      }
    } finally {
      output.dispose();
    }
  }
  return largest > 0
    ? Math.floor(Math.min(32767, largest + (columnPadding ? 2 * device.screenPixelTwips : 0)))
    : fallback;
}

/** Measures each line with the same Canvas-backed font device used for column widths. @param value - One paragraph. @param width - Available twips. @param font - Display font. @param device - Platform output device. @returns Wrapped line count. */
function CountWrappedLines(
  value: string,
  width: number,
  font: Font,
  device: XlsxReferenceDevice,
): number {
  let count = 1;
  let pending = "";
  const words = new Intl.Segmenter(undefined, { granularity: "word" });
  const graphemes = new Intl.Segmenter(undefined, { granularity: "grapheme" });
  for (const { segment } of words.segment(value)) {
    if (pending && device.measureTextWidth(font, pending + segment) > width) {
      count++;
      pending = "";
      if (!segment.trim()) continue;
    }
    if (device.measureTextWidth(font, segment) <= width) pending += segment;
    else
      for (const { segment: cluster } of graphemes.segment(segment)) {
        if (pending && device.measureTextWidth(font, pending + cluster) > width) {
          count++;
          pending = "";
        }
        pending += cluster;
      }
  }
  return count;
}

/** Shares cell measurement between automatic input adjustments and explicit optimal sizing. @param shell - Workbook owner. @param tab - Sheet. @returns A fresh context that respects manually sized rows by default. */
export function createRowHeightContext(shell: ScDocShell, tab: number): RowHeightContext {
  const doc = shell.GetDocument();
  const device = shell.GetSizeDevice();
  const pixelsPerTwip = 1 / (device?.screenPixelTwips ?? 15);
  const font = new Font();
  return new RowHeightContext(
    doc.MaxRow(),
    pixelsPerTwip,
    pixelsPerTwip,
    1,
    1,
    device ?? null,
    /** Uses source display text and the workbook font device for lines requiring layout. @param address - Cell address. @param cell - Borrowed contents. @param pattern - Cell formatting. @returns Required row height. */
    (address, cell, pattern) => {
      if (
        (pattern.GetItem(ATTR_MERGE_FLAG) as ScMergeFlagAttr).IsOverlapped() ||
        (pattern.GetItem(ATTR_MERGE) as ScMergeAttr).GetRowMerge() > 1
      )
        return 0;
      // The attribute pass covers plain single-line values. Imported strings
      // and formula results can contain hard breaks without an EditTextObject.
      const condition = doc.GetCondResult(address);
      if (
        !condition &&
        cell.getType() !== CellType.CELLTYPE_EDIT &&
        supportsStandardRowHeight(pattern)
      ) {
        const value = cell.getSharedString();
        if (
          !(value && ScStringUtil.isMultiline(value.getString())) &&
          !cell.getFormula()?.IsMultilineResult()
        )
          return 0;
      }
      const margin = pattern.GetItem(ATTR_MARGIN, condition) as SvxMarginItem;
      const layout = getCellTextLayout(doc, address, pattern, condition);
      const wraps = layout.lineBreak && !layout.asianVertical;
      const stacked = (pattern.GetItem(ATTR_STACKED, condition) as SfxBoolItem).GetValue();
      const angle =
        ((pattern.GetItem(ATTR_ROTATE_VALUE, condition) as ScRotateValueItem).GetValue() *
          Math.PI) /
        18000;
      const script = doc.GetScriptType(address);
      pattern.fillFontOnly(font, null, null, condition ?? null, null, script);
      const baseline = Math.max(
        lcl_GetAttribHeight(pattern, ATTR_FONT_HEIGHT, 0),
        lcl_GetAttribHeight(pattern, ATTR_CJK_FONT_HEIGHT, 0),
        lcl_GetAttribHeight(pattern, ATTR_CTL_FONT_HEIGHT, 0),
      );
      const output = ScCellFormat.GetOutputString(doc, address, cell);
      try {
        const value = text(output);
        if (!value) return 0;
        const lines = value.split(/\r\n|[\r\n]/u);
        const horizontalMargin = margin.GetLeftMargin() + margin.GetRightMargin();
        const merge = pattern.GetItem(ATTR_MERGE) as ScMergeAttr;
        let available = -horizontalMargin;
        for (let col = address.Col(); col < address.Col() + Math.max(1, merge.GetColMerge()); col++)
          available += doc.GetColWidth(col, tab);
        const width = Math.max(1, available);
        const verticalMargin = margin.GetTopMargin() + margin.GetBottomMargin();
        const edit = cell.getEditText();
        if (edit && !stacked && !angle) {
          const height = device?.measureEditHeight?.(
            doc,
            pattern,
            edit,
            value,
            wraps ? width : undefined,
          );
          if (height !== undefined) return Math.min(MAX_ROW_HEIGHT, height + verticalMargin);
        }
        let longest = 0;
        let count = 0;
        for (const line of lines) {
          const advance = device?.measureTextWidth(font, line) ?? 0;
          longest = Math.max(longest, advance);
          count += stacked
            ? Math.max(1, Array.from(line).length)
            : wraps && device
              ? CountWrappedLines(line, width, font, device)
              : 1;
        }
        const lineHeight = device?.measureLineHeight?.(font) ?? baseline - verticalMargin;
        const natural = lineHeight * count;
        return Math.min(
          MAX_ROW_HEIGHT,
          Math.ceil(
            natural * Math.abs(Math.cos(angle)) +
              longest * Math.abs(Math.sin(angle)) +
              verticalMargin,
          ),
        );
      } finally {
        output.dispose();
      }
    },
  );
}

/** Recomputes row geometry and follows the original filtered-row show rule. @param shell - Workbook owner. @param tab - Sheet. @param first - First row. @param last - Last row. @param extra - Extra twips. @returns Nothing. */
export function SetOptimalRowHeight(
  shell: ScDocShell,
  tab: number,
  first: number,
  last: number,
  extra: number,
): void {
  const doc = shell.GetDocument();
  const context = createRowHeightContext(shell, tab);
  context.setForceAutoSize(true);
  context.setExtraHeight(extra);
  doc.FetchTable(tab)?.SetOptimalHeight(context, first, last, true);
  const end: [number] = [first];
  if (doc.RowFiltered(first, tab, undefined, end) || end[0] < last)
    ShowFilteredRows(doc, tab, first, last, true);
}

/** Original ShowFilteredRows skips actual filter runs when manually resizing or hiding. @param doc - Actual document. @param tab - Sheet. @param first - First row. @param last - Last row. @param show - Visibility. @returns Nothing. */
export function ShowFilteredRows(
  doc: ScDocument,
  tab: number,
  first: number,
  last: number,
  show: boolean,
): void {
  const end: [number] = [first];
  do {
    if (!doc.RowFiltered(first, tab, undefined, end))
      doc.ShowRows(first, Math.min(end[0], last), tab, show);
    first = end[0] + 1;
  } while (first <= last);
}
