/** @fileoverview Projects SwTable::InsNewTable source rows onto native destination boxes. */
import { SwTable, type SwTableBox } from "../../core/table/swtable";
import type { SwNode, SwStartNode } from "../../core/docnode/node";
import { SwUndoTableCpyTable } from "../../core/undo/untblk";
import { SwPosition } from "../../core/crsr/pam";
import { IsProtectedContent, isInProtectedTable } from "../../core/crsr/trvltbl";
import type { SwWrtShell } from "../wrtsh/wrtsh1";
import type { WriterPasteDocument, WriterPasteParagraph } from "./swdtflvr";

/** A detached interior has exactly one owner, including when pasting a repeated tile. */
interface CellInterior {
  readonly owner: SwStartNode;
  content: readonly SwNode[] | undefined;
}
/** Plain paragraphs or a complete detached cell section. */
type Cell = WriterPasteDocument | CellInterior;
/** Source rows in native table order. */
export type ClipboardTable = Cell[][];

/** Checks direct cell children without treating nested paragraphs as siblings. @param box - Native box. @returns Whether replacing its contents needs section history. */
function hasNestedBlocks(box: SwTableBox): boolean {
  const start = box.GetStartNode();
  for (const block of start.GetNodes().GetSectionBlocks(start))
    if (!block.GetTextNode()) return true;
  return false;
}

/** Captures clipboard cells before removing the temporary parser section. @param table - Parsed source. @param structural - Retain complete interiors for destinations containing nested structure. @returns Cell fragments or complete interiors for structural paste. */
export function captureClipboardTable(
  table: SwTable,
  structural: boolean,
): ClipboardTable | undefined {
  const rows: ClipboardTable = [];
  for (const line of table.GetTabLines()) {
    const row: Cell[] = [];
    for (const box of line.GetTabBoxes()) {
      const start = box.GetStartNode();
      if (structural || hasNestedBlocks(box)) {
        row.push({ owner: start, content: undefined });
        continue;
      }
      const paragraphs: WriterPasteParagraph[] = [];
      for (const node of box.GetParagraphs()) {
        paragraphs.push({
          fragment: node.CaptureTextFragment(0, node.Len()),
          listKind: node.GetListKind(),
          listLevel: node.GetAttrListLevel(),
        });
      }
      if (!paragraphs.length) return undefined;
      row.push({ isBlock: true, paragraphs });
    }
    if (!row.length) return undefined;
    rows.push(row);
  }
  for (const row of rows)
    for (const cell of row)
      if ("owner" in cell) {
        const start = cell.owner;
        cell.content = start
          .GetNodes()
          .DetachNodeRange(start.GetIndex() + 1, start.EndOfSectionIndex());
      }
  return rows.length ? rows : undefined;
}

/** Releases clipped cells and any unconsumed part of a repeated source. @param rows - Parsed source. @returns Nothing. */
export function releaseClipboardTable(rows: ClipboardTable): void {
  for (const row of rows)
    for (const cell of row)
      if ("owner" in cell && cell.content) {
        cell.owner.GetNodes().DestroyDetachedSection(cell.content);
        cell.content = undefined;
      }
}

/** Resolves a target without retaining parser or cursor ring nodes. @param shell - Active shell. @param box - Destination cell. @param select - Replace the entire cell contents. @returns Nothing. */
function positionCell(shell: SwWrtShell, box: SwTableBox, select: boolean): void {
  const nodes = box.GetParagraphs();
  const first = nodes[0],
    last = nodes.at(-1);
  if (!first || !last) return;
  const point = new SwPosition(first, 0);
  const mark =
    select && (first !== last || last.Len()) ? new SwPosition(last, last.Len()) : undefined;
  try {
    shell.SetPaM(point, mark);
  } finally {
    point.Dispose();
    mark?.Dispose();
  }
}

/** Repeats source rows and cells over a selection or copies once from the current cell. @param shell - Active Writer shell. @param source - Staged clipboard rows. @param repeat - Parses another independent tile for repeated nested content. @returns Whether a cell changed. */
export function pasteClipboardTable(
  shell: SwWrtShell,
  source: ClipboardTable,
  repeat: () => ClipboardTable,
): boolean {
  const table = shell.IsCursorInTable()?.GetTable();
  const selection = shell.GetTableSel();
  const first = selection[0];
  if (!table || !first) return false;
  const mode = shell.tableInsertMode;
  if (!mode) return fillClipboardTable(shell, table, first, selection, source, repeat);
  const rows = mode === SwTable.SEARCH_ROW;
  const count = rows ? source.length : source[0]?.length;
  const line = first.GetUpper();
  if (!count || !line || shell.HasReadonlyTableSelection()) return false;
  const index = table.GetTabLines().indexOf(line);
  if (index < 0) return false;
  const column = line.GetTabBoxes().indexOf(first);
  const previous = rows
    ? undefined
    : new Set(
        table
          .GetTabLines()
          .slice(index, index + source.length)
          .flatMap(
            /** Retains existing cells where a new column could overlap uneven row widths. @param item - Original line. @returns Existing cells. */
            (item) => item.GetTabBoxes(),
          ),
      );
  const undo = shell.GetDoc().GetUndoManager();
  undo.StartUndo("Paste");
  try {
    positionCell(shell, first, false);
    if (!(rows ? shell.InsertRow(count, false) : shell.InsertCol(count, false))) return false;
    const boxes = table.GetTabLines()[index]?.GetTabBoxes();
    const anchor = previous
      ? boxes?.find(
          /** Finds the inserted column in the active line. @param box - Candidate cell. @returns Whether inserted. */
          (box) => !previous.has(box),
        )
      : boxes?.[column];
    if (!anchor) return false;
    // Like FN_LINE_UP / FN_CHAR_LEFT, paste once from the adjacent new cell.
    // An empty source still changes the structure even if there is no text to apply.
    fillClipboardTable(shell, table, anchor, [anchor], source, repeat, previous);
    if (rows) positionCell(shell, first, false);
    return true;
  } finally {
    undo.EndUndo();
  }
}

