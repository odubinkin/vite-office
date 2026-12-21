/** @fileoverview Native SwTable selection, PrepareMerge and NewMerge for the native new-table model. */
import { SwFormatFrameSize, SwFrameSize } from "../../../inc/fmtfsize";
import { SwNodeRange } from "../../../inc/ndindex";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SvxBoxItemLine } from "../../../../editeng/source/items/frmitems";
import { SwPaM, SwPosition } from "../crsr/pam";
import { DelBookmarks } from "../doc/docbm";
import { SaveLeftRightBorder, SaveUpperLowerBorder } from "../doc/tblrwcl";
import { SwTableNode } from "../docnode/node";
import type { SwTextNode } from "../txtnode/ndtxt";
import type { SwTableBox, SwTableLine } from "./swtable-boxline";
import type { SwUndoTableMerge } from "../undo/untbl";
import type { SwDoc } from "../doc/doc";
import type { SwTable } from "./swtable";

/** One original row of the physical selection. */
interface SwBoxSelectionRow {
  readonly line: SwTableLine;
  readonly boxes: readonly SwTableBox[];
}

/** A native rectangular selection in node order. */
export interface SwBoxSelection {
  readonly rows: readonly SwBoxSelectionRow[];
  readonly mergeWidth: number;
  readonly widthChanges: readonly (readonly [SwTableBox, number])[];
}

/** Reads the native cumulative left border of an actual box. @param box - Connected box. @returns Left border in table coordinates. */
function Box2LeftBorder(box: SwTableBox): number {
  let left = 0;
  for (const candidate of box.GetUpper()?.GetTabBoxes() ?? []) {
    if (candidate === box) break;
    left += candidate.GetFrameFormat().GetFrameSize().GetWidth();
  }
  return left;
}

/** Original continuation lookup retains the position tolerance and first crossing fallback. @param left - Logical position. @param line - Existing row. @returns Matching nonzero box. */
function LeftBorder2Box(left: number, line: SwTableLine | undefined): SwTableBox | undefined {
  let current = 0;
  for (const box of line?.GetTabBoxes() ?? []) {
    const width = box.GetFrameFormat().GetFrameSize().GetWidth();
    if (width && (Math.abs(current - left) <= Math.trunc(left / 1000) || current >= left))
      return box;
    current += width;
  }
  return undefined;
}

/** Resolves a native covered box's original master. @param lines - Original table lines. @param box - Actual continuation. @param row - Its row. @returns The found box and row. */
function FindStartOfRowSpan(
  lines: readonly SwTableLine[],
  box: SwTableBox,
  row: number,
): { box: SwTableBox; row: number } {
  const left = Box2LeftBorder(box);
  while (row > 0 && box.getRowSpan() < 1) {
    const previous = LeftBorder2Box(left, lines[--row]);
    if (!previous) break;
    box = previous;
  }
  return { box, row };
}

/** Tracks a spanning outside neighbor during logical border correction. */
interface SelectionBoundary {
  span: number;
  left: number;
}

