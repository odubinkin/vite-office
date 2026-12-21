/** @fileoverview Projects SwTable::InsNewTable source rows onto native destination boxes. */
import type { SwTable, SwTableBox } from "../../core/table/swtable";
import { SwPosition } from "../../core/crsr/pam";
import { isInProtectedTable } from "../../core/crsr/trvltbl";
import type { SwWrtShell } from "../wrtsh/wrtsh1";
import type { WriterPasteDocument, WriterPasteParagraph } from "./swdtflvr";

/** Captures the staged clipboard cells before removing the temporary parser section. @param table - Parsed source. @returns Cell fragments or undefined for nested structural content. */
export function captureClipboardTable(table: SwTable): WriterPasteDocument[][] | undefined {
  const rows: WriterPasteDocument[][] = [];
  for (const line of table.GetTabLines()) {
    const row: WriterPasteDocument[] = [];
    for (const box of line.GetTabBoxes()) {
      const start = box.GetStartNode();
      const paragraphs: WriterPasteParagraph[] = [];
      for (const block of start.GetNodes().GetSectionBlocks(start)) {
        const node = block.GetTextNode();
        if (!node) return undefined;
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
  return rows.length ? rows : undefined;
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

/** Repeats source rows and cells over a selection or copies once from the current cell. @param shell - Active Writer shell. @param source - Staged clipboard rows. @returns Whether a cell changed. */
export function pasteClipboardTable(
  shell: SwWrtShell,
  source: readonly (readonly WriterPasteDocument[])[],
): boolean {
  const table = shell.IsCursorInTable()?.GetTable();
  const selection = shell.GetTableSel();
  const first = selection[0];
  if (!table || !first) return false;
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
  const targets: { box: SwTableBox; paste: WriterPasteDocument }[] = [];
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
        if (right <= left) continue;
      } else if (!selected.has(box)) continue;
      if (origin < 0) origin = i;
      // A covered box still occupies its source position, even when the row
      // selection contains only its visible neighbors.
      const column = i - origin;
      if (single && column >= row.length) break;
      const paste = row[column % row.length];
      if (!paste || box.getRowSpan() < 1) continue;
      const owner = box.GetStartNode();
      if (
        isInProtectedTable(owner) ||
        owner
          .GetNodes()
          .GetSectionBlocks(owner)
          .some(
            /** Avoid crossing nested structural boundaries. @param block - Cell block. @returns Whether structural. */ (
              block,
            ) => !block.GetTextNode(),
          )
      )
        return false;
      targets.push({ box, paste });
    }
    return true;
  }
  const end = single ? Math.min(lines.length, start + source.length) : lines.length;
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
      positionCell(shell, box, true);
      changed = shell.PasteAtCursor(paste) || changed;
    }
    positionCell(shell, first, false);
    return changed;
  } finally {
    undo.EndUndo();
  }
}
