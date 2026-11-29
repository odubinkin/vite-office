/** @fileoverview Compatibility exports for the Writer generator over shared office resource helpers. */
export * from "./office-ui-resource-model";

import type { ResourceNode } from "./office-ui-resource-model";

/** Expands a UNO menu-controller placement using its own pinned popup resource. @param nodes - Original containing resource nodes. @param menu - Controlled submenu and its parsed children. @returns Projected containing resource. */
export function expandWriterPopupController(
  nodes: readonly ResourceNode[],
  menu: Extract<ResourceNode, { kind: "menu" }>,
): readonly ResourceNode[] {
  return nodes.map(
    /** Replaces the control entry without moving neighboring menu items. @param node - Original placement. @returns Expanded placement. */
    (node) => {
      if (node.kind === "command" && node.commandUrl === menu.id) return menu;
      return node.kind === "menu"
        ? { ...node, items: expandWriterPopupController(node.items, menu) }
        : node;
    },
  );
}
