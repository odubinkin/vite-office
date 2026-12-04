/** @fileoverview Writer document index insertion and native TOX name allocation. */
import { toInt32 } from "../../../../o3tl/inc/string_view";
import type { SwDoc } from "./doc";
import type { SwSectionNode } from "../docnode/ndsect";
import type { SwNode } from "../docnode/node";
import { SectionType, SwSectionData } from "../docnode/section";
import type { SwTOXBase, SwTOXType } from "../tox/tox";
import { SwTOXBaseSection } from "../inc/doctxm";
import type { SwTextTOXMark } from "../txtnode/atrtox";
import type { SwTextNode } from "../txtnode/ndtxt";
import { GetTextNodeExpandedText } from "../txtnode/ndtxt-hints";

/** Finds the original covering index by walking the named sections. @param node - Source document node. @returns Connected index descriptor if present. */
export function GetCurTOX(node: SwNode): SwTOXBase | undefined {
  for (
    let section = node.FindSectionNode();
    section;
    section = section.StartOfSectionNode().FindSectionNode()
  ) {
    const content = section.GetSection();
    if (content instanceof SwTOXBaseSection) return content.tox;
  }
  return undefined;
}

/** Allocates a document index name using the native type prefix and suffix scan. @param document - Owning document. @param type - Index type. @param requested - Authored name. @returns Name for the attached index. */
export function GetUniqueTOXBaseName(document: SwDoc, type: SwTOXType, requested: string): string {
  const names = new Set<string>();
  let sectionCount = 0;
  for (const node of document.GetNodes().entries()) {
    const section = node.GetSectionNode();
    if (!section) continue;
    sectionCount++;
    const data = section.GetSection().GetSectionData();
    if (data.type === SectionType.ToxContent) names.add(data.name);
  }
  if (requested && !names.has(requested)) return requested;
  const occupied = new Set<number>();
  for (const name of names) {
    if (!name.startsWith(type.name)) continue;
    const suffix = toInt32(name.slice(type.name.length));
    if (suffix > 0 && suffix <= sectionCount) occupied.add(suffix);
  }
  let suffix = 1;
  while (occupied.has(suffix)) suffix++;
  return type.name + suffix;
}

/** Inserts an empty index section or attaches its already imported contents. @param document - Owning document. @param before - Paragraph insertion boundary. @param descriptor - Index properties. @param last - Optional final selected block. @returns Attached native index node. */
export function InsertTableOf(
  document: SwDoc,
  before: SwNode,
  descriptor: SwTOXBase,
  last?: SwNode,
): SwSectionNode {
  const tox = descriptor.Clone(document.GetTOXType(descriptor.type.type, descriptor.type.name));
  tox.name = GetUniqueTOXBaseName(document, tox.type, tox.name);
  const data = new SwSectionData(SectionType.ToxContent, tox.name);
  const node = document.GetNodes().InsertTextSection(before, data, tox, last);
  node.GetSection().SetProtect(tox.protected);
  return node;
}

/** An attached index mark and its actual cursor destination. */
export interface SwTOXMarkContent {
  readonly mark: SwTextTOXMark;
  readonly node: SwTextNode;
  readonly offset: number;
}

/** Reads the alternative text or expands the original marked range. @param entry - Attached index mark. @returns Navigator label. */
export function GetTOXMarkText({ mark, node, offset }: SwTOXMarkContent): string {
  return (
    mark.GetAttr().alternativeText || GetTextNodeExpandedText(node, offset, mark.GetEnd() ?? offset)
  );
}

/** Collects attached original index marks in model order. @param document - Active Writer document. @returns Original marks and positions. */
export function GetTOXMarkContents(document: SwDoc): SwTOXMarkContent[] {
  const marks: SwTOXMarkContent[] = [];
  for (const node of document.GetNodes().entries()) {
    const paragraph = node.GetTextNode();
    if (!paragraph) continue;
    for (const mark of paragraph.GetpSwpHints()?.GetIndexMarks() ?? [])
      marks.push({ mark, node: paragraph, offset: mark.GetStart() });
  }
  return marks;
}

/** Locates the next attached mark with the same native type and text. @param document - Active Writer document. @param selected - Original mark supplied to TOX_SAME_NXT. @returns Following match or the supplied mark. */
export function GotoNextSameTOXMark(document: SwDoc, selected: SwTOXMarkContent): SwTOXMarkContent {
  const name = GetTOXMarkText(selected);
  const type = selected.mark.GetAttr().type;
  const marks = GetTOXMarkContents(document);
  const position = marks.findIndex(
    /** Finds the supplied hint independently of its text and offset. @param entry - Attached mark. @returns Whether this is the supplied mark. */
    (entry) => entry.mark === selected.mark,
  );
  return (
    marks.find(
      /** Admits the next visible mark of the original type and expanded text. @param entry - Attached mark. @param at - Position in model order. @returns Whether this entry is eligible. */
      (entry, at) =>
        at > position &&
        entry.mark.GetAttr().type === type &&
        !entry.node.IsInHiddenSection() &&
        GetTOXMarkText(entry) === name,
    ) ?? selected
  );
}