/** Collects a rectangle using source endpoint borders and extends through enclosed row spans. @param table - Actual owner. @param start - First endpoint. @param end - Last endpoint. @returns Actual connected selection or null. */
export function CollectBoxSelection(
  table: SwTable,
  start: SwTableBox,
  end: SwTableBox,
): SwBoxSelection | null {
  const startLine = start.GetUpper(),
    endLine = end.GetUpper(),
    lines = table.GetTabLines();
  if (!startLine || !endLine || start === end) return null;
  const top = lines.indexOf(startLine);
  let bottom = lines.indexOf(endLine);
  if (top < 0 || bottom < top) return null;
  const firstLeft = Box2LeftBorder(start),
    lastLeft = Box2LeftBorder(end),
    min = Math.min(firstLeft, lastLeft),
    max = Math.max(
      firstLeft + start.GetFrameFormat().GetFrameSize().GetWidth(),
      lastLeft + end.GetFrameFormat().GetFrameSize().GetWidth(),
    ),
    mid = Math.trunc((min + max) / 2);
  if (max <= min) return null;
  const rows: SwBoxSelectionRow[] = [];
  const widthChanges: [SwTableBox, number][] = [];
  const leftBoundary: SelectionBoundary = { span: 0, left: 0 };
  const rightBoundary: SelectionBoundary = { span: 0, left: 0 };
  let checkBottom = bottom;
  for (let row = top; row <= bottom && row < lines.length; ++row) {
    const line = lines[row] as SwTableLine,
      cells = line.GetTabBoxes(),
      boxes: SwTableBox[] = [];
    let right = 0;
    const adjust =
      /** Applies original paired boundary changes after validating neighboring spans. @param inner - Selected cell. @param outer - Outside cell. @param boundary - Original side state. @param outerLeft - Desired lookup border. @param delta - Width transferred to the outer box. @returns Whether the adjustment is valid. */ (
        inner: SwTableBox,
        outer: SwTableBox,
        boundary: SelectionBoundary,
        outerLeft: number,
        delta: number,
      ): boolean => {
        if (row === bottom) bottom += Math.max(0, Math.abs(inner.getRowSpan()) - 1);
        let span = outer.getRowSpan();
        let firstRow = row;
        if (span < 0) {
          const master = FindStartOfRowSpan(lines, outer, row);
          span = master.box.getRowSpan();
          firstRow = master.row;
          if (firstRow < top || !boundary.span || outerLeft !== boundary.left) return false;
        } else {
          if (boundary.span) return false;
          if (span !== 1) {
            boundary.left = outerLeft;
            boundary.span = span;
          }
        }
        if (span !== 1) checkBottom = Math.max(checkBottom, firstRow + span - 1);
        widthChanges.push([inner, -delta], [outer, delta]);
        return true;
      };
    for (const [index, box] of cells.entries()) {
      const left = right;
      right += box.GetFrameFormat().GetFrameSize().GetWidth();
      if (right <= min) {
        if (right === min && leftBoundary.span) return null;
        continue;
      }
      if (left < min) {
        const previous = cells[index - 1],
          next = cells[index + 1];
        if (right >= mid || right + left >= min + min) {
          if (!previous || !adjust(box, previous, leftBoundary, left, min - left)) return null;
          boxes.push(box);
          if (right > max) {
            if (!next || !adjust(box, next, rightBoundary, right, right - max)) return null;
          } else if (right === max && rightBoundary.span) return null;
        } else if (!next || !adjust(next, box, leftBoundary, right, min - right)) return null;
      } else if (right <= max) {
        boxes.push(box);
        const span = box.getRowSpan();
        if (row === top && span < 0) return null;
        bottom = Math.max(bottom, row + Math.abs(span) - 1);
        if (right === max && rightBoundary.span) return null;
      } else if (left < max) {
        if (left <= mid || right + left <= max) {
          const next = cells[index + 1];
          if (!next || !adjust(box, next, rightBoundary, right, right - max)) return null;
          boxes.push(box);
        } else {
          const previous = cells[index - 1];
          if (!previous || !adjust(previous, box, rightBoundary, left, left - max)) return null;
        }
      } else break;
    }
    if (!boxes.length) return null;
    for (const box of boxes) {
      if (!box.GetSttIdx()) return null;
      const section = box.GetStartNode(),
        nodes = section.GetNodes(),
        endIndex = section.EndOfSectionIndex();
      if (endIndex <= section.GetIndex() + 1) return null;
      for (let index = section.GetIndex() + 1; index < endIndex;) {
        const node = nodes.at(index);
        if (node.IsTextNode()) index++;
        else if (node instanceof SwTableNode && node.EndOfSectionIndex() < endIndex)
          index = node.EndOfSectionIndex() + 1;
        else return null;
      }
    }
    if (leftBoundary.span) --leftBoundary.span;
    if (rightBoundary.span) --rightBoundary.span;
    rows.push({ line, boxes });
  }
  return checkBottom > bottom ? null : { rows, widthChanges, mergeWidth: max - min };
}

/** Original IsEmptyBox test for a lone empty text node with no paragraph or character fly. @param paragraph - First direct paragraph of the selected box. @param count - Number of nodes in the cell. @returns Whether the box is empty. */
function IsEmptyBox(paragraph: SwTextNode, count: number): boolean {
  if (count !== 1 || paragraph.Len() !== 0) return false;
  for (const format of paragraph.GetDoc().GetSpzFrameFormats()) {
    const anchor = format.GetAnchor();
    if (
      anchor.GetAnchorNode() === paragraph &&
      (anchor.GetAnchorId() === RndStdIds.FLY_AT_PARA ||
        anchor.GetAnchorId() === RndStdIds.FLY_AT_CHAR)
    )
      return false;
  }
  return true;
}

