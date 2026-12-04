/** @fileoverview Represented native Writer navigation element IDs and toolbox order. */

/** Navigation IDs from workctrl.hxx used by the active Writer view. */
export enum SwNavigationElement {
  Table = 20000,
  Frame = 20001,
  Graphic = 20007,
  Page = 20002,
  Section = 20005,
  Bookmark = 20006,
  Heading = 20009,
  Comment = 20013,
  RepeatSearch = 20014,
  IndexEntry = 20015,
}

/** Native toolbox entries in workctrl.cxx insertion order. */
export const navigationElements = [
  [SwNavigationElement.Table, "Table", "Previous table", "Next table"],
  [SwNavigationElement.Frame, "Frames", "Previous frame", "Next frame"],
  [SwNavigationElement.Graphic, "Images", "Previous graphic", "Next graphic"],
  [SwNavigationElement.Page, "Page", "Previous page", "Next page"],
  [SwNavigationElement.Heading, "Heading", "Previous heading", "Next heading"],
  [SwNavigationElement.Section, "Sections", "Previous section", "Next section"],
  [SwNavigationElement.Bookmark, "Bookmark", "Previous bookmark", "Next bookmark"],
  [SwNavigationElement.Comment, "Comment", "Previous Comment", "Next Comment"],
  [
    SwNavigationElement.RepeatSearch,
    "Repeat search",
    "Continue search backwards",
    "Continue search forward",
  ],
  [SwNavigationElement.IndexEntry, "Indexes", "Previous index entry", "Next index entry"],
] as const;

/** Admits only supported values of the native NavElement slot. @param value - Sent unsigned native ID. @returns Whether the element is represented. */
export function IsNavigationElement(value: number): value is SwNavigationElement {
  return navigationElements.some(
    /** Finds a native chooser entry with the requested ID. @param entry - Native tuple. @returns Whether its ID matches. */
    ([id]) => id === value,
  );
}
