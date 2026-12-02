/** @fileoverview Original Show Changes reference dialog state and document settings handoff. */
import type { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScChangeTrack } from "../../core/tool/chgtrack";
import {
  FormatChangeRange,
  FormatChangeDateTime,
  ParseChangeRanges,
  ScChangeViewSettings,
} from "../../core/tool/chgviset";
import { GetChangeAuthors } from "../view/viewutil.changes";

/** Retains the original workbook, loaded track and initial display filter. */
export class ScHighlightChgDlg {
  readonly settings: ScChangeViewSettings;
  readonly authors: string[];

  /** Copies the view criteria and author choices. @param document - Workbook. @param track - Current change history. @param tab - Active sheet. @returns New dialog state. */
  constructor(
    readonly document: ScDocument,
    readonly track: ScChangeTrack,
    private readonly tab: number,
  ) {
    this.settings = new ScChangeViewSettings(document.GetChangeViewSettings());
    this.authors = GetChangeAuthors(track);
    this.settings.author ||= this.authors[0] ?? "";
    const now = FormatChangeDateTime(new Date());
    this.settings.firstDate ||= now;
    this.settings.lastDate ||= now;
  }

  /** Formats an absolute reference for the source range edit. @param range - Pointed worksheet range. @returns Reference text. */
  Format(range: ScRange): string {
    return FormatChangeRange(this.document, range);
  }

  /** Produces the original normalized result of pressing OK. @param draft - Accepted filters. @param name - Selected reference spelling. @returns Settings snapshot. */
  GetResult(draft: ScChangeViewSettings, name: string): ScChangeViewSettings {
    const result = new ScChangeViewSettings(draft);
    result.ranges = ParseChangeRanges(this.document, name, this.tab);
    result.AdjustDateMode(this.track);
    return result;
  }
}
