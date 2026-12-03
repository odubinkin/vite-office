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

/** Original Writer update commands represented by the current field and page-formatting owners. */
export const writerUpdateCommands = {
  repaginate: ".uno:Repaginate",
  updateSelectedField: ".uno:UpdateSelectedField",
  updateFields: ".uno:UpdateFields",
} as const;

/** Original catalogs supplying the generated SDI slot declarations. */
export const sdiPaths = ["sw/sdi/swriter.sdi", "sfx2/sdi/sfx.sdi", "svx/sdi/svx.sdi"] as const;
/** Original headers supplying the HRC slot identities. */
export const macroPaths = [
  "include/svl/solar.hrc",
  "include/sfx2/sfxsids.hrc",
  "include/svx/svxids.hrc",
  "include/editeng/editids.hrc",
  "sw/inc/cmdid.h",
] as const;

/** Pinned menu and accelerator URLs for the supported Writer update commands. */
export const writerUpdateSpecs = [
  { commandUrl: writerUpdateCommands.repaginate },
  { commandUrl: writerUpdateCommands.updateSelectedField },
  {
    commandUrl: writerUpdateCommands.updateFields,
    sourceUrl: ".uno:UpdateFields?UnlockSoftFixed:bool=1",
    browserArguments: ["UnlockSoftFixed:SfxBoolItem"],
  },
] as const;
