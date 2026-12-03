/** @fileoverview Native table-to-text node flattening in the original ndtbl.cxx responsibility. */
import { SwStartNodeType } from "../../../inc/ndtyp";
import { RES_BREAK, RES_PAGEDESC, RES_PARATR_ADJUST } from "../../../inc/hintids";
import { SwInsertFlags } from "../../../inc/IDocumentContentOperations";
import { destroyTableFrames } from "../layout/tabfrm";
import type { SwTableBox, SwTableLine } from "../table/swtable";
import { SwTextNode } from "../txtnode/ndtxt";
import { SwContentNode, SwTableNode, type SwNode, type SwStartNode } from "./node";

/** Original section members and parents retained for live structural restoration. */
export interface TableToTextStructure {
  readonly node: SwNode;
  readonly parent: SwStartNode;
}

/** One original box boundary joined by the native conversion. */
export interface TableToTextJoin {
  readonly leading: SwTextNode;
  readonly following: SwTextNode;
  readonly offset: number;
}

/** Tests the source's prohibition on table conversion inside footnotes or endnotes. @param node - Actual enclosing section. @returns Whether enclosed by a note. */
export function IsInFootnoteSection(node: SwNode): boolean {
  for (let parent = node.StartOfSectionNode(); ; parent = parent.StartOfSectionNode()) {
    if (parent.GetStartNodeType() === SwStartNodeType.SwFootnoteStartNode) return true;
    if (parent.StartOfSectionNode() === parent) return false;
  }
}

/** Converts one live table and its physical nested tables to paragraphs. @param table - Actual table node. @param delimiter - One UTF-16 separator or the paragraph delimiter. @param joins - Records native join boundaries for history. @param detached - Receives the removed structural owners. @returns First surviving paragraph for the shell. */
export function ConvertTableToText(
  table: SwTableNode,
  delimiter: string,
  joins: TableToTextJoin[],
  detached: SwNode[],
): SwTextNode {
  const nodes = table.GetNodes();
  const start = table.GetIndex();
  const tables: SwTableNode[] = [];
  CollectTableConversionOrder(table, tables);
  for (const current of tables) FlattenTable(current, delimiter, joins, detached);
  const first =
    nodes.at(start).GetTextNode() ??
    nodes
      .entries()
      .slice(start)
      .find(
        /** Provides a legal editing cursor if a converted cell starts with a non-text node. @param node - Connected content. @returns Whether text. */ (
          node,
        ): node is SwTextNode => node instanceof SwTextNode,
      );
  if (!first) throw new Error("Converted Writer table has no text cursor target.");
  return first;
}

/** Collects physical nested tables left to right before their parent, as the editing shell does. @param table - Current table section. @param tables - Ordered native tables for conversion. @returns Nothing. */
function CollectTableConversionOrder(table: SwTableNode, tables: SwTableNode[]): void {
  const nodes = table.GetNodes(),
    end = table.EndOfSectionIndex();
  for (let index = table.GetIndex() + 1; index < end; ++index) {
    const node = nodes.at(index);
    if (!(node instanceof SwTableNode)) continue;
    CollectTableConversionOrder(node, tables);
    index = node.EndOfSectionIndex();
  }
  tables.push(table);
}

