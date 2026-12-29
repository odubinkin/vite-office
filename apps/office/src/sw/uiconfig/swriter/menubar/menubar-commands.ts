/** @fileoverview Adapts the generated pinned Writer menubar graph to presentation types. */

import { WRITER_AVAILABLE_PARAGRAPH_STYLE_POOL } from "../../../inc/poolfmt";
import type { WriterMenuItemPlacement, WriterMenuPlacement } from "../ui-resource";
import { getWriterCommandResource } from "../writer-command-resources";
import generated from "../writer-ui.generated.json" with { type: "json" };

/** All stable supported command aliases are generated from the one resource manifest. */
export const WRITER_COMMAND_IDS = generated.commandAliases;

/** Creates a stable parameterized StyleApply URL. @param styleId - Model style ID. @returns Command URL. */
export function getWriterParagraphStyleCommandId(styleId: string): string {
  const style = WRITER_AVAILABLE_PARAGRAPH_STYLE_POOL.find(
    /** Matches a Writer style identity. @param candidate - Pool style. @returns Whether IDs match. */ (
      candidate,
    ) => candidate.id === styleId,
  );
  if (style === undefined) throw new Error(`Unknown Writer paragraph style: ${styleId}`);
  const programmaticName = style.name;
  return `${WRITER_COMMAND_IDS.styleApply}?Style:string=${encodeURIComponent(programmaticName)}&FamilyName:string=ParagraphStyles`;
}

/** Inventory projection generated from the supported command manifest. */
export const writerUserCommands: readonly Readonly<{
  capabilityId: `CAP-${string}`;
  id: string;
  label: string;
}>[] = generated.commandInventory.map(
  /** Projects one generated inventory record. @param record - Generated capability mapping. @returns Public inventory entry. */ ({
    capabilityId,
    commandUrl,
  }) => ({
    capabilityId: capabilityId as `CAP-${string}`,
    id: commandUrl,
    label: getWriterCommandResource(commandUrl).label,
  }),
);

/** Structural view of recursive nodes inferred too broadly from generated JSON. */
type GeneratedMenuNode =
  | Readonly<{ kind: "command"; commandUrl: string; mnemonic?: string }>
  | Readonly<{ kind: "separator" }>
  | GeneratedMenu;

/** One generated recursive menu. */
interface GeneratedMenu {
  readonly mnemonic?: string;
  readonly id: string;
  readonly items: readonly GeneratedMenuNode[];
  readonly kind: "menu";
  readonly label: string;
}

const generatedMenubar = generated.surfaces.menubar as unknown as readonly GeneratedMenu[];

/** Converts generated resource nodes and expands the bounded StyleApply collection. @param nodes - Generated nodes. @param contextualLabels - Whether the native menu asks for ContextLabel. @param stylesMenu - Whether to use the Designer command context label. @returns Presentation placements. */
function adaptItems(
  nodes: readonly GeneratedMenuNode[],
  contextualLabels = false,
  stylesMenu = false,
): readonly WriterMenuItemPlacement[] {
  return nodes.flatMap(
    /** Adapts one generated menu node. @param node - Generated node. @returns Presentation placements. */ (
      node,
    ): readonly WriterMenuItemPlacement[] => {
      if (node.kind === "separator") return [{ kind: "separator" }];
      if (node.kind === "command") {
        const commandUrl = node.commandUrl;
        if (commandUrl === WRITER_COMMAND_IDS.styleApply)
          return WRITER_AVAILABLE_PARAGRAPH_STYLE_POOL.map(
            /** Expands one style. @param style - Pool style. @returns Parameterized placement. */ (
              style,
            ) => ({
              commandId: getWriterParagraphStyleCommandId(style.id),
              kind: "command" as const,
            }),
          );
        const resource = getWriterCommandResource(commandUrl);
        return [
          {
            commandId: commandUrl,
            mnemonic: node.mnemonic,
            kind: "command",
            ...(resource.showsDialog ? { showsDialog: true } : {}),
            ...((contextualLabels ||
              commandUrl === WRITER_COMMAND_IDS.insertSection ||
              (stylesMenu && commandUrl === WRITER_COMMAND_IDS.manageStyles)) &&
            resource.popupLabel
              ? { label: resource.popupLabel }
              : {}),
          },
        ];
      }
      return [
        {
          ...([WRITER_COMMAND_IDS.objectAlign, WRITER_COMMAND_IDS.anchorMenu].includes(node.id)
            ? { commandId: node.id }
            : {}),
          id: resourceId(node.id),
          items: adaptItems(node.items, node.id === WRITER_COMMAND_IDS.anchorMenu),
          kind: "submenu",
          label: node.label,
          mnemonic: node.mnemonic,
        },
      ];
    },
  );
}

/** Converts an upstream URL into a stable DOM-safe presentation key. @param value - Resource URL. @returns DOM key. */
function resourceId(value: string): string {
  return value
    .replace(/^\.uno:/, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .toLowerCase();
}

/** Complete supported menubar, filtered and ordered by the generated upstream graph. */
export const writerMenuPlacements: readonly WriterMenuPlacement[] = generatedMenubar.map(
  /** Adapts one generated top-level menu. @param menu - Generated menu. @returns Presentation menu. */ (
    menu,
  ) => {
    return {
      id: resourceId(menu.id),
      items: adaptItems(menu.items, false, resourceId(menu.id) === "formatstylesmenu"),
      label: menu.label,
      mnemonic: menu.mnemonic,
    };
  },
);

/** Collects nested command IDs in generated resource order. @param items - Menu items. @returns Command IDs. */
function collectCommandIds(items: WriterMenuPlacement["items"]): string[] {
  return items.flatMap(
    /** Collects one menu node. @param item - Menu item. @returns Nested command IDs. */ (
      item,
    ): string[] =>
      item.kind === "command"
        ? [item.commandId]
        : item.kind === "submenu"
          ? collectCommandIds(item.items)
          : [],
  );
}

export const writerMenuCommandIds = writerMenuPlacements.flatMap(
  /** Collects one generated menu. @param menu - Menu placement. @returns Command IDs. */ (menu) =>
    collectCommandIds(menu.items),
);

/** Supported native popup graphs generated in pinned resource order, sharing the existing recursive placement adapter. */
const writerPopupPlacements = new Map<string, readonly WriterMenuItemPlacement[]>([
  [
    "insertfield",
    adaptItems(generated.surfaces.popupInsertField as unknown as readonly GeneratedMenuNode[]),
  ],
  ["text", adaptItems(generated.surfaces.popupText as unknown as readonly GeneratedMenuNode[])],
  ["table", adaptItems(generated.surfaces.popupTable as unknown as readonly GeneratedMenuNode[])],
  [
    "frame",
    adaptItems(generated.surfaces.popupFrame as unknown as readonly GeneratedMenuNode[], true),
  ],
  [
    "graphic",
    adaptItems(generated.surfaces.popupGraphic as unknown as readonly GeneratedMenuNode[], true),
  ],
]);

/** Resolves an original interface resource name without inventing a fallback for missing registrations. @param resourceName - Original native popup resource. @returns Generated supported placements, or no registered graph. */
export function getWriterPopupMenuPlacements(
  resourceName: string,
): readonly WriterMenuItemPlacement[] | undefined {
  return writerPopupPlacements.get(resourceName);
}
