/** @fileoverview Retains native redline ranges across Writer section insertion and deletion. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { DateTime } from "../../../../tools/source/datetime/datetime";
import { RedlineFlags } from "../../../inc/IDocumentRedlineAccess";
import { GetSectionRedlineEnd } from "../doc/docredln.section";
import { SwRangeRedline, SwRedlineData } from "../doc/docredln";
import type { DocumentRedlineManager } from "../doc/DocumentRedlineManager";
import type { SwSectionNode } from "../docnode/ndsect";
import type { SwNode } from "../docnode/node";
import { SwPosition } from "../crsr/pam";
import { SwRedlineSaveData } from "./undobj";

/** Owns the redlines completely contained by one erased native section. */
export class SwUndoSectionRedlines {
  private readonly changes: SwRedlineSaveData[] = [];

  /** Saves and detaches changes before node indices are corrected. @param start - Leading section boundary. @param end - Trailing section boundary. @returns Nothing. */
  public constructor(start: SwPosition, end: SwPosition) {
    const table = start.GetNode().GetDoc().GetIDocumentRedlineAccess().GetRedlineTable();
    for (const change of [...table.entries()]) {
      if (change.Start().compare(start) < 0 || change.End().compare(end) > 0) continue;
      const saved = new SwRedlineSaveData(change, table);
      saved.Remove();
      this.changes.push(saved);
    }
  }

  /** Restores the original ranges once their native section is connected again. @returns Nothing. */
  public Restore(): void {
    for (const change of this.changes.splice(0)) change.Restore();
  }

  /** Releases ranges still owned by the deleted section. @returns Nothing. */
  public Dispose(): void {
    for (const change of this.changes.splice(0)) change.Dispose();
  }
}

/** Coordinates retained by INSSECTION before its paragraph and section boundaries change. */
type StoredRedlineBounds = readonly [SwNode, number, SwNode, number];

/** Captures native point and mark ownership before it is adjusted by splits. @param range - Original change. @returns Original point and mark coordinates. */
function CaptureBounds(range: SwRangeRedline): StoredRedlineBounds {
  const point = range.GetPoint();
  const mark = range.GetMark();
  return [point.GetNode(), point.GetContentIndex(), mark.GetNode(), mark.GetContentIndex()];
}

/** Reassigns the existing registered redline owners to their saved coordinates. @param range - Original change. @param bounds - Point and mark coordinates. @returns Nothing. */
function SetBounds(
  range: SwRangeRedline,
  [point, pointOffset, mark, markOffset]: StoredRedlineBounds,
): void {
  range.GetPoint().Assign(point, pointOffset);
  if (range.HasMark()) range.GetMark().Assign(mark, markOffset);
}

/** Records the one section insertion and owns the original redline boundaries affected by it. */
export class SwUndoInsertSectionRedlines {
  private readonly captured = new Map<SwRangeRedline, StoredRedlineBounds>();
  private readonly removed = new Set<SwRangeRedline>();
  private generated: SwRangeRedline[] = [];
  private insertion: SwRangeRedline | undefined;
  private applied = false;
  private readonly author: number | undefined;
  private readonly timestamp = new DateTime(DateTime.SYSTEM);
  private readonly ignore: boolean;

  /** Captures the original tracking mode for insertion replay. @param manager - Writer redline owner. @returns INSSECTION redline history. */
  public constructor(private readonly manager: DocumentRedlineManager) {
    this.author = manager.IsRedlineOn() ? manager.GetRedlineAuthor() : undefined;
    this.ignore = !!(manager.GetRedlineFlags() & RedlineFlags.Ignore);
  }

  /** Records positions that the following text split and region insertion may adjust. @returns Nothing. */
  public Capture(): void {
    this.captured.clear();
    for (const range of this.manager.GetRedlineTable().entries())
      this.captured.set(range, CaptureBounds(range));
  }

