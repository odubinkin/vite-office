/** @fileoverview Live change list and review dispatch for the Writer modeless redline child. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { GetRedlineAuthor, type SwRangeRedline, type SwRedlineData } from "../../core/doc/docredln";
import { CollectTableRedlines } from "../../core/doc/DocumentRedlineManager-table-review";
import {
  HasIndependentRedlineOverlaps,
  ResolveRedlineReviewRange,
  ShowRedlinesForReview,
} from "../../core/doc/DocumentRedlineManager-review";
import { GetStructuralRowRedline } from "../../core/table/swtable-redline";
import { SwUndoReviewRedlines } from "../../core/undo/unredln-review";
import { SwCursor } from "../../core/crsr/swcrsr";
import { IsProtectedRange } from "../../core/crsr/trvltbl";
import { GotoRedline } from "../../core/doc/DocumentRedlineManager-navigation";
import { CanSelectRedline, GetCurrRedline } from "../wrtsh/move-redline";
import type { WriterDialogController } from "../dialog/writer-dialog-controller";
import type { SwWrtShell } from "../wrtsh/wrtsh1";

/** Categories in the original Action filter. */
export const redlineActionFilters = ["Insertion", "Deletion", "Formats", "Table Changes"] as const;

/** Native table entries remain the identity of modeless dialog rows. */
export interface SwRedlineDialogRow {
  readonly change: SwRangeRedline;
  readonly data: SwRedlineData;
  readonly action: string;
  readonly category: (typeof redlineActionFilters)[number] | undefined;
  readonly author: string;
  readonly children: readonly SwRedlineDialogRow[];
  readonly group: readonly SwRangeRedline[];
}

/** Formats one original change row or historical layer. @param change - Live interval. @param data - Layer metadata. @param action - Optional structural action. @returns Dialog row. */
function changeRow(
  change: SwRangeRedline,
  data: SwRedlineData,
  action?: string,
): SwRedlineDialogRow {
  const type = data.GetType();
  const label =
    type === RedlineType.Insert
      ? data.GetMovedID()
        ? "Moved (insertion)"
        : "Inserted"
      : type === RedlineType.Delete
        ? data.GetMovedID()
          ? "Moved (deletion)"
          : "Deleted"
        : type === RedlineType.FmtColl
          ? "Applied Paragraph Styles"
          : type === RedlineType.ParagraphFormat
            ? "Paragraph formatting changed"
            : type === RedlineType.Table
              ? "Table changed"
              : "Formatted";
  return {
    change,
    data,
    action: action ?? label,
    category:
      type === RedlineType.Table
        ? "Table Changes"
        : type === RedlineType.Insert
          ? "Insertion"
          : type === RedlineType.Delete
            ? "Deletion"
            : type === RedlineType.Format || type === RedlineType.ParagraphFormat
              ? "Formats"
              : undefined,
    author: GetRedlineAuthor(data.GetAuthor()),
    children: [],
    group: [change],
  };
}

/** Owns the Writer Manage Changes child for the active view. */
export class SwRedlineAcceptChild {
  private open = false;
  private initialChange: SwRangeRedline | undefined;
  private document: ReturnType<SwWrtShell["GetDoc"]> | undefined;

  /** Connects the child to the native editing shell. @param shell - Editing shell. @param changed - View invalidation. @returns Child controller. */
  public constructor(
    private readonly shell: SwWrtShell,
    private readonly changed: () => void,
  ) {}

  /** Reports the original child-window state. @returns Whether the child is open. */
  public IsOpen(): boolean {
    return this.open;
  }

  /** Toggles the per-view child and shows changes when first attaching to a document. @returns Whether the command ran. */
  public Toggle(): boolean {
    return this.shell.RunNotificationTransaction(
      /** Publishes the initial selection and visibility as one child activation. @returns Whether toggled. */ () => {
        this.open = !this.open;
        if (this.open) {
          this.Activate();
          const change = this.FindInitialChange();
          this.initialChange = change;
          const row =
            change &&
            this.GetRows().find(
              /** Resolves the selected change to its top-level dialog entry. @param item - Current list entry. @returns Whether this item contains the change. */ (
                item,
              ) => item.group.includes(change),
            );
          if (row) this.Goto([row]);
        } else {
          this.initialChange = undefined;
        }
        this.changed();
        return true;
      },
    );
  }

