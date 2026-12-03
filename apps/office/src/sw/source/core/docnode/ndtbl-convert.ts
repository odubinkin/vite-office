/** @fileoverview Implements the represented node boundaries of interactive Writer TextToTable from ndtbl.cxx. */
import { HoriOrientation } from "../../../../offapi/com/sun/star/text/HoriOrientation";
import { SwFormatFillOrder, SwFillOrder } from "../../../inc/fmtfordr";
import { SwFormatFrameSize, SwFrameSize } from "../../../inc/fmtfsize";
import { SwInsertTableFlags, type SwInsertTableOptions } from "../../../inc/itabenum";
import { lcl_SetDfltBoxAttr, lcl_transferTableBreaks } from "./ndtbl";
import { RES_BREAK, RES_FRAMEDIR, RES_PAGEDESC } from "../../../inc/hintids";
import { SwFormatPageDesc } from "../attr/fmtpdsc";
import { SwStartNodeType } from "../../../inc/ndtyp";
import type { SwPaM } from "../crsr/pam";
import type { SwDoc } from "../doc/doc";
import { SwTextNode } from "../txtnode/ndtxt";
import type { SwTable } from "../table/swtable";
import type { SwNode } from "./node";

/** Checks the native text-only selection before editing its endpoints. @param doc - Actual document owner. @param range - Native selection. @returns Whether the selection has convertible text. */
export function IsTextToTableRange(doc: SwDoc, range: SwPaM): boolean {
  if (!range.HasMark() || range.Start().compare(range.End()) === 0) return false;
  const start = range.Start().GetNode(),
    end = range.End().GetNode();
  const section = start.StartOfSectionNode();
  if (start.GetNodes() !== doc.GetNodes() || end.GetNodes() !== doc.GetNodes()) return false;
  if (section !== end.StartOfSectionNode()) return false;
  for (let parent = section; ; parent = parent.StartOfSectionNode()) {
    if (parent.GetStartNodeType() === SwStartNodeType.SwFootnoteStartNode) return false;
    if (parent.StartOfSectionNode() === parent) break;
  }
  for (let i = start.GetIndex(); i <= end.GetIndex(); ++i)
    if (!(doc.GetNodes().at(i) instanceof SwTextNode)) return false;
  return true;
}

/** Reopens the original paragraph owners for SwUndoTextToTable. @param table - Live converted table. @param rowCounts - Original text cells per row before padding. @returns Nothing. */
export function RestoreTextToTableNodes(table: SwTable, rowCounts: readonly number[]): void {
  const start = table.GetTableNode(),
    nodes = start.GetNodes();
  const parent = start.StartOfSectionNode();
  const first = table.GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()[0];
  if (!first) throw new Error("Text conversion undo requires the original first paragraph.");
  for (const [row, line] of table.GetTabLines().entries()) {
    const count = rowCounts[row] as number;
    for (const box of [...line.GetTabBoxes().slice(count)].reverse()) {
      const boxStart = box.GetStartNode();
      nodes.RemoveTableBox(
        table,
        line,
        {
          box,
          nodes: nodes.entries().slice(boxStart.GetIndex(), boxStart.EndOfSectionIndex() + 1),
        },
        first,
        0,
      );
    }
  }
  const index = start.GetIndex(),
    end = start.EndOfSectionIndex(),
    original: SwTextNode[] = [];
  for (let i = index; i <= end; ++i) {
    const node = nodes.at(i);
    if (node instanceof SwTextNode) {
      original.push(node);
      node.SetStartOfSection(parent);
    } else node.MoveNodeIndicesTo(first);
  }
  nodes["DestroyTableNode"](start);
  const store: SwNode[] = nodes["nodeArray"];
  store.splice(index, end - index + 1, ...original);
  nodes.GetDoc().NotifyModelChange({ kind: "node-removed", index });
}

/** Applies original conversion sizing, repeats and optional default border. @param table - Converted native table. @param options - Native insertion flags. @param positions - Original measured tab endpoints. @returns Nothing. */
function FormatConvertedTable(
  table: SwTable,
  options: SwInsertTableOptions,
  positions?: readonly number[],
): void {
  const lines = table.GetTabLines();
  const count = lines[0]?.GetTabBoxes().length ?? 1;
  const edges = positions?.length === count ? positions : undefined;
  table.SetFormat({
    width: edges?.at(-1) ?? 0xffff,
    horiOrient: edges ? HoriOrientation.NONE : HoriOrientation.FULL,
    ...(options.mnInsMode & SwInsertTableFlags.SplitLayout ? {} : { layoutSplit: false }),
  });
  table.SetRowsToRepeat(
    options.mnInsMode & SwInsertTableFlags.Headline ? options.mnRowsToRepeat : 0,
  );
  const lineOrder = new SwFormatFillOrder(SwFillOrder.ATT_LEFT_TO_RIGHT);
  const size = new SwFormatFrameSize(SwFrameSize.Variable, Math.trunc(0xffff / count), 0);
  try {
    for (const [row, line] of lines.entries()) {
      line.GetFrameFormat().SetFormatAttr(lineOrder);
      for (const [column, box] of line.GetTabBoxes().entries()) {
        if (edges) size.SetWidth((edges[column] as number) - (edges[column - 1] ?? 0));
        box.SetFrameSize(size);
        if (options.mnInsMode & SwInsertTableFlags.DefaultBorder)
          lcl_SetDfltBoxAttr(box.ClaimFrameFormat(), (row ? 2 : 0) + Number(column === count - 1));
      }
    }
  } finally {
    size.Dispose();
    lineOrder.Dispose();
  }
}

