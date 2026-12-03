/** @fileoverview Native acceptance and rejection history for Writer text redlines. */
import { RedlineFlags } from "../../../inc/IDocumentRedlineAccess";
import { SwPaM, SwPosition } from "../crsr/pam";
import type { SwRedlineReviewRange } from "../doc/DocumentRedlineManager-review";
import { sw_GetJoinFlags } from "../doc/docedt";
import { SwRangeRedline, SwRedlineData } from "../doc/docredln";
import { SwUndoDelete } from "./undel";
import {
  createWriterCollapsedCursorState,
  SwRedlineSaveData,
  SwUndo,
  type SwUndoCursorState,
  type SwUndoRedoContext,
} from "./undobj";

/** Owns the original review range and the native inner deletion, if any. */
class SwUndoRedline extends SwUndo {
  private readonly original: SwRedlineSaveData;
  private readonly deletion: SwUndoDelete | undefined;
  private readonly caret: SwUndoCursorState["point"];
  private readonly remainders: SwRangeRedline[] = [];

  /** Captures the native range before changing its ownership or text. @param span - Original redline and covered portion. @param before - Current shell state. @returns Nothing. */
  public constructor(
    private readonly span: SwRedlineReviewRange,
    before: SwUndoCursorState,
  ) {
    super("");
    const { change, first, last } = span;
    this.original = new SwRedlineSaveData(
      change,
      first.node.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable(),
    );
    this.caret = first;
    if (span.removeText) {
      const start = new SwPosition(first.node, first.offset),
        end = new SwPosition(last.node, last.offset),
        range = new SwPaM(end, start);
      try {
        const { joinPrev } = sw_GetJoinFlags(range);
        this.caret = { node: joinPrev ? last.node : first.node, offset: first.offset };
        const collapsed = createWriterCollapsedCursorState(
          first.node,
          first.offset,
          before.pendingCharacterItems,
        );
        try {
          this.deletion = new SwUndoDelete(
            first.node,
            first.offset,
            first.node
              .GetText()
              .slice(first.offset, first.node === last.node ? last.offset : undefined),
            "delete",
            undefined,
            collapsed,
            collapsed,
            first.node === last.node ? undefined : range,
          );
        } finally {
          collapsed.pendingCharacterItems.Dispose();
        }
      } finally {
        range.Dispose();
        end.Dispose();
        start.Dispose();
      }
    }
  }

  /** Returns the surviving native caret of the accepted or rejected range. @returns Native model coordinates. */
  public GetCaret(): SwUndoCursorState["point"] {
    return this.caret;
  }

  /** Reverses text removal and reconnects the original uncut redline. @param context - Writer undo context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const table = context.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable();
    for (const remainder of this.remainders.splice(0))
      if (table.Remove(remainder)) remainder.Dispose();
    this.deletion?.UndoWithContext(context);
    this.original.Restore();
  }

  /** Applies native boundary selection cases and retains unresolved left and right ranges. @param context - Writer undo context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const manager = context.GetDoc().GetIDocumentRedlineAccess(),
      table = manager.GetRedlineTable(),
      { change, first, last } = this.span,
      start = new SwPosition(first.node, first.offset),
      end = new SwPosition(last.node, last.offset);
    try {
      this.original.Remove();
      for (const [left, right] of [
        [change.Start(), start],
        [end, change.End()],
      ] as const) {
        if (left.compare(right) >= 0) continue;
        const data = change.GetRedlineData(),
          copy = new SwRedlineData(
            data.GetType(),
            data.GetAuthor(),
            data.GetTimeStamp(),
            data.GetMovedID(),
            data.GetComment(),
          ),
          extra = data.GetExtraData();
        if (extra) copy.SetExtraData(extra);
        const remainder = new SwRangeRedline(copy, right, left);
        this.remainders.push(remainder);
        table.Insert(remainder);
      }
      const flags = manager.GetRedlineFlags();
      try {
        manager.SetRedlineFlags(flags & ~(RedlineFlags.On | RedlineFlags.Ignore));
        this.deletion?.RedoWithContext(context);
      } finally {
        manager.SetRedlineFlags(flags);
      }
    } finally {
      end.Dispose();
      start.Dispose();
    }
  }

  /** Releases retained history and the original redline if detached. @returns Nothing. */
  public override Dispose(): void {
    this.deletion?.Dispose();
    this.original.Dispose();
    super.Dispose();
  }
}

/** Groups one native review request and publishes the resulting model and cursor together. */
export class SwUndoReviewRedlines extends SwUndo {
  private readonly children: SwUndoRedline[] = [];

  /** Records the original shell range and the requested review intervals. @param ranges - Changes in source order. @param accept - Whether to accept or reject. @param state - Original shell state. @returns Nothing. */
  public constructor(
    private readonly ranges: readonly SwRedlineReviewRange[],
    accept: boolean,
    private readonly state: SwUndoCursorState,
  ) {
    const after = createWriterCollapsedCursorState(
      state.point.node,
      state.point.offset,
      state.pendingCharacterItems,
    );
    super(accept ? "Accept Change" : "Reject Change", state, after);
    after.pendingCharacterItems.Dispose();
    this.state = { ...state, pendingCharacterItems: state.pendingCharacterItems.Clone() };
  }

  /** Reverses the original sorted review operations. @param context - Writer undo context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    const model = this.ModelContext(context);
    for (const child of [...this.children].reverse()) child.UndoWithContext(model);
    context.GetDoc().NotifyModelChange({ kind: "redline-table-changed" });
  }

  /** Reviews ranges back to front so earlier section indices remain valid. @param context - Writer undo context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    const model = this.ModelContext(context);
    if (this.children.length) {
      for (const child of this.children) child.RedoWithContext(model);
    } else {
      for (const range of [...this.ranges].reverse()) {
        const child = new SwUndoRedline(range, this.state);
        child.RedoWithContext(model);
        this.children.push(child);
      }
    }
    const caret = this.children.at(-1)?.GetCaret();
    if (caret) {
      const position = new SwPosition(caret.node, caret.offset);
      try {
        this.SetAfterCursorPosition(position);
      } finally {
        position.Dispose();
      }
    }
    context.GetDoc().NotifyModelChange({ kind: "redline-table-changed" });
  }

  /** Suppresses intermediate cursor changes inside the grouped operation. @param context - Outer action context. @returns Native context for grouped children. */
  private ModelContext(context: SwUndoRedoContext): SwUndoRedoContext {
    return {
      /** Borrows the outer document. @returns Writer document. */
      GetDoc: () => context.GetDoc(),
      /** Leaves the outer action in charge of the selection. @returns Nothing. */
      RestoreCursor: () => {},
    };
  }

  /** Disposes all child actions and retained shell state. @returns Nothing. */
  public override Dispose(): void {
    this.state.pendingCharacterItems.Dispose();
    for (const child of this.children) child.Dispose();
    super.Dispose();
  }
}