  /** Synchronizes the child after the document shell activates a different document. @returns Nothing. */
  public Activate(): void {
    const doc = this.shell.GetDoc();
    if (!this.open || this.document === doc) return;
    this.document = doc;
    const docShell = this.shell.GetDocShell();
    const wasModified = docShell.IsModified();
    this.shell.GetLayout().SetHideRedlines(false);
    if (!wasModified && docShell.IsModified()) docShell.ResetModified();
  }

  /** Builds the original list from registered entries, nesting table redlines and stored layers. @returns Rows in document order. */
  public GetRows(): readonly SwRedlineDialogRow[] {
    const changes = this.shell.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().entries();
    const consumed = new Set<SwRangeRedline>();
    const rows: SwRedlineDialogRow[] = [];
    for (const change of changes) {
      if (consumed.has(change)) continue;
      const box = change.Start().GetNode().GetTableBox(),
        row = box?.GetUpper();
      const group = box ? CollectTableRedlines(changes, box) : [];
      const top = change.GetRedlineData();
      const children: SwRedlineDialogRow[] = [];
      if (group.includes(change)) {
        const action =
          (row && GetStructuralRowRedline(row) ? "Row" : "Column") +
          (top.GetType() === RedlineType.Delete ? " Deleted" : " Inserted");
        for (const entry of group) {
          consumed.add(entry);
          if (entry !== change) children.push(changeRow(entry, entry.GetRedlineData()));
        }
        rows.push({ ...changeRow(change, top, action), children, group });
      } else {
        for (let layer = top.GetNext(); layer; layer = layer.GetNext())
          children.push(changeRow(change, layer));
        rows.push({ ...changeRow(change, top), children });
      }
    }
    return rows;
  }

  /** Returns the row selected when the source child was opened. @returns Initial registered change. */
  public GetInitialChange(): SwRangeRedline | undefined {
    return this.initialChange;
  }

  /** Selects the current redline or probes forward from the original cursor. @returns Initial registered change. */
  private FindInitialChange(): SwRangeRedline | undefined {
    const current = GetCurrRedline(this.shell);
    if (current) return current;
    const cursor = new SwCursor(this.shell.GetCursor(false).End());
    try {
      return this.shell.GetDoc().GetIDocumentRedlineAccess().SelNextRedline(cursor);
    } finally {
      cursor.Dispose();
    }
  }

  /** Selects each displayed change in the original cursor ring. @param rows - Selected rows. @returns Whether a live range was selected. */
  public Goto(rows: readonly SwRedlineDialogRow[]): boolean {
    const changes = this.shell.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().entries();
    const selected = new Set(
      rows.flatMap(
        /** Expands a structural parent to its associated ranges. @param row - Original change row. @returns Grouped ranges. */ (
          row,
        ) => row.group,
      ),
    );
    const cursors: SwCursor[] = [];
    try {
      for (const change of selected) {
        if (!changes.includes(change)) continue;
        const cursor = new SwCursor(change.Start());
        if (GotoRedline(cursor, change) && CanSelectRedline(cursor)) cursors.push(cursor);
        else cursor.Dispose();
      }
      const first = cursors.shift();
      if (!first) return false;
      try {
        this.shell.RunNotificationTransaction(
          /** Transfers each admitted range to the native selection ring. @returns Nothing. */ () => {
            this.shell.EnterStdMode();
            this.shell.SetPaM(first.GetPoint(), first.HasMark() ? first.GetMark() : undefined);
            const head = this.shell.GetCursor_();
            for (const cursor of cursors) cursor.MoveTo(head);
            cursors.length = 0;
            this.shell.NotifySelectionChanged();
          },
        );
      } finally {
        first.Dispose();
      }
      return true;
    } finally {
      for (const cursor of cursors) cursor.Dispose();
    }
  }