/** Moves the complete original cell section content to the master, retaining direct and nested nodes. @param box - Original visible cell. @param master - Surviving cell. @param undo - Original optional merge history. @returns Nothing. */
function MoveBoxContent(box: SwTableBox, master: SwTableBox, undo?: SwUndoTableMerge): void {
  const source = box.GetStartNode();
  const nodes = source.GetNodes();
  const end = source.EndOfSectionNode();
  const first = nodes.at(source.GetIndex() + 1);
  const text = first.GetTextNode();
  if (text && IsEmptyBox(text, end.GetIndex() - first.GetIndex())) return;
  const destination = master.GetStartNode().EndOfSectionNode();
  const ops = destination.GetDoc().GetDocumentContentOperationsManager();
  const last = nodes.at(end.GetIndex() - 1);
  const position = new SwPosition(last, last.GetTextNode()?.Len() ?? 0);
  try {
    ops.AppendTextNode(position);
    const range = new SwNodeRange(first, position.GetNode());
    try {
      const moved = undo
        ? undo.MoveBoxContent(box, master, range, destination)
        : ops.MoveNodeRange(range, destination);
      if (!moved) throw new Error("assert(complete native cell range)");
    } finally {
      range.Dispose();
    }
  } finally {
    position.Dispose();
  }
}

/** Source prepared merge, carrying the actual master and the boxes marked for removal. */
export interface SwPreparedMerge {
  readonly master: SwTableBox;
  readonly removed: ReadonlySet<SwTableBox>;
}

/** Moves visible content, assigns native signed row spans, and leaves zero-width redundant boxes for deletion. @param selection - Validated native selection. @param undo - Original optional merge history. @returns Prepared operation or null if no new visible box is merged. */
export function PrepareMerge(
  selection: SwBoxSelection,
  undo?: SwUndoTableMerge,
): SwPreparedMerge | null {
  const master = (selection.rows[0] as SwBoxSelectionRow).boxes[0] as SwTableBox;
  let last: SwTableBox | undefined;
  let merged = false;
  const removed = new Set<SwTableBox>();
  for (const { boxes } of selection.rows) {
    for (const [column, box] of boxes.entries()) {
      if (column > 0) removed.add(box);
      if (box.getRowSpan() < 1) continue;
      if (column + 1 === boxes.length) last = box;
      if (box !== master) merged = true;
    }
  }
  if (!merged) return null;
  for (const [box, delta] of selection.widthChanges)
    box.SetFrameSize(
      new SwFormatFrameSize(
        SwFrameSize.Variable,
        box.GetFrameFormat().GetFrameSize().GetWidth() + delta,
        0,
      ),
    );
  for (const [row, { boxes }] of selection.rows.entries()) {
    for (const [column, box] of boxes.entries()) {
      if (box !== master && box.getRowSpan() > 0) MoveBoxContent(box, master, undo);
      if (column === 0)
        box.setRowSpan(row === 0 ? selection.rows.length : row - selection.rows.length);
    }
  }
  for (const { line } of selection.rows.slice(1)) {
    const boxes = line.GetTabBoxes();
    if (
      boxes.every(
        /** Checks source superfluous row predicate. @param box - Actual box. @returns Whether this cell can be discarded. */ (
          box,
        ) => box.getRowSpan() < 1 || removed.has(box),
      )
    )
      for (const box of boxes) removed.add(box);
  }
  const format = master.ClaimFrameFormat();
  format.SetFormatAttr(new SwFormatFrameSize(SwFrameSize.Variable, selection.mergeWidth, 0));
  for (const [row, { boxes }] of selection.rows.entries()) {
    for (const [column, box] of boxes.entries()) {
      if (column > 0) box.SetFrameSize(new SwFormatFrameSize(SwFrameSize.Variable, 0, 0));
      else if (row > 0) {
        box.ChgFrameFormat(format);
        const start = box.GetStartNode();
        const nodes = start.GetNodes();
        for (let index = start.GetIndex() + 1; index < start.EndOfSectionIndex(); ++index) {
          const paragraph = nodes.at(index).GetTextNode();
          if (!paragraph) break;
          paragraph.SetCountedInList(false);
        }
      }
    }
  }
  if (last) {
    const outside = last.GetFrameFormat().GetBox(),
      borders = master.GetBox();
    try {
      borders.SetLine(outside.GetRight(), SvxBoxItemLine.RIGHT);
      borders.SetLine(outside.GetBottom(), SvxBoxItemLine.BOTTOM);
      if (
        borders.GetLeft() ||
        borders.GetTop() ||
        borders.GetRight() ||
        borders.GetBottom() ||
        format.GetBox().GetRight() ||
        format.GetBox().GetBottom()
      )
        format.SetFormatAttr(borders);
    } finally {
      borders.Dispose();
    }
  }
  return { master, removed };
}