/** Removes the actual cell and table boundaries, leaving original live content in the containing section. @param table - Table with already converted physical nested tables. @param delimiter - Conversion separator. @param joins - Undo boundary list. @param detached - Owned structural nodes removed from the array. @returns Nothing. */
function FlattenTable(
  table: SwTableNode,
  delimiter: string,
  joins: TableToTextJoin[],
  detached: SwNode[],
): void {
  const nodes = table.GetNodes(),
    store = nodes["nodeArray"],
    parent = table.StartOfSectionNode(),
    start = table.GetIndex(),
    end = table.EndOfSectionIndex();
  const wrappers = new Set<SwNode>([table, table.EndOfSectionNode()]);
  const boundaries = new Map<SwTableBox, { first?: SwTextNode; last?: SwTextNode }>();
  const lines = table.GetTable().GetTabLines();
  for (const line of lines) ReadLeafBoundaries(line);
  destroyTableFrames(table.GetTable());
  const content: SwNode[] = [];
  let following: SwNode = nodes.at(end + 1);
  // Process backward so borrowed structural indices retarget to a surviving following node.
  for (let i = end; i >= start; --i) {
    const node = nodes.at(i);
    if (wrappers.has(node)) {
      node.MoveNodeIndicesTo(following);
      detached.push(node);
    } else {
      if (node instanceof SwContentNode) node.DelFrames();
      if (wrappers.has(node.StartOfSectionNode())) node.SetStartOfSection(parent);
      content.push(node);
      following = node;
    }
  }
  store.splice(start, end - start + 1, ...content.reverse());
  for (const line of lines) JoinLine(line);
  const first = content.find(
    /** Locates the first original content owner for table page and break attributes. @param node - Original section member. @returns Whether a content node. */ (
      node,
    ): node is SwContentNode => node instanceof SwContentNode,
  );
  if (first)
    for (const which of [RES_BREAK, RES_PAGEDESC]) {
      const item = table.GetTable().GetFrameFormat().GetAttrSet().GetItemIfSet(which, false);
      if (item) first.SetAttr(item);
    }
  nodes.GetDoc().NotifyModelChange({ index: start, kind: "node-removed" });

  /** Collects actual leaf cell sections; anonymous lines contribute their own ordered leaf cells. @param line - Original model row. @returns Nothing. */
  function ReadLeafBoundaries(line: SwTableLine): void {
    for (const box of line.GetTabBoxes()) {
      const startNode = box.GetSttNd();
      if (startNode) {
        const endNode = startNode.EndOfSectionNode();
        const first = nodes.at(startNode.GetIndex() + 1).GetTextNode() ?? undefined;
        const last = nodes.at(endNode.GetIndex() - 1).GetTextNode() ?? undefined;
        wrappers.add(startNode);
        wrappers.add(endNode);
        boundaries.set(box, { ...(first ? { first } : {}), ...(last ? { last } : {}) });
      } else for (const child of box.GetTabLines()) ReadLeafBoundaries(child);
    }
  }

  /** Recreates a row and passes its final text to the containing anonymous box, as lcl_DelLine does. @param line - Actual row. @param last - Previous cell's last paragraph for an anonymous row. @returns Final original text owner if available. */
  function JoinLine(line: SwTableLine, last?: SwTextNode): SwTextNode | undefined {
    for (const box of line.GetTabBoxes()) {
      const boundary = boundaries.get(box);
      if (!boundary) {
        for (const child of box.GetTabLines()) last = JoinLine(child, last);
        continue;
      }
      const first = boundary.first;
      let end = boundary.last;
      if (
        delimiter !== "\n" &&
        last &&
        first &&
        last.GetIndex() + 1 === first.GetIndex() &&
        last.StartOfSectionNode() === first.StartOfSectionNode()
      ) {
        const offset = last.Len();
        last.InsertText(delimiter, offset, SwInsertFlags.EMPTYEXPAND);
        last.JoinNext();
        joins.push({ leading: last, following: first, offset });
        if (end === first) end = last;
      }
      last = end;
      last?.ResetAttr(RES_PARATR_ADJUST);
    }
    return last;
  }
}

/** Reattaches the original table and cell owners to the restored paragraph sequence. @param structure - Original ordered section and parent data. @param first - Start of the flattened range. @returns Nothing. */
export function RestoreTableToTextStructure(
  structure: readonly TableToTextStructure[],
  first: number,
): void {
  const root = structure[0]?.node;
  if (!(root instanceof SwTableNode)) throw new Error("Missing native table structure for undo.");
  const nodes = root.GetNodes(),
    store = nodes["nodeArray"];
  const survivors = structure.filter(
    /** Counts current array entries after the original joins are separated. @param entry - Original section entry. @returns Whether currently connected. */ ({
      node,
    }) => nodes.indexOfOrUndefined(node) !== undefined,
  ).length;
  for (const { node, parent } of structure) {
    if (node instanceof SwContentNode) node.DelFrames();
    node.SetStartOfSection(parent);
  }
  store.splice(
    first,
    survivors,
    ...structure.map(
      /** Restores native node order and matching sentinels. @param entry - Original section entry. @returns Actual original node. */ ({
        node,
      }) => node,
    ),
  );
  nodes.GetDoc().NotifyModelChange({ index: first, kind: "node-inserted" });
}