  /** Checks the context-menu edit against the original change and current selection restrictions. @param row - Selected row. @returns Whether the range is editable. */
  public CanEditComment(row: SwRedlineDialogRow): boolean {
    const changes = this.shell.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().entries();
    if (this.shell.GetViewOptions().IsReadonly() || !changes.includes(row.change)) return false;
    const cursor = new SwCursor(row.change.Start());
    try {
      return (
        GotoRedline(cursor, row.change) && CanSelectRedline(cursor) && !IsProtectedRange(cursor)
      );
    } finally {
      cursor.Dispose();
    }
  }

  /** Edits a single existing change from the list without the text shell's travel controls. @param row - Selected top-level entry. @param dialogs - Current modal request owner. @returns Whether the comment was accepted. */
  public async EditComment(
    row: SwRedlineDialogRow,
    dialogs: WriterDialogController,
  ): Promise<boolean> {
    if (dialogs.GetSnapshot() || !this.CanEditComment(row) || !this.Goto([row])) return false;
    const doc = this.shell.GetDoc();
    const data = row.change.GetRedlineData();
    const text = await dialogs.RequestRedlineComment({
      type: data.GetType(),
      author: row.author,
      stamp: data.GetTimeStamp().GetUNODateTime(),
      text: data.GetComment().replace(/\r\n?/gu, "\n"),
      previous: false,
      next: false,
      hideAuthor: true,
    });
    if (text === undefined || this.shell.GetDoc() !== doc || !this.CanEditComment(row))
      return false;
    const cursor = new SwCursor(row.change.Start());
    try {
      if (!GotoRedline(cursor, row.change)) return false;
      return doc.GetIDocumentRedlineAccess().SetRedlineComment(cursor, text);
    } finally {
      cursor.Dispose();
    }
  }

  /** Tests live range admission for the requested decision. @param rows - Top-level dialog rows. @param accept - Whether to accept. @param direct - Review selected entries only. @returns Whether every selected range is supported. */
  public CanReview(rows: readonly SwRedlineDialogRow[], accept: boolean, direct: boolean): boolean {
    if (!rows.length || this.shell.GetViewOptions().IsReadonly()) return false;
    const changes = this.shell.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().entries();
    return rows.every(
      /** Checks all ranges of the requested list entry. @param row - Original change row. @returns Whether the entry is reviewable. */ (
        row,
      ) =>
        row.group.every(
          /** Checks that the original range is live and admissible. @param entry - Current native entry. @returns Whether the change can be reviewed. */ (
            entry,
          ) =>
            changes.includes(entry) &&
            !!ResolveRedlineReviewRange(
              entry,
              accept,
              entry.Start(),
              entry.End(),
              true,
              direct ? "direct" : "list",
            ),
        ),
    );
  }

  /** Reviews the requested dialog rows in tree order, with one undo action. @param rows - Active tree entries. @param accept - Whether to accept. @param direct - Review selected entries only. @returns Whether applied. */
  public Review(rows: readonly SwRedlineDialogRow[], accept: boolean, direct: boolean): boolean {
    if (!this.CanReview(rows, accept, direct)) return false;
    const manager = this.shell.GetDoc().GetIDocumentRedlineAccess();
    const reconcile = HasIndependentRedlineOverlaps(manager.GetRedlineTable().entries());
    const ranges = rows.flatMap(
      /** Expands the listed rows in their current order. @param row - Original change row. @returns Review ranges in tree order. */ (
        row,
      ) =>
        row.group.flatMap(
          /** Resolves the complete live interval for review. @param entry - Current native entry. @returns An admitted interval or an empty list. */ (
            entry,
          ) => {
            const range = ResolveRedlineReviewRange(
              entry,
              accept,
              entry.Start(),
              entry.End(),
              reconcile,
              direct ? "direct" : "list",
            );
            return range ? [range] : [];
          },
        ),
    );
    return this.shell.RunNotificationTransaction(
      /** Shows the listed saved records before making a single original undo entry. @returns Whether reviewed. */ () => {
        const live = ShowRedlinesForReview(manager, ranges, accept);
        if (!live.length) return false;
        const before = this.shell.CaptureCursorState();
        try {
          return this.shell.ApplyAction(
            new SwUndoReviewRedlines(live, accept, before, "dialog", rows.length),
          );
        } finally {
          before.pendingCharacterItems.Dispose();
        }
      },
    );
  }
}