/** Original pre-deletion adjustments for nonzero-width master or follow cells in deleted rows. @param lines - Table lines before removal. @param box - Actual cell to remove. @param row - Row coordinate. @returns Nothing. */
function PrepareDelBox(lines: readonly SwTableLine[], box: SwTableBox, row: number): void {
  let span = box.getRowSpan();
  if (span === 1 || !box.GetFrameFormat().GetFrameSize().GetWidth()) return;
  const left = Box2LeftBorder(box);
  if (span > 1) LeftBorder2Box(left, lines[row + 1])?.setRowSpan(span - 1);
  else {
    while (span < 0 && row > 0) {
      const previous = LeftBorder2Box(left, lines[--row]);
      if (!previous) break;
      span = previous.getRowSpan();
      span += span > 1 ? -1 : 1;
      previous.setRowSpan(span);
    }
  }
}

/** Preserves surviving borders and row spans before physical removal. @param lines - Original lines. @param removed - Expanded native selection. @returns Nothing. */
export function PrepareDelBoxes(
  lines: readonly SwTableLine[],
  removed: ReadonlySet<SwTableBox>,
): void {
  for (const [row, line] of lines.entries()) {
    let left = 0;
    for (const box of line.GetTabBoxes()) {
      if (removed.has(box)) SaveUpperLowerBorder(lines, row, box, left, removed);
      left += box.GetFrameFormat().GetFrameSize().GetWidth();
    }
  }
  for (const [row, line] of lines.entries())
    for (const box of line.GetTabBoxes()) if (removed.has(box)) PrepareDelBox(lines, box, row);
}

/** Deletes redundant cell sections or wholly covered lines in reverse node order. @param table - Table owner. @param merge - Prepared native operation. @returns Nothing. */
export function NewMerge(table: SwTable, merge: SwPreparedMerge): void {
  table.SetHTMLTableLayout(null);
  const target = merge.master.GetParagraphs()[0] as SwTextNode,
    lines = table.GetTabLines(),
    nodes = target.GetNodes();
  PrepareDelBoxes(lines, merge.removed);
  for (const line of [...lines].reverse()) {
    const boxes = [...line.GetTabBoxes()];
    const removed = boxes.filter(
      /** Retains the source deletion order within this row. @param box - Actual cell. @returns Whether it was marked for removal. */ (
        box,
      ) => merge.removed.has(box),
    );
    for (const box of removed) {
      const start = box.GetStartNode();
      DelBookmarks(start, start.EndOfSectionNode());
    }
    if (!removed.length) continue;
    if (removed.length === boxes.length) {
      const start = (boxes[0] as SwTableBox).GetStartNode().GetIndex(),
        end = (boxes.at(-1) as SwTableBox).GetStartNode().EndOfSectionIndex();
      nodes.RemoveTableRow(
        table,
        { line, nodes: nodes.entries().slice(start, end + 1) },
        target,
        0,
      );
    } else {
      for (const box of removed.reverse()) {
        const start = box.GetStartNode();
        SaveLeftRightBorder(box, line);
        nodes.RemoveTableBox(
          table,
          line,
          { box, nodes: nodes.entries().slice(start.GetIndex(), start.EndOfSectionIndex() + 1) },
          target,
          0,
        );
      }
    }
  }
}

/** Expands the original selection through every signed continuation of its master boxes. @param table - Original table. @param boxes - Selected boxes. @returns Connected masters, each once. */
export function SplitBoxMasters(
  table: SwTable,
  boxes: readonly SwTableBox[],
): readonly SwTableBox[] {
  const lines = table.GetTabLines(),
    masters = new Set<SwTableBox>();
  for (const box of boxes) {
    const row = lines.indexOf(box.GetUpper() as SwTableLine);
    if (row < 0) return [];
    const master = FindStartOfRowSpan(lines, box, row).box;
    if (master.getRowSpan() <= 0) return [];
    masters.add(master);
  }
  return [...masters];
}

/** Finds physical continuations using LibreOffice's cumulative left border. @param table - Original table. @param master - Positive-span box. @returns Master and its signed continuations. */
export function GetAllMergedBoxes(table: SwTable, master: SwTableBox): readonly SwTableBox[] {
  const left = Box2LeftBorder(master),
    lines = table.GetTabLines(),
    row = lines.indexOf(master.GetUpper() as SwTableLine),
    boxes = [master];
  for (let i = 1; i < master.getRowSpan(); ++i) {
    const box = LeftBorder2Box(left, lines[row + i]);
    if (box) boxes.push(box);
  }
  return boxes;
}

