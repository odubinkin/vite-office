/** @fileoverview Copy branch of the native worksheet MoveBlockOperation. */
import { ScRange, type ScAddress } from "../../../inc/address";
import { ScClipParam } from "../../../inc/clipparam";
import { ScDocument, ScDocumentMode } from "../../../inc/document";
import { InsertDeleteFlags } from "../../../inc/global";
import { ScMarkData } from "../../../inc/markdata";
import { ScRangeList } from "../../../inc/rangelst";
import type { ScDocShell } from "../docshell/docsh";
import { ScEditableTester } from "../docshell/editable";
import { ScUndoPaste } from "../undo/undoblk";

const copyFlags = (InsertDeleteFlags.CONTENTS | InsertDeleteFlags.ATTRIB) as InsertDeleteFlags;
const undoFlags = (copyFlags | InsertDeleteFlags.NOCAPTIONS) as InsertDeleteFlags;

/** Keeps the native copy label while reusing its owned destination snapshots. */
class ScUndoCopyBlock extends ScUndoPaste {
  /** Returns the original drag-and-drop copy label. @returns History label. */
  override GetComment(): string {
    return "Copy";
  }
}

/** Copies a source block through native clipboard storage, including overlapping source and target. */
export class MoveBlockOperation {
  /** Captures the source rectangle and copy target. @param shell - Actual workbook shell. @param source - Source rectangle. @param target - Target upper-left address. @param record - Whether to record a separate Copy history action. @returns Operation. */
  constructor(
    private readonly shell: ScDocShell,
    private readonly source: ScRange,
    private readonly target: ScAddress,
    private readonly record = true,
  ) {}

  /** Runs the original fixed single-sheet copy branch with native clipboard and history owners. @returns Whether copying completed. */
  Run(): boolean {
    const { shell, source, target } = this;
    const doc = shell.GetDocument();
    const tab = target.Tab();
    const clip = new ScDocument(ScDocumentMode.SCDOCMODE_CLIP);
    try {
      clip.ResetClip(doc, source.aStart.Tab());
      clip.SetGrammar(doc.GetGrammar());
      doc.CopyToDocument(source, copyFlags, false, clip);
      clip.SetClipParam(new ScClipParam(source, false));
      const columns: [number] = [0];
      const rows: [number] = [0];
      clip.GetClipArea(columns, rows, false);
      const right = target.Col() + columns[0];
      const bottom = target.Row() + rows[0];
      if (!doc.FetchTable(tab) || !doc.ValidColRow(right, bottom)) {
        shell.ErrorMessage("There is not enough space on the sheet to paste the data.");
        return false;
      }
      const tester = ScEditableTester.CreateAndTestBlock(
        doc,
        tab,
        target.Col(),
        target.Row(),
        right,
        bottom,
      );
      if (!tester.IsEditable()) {
        shell.ErrorMessage(tester.GetMessageId());
        return false;
      }
      const destination = new ScRange(target.Col(), target.Row(), tab, right, bottom, tab);
      const marks = new ScMarkData(doc.GetSheetLimits());
      marks.SelectOneTable(tab);
      marks.SetMarkArea(destination);
      const before = new ScDocument(ScDocumentMode.SCDOCMODE_UNDO);
      before.InitUndo(doc, tab, tab);
      doc.CopyToDocument(destination, undoFlags, false, before);
      const history = new ScUndoCopyBlock(
        shell,
        new ScRangeList(destination),
        marks,
        before,
        null,
        undoFlags,
        null,
        false,
      );
      try {
        doc.CopyFromClip(destination, marks, copyFlags, null, clip, true, false, false);
      } catch (error) {
        try {
          history.Undo();
        } finally {
          history.Dispose();
        }
        throw error;
      }
      if (this.record) shell.GetUndoManager().AddUndoAction(history);
      else history.Dispose();
      return true;
    } finally {
      clip.Dispose();
    }
  }
}