/** Fills a prepared destination using the native table copy operation. @param shell - Writer shell. @param table - Destination. @param first - Anchor box. @param selection - Destination boxes. @param source - Clipboard rows. @param repeat - Repeated tile factory. @param previous - Excluded preexisting cells for column insertion. @returns Whether content changed. */
function fillClipboardTable(
  shell: SwWrtShell,
  table: SwTable,
  first: SwTableBox,
  selection: readonly SwTableBox[],
  source: ClipboardTable,
  repeat: () => ClipboardTable,
  previous?: ReadonlySet<SwTableBox>,
): boolean {
  const lines = table.GetTabLines();
  const start = lines.findIndex(
    /** Finds the topmost destination. @param line - Table row. @returns Whether it owns the anchor. */ (
      line,
    ) => line.GetTabBoxes().includes(first),
  );
  if (start < 0) return false;
  // TableStructure compares column spans over the union of row edges. Comparing
  // the same edges directly keeps exact twip boundaries on independently sized rows.
  let left = 0;
  for (const box of lines[start]?.GetTabBoxes() ?? []) {
    if (box === first) break;
    left += box.GetFrameSize().GetWidth();
  }
  const selected = new Set(selection);
  const single = selected.size === 1;
  const extra = single ? Math.max(0, start + source.length - lines.length) : 0;
  const end = single ? Math.min(lines.length, start + source.length) : lines.length;
  const targets: { box: SwTableBox; paste: Cell }[] = [];
  const copies: ClipboardTable[] = [source];
  const uses = new Map<Cell, number>();
  /** Maps each row before changing its first paragraph. @param index - Absolute row. @returns Whether every destination is writable. */
  function addRow(index: number): boolean {
    const row = source[(index - start) % source.length];
    const boxes = table?.GetTabLines()[index]?.GetTabBoxes();
    if (!row || !boxes) return false;
    let right = 0;
    let origin = -1;
    for (const [i, box] of boxes.entries()) {
      if (single) {
        right += box.GetFrameSize().GetWidth();
        // In existing rows use the new column owners, even across uneven widths.
        // Additional rows have no previous boxes, so use the physical column edge.
        if (previous && index < end ? previous.has(box) : right <= left) continue;
      } else if (!selected.has(box)) continue;
      if (origin < 0) origin = i;
      // A covered box still occupies its source position, even when the row
      // selection contains only its visible neighbors.
      const column = i - origin;
      if (single && column >= row.length) break;
      let paste = row[column % row.length];
      if (!paste || box.getRowSpan() < 1) continue;
      if (isInProtectedTable(box.GetStartNode())) return false;
      const nested = hasNestedBlocks(box);
      if (nested)
        for (const node of box.GetParagraphs()) {
          if ((node.GetTableBox()?.getRowSpan() ?? 1) > 0 && IsProtectedContent(node)) return false;
        }
      if ("owner" in paste || nested) {
        // A plain source targeting an existing nested table also needs a fresh
        // section. The initial tile only retained its inline fragments.
        const count = uses.get(paste) ?? ("owner" in paste ? 0 : 1);
        uses.set(paste, count + 1);
        const tile = copies[count] ?? (copies[count] = repeat());
        paste = tile[(index - start) % source.length]?.[column % row.length];
        if (
          !paste ||
          !("owner" in paste) ||
          !paste.content?.some(
            /** Reject an empty structural section. @param node - Parsed block. @returns Whether it can own a cursor. */ (
              node,
            ) => node.IsTextNode(),
          )
        )
          return false;
      }
      targets.push({ box, paste });
    }
    return true;
  }
  try {
    for (let index = start; index < end; index++) if (!addRow(index)) return false;
    if (!targets.length) return false;
    const undo = shell.GetDoc().GetUndoManager();
    undo.StartUndo("Paste");
    try {
      if (extra) {
        const last = lines.at(-1)?.GetTabBoxes()[0];
        if (!last) return false;
        positionCell(shell, last, false);
        if (!shell.InsertRow(extra)) return false;
        for (let index = end; index < end + extra; index++) if (!addRow(index)) return false;
      }
      let changed = false;
      for (const { box, paste } of targets) {
        if ("owner" in paste) {
          const owner = box.GetStartNode();
          const content = paste.content;
          if (!content) throw new Error("Missing table clipboard interior");
          for (const node of content)
            if (node.StartOfSectionNode() === paste.owner) node.SetStartOfSection(owner);
          positionCell(shell, box, false);
          const before = shell.CaptureCursorState();
          try {
            const action = new SwUndoTableCpyTable(owner, content, before);
            paste.content = undefined;
            changed = shell.ApplyAction(action) || changed;
          } finally {
            before.pendingCharacterItems.Dispose();
          }
          continue;
        }
        positionCell(shell, box, true);
        changed = shell.PasteAtCursor(paste) || changed;
      }
      positionCell(shell, first, false);
      return changed;
    } finally {
      undo.EndUndo();
    }
  } finally {
    for (const copy of copies.slice(1)) releaseClipboardTable(copy);
  }
}