/** Inserts covered rows before opening the selected masters, as InsertSpannedRow does. @param table - Actual table. @param row - Original row. @param count - Additional rows. @returns Nothing. */
function InsertSpannedRow(table: SwTable, row: number, count: number): void {
  table.SetHTMLTableLayout(null);
  const lines = table.GetTabLines(),
    source = lines[row] as SwTableLine,
    nodes = table.GetTableNode().GetNodes(),
    size = source.GetFrameSize();
  if (size.GetHeightSizeType() !== SwFrameSize.Variable) {
    size.SetHeight(Math.max(1, Math.trunc(size.GetHeight() / (count + 1))));
    source.ClaimFrameFormat().SetFormatAttr(size);
  }
  size.Dispose();
  for (let i = 1; i <= count; ++i) {
    const section = nodes.PrepareTableRow(table, source);
    for (const [column, box] of section.line.GetTabBoxes().entries()) {
      const original = source.GetTabBoxes()[column] as SwTableBox;
      const border = original.GetBox();
      if (border.GetTop()) {
        border.SetLine(undefined, SvxBoxItemLine.TOP);
        box.ClaimFrameFormat().SetFormatAttr(border);
      }
      border.Dispose();
      box.setRowSpan(-Math.abs(original.getRowSpan()) - count + i);
    }
    nodes.InsertTableRow(table, section, row + i);
  }
  ExtendRowSpans(lines, row, count, false);
}

/** Extends signed spans above a row insertion using lcl_ChangeRowSpan. @param lines - Table rows. @param row - Last row above the new ones. @param count - Inserted row count. @param single - Keep spans that end just above an ordinary insertion unchanged. @returns Nothing. */
export function ExtendRowSpans(
  lines: readonly SwTableLine[],
  row: number,
  count: number,
  single: boolean,
): void {
  let distance = single ? 1 : 0;
  let goOn: boolean;
  do {
    goOn = false;
    for (const box of (lines[row] as SwTableLine).GetTabBoxes()) {
      const span = box.getRowSpan();
      if (Math.abs(span) <= distance) continue;
      if (span < 0) goOn = true;
      box.setRowSpan(span + Math.sign(span) * count);
    }
    ++distance;
    --row;
  } while (goOn && row >= 0);
}

/** Assigns signed remaining heights to inserted covered boxes in SwTable::InsertRow. @param doc - Active document. @param source - Copied row. @param inserted - New connected row. @param behind - Insertion after the source. @param following - Number of new rows still below this one. @returns Nothing. */
export function SetInsertedRowSpans(
  doc: SwDoc,
  source: SwTableLine,
  inserted: SwTableLine,
  behind: boolean,
  following: number,
): void {
  for (const [column, box] of inserted.GetTabBoxes().entries()) {
    const span = (source.GetTabBoxes()[column] as SwTableBox).getRowSpan();
    if (behind ? Math.abs(span) <= 1 : span >= 0) continue;
    box.setRowSpan(behind ? -Math.abs(span) - following : span - 1 - following);
    // tdf#123102. A newly hidden paragraph must not advance the master's list.
    if (behind && span > 1) {
      const text = box.GetCellContent();
      if (!text?.GetNumRule()) continue;
      const position = new SwPosition(text);
      const range = new SwPaM(position);
      position.Dispose();
      try {
        doc.DelNumRules(range);
      } finally {
        range.Dispose();
      }
    }
  }
}

/** Calculates native line insertions for a split by row count. @param table - Actual owner. @param masters - Selected master boxes. @param parts - Requested final cell count. @returns Original row indices and insertion counts. */
function SophisticatedFillLineIndices(
  table: SwTable,
  masters: readonly SwTableBox[],
  parts: number,
): readonly (readonly [number, number])[] {
  const lines = table.GetTabLines(),
    offsets: [number, number][] = [];
  let short = masters.flatMap(
    /** Collects spans requiring additional rows. @param box - Selected master. @returns End and span. */ (
      box,
    ) => {
      const span = box.getRowSpan();
      return span < parts
        ? [{ end: lines.indexOf(box.GetUpper() as SwTableLine) + span, span }]
        : [];
    },
  );
  let correction = 1;
  while (short.length) {
    let end = Infinity,
      span = 0;
    for (const cell of short) {
      if (cell.end < end) {
        end = cell.end;
        span = cell.span;
      } else if (cell.end === end) span = Math.max(span, cell.span);
    }
    const count = parts - span;
    offsets.push([end - correction, count]);
    correction += count;
    short = short.filter(
      /** Advances other master ends and drops completed spans. @param cell - Pending interval. @returns Whether more rows are required. */ (
        cell,
      ) => {
        if (cell.end === end) return false;
        if (cell.end - cell.span < end) cell.span += count;
        cell.end += count;
        return cell.span < parts;
      },
    );
  }
  return offsets;
}

