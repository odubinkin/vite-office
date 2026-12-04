/** @fileoverview Collects the connected native content members of the Writer Navigator. */
import { GetFlyFrameFormats } from "../../core/doc/docfly";
import type { SwSectionNode } from "../../core/docnode/ndsect";
import type { SwNode } from "../../core/docnode/node";
import type { SwFlyFrameFormat } from "../../core/layout/atrfrm";
import type { SwTable } from "../../core/table/swtable";
import type { SwFormatField } from "../../../inc/fmtfld";
import type { SwFormatRefMark } from "../../core/txtnode/atrref";
import { SwTextNode } from "../../core/txtnode/ndtxt";
import type { SwTextINetFormat } from "../../core/txtnode/txtatr2";
import type { SwWrtShell } from "../wrtsh/wrtsh1";
import { SwPostItFieldType } from "../../core/fields/docufld";
import type { SwNavigatorContent, SwNavigatorContentType } from "./content";
import { GetIndexTargets, type SwTOXIndexTarget } from "./content-index";
import { GetURLFieldContents } from "./content-hyperlink";
import { GetNamedTargets } from "./content-named";

/** Internal target borrows its registered owner until the next snapshot. */
export interface SwNavigatorTarget extends SwNavigatorContent {
  readonly type: SwNavigatorContentType;
  readonly node: SwNode;
  readonly offset: number;
  readonly hyperlink?: SwTextINetFormat;
  readonly comment?: SwFormatField;
  readonly fly?: SwFlyFrameFormat;
  readonly region?: SwSectionNode;
  readonly reference?: SwFormatRefMark;
  readonly indexMark?: SwTOXIndexTarget["indexMark"];
  readonly index?: SwTOXIndexTarget["index"];
}

const naturalNameOrder = new Intl.Collator(undefined, { numeric: true });

/** Orders native names naturally, with document order retained for ties. @param first - First content row. @param second - Second content row. @returns Name comparison. */
export function CompareContentNames(first: SwNavigatorContent, second: SwNavigatorContent): number {
  return naturalNameOrder.compare(first.title, second.title);
}

/** Collects native Navigator rows with the original document and presentation owners. @param shell - Active Writer shell. @param identity - Stable identity for a native owner. @returns Live tree rows. */
export function GetContentTargets(
  shell: SwWrtShell,
  identity: (owner: object) => string,
): SwNavigatorTarget[] {
  const document = shell.GetDoc();
  const entries: SwNavigatorTarget[] = [];
  for (const node of document.GetNodes().GetOutLineNds().entries()) {
    entries.push({
      type: "outline",
      id: identity(node),
      title: node.GetText().replace(/\s+/g, " ").trim(),
      level: node.GetAttrOutlineLevel(),
      node,
      offset: 0,
    });
  }
  for (const table of document.GetTables()) {
    const node = GetTableStart(table);
    if (node)
      entries.push({
        type: "table",
        id: identity(table),
        title: table.GetName(),
        node,
        offset: 0,
      });
  }
  const flies = GetFlyFrameFormats(document);
  flies.sort(
    /** Orders fly rows by their physical top, retaining the anchor order for unformatted objects. @param first - First fly. @param second - Second fly. @returns Sort order. */
    (first, second) => {
      const a = shell.GetFlyPosition(first.format),
        b = shell.GetFlyPosition(second.format);
      return a && b
        ? a.y - b.y
        : a
          ? -1
          : b
            ? 1
            : (first.anchor ?? first.section).GetIndex() -
              (second.anchor ?? second.section).GetIndex();
    },
  );
  for (const { format, type, anchor, section } of flies) {
    entries.push({
      type,
      id: identity(format),
      title: format.GetName(),
      node: anchor ?? section,
      offset: format.GetAnchor().GetAnchorContentOffset(),
      fly: format,
    });
  }
  for (const bookmark of document.GetIDocumentMarkAccess().GetBookmarks()) {
    const point = bookmark.GetMarkStart();
    const node = point.GetNode();
    if (node instanceof SwTextNode)
      entries.push({
        type: "bookmark",
        id: identity(bookmark),
        title: bookmark.GetName(),
        node,
        offset: point.GetContentIndex(),
      });
  }
  for (const { text, attribute } of GetURLFieldContents(document)) {
    const node = attribute.GetpTextNode();
    if (!node) continue;
    entries.push({
      type: "hyperlink",
      id: identity(attribute),
      title: text,
      node,
      offset: attribute.GetStart(),
      hyperlink: attribute,
    });
  }
  for (const comment of SwPostItFieldType.Get(document).GatherFields()) {
    const hint = comment.GetTextField();
    const node = hint?.GetTextNode();
    if (!hint || !node) continue;
    entries.push({
      type: "comment",
      id: identity(comment),
      title: comment
        .GetField()
        .GetPar2()
        .replace(/[\n\r]/gu, " "),
      node,
      offset: hint.GetStart(),
      comment,
    });
  }
  return [
    ...entries,
    ...GetNamedTargets(document, identity),
    ...GetIndexTargets(document, identity),
  ];
}

/** Resolves the first content node of an original table row. @param table - Registered table owner. @param row - First or current follow row. @returns First cell text node. */
export function GetTableStart(table: SwTable, row = 0): SwTextNode | undefined {
  let box = table.GetTabLines()[row]?.GetTabBoxes()[0];
  while (box && !box.GetSttNd()) box = box.GetTabLines()[0]?.GetTabBoxes()[0];
  const start = box?.GetSttNd();
  if (!start) return undefined;
  const nodes = start.GetNodes();
  for (let index = start.GetIndex() + 1; index < start.EndOfSectionIndex(); ++index) {
    const node = nodes.at(index);
    if (node instanceof SwTextNode) return node;
  }
  return undefined;
}
