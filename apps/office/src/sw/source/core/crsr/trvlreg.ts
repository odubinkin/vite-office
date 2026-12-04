/** @fileoverview Resolves native named section boundaries for Writer cursor travel. */
import type { SwSectionNode } from "../docnode/ndsect";
import type { SwNode } from "../docnode/node";
import type { SwTextNode } from "../txtnode/ndtxt";

/** Resolves the first or last visible paragraph of an attached section. @param section - Original enclosing section. @param start - True for its start. @returns Text boundary in the section. */
export function GetRegionBoundary(section: SwSectionNode, start: boolean): SwTextNode | undefined {
  const nodes = section.GetNodes();
  const begin = section.GetIndex();
  const end = section.EndOfSectionIndex();
  for (let at = start ? begin + 1 : end - 1; at > begin && at < end; at += start ? 1 : -1) {
    const text = nodes.at(at)?.GetTextNode();
    if (text && !text.IsInHiddenSection()) return text;
  }
  return undefined;
}

/** Finds the next or previous visible section using the native section sentinels. @param node - Original cursor node. @param forward - True to travel forward. @returns First content of a reachable section. */
export function FindRegion(node: SwNode, forward: boolean): SwTextNode | undefined {
  const nodes = node.GetNodes();
  const last = nodes.Count() - 1;
  const current = node.FindSectionNode();
  const boundary = !current
    ? node.GetIndex()
    : forward
      ? current.EndOfSectionIndex()
      : current.GetIndex() - 1;
  let at = boundary;
  for (let visited = 0; visited <= last; visited++) {
    const candidate = nodes.at(at);
    const section = forward
      ? candidate?.GetSectionNode()
      : candidate?.StartOfSectionNode().GetSectionNode();
    if (section) {
      const target =
        !section.GetSection().GetSectionData().hidden && GetRegionBoundary(section, true);
      if (target) return target;
    }
    at = (at + (forward ? 1 : last)) % (last + 1);
  }
  return undefined;
}
