/** @fileoverview Structural insertion markers from tblrwcl.cxx and swnewtable.cxx. */
import { SvxPrintItem } from "../../../../editeng/inc/prntitem";
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { DateTime } from "../../../../tools/source/datetime/datetime";
import { CH_TXT_TRACKED_DUMMY_CHAR, RES_PRINT } from "../../../inc/hintids";
import { SwInsertFlags } from "../../../inc/IDocumentContentOperations";
import { SwPosition } from "../crsr/pam";
import type { SwDoc } from "../doc/doc";
import { SwRedlineData } from "../doc/docredln";
import type { SwTableBox } from "../table/swtable";
import { SwUndoRedlineEntries } from "./unredln-entries";

/** Shares the original change identities with the table action across repeated insertion. */
export class SwTableInsertionRedlines {
  private readonly timestamp = new DateTime(DateTime.SYSTEM);
  private readonly entries = new SwUndoRedlineEntries();
  private ordinal = 0;

  /** Captures the recording author once. @param author - Native author index. */
  private constructor(private readonly author: number) {}

  /** Captures the original recording mode independently of later toggles. @param doc - Writer document. @returns Insertion history when recording. */
  public static Create(doc: SwDoc): SwTableInsertionRedlines | null {
    const access = doc.GetIDocumentRedlineAccess();
    return access.IsRedlineOn() ? new SwTableInsertionRedlines(access.GetRedlineAuthor()) : null;
  }

  /** Marks a whole row at its first cell or a single column cell. @param box - Newly attached cell. @param column - Mark the cell instead of its row. @param insertDummy - Supply a range for empty inserted content. @returns Nothing. */
  public Record(box: SwTableBox, column: boolean, insertDummy: boolean): void {
    const owner = column ? box : box.GetUpper();
    const node = box.GetParagraphs()[0];
    if (!owner || !node) throw new Error("Missing inserted Writer table cell");
    owner.ClaimFrameFormat().SetFormatAttr(new SvxPrintItem(RES_PRINT, false));
    if (!insertDummy) return;
    const doc = box.GetStartNode().GetDoc();
    node.InsertText(CH_TXT_TRACKED_DUMMY_CHAR, 0, SwInsertFlags.NOHINTEXPAND);
    const start = new SwPosition(node, 0),
      end = new SwPosition(node, CH_TXT_TRACKED_DUMMY_CHAR.length);
    try {
      this.entries.Insert(
        doc.GetIDocumentRedlineAccess().GetRedlineTable(),
        this.ordinal++,
        start,
        end,
        /** Retains the same metadata on redo. @returns Insertion metadata. */
        () => new SwRedlineData(RedlineType.Insert, this.author, this.timestamp, 0, ""),
      );
    } finally {
      end.Dispose();
      start.Dispose();
    }
    doc.NotifyModelChange({ kind: "redline-table-changed" });
  }

  /** Detaches the ranges before their cells leave the document. @param doc - Writer document. @returns Nothing. */
  public Remove(doc: SwDoc): void {
    this.entries.Remove(doc.GetIDocumentRedlineAccess().GetRedlineTable());
    this.ordinal = 0;
    doc.NotifyModelChange({ kind: "redline-table-changed" });
  }

  /** Releases any ranges that are still detached. @returns Nothing. */
  public Dispose(): void {
    this.entries.Dispose();
  }
}
