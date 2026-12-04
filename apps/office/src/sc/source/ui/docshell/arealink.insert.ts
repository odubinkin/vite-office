/** @fileoverview Native Calc first insertion of registered external data without structural shifts. */
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScMarkData } from "../../../inc/markdata";
import { ScEditableTester } from "./editable";
import type { ScDocShell } from "./docsh";
import { ScAreaLink } from "./arealink";
import { GetLinkedAreaLayout } from "./arealink.source";
import {
  CreateAreaLinkClipboard,
  PasteAreaLink,
  RestoreAreaLinkContent,
  SnapshotAreaLinkContent,
} from "./arealink.paste";
import {
  RegisterAreaLink,
  ScUndoInsertAreaLink,
  ScUndoRemoveAreaLink,
  ScUndoUpdateAreaLink,
} from "../undo/undoblk.arealink";

/** Describes a selected external source file independently of the destination workbook. */
export interface ScLoadedAreaLinkSource {
  readonly file: string;
  readonly filter: string;
  readonly options: string;
  readonly document: ScDocument;
}

/** Inserts and populates a native area link, retaining separate registration and data history. @param shell - Active workbook. @param destination - Original cursor or selected range. @param selected - Whether the destination was explicitly marked. @param loaded - Detached workbook and source metadata. @param names - Selected semicolon-delimited ranges. @returns Whether accepted. */
export function InsertAreaLink(
  shell: ScDocShell,
  destination: ScRange,
  selected: boolean,
  loaded: ScLoadedAreaLinkSource,
  names: string,
): boolean {
  const doc = shell.GetDocument();
  const layout = GetLinkedAreaLayout(
    loaded.document,
    names,
    loaded.filter === "Text - txt - csv (StarCalc)",
    destination.aStart,
  );
  const { area, placements } = layout ?? { area: destination, placements: [] };
  if (selected && !destination.equals(area)) {
    shell.ErrorMessage(
      "The external data would require inserting or deleting cells in the selected range.",
    );
    return false;
  }
  const [left, top, tab, right, bottom] = area.GetVars();
  const canFit = doc.ValidColRow(right, bottom) && doc.CanFitBlock(destination, area);
  if (canFit) {
    const marks = new ScMarkData(doc.GetSheetLimits());
    marks.SelectOneTable(tab);
    const tester = ScEditableTester.CreateAndTestSelectedBlock(
      doc,
      left,
      top,
      right,
      bottom,
      marks,
    );
    if (!tester.IsEditable()) {
      shell.ErrorMessage(tester.GetMessageId());
      return false;
    }
  }

  const manager = doc.GetLinkManager();
  const existing = manager.GetLinks().filter(
    /** Finds external areas at the same source insertion position. @param candidate - Registered file client. @returns Whether replaced. */
    (candidate): candidate is ScAreaLink =>
      candidate instanceof ScAreaLink &&
      candidate.GetDestArea().aStart.equals(new ScAddress(left, top, tab)),
  );
  const link = new ScAreaLink(loaded.file, loaded.filter, loaded.options, names, destination, 0);
  const history = shell.GetUndoManager();
  const record = history.GetMaxUndoActionCount() > 0;
  /** Creates the native empty client before attempting the initial source update. @returns Nothing. */
  function register(): void {
    if (record && existing.length) history.EnterListAction("Insert Link");
    for (const previous of existing) {
      if (record) history.AddUndoAction(new ScUndoRemoveAreaLink(previous));
      manager.Remove(previous);
    }
    RegisterAreaLink(doc, link);
    if (record) {
      history.AddUndoAction(new ScUndoInsertAreaLink(link));
      if (existing.length) history.LeaveListAction();
    }
  }

  if (!canFit) {
    register();
    shell.ErrorMessage("Unable to insert rows");
    shell.SetDocumentModified();
    return true;
  }

  const clips: ScDocument[] = [];
  let undo: ScDocument | undefined;
  let redo: ScDocument | undefined;
  try {
    for (const placement of placements)
      clips.push(CreateAreaLinkClipboard(loaded.document, placement.source));
    undo = SnapshotAreaLinkContent(doc, area);
    PasteAreaLink(doc, area, placements, clips);
    if (!layout) {
      const message = unicode("The link could not be updated.");
      try {
        doc.SetString(area.aStart, message);
      } finally {
        message.dispose();
      }
    }
    if (record) redo = SnapshotAreaLinkContent(doc, area);
  } catch (error) {
    if (undo) RestoreAreaLinkContent(doc, area, undo);
    undo?.Dispose();
    redo?.Dispose();
    throw error;
  } finally {
    for (const clip of clips) clip.Dispose();
  }

  register();
  if (undo && redo) history.AddUndoAction(new ScUndoUpdateAreaLink(link, area, area, undo, redo));
  else undo?.Dispose();
  link.SetDestArea(area);
  shell.GetDocFunc().AdjustRowHeight(area, true, false);
  shell.SetDocumentModified();
  return true;
}
