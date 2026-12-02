/** @fileoverview Calc ODF TrackedChangesViewSettings scalar contract. */
import type { ViewItem } from "../../../../xmloff/source/core/DocumentSettingsContext";
import type { ScDocument } from "../../../inc/document";
import {
  FormatChangeRange,
  ParseChangeRanges,
  ScChangeDateMode,
  ScChangeViewSettings,
} from "../../core/tool/chgviset";

/** Original nested ODF view settings property. */
export const TRACKED_CHANGES_VIEW_SETTINGS = "TrackedChangesViewSettings";

/** Encodes the native settings property set for ODF or the existing document worker. @param doc - Workbook. @returns Settings properties, if set. */
export function WriteChangeViewSettings(doc: ScDocument): readonly ViewItem[] | undefined {
  const value = doc.GetChangeViewSettings();
  if (!value) return undefined;
  return [
    ["ShowChanges", value.showChanges],
    ["ShowAcceptedChanges", value.showAccepted],
    ["ShowRejectedChanges", value.showRejected],
    ["ShowChangesByDatetime", value.hasDate],
    ["ShowChangesByDatetimeMode", value.dateMode, "short"],
    ["ShowChangesByDatetimeFirstDatetime", value.firstDate || "0000-00-00", "datetime"],
    ["ShowChangesByDatetimeSecondDatetime", value.lastDate || "0000-00-00", "datetime"],
    ["ShowChangesByAuthor", value.hasAuthor],
    ["ShowChangesByAuthorName", value.author],
    ["ShowChangesByComment", value.hasComment],
    ["ShowChangesByCommentText", value.comment],
    ["ShowChangesByRanges", value.hasRange],
    [
      "ShowChangesByRangesList",
      Array.from(
        value.ranges,
        /** Uses the ODF reference convention. @param range - Accepted range. @returns ODF name. */ (
          range,
        ) => FormatChangeRange(doc, range, true),
      ).join(" "),
    ],
  ];
}

/** Reads the native settings property set after actual tab names become available. @param doc - Loaded workbook. @param values - Native properties. @returns Nothing. */
export function ReadChangeViewSettings(doc: ScDocument, values: readonly ViewItem[]): void {
  if (!values.length) return;
  const items = new Map(
    values.map(
      /** Reads the source property in original order. @param entry - Parsed setting. @returns Key-value pair. */ ([
        name,
        value,
      ]) => [name, value] as const,
    ),
  );
  /** Reads an original text property. @param key - Property name. @returns String value. */
  function string(key: string): string {
    const value = items.get(key);
    return typeof value === "string" ? value : "";
  }
  const settings = new ScChangeViewSettings();
  settings.showChanges = items.get("ShowChanges") === true;
  settings.showAccepted = items.get("ShowAcceptedChanges") === true;
  settings.showRejected = items.get("ShowRejectedChanges") === true;
  settings.hasDate = items.get("ShowChangesByDatetime") === true;
  const mode = items.get("ShowChangesByDatetimeMode");
  if (typeof mode === "number" && mode >= 0 && mode <= ScChangeDateMode.None)
    settings.dateMode = mode;
  settings.firstDate = string("ShowChangesByDatetimeFirstDatetime").replace(/^0000-00-00$/u, "");
  settings.lastDate = string("ShowChangesByDatetimeSecondDatetime").replace(/^0000-00-00$/u, "");
  settings.hasAuthor = items.get("ShowChangesByAuthor") === true;
  settings.author = string("ShowChangesByAuthorName");
  settings.hasRange = items.get("ShowChangesByRanges") === true;
  settings.ranges = ParseChangeRanges(doc, string("ShowChangesByRangesList"), 0, " ");
  settings.hasComment = items.get("ShowChangesByComment") === true;
  settings.comment = string("ShowChangesByCommentText");
  doc.SetChangeViewSettings(settings);
}
