/** @fileoverview Projects document-owned Navigator contents into accessible tree rows. */
import type {
  SwNavigatorContentGroup,
  SwNavigatorContentType,
} from "../../source/uibase/utlui/content";

/** One visible original content tree row and its keyboard ancestry. */
export interface NavigatorRow {
  readonly id: string;
  readonly title: string;
  readonly type: SwNavigatorContentType;
  readonly level: number;
  readonly group: boolean;
  readonly parent?: string;
  readonly children?: boolean;
  readonly invisible?: boolean;
  readonly protected?: boolean;
  readonly hidden?: boolean;
  readonly indent?: number;
}

const contentTitles = {
  outline: "Headings",
  table: "Tables",
  frame: "Frames",
  graphic: "Images",
  bookmark: "Bookmarks",
  section: "Sections",
  hyperlink: "Hyperlinks",
  reference: "References",
  index: "Indexes",
  comment: "Comments",
} as const;

/** Projects the native content hierarchy and retains the requested outline depth. @param groups - Native content roots. @param collapsed - Retained closed entries. @param root - Optional content-navigation root. @param label - Original localized text. @returns Visible rows. */
export function getRows(
  groups: readonly SwNavigatorContentGroup[],
  collapsed: ReadonlySet<string>,
  root: SwNavigatorContentType | undefined,
  label: (key: string, fallback: string) => string,
): NavigatorRow[] {
  const rows: NavigatorRow[] = [];
  for (const { type, contents: entries, alphabetical } of groups) {
    if (root && root !== type) continue;
    const group: NavigatorRow = {
      type,
      group: true,
      id: type,
      title: label(type, contentTitles[type]),
      level: 1,
      children: entries.length > 0,
      invisible: (type === "reference" || type === "section") && entries.length === 0,
    };
    rows.push(group);
    if (collapsed.has(group.id)) continue;
    const ancestors: { row: NavigatorRow; sourceLevel: number; hidden: boolean }[] = [
      { row: group, sourceLevel: 0, hidden: false },
    ];
    entries.forEach(
      /** Keeps heading, section and index rows within their native hierarchy. @param entry - Current content entry. @param index - Position in the filtered root. @returns Nothing. */
      (entry, index) => {
        const sourceLevel = alphabetical ? 1 : (entry.level ?? 1);
        while (ancestors.length > 1 && (ancestors.at(-1)?.sourceLevel ?? 0) >= sourceLevel)
          ancestors.pop();
        const parent = ancestors.at(-1) ?? { row: group, sourceLevel: 0, hidden: false };
        const row: NavigatorRow = {
          type,
          group: false,
          id: entry.id,
          title: entry.title || (type === "outline" ? label("empty-heading", "Empty heading") : ""),
          parent: parent.row.id,
          level: parent.row.level + 1,
          children: !alphabetical && (entries[index + 1]?.level ?? 0) > sourceLevel,
          invisible: entry.invisible ?? false,
          protected: entry.protected ?? false,
          hidden: entry.hidden ?? false,
          indent: alphabetical && type === "section" ? (entry.level ?? 1) - 1 : 0,
        };
        const hidden = parent.hidden || collapsed.has(parent.row.id);
        if (!hidden) rows.push(row);
        if (row.children) ancestors.push({ row, sourceLevel, hidden });
      },
    );
  }
  return rows;
}

/** Expands the native path to each retained or tracked row. @param entries - Complete tree within the root and outline depth. @param ids - Rows to reveal. @param collapsed - Current closed entries. @returns Updated closed entries. */
export function expandAncestors(
  entries: readonly NavigatorRow[],
  ids: readonly string[],
  collapsed: ReadonlySet<string>,
): ReadonlySet<string> {
  const byId = new Map(
    entries.map(
      /** Indexes the current tree parents. @param row - Native content entry. @returns Identity and entry. */
      (row) => [row.id, row],
    ),
  );
  const next = new Set(collapsed);
  for (const id of ids) {
    let parent = byId.get(id)?.parent;
    while (parent) {
      next.delete(parent);
      parent = byId.get(parent)?.parent;
    }
  }
  return next.size === collapsed.size ? collapsed : next;
}
