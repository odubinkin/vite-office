/** @fileoverview Binds Writer direct accept and reject slots to native review ranges and history. */
import { SfxUInt32Item } from "../../../../svl/source/items/intitem";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import {
  getWriterSlotId,
  type WriterSlotHandler,
  type WriterViewCommandTarget,
} from "../../../sdi/swriter";
import { CollectRedlineReview } from "../../core/doc/DocumentRedlineManager-review";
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
        const ranges = CollectRedlineReview(
          shell.GetDoc().GetIDocumentRedlineAccess(),
          shell.getShellCursor(),
          accept,
          GetChangeTrackingId(id, args),
          shell.IsTableMode() ? shell.GetTableSel() : undefined,
        );
        if (!ranges.length) return false;
        const before = shell.CaptureCursorState();
        try {
          return shell.RunNotificationTransaction(
            /** Applies one native review operation before optional navigation. @returns Whether reviewed. */ () => {
              const changed = shell.ApplyAction(
                new SwUndoReviewRedlines(ranges, accept, before, shell.IsTableMode()),
              );
              if (changed && next) MoveRedline(shell, true);
              return changed;
            },
          );
        } finally {
          before.pendingCharacterItems.Dispose();
        }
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