  /** Splits the represented encompassing redline and appends the original structural insertion range. @param section - Connected inserted section. @returns Nothing. */
  public Insert(section: SwSectionNode): void {
    const table = this.manager.GetRedlineTable();
    const first = new SwPosition(section);
    const last = new SwPosition(GetSectionRedlineEnd(section));
    try {
      if (!this.ignore && this.author === undefined)
        for (const range of this.manager.SplitRedline(first, last)) this.removed.add(range);
      else if (this.author !== undefined) {
        // PreAppendInsertRedline discards enclosed insertions from the same author.
        for (const range of [...table.entries()]) {
          const data = range.GetRedlineData();
          if (
            data.GetType() !== RedlineType.Insert ||
            data.GetAuthor() !== this.author ||
            data.GetMovedID() !== 0 ||
            !range.HasMark() ||
            range.GetContentIdx() ||
            first.compare(range.Start()) >= 0 ||
            range.End().compare(last) >= 0
          )
            continue;
          table.Remove(range);
          if (this.captured.has(range)) this.removed.add(range);
          else range.Dispose();
        }
      }
      const newRanges = table.entries().filter(
        /** Finds the partitions created by re-insertion or splitting. @param range - Live entry. @returns Whether it was created by this action. */
        (range) => !this.captured.has(range),
      );
      for (const obsolete of this.generated.slice(newRanges.length)) obsolete.Dispose();
      this.generated = newRanges.map(
        /** Keeps partition identities stable for later review actions. @param range - Newly calculated partition. @param index - Position in native table order. @returns Registered partition. */
        (range, index) => {
          const retained = this.generated[index];
          if (!retained) return range;
          table.Remove(range);
          SetBounds(retained, CaptureBounds(range));
          table.Insert(retained);
          range.Dispose();
          return retained;
        },
      );
      if (this.author !== undefined) {
        if (this.insertion) {
          this.insertion.GetPoint().Assign(first);
          this.insertion.GetMark().Assign(last);
        } else {
          this.insertion = new SwRangeRedline(
            new SwRedlineData(RedlineType.Insert, this.author, this.timestamp, 0, ""),
            first,
            last,
          );
        }
        table.Insert(this.insertion);
      }
      const attached = new Set(table.entries());
      for (const [range, before] of this.captured) {
        if (!attached.has(range)) this.removed.add(range);
        else if (
          CaptureBounds(range).every(
            /** Keeps history only for adjusted boundaries. @param value - Live coordinate. @param index - Coordinate index. @returns Whether unchanged. */
            (value, index) => value === before[index],
          )
        )
          this.captured.delete(range);
      }
      this.applied = true;
    } finally {
      first.Dispose();
      last.Dispose();
    }
  }

  /** Distinguishes a changed redline table from an untracked insertion with no intersecting ranges. @returns Whether insertion changed a redline. */
  public HasChanges(): boolean {
    return this.insertion !== undefined || this.generated.length !== 0 || this.captured.size !== 0;
  }

  /** Detaches the inserted tracking ranges before destroying the section boundaries. @returns Nothing. */
  public Remove(): void {
    const table = this.manager.GetRedlineTable();
    if (this.insertion) table.Remove(this.insertion);
    for (const range of this.generated) table.Remove(range);
    for (const range of this.captured.keys()) table.Remove(range);
  }

  /** Restores original redline bounds after the native paragraphs have been joined. @returns Nothing. */
  public Restore(): void {
    const table = this.manager.GetRedlineTable();
    for (const [range, bounds] of this.captured) {
      SetBounds(range, bounds);
      table.Insert(range);
    }
    this.removed.clear();
    this.applied = false;
  }

  /** Releases the changes owned by this action in its current history state. @returns Nothing. */
  public Dispose(): void {
    if (this.applied) {
      for (const range of this.removed) range.Dispose();
    } else {
      this.insertion?.Dispose();
      for (const range of this.generated) range.Dispose();
    }
  }
}
