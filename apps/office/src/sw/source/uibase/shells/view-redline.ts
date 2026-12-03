/** @fileoverview Binds Writer direct accept and reject slots to native review ranges and history. */
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { RedlineFlags } from "../../../inc/IDocumentRedlineAccess";
import { SfxUInt32Item } from "../../../../svl/source/items/intitem";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import {
  getWriterSlotId,
  type WriterSlotHandler,
  type WriterViewCommandTarget,
} from "../../../sdi/swriter";
import {
  CollectRedlineReview,
  ShowRedlinesForReview,
} from "../../core/doc/DocumentRedlineManager-review";
import { SwUndoReviewRedlines } from "../../core/undo/unredln-review";
import { MoveRedline } from "../wrtsh/move-redline";

/** Reads the original ChangeTrackingId slot argument. @param command - Request slot. @param args - Native request items. @returns Explicit tracked-change ID. */
export function GetChangeTrackingId(command: string, args: readonly unknown[]): number | undefined {
  const slot = getWriterSlotId(command);
  const item = args.find(
    /** Admits the original unsigned item by its slot identity. @param candidate - Request item. @returns Whether it carries the source ID. */
    (candidate): candidate is SfxUInt32Item =>
      candidate instanceof SfxUInt32Item && candidate.Which() === slot,
  );
  return item?.GetValue();
}

/** Supplies original immediate and review-and-next view slots. @returns Native Writer slot handlers. */
export function createWriterRedlineReviewSlots(): WriterSlotHandler<WriterViewCommandTarget>[] {
  return (
    [
      [WRITER_COMMAND_IDS.acceptTrackedChange, true, false],
      [WRITER_COMMAND_IDS.rejectTrackedChange, false, false],
      [WRITER_COMMAND_IDS.acceptTrackedChangeToNext, true, true],
      [WRITER_COMMAND_IDS.rejectTrackedChangeToNext, false, true],
    ] as const
  ).map<WriterSlotHandler<WriterViewCommandTarget>>(
    /** Dispatches original acceptance/rejection and optional next-change navigation. @param entry - Native slot properties. @returns Slot handler. */
    ([id, accept, next]) => ({
      id,
      capabilityId: "CAP-0104",
      /** Resolves and reviews the live redline target. @param context - Writer view. @param args - Native slot arguments. @returns Whether reviewed. */
      execute(context, args) {
        const shell = context.GetWrtShell();
        if (shell.GetViewOptions().IsReadonly()) return false;
        const manager = shell.GetDoc().GetIDocumentRedlineAccess();
        const ranges = CollectRedlineReview(
          manager,
          shell.getShellCursor(),
          accept,
          GetChangeTrackingId(id, args),
          shell.IsTableMode() ? shell.GetTableSel() : undefined,
        );
        if (!ranges.length) return false;
        return shell.RunNotificationTransaction(
          /** Shows saved text before capturing native review history. @returns Whether reviewed. */ () => {
            const live = ShowRedlinesForReview(manager, ranges, accept);
            if (!live.length) return false;
            const before = shell.CaptureCursorState();
            try {
              const changed = shell.ApplyAction(
                new SwUndoReviewRedlines(live, accept, before, shell.IsTableMode()),
              );
              if (changed && next) MoveRedline(shell, true);
              return changed;
            } finally {
              before.pendingCharacterItems.Dispose();
            }
          },
        );
      },
      /** Checks actual writable review ranges for default dispatch. @param context - Writer view. @param args - Optional dispatch arguments. @returns Whether a change can be reviewed. */
      isEnabled(context, args) {
        const shell = context.GetWrtShell();
        return (
          !shell.GetViewOptions().IsReadonly() &&
          CollectRedlineReview(
            shell.GetDoc().GetIDocumentRedlineAccess(),
            shell.getShellCursor(),
            accept,
            args === undefined ? undefined : GetChangeTrackingId(id, args),
            shell.IsTableMode() ? shell.GetTableSel() : undefined,
          ).length > 0
        );
      },
    }),
  );
}

/** Binds FN_REDLINE_ON to the document's original persistent recording bit. @returns Native checked slot. */
export function createWriterRedlineRecordingSlot(): WriterSlotHandler<WriterViewCommandTarget> {
  const id = WRITER_COMMAND_IDS.trackChanges,
    slot = getWriterSlotId(id);
  return {
    id,
    capabilityId: "CAP-0104",
    /** Sets the requested recording bit, or toggles it when invoked without an argument. @param context - Active Writer view. @param args - Optional native bool item. @returns Nothing. */
    execute(context, args) {
      const doc = context.GetWrtShell().GetDoc(),
        manager = doc.GetIDocumentRedlineAccess(),
        flags = manager.GetRedlineFlags(),
        enabled =
          args
            .find(
              /** Finds the typed recording argument. @param item - Request item. @returns Whether it belongs to this slot. */
              (item): item is SfxBoolItem => item instanceof SfxBoolItem && item.Which() === slot,
            )
            ?.GetValue() ?? (flags & RedlineFlags.On) === 0,
        next = enabled ? flags | RedlineFlags.On : flags & ~RedlineFlags.On;
      if (next === flags) return;
      manager.SetRedlineFlags(next);
      doc.NotifyModelChange({ kind: "redline-table-changed" });
    },
    /** Checks native document editability. @param context - Active Writer view. @returns Whether mode can change. */
    isEnabled: (context) => !context.GetWrtShell().GetViewOptions().IsReadonly(),
    /** Reports the original document recording flag. @param context - Active Writer view. @returns Whether recording is checked. */
    isChecked: (context) =>
      (context.GetWrtShell().GetDoc().GetIDocumentRedlineAccess().GetRedlineFlags() &
        RedlineFlags.On) !==
      0,
    /** Supplies the same recording state as a native slot item. @param context - Active Writer view. @returns Original boolean state. */
    getStateValue: (context) =>
      new SfxBoolItem(
        slot,
        (context.GetWrtShell().GetDoc().GetIDocumentRedlineAccess().GetRedlineFlags() &
          RedlineFlags.On) !==
          0,
      ),
  };
}
