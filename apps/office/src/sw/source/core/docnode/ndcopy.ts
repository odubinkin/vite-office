/** @fileoverview In-document copying of text and table nodes in a native text section. */
import type { SwNode, SwStartNode, SwTableNode } from "./node";
import { SwTextNode } from "../txtnode/ndtxt";
import type { SwTableBox } from "../table/swtable";
import { SwNodeIndex } from "../crsr/pam";
import { RES_CNTNT } from "../../../inc/hintids";
import { SwSectionNode } from "./ndsect";
import type { SwSectionBlock } from "./nodes";
import { SwTOXBaseSection } from "../inc/doctxm";
import { GetUniqueTOXBaseName } from "../doc/doctxm";

/** Copies direct content, including table sections, before a native insertion boundary. @param source - Source section. @param target - Destination section. @param before - Connected destination boundary. @returns Copied paragraph count at this level. */
export function CopyNodes(source: SwStartNode, target: SwStartNode, before: SwNode): number {
  const nodes = source.GetNodes();
  if (
    nodes !== target.GetNodes() ||
    (source.GetIndex() <= target.GetIndex() && target.GetIndex() < source.EndOfSectionIndex())
  )
    throw new Error("Writer section copy needs distinct text sections in the same document.");
  return CopyBlocks(nodes.GetSectionBlocks(source), target, before);
}

/** Copies complete native blocks with optional tracking of copied text paragraphs. @param blocks - Direct source nodes. @param target - Destination owner. @param before - Insertion boundary. @param copies - Map used when the native copy represents a move. @returns Copied paragraph count. */
function CopyBlocks(
  blocks: readonly SwSectionBlock[],
  target: SwStartNode,
  before: SwNode,
  copies?: Map<SwTextNode, SwTextNode>,
): number {
  const nodes = target.GetNodes();
  let textCount = 0;
  for (const block of blocks) {
    if (block instanceof SwTextNode) {
      const copy = block.CloneTo(nodes);
      copy.SetStartOfSection(target);
      nodes.insertTextNodeAfter(nodes.at(before.GetIndex() - 1), copy);
      copies?.set(block, copy);
      textCount++;
    } else if (block instanceof SwSectionNode) textCount += MakeSectionCopy(block, before, copies);
    else MakeTableCopy(block, before, copies);
  }
  return textCount;
}

/** Copies a selected native text range for the redline move, preserving attributes and complete named sections. @param first - Leading paragraph or complete table. @param from - Leading selected offset. @param last - Trailing paragraph. @param to - Trailing selected offset. @param target - Saved redline section. @returns Paired original and copied text nodes. */
export function CopyTextRangeToSection(
  first: SwTextNode | SwTableNode,
  from: number,
  last: SwTextNode,
  to: number,
  target: SwStartNode,
): Map<SwTextNode, SwTextNode> {
  const nodes = target.GetNodes();
  const start = first.GetIndex();
  const end = last.GetIndex();
  const direct = nodes.GetSectionBlocks(first.StartOfSectionNode()).filter(
    /** Keeps direct blocks enclosed by both text endpoints. @param block - Original direct block. @returns Whether the block is copied. */
    (block) => start <= block.GetIndex() && block.GetIndex() <= end,
  );
  const copies = new Map<SwTextNode, SwTextNode>();
  const placeholder = nodes.at(target.GetIndex() + 1);
  if (!(placeholder instanceof SwTextNode))
    throw new Error("Writer saved section needs a paragraph.");
  CopyBlocks(direct, target, placeholder, copies);
  const leading = first instanceof SwTextNode ? copies.get(first) : undefined;
  const trailing = copies.get(last);
  if (!trailing || (first instanceof SwTextNode && !leading))
    throw new Error("Writer could not copy the redline text endpoints.");
  trailing.EraseText(to);
  leading?.EraseText(0, from);
  nodes.removeTextNode(placeholder);
  return copies;
}

/** Recursively copies a named section and its owned format without the source node index. @param original - Source section. @param before - Destination boundary. @param copies - Map used when the copy represents a move. @returns Count of copied text nodes. */
function MakeSectionCopy(
  original: SwSectionNode,
  before: SwNode,
  copies?: Map<SwTextNode, SwTextNode>,
): number {
  const source = original.GetSection();
  const data = source.GetSectionData();
  const doc = before.GetDoc();
  const tox = source instanceof SwTOXBaseSection ? source.tox.Clone(doc.GetTOXType()) : undefined;
  const name = copies
    ? data.name
    : tox
      ? GetUniqueTOXBaseName(doc, tox.type, data.name)
      : doc.GetUniqueSectionName(data.name);
  if (tox) tox.name = name;
  const copyData = data.Clone();
  copyData.name = name;
  const copy = doc.GetNodes().InsertTextSection(before, copyData, tox);
  const format = copy.GetSection().GetFormat();
  for (const item of source.GetFormat().GetAttrSet().entries()) {
    if (item.Which() !== RES_CNTNT) format.SetFormatAttr(item);
  }
  const initial = doc.GetNodes().at(copy.GetIndex() + 1) as SwTextNode;
  const count = CopyBlocks(doc.GetNodes().GetSectionBlocks(original), copy, initial, copies);
  if (count) doc.GetNodes().removeTextNode(initial);
  return count || 1;
}

/** Copies the full table payload into the redline storage section. @param table - Whole original table. @param section - Section provisionally containing one paragraph. @returns Original and copied cell text nodes. */
export function CopyTableToSection(
  table: SwTableNode,
  section: SwStartNode,
): Map<SwTextNode, SwTextNode> {
  const nodes = section.GetNodes();
  const placeholder = nodes.at(section.GetIndex() + 1);
  const copies = new Map<SwTextNode, SwTextNode>();
  MakeTableCopy(table, placeholder, copies);
  const index = new SwNodeIndex(placeholder);
  try {
    nodes.DelNodes(index);
  } finally {
    index.Dispose();
  }
  return copies;
}

/** Clones the native table frame, flat row geometry and each cell's whole section. @param node - Source table node. @param before - Connected destination boundary. @param copies - Text owners tracked when the copy represents a move. @returns Nothing. */
function MakeTableCopy(
  node: SwTableNode,
  before: SwNode,
  copies?: Map<SwTextNode, SwTextNode>,
): void {
  const nodes = node.GetNodes();
  const source = node.GetTable();
  const table = nodes.MakeTableNodeBefore(
    before,
    copies ? source.GetFrameFormat().GetName() : nodes.GetDoc().GetUniqueTableName(),
    source.GetFormat(),
  );
  table.GetFrameFormat().SetFormatAttrSet(source.GetFrameFormat().GetAttrSet());
  table.SetTableModel(source.IsNewModel());
  table.SetRowsToRepeat(source.GetRowsToRepeat());
  for (const line of source.GetTabLines()) {
    const boxes = line.GetTabBoxes();
    const row = nodes.AppendTableRow(table, boxes.length);
    row.GetFrameFormat().SetFormatAttrSet(line.GetFrameFormat().GetAttrSet());
    for (const [column, original] of boxes.entries()) {
      const box = row.GetTabBoxes()[column] as SwTableBox;
      box.GetFrameFormat().SetFormatAttrSet(original.GetFrameFormat().GetAttrSet());
      box.setRowSpan(original.getRowSpan());
      const start = box.GetStartNode();
      const placeholder = nodes.at(start.GetIndex() + 1) as SwTextNode;
      const contents = nodes.GetSectionBlocks(original.GetStartNode());
      if (CopyBlocks(contents, start, placeholder, copies)) nodes.removeTextNode(placeholder);
    }
  }
}
