/** @fileoverview Projects the native Navigator Sections and References content memberships. */
import { GetRegionBoundary } from "../../core/crsr/trvlreg";
import type { SwDoc } from "../../core/doc/doc";
import { ForEachRefMark } from "../../core/doc/doc.refmarks";
import type { SwSectionNode } from "../../core/docnode/ndsect";
import type { SwNode } from "../../core/docnode/node";
import { SectionType } from "../../core/docnode/section";
import type { SwTextNode } from "../../core/txtnode/ndtxt";
import type { SwNavigatorTarget } from "./content-members";

/** Tests the source list exclusion of index and index-header sections. @param section - Document section. @returns Whether it is an ordinary Navigator section. */
export function IsRegion(section: SwSectionNode): boolean {
  const type = section.GetSection().GetSectionData().type;
  return type !== SectionType.ToxContent && type !== SectionType.ToxHeader;
}

/** Projects an anchored section onto the outer fly anchor node, as native getYPos does. @param node - Original section start. @param endOfExtras - Boundary before ordinary document content. @returns Native document ordering position. */
function getYPos(node: SwNode, endOfExtras: number): number {
  const visited = new Set<SwNode>();
  let current = node;
  while (current.GetIndex() <= endOfExtras && !visited.has(current)) {
    visited.add(current);
    const anchor = current.GetFlyFormat()?.GetAnchor().GetAnchorNode();
    if (!anchor) break;
    current = anchor;
  }
  return current.GetIndex();
}

/** Reads the first attached reference mark at the caret in the native hint order. @param node - Current paragraph. @param offset - Content position. @returns Live reference item if one covers the position. */
export function GetReferenceAt(node: SwTextNode | null, offset: number) {
  return node
    ?.GetpSwpHints()
    ?.GetReferenceMarks()
    .find(
      /** Matches a marked range or its dummy character. @param hint - Stored reference. @returns Whether the caret is in the mark. */
      (hint) => offset >= hint.GetStart() && offset < (hint.GetEnd() ?? hint.GetStart() + 1),
    )
    ?.GetAttr();
}

/** Enumerates named targets using source section depth and reference-mark ownership. @param doc - Active Writer document. @param identity - Returns a stable identity for each original owner. @returns Native section and reference rows. */
export function GetNamedTargets(
  doc: SwDoc,
  identity: (owner: object) => string,
): readonly SwNavigatorTarget[] {
  const nodes = doc.GetNodes();
  const endOfExtras = nodes.GetEndOfExtras().GetIndex();
  const regions: SwNavigatorTarget[] = [];
  for (const node of nodes.entries()) {
    const region = node.GetSectionNode();
    if (!region || !IsRegion(region)) continue;
    const section = region.GetSection();
    const data = section.GetSectionData();
    const first = GetRegionBoundary(region, true);
    let level = 1;
    for (
      let parent = region.StartOfSectionNode().FindSectionNode();
      parent;
      parent = parent.StartOfSectionNode().FindSectionNode()
    )
      level++;
    regions.push({
      type: "section",
      id: identity(section.GetFormat()),
      title: data.name,
      level,
      node: first ?? region,
      offset: 0,
      region,
      invisible: !first,
      protected: section.IsProtect(),
      hidden: data.hidden && data.condHidden,
    });
  }
  regions.sort(
    /** Sorts regions by document and anchor position, with ancestors preceding nested sections. @param a - First named section. @param b - Second named section. @returns Source tree order. */
    (a, b) => getYPos(a.region ?? a.node, endOfExtras) - getYPos(b.region ?? b.node, endOfExtras),
  );
  for (const hint of ForEachRefMark(doc)) {
    const node = hint.GetTextNode();
    if (!node) continue;
    const owner = hint.GetAttr();
    regions.push({
      type: "reference",
      id: identity(owner),
      title: owner.GetRefName(),
      node,
      offset: hint.GetStart(),
      reference: owner,
      invisible: node.IsInHiddenSection(),
    });
  }
  return regions;
}
