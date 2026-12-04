/** @fileoverview Native Writer redline table and document settings owner. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import type { SwNode } from "../docnode/node";
import { RedlineFlags } from "../../../inc/IDocumentRedlineAccess";
import { FindAtPosition, SelectRedline } from "./DocumentRedlineManager-navigation";
import type { SwPaM, SwPosition } from "../crsr/pam";
import { InsertRedlineAuthor, SwRedlineTable, SwRangeRedline } from "./docredln";
import type { SwDoc } from "./doc";

/** Document-owned redline table and tracking flags. */
export class DocumentRedlineManager {
  private readonly redlines = new SwRedlineTable();
  private meRedlineFlags = RedlineFlags.ShowMask;
  private m_bHideRedlines = false;

  /** Returns the document's layout visibility for redlines. @returns Whether deleted text is hidden. */
  IsHideRedlines(): boolean {
    return this.m_bHideRedlines;
  }

  /** Stores layout visibility independently of redline table flags. @param hide - Whether deleted text is hidden. @returns Whether visibility changed. */
  SetHideRedlines(hide: boolean): boolean {
    if (this.m_bHideRedlines === hide) return false;
    this.m_bHideRedlines = hide;
    return true;
  }

  /** Borrows the established document-local redline table. @returns Current table. */
  GetRedlineTable(): SwRedlineTable {
    return this.redlines;
  }

  /** Splits native changes that enclose a range inserted with recording off. @param first - Leading insertion bound. @param last - Trailing insertion bound. @returns Entries detached for undo. */
  SplitRedline(first: SwPosition, last: SwPosition): readonly SwRangeRedline[] {
    const detached: SwRangeRedline[] = [];
    for (const range of [...this.redlines.entries()]) {
      if (
        !range.HasMark() ||
        range.GetContentIdx() ||
        range.Start().compare(first) > 0 ||
        last.compare(range.End()) > 0
      )
        continue;
      const keepStart = range.Start().compare(first) < 0;
      const keepEnd = last.compare(range.End()) < 0;
      this.redlines.Remove(range);
      if (keepStart && keepEnd)
        this.redlines.Insert(new SwRangeRedline(range.GetRedlineData().Clone(), range.End(), last));
      if (keepStart) range.End().Assign(first);
      else if (keepEnd) range.Start().Assign(last);
      if (keepStart || keepEnd) this.redlines.Insert(range);
      else detached.push(range);
    }
    return detached;
  }

  /** Finds the first ordered change of the requested type intersecting the node. @param node - Original document node. @param type - Redline family or Any. @returns Table index when found. */
  GetRedlinePos(node: SwNode, type: RedlineType): number | undefined {
    const index = node.GetIndex();
    const ranges = this.redlines.entries();
    for (const [position, range] of ranges.entries()) {
      if (range.Start().GetNodeIndex() > index) break;
      if (
        range.End().GetNodeIndex() >= index &&
        (type === RedlineType.Any || range.GetRedlineData().GetType() === type)
      )
        return position;
    }
    return undefined;
  }

  /** Finds the original range at the native leading-inclusive cursor boundary. @param position - Current model position. @returns First matching range. */
  GetRedline(position: SwPosition): SwRangeRedline | undefined {
    return this.redlines.entries().find(
      /** Includes exact positions for collapsed structural changes. @param range - Original redline. @returns Whether the position lies in it. */
      (range) =>
        range.HasMark()
          ? range.Start().compare(position) <= 0 && position.compare(range.End()) < 0
          : range.Start().compare(position) === 0,
    );
  }

  /** Selects the next visible model range before the shell applies wrap. @param cursor - Working native cursor. @returns Leading range of the selected run. */
  SelNextRedline(cursor: SwPaM): SwRangeRedline | undefined {
    return SelectRedline(this.redlines.entries(), cursor, true);
  }

  /** Selects the previous visible model range before the shell applies wrap. @param cursor - Working native cursor. @returns Trailing range of the selected run. */
  SelPrevRedline(cursor: SwPaM): SwRangeRedline | undefined {
    return SelectRedline(this.redlines.entries(), cursor, false);
  }

  /** Writes a comment to the original redline run covered by the selection. @param selection - Native cursor. @param text - Comment text. @returns Whether a change accepted the comment. */
  SetRedlineComment(selection: SwPaM, text: string): boolean {
    const start = selection.Start(),
      end = selection.End(),
      ranges = this.redlines.entries();
    const first = FindAtPosition(ranges, start);
    if (first < 0) return false;
    for (const range of ranges.slice(first)) {
      if (start !== end && range.Start().compare(end) > 0) break;
      range.GetRedlineData().SetComment(text);
      if (range.End().compare(end) >= 0) break;
    }
    start.GetNode().GetDoc().GetDocumentStateManager().SetModified();
    return true;
  }