/** Installs the native equal-height row boundaries from the pre-edit layout measurements. @param table - Actual owner. @param masters - Selected masters. @param parts - Requested count. @param heights - Original row heights in twips. @returns Nothing. */
function CalculateSplitLineHeights(
  table: SwTable,
  masters: readonly SwTableBox[],
  parts: number,
  heights: readonly number[],
): void {
  const lines = table.GetTabLines(),
    cumulative = [0],
    splitLines = new Set<number>();
  for (const height of heights) cumulative.push((cumulative.at(-1) as number) + height);
  let first = lines.length,
    last = 0;
  for (const box of masters) {
    const start = lines.indexOf(box.GetUpper() as SwTableLine),
      end = start + box.getRowSpan(),
      base = cumulative[start] as number,
      height = (cumulative[end] as number) - base;
    first = Math.min(first, start);
    last = Math.max(last, end);
    for (let part = 1; part < parts; ++part)
      splitLines.add(base + Math.trunc((part * height) / parts));
  }
  const boundaries = [...splitLines].sort(
    /** Sorts physical split coordinates in reading order. @param a - First boundary. @param b - Second boundary. @returns Ordering. */ (
      a,
      b,
    ) => a - b,
  );
  let row = first,
    split = 0,
    previous = cumulative[first] as number;
  /** Applies one native minimum-height segment. @param bottom - Physical segment endpoint. @returns Nothing. */
  function setHeight(bottom: number): void {
    const line = lines[row++] as SwTableLine,
      size = line.GetFrameSize();
    size.SetHeightSizeType(SwFrameSize.Minimum);
    size.SetHeight(bottom - previous);
    line.ClaimFrameFormat().SetFormatAttr(size);
    size.Dispose();
    previous = bottom;
  }
  for (let i = first + 1; i <= last; ++i) {
    const bottom = cumulative[i] as number;
    while (split < boundaries.length && (boundaries[split] as number) < bottom) {
      const boundary = boundaries[split++] as number;
      if (boundary <= previous) continue;
      InsertSpannedRow(table, row, 1);
      setHeight(boundary);
    }
    if (boundaries[split] === bottom) ++split;
    setHeight(bottom);
  }
}

/** Opens each selected master into contiguous row-span groups, preserving all original cell nodes. @param table - Actual table. @param masters - Selected master cells. @param additional - Additional cells per master. @param heights - Original measured row heights for a proportional split. @returns Whether the table changed. */
export function NewSplitRow(
  table: SwTable,
  masters: readonly SwTableBox[],
  additional: number,
  heights?: readonly number[],
): boolean {
  const parts = additional + 1;
  if (heights) CalculateSplitLineHeights(table, masters, parts, heights);
  else {
    const offsets = SophisticatedFillLineIndices(table, masters, parts);
    for (let i = offsets.length - 1; i >= 0; --i) {
      const [row, count] = offsets[i] as readonly [number, number];
      InsertSpannedRow(table, row, count);
    }
  }
  for (const master of masters) {
    const boxes = GetAllMergedBoxes(table, master),
      count = Math.min(boxes.length, parts);
    if (count < 2) continue;
    const cumulative = [0];
    if (heights)
      for (const box of boxes)
        cumulative.push(
          (cumulative.at(-1) as number) +
            (box.GetUpper() as SwTableLine).GetFrameFormat().GetFrameSize().GetHeight(),
        );
    let index = 0;
    for (let part = 1; part <= count; ++part) {
      let end = Math.trunc((part * boxes.length) / count);
      if (heights && part < count) {
        const threshold = Math.trunc((part * (cumulative.at(-1) as number)) / count);
        end = index + 1;
        while (end < boxes.length - (count - part) && (cumulative[end] as number) < threshold)
          ++end;
      }
      (boxes[index] as SwTableBox).setRowSpan(end - index);
      while (++index < end) (boxes[index] as SwTableBox).setRowSpan(index - end);
    }
  }
  return true;
}