/** Original document conversion over selected paragraph endpoints, reusing the active history owner for its text edits. @param doc - Actual Writer document. @param input - Source range, conversion options and recorded text edits. @returns Converted table and structural details used by its native undo. */
export function ConvertTextToTable(
  doc: SwDoc,
  input: {
    readonly start: SwTextNode;
    readonly end: SwTextNode;
    readonly startOffset: number;
    readonly endOffset: number;
    readonly name: string;
    readonly separator: string;
    readonly options: SwInsertTableOptions;
    readonly columnPositions?: readonly number[];
    readonly split: (node: SwTextNode, offset: number) => SwTextNode;
    readonly deleteSeparator: (node: SwTextNode, separator: string) => void;
  },
): {
  table: SwTable;
  first: SwTextNode;
  rowCounts: readonly number[];
  extraParagraphIndex: number | undefined;
} {
  const { start: source, end } = input;
  const nodes = doc.GetNodes(),
    section = source.StartOfSectionNode();
  const direction = source.GetSwAttrSet().GetItemIfSet(RES_FRAMEDIR);
  // Normalize the two endpoints before splitting delimiting characters.
  const boundary =
    input.endOffset === 0
      ? end
      : input.endOffset === end.Len() && end.GetIndex() + 1 < section.EndOfSectionIndex()
        ? nodes.at(end.GetIndex() + 1)
        : input.split(end, input.endOffset);
  const first = input.startOffset ? input.split(source, input.startOffset) : source;
  const paragraphs = nodes.entries().slice(first.GetIndex(), boundary.GetIndex()) as SwTextNode[];
  const separator = input.separator === "\v" ? "\t" : input.separator;
  const rows: SwTextNode[][][] = [];
  for (let paragraph of paragraphs) {
    const row: SwTextNode[][] = [];
    if (separator !== "\n") {
      for (
        let offset = paragraph.GetText().indexOf(separator);
        offset !== -1;
        offset = paragraph.GetText().indexOf(separator)
      ) {
        const following = input.split(paragraph, offset);
        input.deleteSeparator(following, separator);
        row.push([paragraph]);
        paragraph = following;
      }
    }
    row.push([paragraph]);
    rows.push(row);
  }
  const rowCounts = rows.map(
    /** Records the original text cells before ragged-row padding. @param row - Converted cells. @returns Count. */ (
      row,
    ) => row.length,
  );
  const columns = rowCounts.reduce(
    /** Finds the original largest row size. @param widest - Largest seen. @param count - Current row. @returns Maximum. */ (
      widest,
      count,
    ) => Math.max(widest, count),
    0,
  );
  const needsFallback = !nodes
    .GetSectionContent(section)
    .some(
      /** Finds a surviving text node outside the newly delimited interval. @param node - Actual section member. @returns Whether a placeholder is unnecessary. */ (
        node,
      ) =>
        node instanceof SwTextNode &&
        (node.GetIndex() < first.GetIndex() || node.GetIndex() >= boundary.GetIndex()),
    );
  const table = nodes.TextToTable(rows, input.name, section);
  for (const line of table.GetTabLines()) {
    while (line.GetTabBoxes().length < columns) {
      const tail = line.GetTabBoxes().at(-1);
      if (!tail) throw new Error("Text conversion requires at least one original cell.");
      const fill = nodes.PrepareTableBox(table, tail);
      const text = fill.nodes[1];
      nodes.InsertTableBox(table, line, fill, line.GetTabBoxes().length);
      if (text instanceof SwTextNode) {
        text.ResetAllAttr();
        text.ChgFormatColl(doc.GetDfltTextFormatColl(), false);
      }
    }
  }
  const extraParagraphIndex = needsFallback ? section.EndOfSectionIndex() - 1 : undefined;
  FormatConvertedTable(table, input.options, input.columnPositions);
  const tableNode = table.GetTableNode(),
    format = table.GetFrameFormat();
  const parent = tableNode.GetTableBox();
  if (parent) lcl_transferTableBreaks(parent, tableNode, format);
  if (direction !== undefined) format.SetFormatAttr(direction);
  for (const paragraph of rows.flat(2)) {
    for (const which of [RES_BREAK, RES_PAGEDESC]) {
      const item = paragraph.GetpSwAttrSet()?.GetItemIfSet(which, false);
      if (!item || (item instanceof SwFormatPageDesc && item.GetPageDescName() === "")) continue;
      if (paragraph === first) format.SetFormatAttr(item);
      paragraph.ResetAttr(which);
    }
  }
  return { table, first, rowCounts, extraParagraphIndex };
}