  /** Reads native recording and visibility flags. @returns Current flag mask. */
  GetRedlineFlags(): RedlineFlags {
    return this.meRedlineFlags;
  }

  /** Reads the native recording mode excluding an active ignore guard. @returns Whether edits are tracked. */
  IsRedlineOn(): boolean {
    return (this.meRedlineFlags & (RedlineFlags.On | RedlineFlags.Ignore)) === RedlineFlags.On;
  }

  /** Resolves the native default author for the current browser user profile. @returns Module author index. */
  GetRedlineAuthor(): number {
    return InsertRedlineAuthor("Unknown Author");
  }

  /** Stores the represented document flags. @param flags - Original flag mask. @returns Nothing. */
  SetRedlineFlags(flags: RedlineFlags): void {
    this.meRedlineFlags = flags;
  }

  /** Runs the native Show pass with recording and history suspended. @param requested - Selected records, or the whole table by default. @returns Whether any saved text was shown. */
  ShowChanges(requested?: ReadonlySet<SwRangeRedline>): boolean {
    const ranges = this.redlines.entries();
    const pending = ranges.filter(
      /** Collects live sections for the original visibility pass. @param range - Native change. @returns Whether it can be shown. */
      (range) => (!requested || requested.has(range)) && range.CanMoveFromSection(),
    );
    if (!pending.length) return false;
    const doc = pending[0]?.GetPoint().GetNode().GetDoc();
    if (!doc) return false;
    const flags = this.GetRedlineFlags();
    const undo = doc.GetUndoManager();
    const recording = undo.DoesUndo();
    return doc.RunModelTransaction(
      /** Shows the admitted sections in the indexed table order. @returns Whether the document changed. */ () => {
        this.SetRedlineFlags(flags | RedlineFlags.Ignore);
        undo.DoUndo(false);
        try {
          let changed = false;
          for (const range of pending) {
            const index = ranges.indexOf(range);
            if (index >= 0 && range.MoveFromSection(ranges, index)) changed = true;
          }
          if (changed) doc.NotifyModelChange({ kind: "redline-table-changed" });
          return changed;
        } finally {
          this.SetRedlineFlags(flags);
          undo.DoUndo(recording);
        }
      },
    );
  }

  /** Runs the native save visibility transition and restores the represented ranges. @param document - Actual Writer document. @param write - Synchronous XML export. @returns Export result. */
  WithRedlinesHiddenForExport<Result>(document: SwDoc, write: () => Result): Result {
    const ranges = this.redlines.entries();
    if (!ranges.length) return write();
    const flags = this.GetRedlineFlags();
    const exportFlags = (flags & ~RedlineFlags.ShowMask) | RedlineFlags.ShowInsert;
    const undo = document.GetUndoManager();
    const recording = undo.DoesUndo();
    const copied: number[] = [];
    const multiParagraph: number[] = [];
    return document.GetDocumentStateManager().RunModelTransaction(
      /** Applies the save visibility flags and restores the live model. @returns Export result. */
      () => {
        this.SetRedlineFlags(exportFlags | RedlineFlags.Ignore);
        undo.DoUndo(false);
        try {
          for (const [index, range] of ranges.entries()) {
            if (!range.CopyToSection(ranges)) continue;
            if (range.HasMultiParagraphSaveCopy()) multiParagraph.push(index);
            else copied.push(index);
          }
          for (const index of [...copied, ...multiParagraph]) ranges[index]?.DelCopyOfSection();
          this.SetRedlineFlags(exportFlags);
          return write();
        } finally {
          try {
            this.SetRedlineFlags(this.GetRedlineFlags() | RedlineFlags.Ignore);
            // Keep every copied section connected until all native undo indices have been used.
            for (const index of multiParagraph.reverse())
              ranges[index]?.RestoreMultiParagraphSaveCopy();
            for (const index of multiParagraph) ranges[index]?.DiscardContentSection();
            for (const index of copied) {
              const range = ranges[index];
              if (range?.HasMark()) range.DiscardContentSection();
              else range?.MoveFromSection(ranges, index);
            }
          } finally {
            this.SetRedlineFlags(flags);
            undo.DoUndo(recording);
          }
        }
      },
    );
  }

  /** Releases the document's tracked ranges. @returns Nothing. */
  Dispose(): void {
    this.redlines.Dispose();
  }
}
