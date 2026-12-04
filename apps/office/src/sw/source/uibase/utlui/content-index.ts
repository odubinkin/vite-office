/** @fileoverview Projects native Writer TOX sections and their attached marks into the Navigator. */
import { CompareTOXBodyPositions, GetTOXBodyPosition } from "../../core/crsr/crstrvl";
import type { SwDoc } from "../../core/doc/doc";
import { GetTOXMarkContents, GetTOXMarkText, type SwTOXMarkContent } from "../../core/doc/doctxm";
import type { SwNode } from "../../core/docnode/node";
import { SwTOXBaseSection } from "../../core/inc/doctxm";
import { SwTOXElement, type SwTOXBase } from "../../core/tox/tox";
import type { SwTextTOXMark } from "../../core/txtnode/atrtox";
import type { SwTextNode } from "../../core/txtnode/ndtxt";

/** An index section with the first navigable paragraph and its source marks. */
interface SwTOXBaseContent {
  readonly index: SwTOXBase;
  readonly section: SwNode;
  readonly first: SwTextNode | undefined;
  readonly marks: readonly SwTOXMarkContent[];
}

/** Enumerates document indexes and their type-owned source marks. @param document - Active Writer document. @returns Connected index sections in document order. */
function GetTOXBaseContents(document: SwDoc): readonly SwTOXBaseContent[] {
  const nodes = document.GetNodes();
  const indexes: SwTOXBaseContent[] = [];
  for (const node of nodes.entries()) {
    const section = node.GetSectionNode();
    const content = section?.GetSection();
    if (!section || !(content instanceof SwTOXBaseSection)) continue;
    let first: SwTextNode | undefined;
    for (let at = section.GetIndex() + 1; !first && at < section.EndOfSectionIndex(); at++)
      first = nodes.at(at)?.GetTextNode() ?? undefined;
    indexes.push({ index: content.tox, section, first, marks: [] });
  }
  const marksByType = new Map<SwTOXBase["type"], SwTOXMarkContent[]>();
  for (const { index } of indexes)
    if (index.createType & SwTOXElement.Mark) marksByType.set(index.type, []);
  if (marksByType.size === 0) return indexes;
  for (const entry of GetTOXMarkContents(document)) {
    const type = entry.mark.GetAttr().type;
    if (type) marksByType.get(type)?.push(entry);
  }
  for (const marks of marksByType.values())
    marks.sort(
      /** Matches the native body-anchor projection of mark positions. @param a - First mark. @param b - Second mark. @returns Position order. */
      (a, b) =>
        CompareTOXBodyPositions(
          GetTOXBodyPosition(a.node, a.offset),
          GetTOXBodyPosition(b.node, b.offset),
        ),
    );
  return indexes.map(
    /** Attaches marks only to indexes generated from marks of the same native type. @param entry - Connected index. @returns Index and its original marks. */
    (entry) =>
      entry.index.createType & SwTOXElement.Mark
        ? { ...entry, marks: marksByType.get(entry.index.type) ?? [] }
        : entry,
  );
}

/** Finds the owned mark under a document caret. @param node - Current paragraph. @param offset - Current content offset. @returns Attached mark, if any. */
export function GetTOXMarkAt(
  node: SwTextNode | null | undefined,
  offset: number,
): SwTextTOXMark | undefined {
  const marks = node?.GetpSwpHints()?.GetIndexMarks() ?? [];
  for (let i = marks.length - 1; i >= 0; i--) {
    const hint = marks[i];
    if (hint && offset >= hint.GetStart() && offset < (hint.GetEnd() ?? hint.GetStart() + 1))
      return hint;
  }
  return undefined;
}

/** Live Navigator target backed by a native index or its attached mark. */
export interface SwTOXIndexTarget {
  readonly type: "index";
  readonly id: string;
  readonly title: string;
  readonly node: SwNode;
  readonly offset: number;
  readonly level: number;
  readonly invisible: boolean;
  readonly index?: SwTOXBase;
  readonly indexMark?: SwTOXMarkContent;
}

/** Projects the original TOX sections and their nested member marks. @param document - Active Writer document. @param identity - Stable tree identity of an original owner. @returns Live Navigator targets. */
export function GetIndexTargets(
  document: SwDoc,
  identity: (owner: object) => string,
): SwTOXIndexTarget[] {
  const entries: SwTOXIndexTarget[] = [];
  for (const { index, section, first, marks } of GetTOXBaseContents(document)) {
    const id = identity(index);
    const invisible = !first || first.IsInHiddenSection();
    entries.push({
      type: "index",
      id,
      title: index.title || index.name,
      node: first ?? section,
      offset: 0,
      level: 1,
      index,
      invisible,
    });
    for (const mark of marks)
      entries.push({
        type: "index",
        id: `${id}:${identity(mark.mark.GetAttr())}`,
        title: GetTOXMarkText(mark),
        node: mark.node,
        offset: mark.offset,
        level: 2,
        indexMark: mark,
        invisible: invisible || mark.node.IsInHiddenSection(),
      });
  }
  return entries;
}
