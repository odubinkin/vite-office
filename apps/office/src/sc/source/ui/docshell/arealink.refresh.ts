/** @fileoverview Native structural ScAreaLink refresh from an independently loaded document. */
import { SC_TEXT_CSV_FILTER_NAME } from "../../../inc/global";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import type { ScDocShell } from "./docsh";
import type { ScAreaLink } from "./arealink";
import { GetLinkedAreaLayout } from "./arealink.source";
import {
  CreateAreaLinkClipboard,
  PasteAreaLink,
  RestoreAreaLinkContent,
  SnapshotAreaLinkContent,
} from "./arealink.paste";
import { ScUndoUpdateAreaLink } from "../undo/undoblk.arealink";
import type { ScDocument } from "../../../inc/document";
import { ScRange } from "../../../inc/address";

/** The admitted source properties used by both the first update and a later refresh. */
interface AreaLinkRefreshSource {
  readonly file: string;
  readonly filter: string;
  readonly options: string;
}

/** Refreshes an existing link and moves neighboring cells if the external range changed size. @param this - Native area link. @param shell - Receiving workbook. @param loaded - Source file opened in a separate shell. @param file - New or existing file reference. @returns Whether the native update was applied. */
export function RefreshAreaLink(
  this: ScAreaLink,
  shell: ScDocShell,
  loaded: ScDocShell,
  file: string,
): boolean {
  const doc = shell.GetDocument();
  const manager = doc.GetLinkManager();
  const medium = loaded.GetMedium();
  const filter = medium.filterId;
  if (!file || !filter || !manager.GetLinks().includes(this)) return false;

  const source = loaded.GetDocument();
  const names = this.GetSource();
  const options = medium.filterOptions || (filter === this.GetFilter() ? this.GetOptions() : "");
  const before = new ScRange(this.GetDestArea());
  const layout = GetLinkedAreaLayout(
    source,
    names,
    filter === SC_TEXT_CSV_FILTER_NAME,
    before.aStart,
  );
  const area = layout?.area ?? before;
  if (!doc.ValidColRow(area.aEnd.Col(), area.aEnd.Row()) || !doc.CanFitBlock(before, area)) {
    shell.ErrorMessage("Unable to insert rows");
    return false;
  }

  return ApplyAreaLinkRefresh(shell, this, source, { file, filter, options }, layout, true);
}

/** Clears or resizes an admitted region and pastes its native source clips. @param shell - Receiving workbook. @param link - Original area client. @param source - Loaded source workbook. @param settings - Source file properties. @param layout - Native destination and source placements. @param withInsert - Whether neighboring cells move. @param register - Records initial link registration before update history. @returns Whether the admitted refresh was applied. */
export function ApplyAreaLinkRefresh(
  shell: ScDocShell,
  link: ScAreaLink,
  source: ScDocument,
  settings: AreaLinkRefreshSource,
  layout: ReturnType<typeof GetLinkedAreaLayout>,
  withInsert: boolean,
  register?: () => void,
): boolean {
  const doc = shell.GetDocument();
  const before = new ScRange(link.GetDestArea());
  const { area, placements } = layout ?? { area: before, placements: [] };
  const resized = withInsert && !before.equals(area);
  const previous = withInsert ? before : area;
  const history = shell.GetUndoManager();
  const clips: ScDocument[] = [];
  let undo: ScDocument | undefined;
  let redo: ScDocument | undefined;
  let applied = false;
  try {
    for (const placement of placements)
      clips.push(CreateAreaLinkClipboard(source, placement.source));
    undo = SnapshotAreaLinkContent(doc, previous, resized);
    if (withInsert) doc.FitBlock(before, area);
    applied = true;
    PasteAreaLink(doc, area, placements, clips, !withInsert);
    if (!layout) {
      const message = unicode("The link could not be updated.");
      try {
        doc.SetString(area.aStart, message);
      } finally {
        message.dispose();
      }
    }
    if (history.GetMaxUndoActionCount() > 0) redo = SnapshotAreaLinkContent(doc, area);
  } catch (error) {
    if (applied && undo) {
      if (withInsert) doc.FitBlock(area, before);
      RestoreAreaLinkContent(doc, previous, undo, resized);
    }
    undo?.Dispose();
    redo?.Dispose();
    throw error;
  } finally {
    for (const clip of clips) clip.Dispose();
  }

  register?.();
  if (undo && redo)
    history.AddUndoAction(
      new ScUndoUpdateAreaLink(link, before, area, undo, redo, settings, withInsert),
    );
  else undo?.Dispose();
  link.SetSource(settings.file, settings.filter, settings.options, link.GetSource());
  link.SetDestArea(area);
  link.SetSourceAvailable(true);
  shell.GetDocFunc().AdjustRowHeight(area, true, false);
  shell.SetDocumentModified();
  return true;
}
