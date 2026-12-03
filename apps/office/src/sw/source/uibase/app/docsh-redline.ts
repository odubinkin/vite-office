/** @fileoverview Binds Writer document-wide accept and reject slots from docsh2.cxx. */
import type { SfxSlotDefinition } from "../../../../sfx2/source/control/msg";
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { getWriterSlotId } from "../../../sdi/swriter";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { getWriterCommandResource } from "../../../uiconfig/swriter/writer-command-resources";
import { CanReviewAllRedlines } from "../../core/doc/DocumentRedlineManager-review";
import { HasDeletedRowOrCell } from "../../core/table/swtable-redline";
import { SwUndoReviewRedlines } from "../../core/undo/unredln-review";
import type { SwDocShell } from "./docsh";

/** Supplies native document-level Accept All and Reject All slot definitions. @returns Generated command definitions. */
export function createWriterDocRedlineSlots(): SfxSlotDefinition<SwDocShell>[] {
  return (
    [
      [WRITER_COMMAND_IDS.acceptAllTrackedChanges, true],
      [WRITER_COMMAND_IDS.rejectAllTrackedChanges, false],
    ] as const
  ).map<SfxSlotDefinition<SwDocShell>>(
    /** Resolves the generated identity for a native document-wide decision. @param slot - Original URL and direction. @returns Document shell slot definition. */
    ([id, accept]) => ({
      commandUrl: id,
      slotId: getWriterSlotId(id),
      label: getWriterCommandResource(id).label,
      capabilityId: "CAP-0104",
      /** Reviews the native document through one undo entry. @param owner - Current document shell. @returns Whether review was applied. */
      execute: (owner) => AcceptAllRedline(owner, accept),
      /** Checks the live review table and current editability. @param owner - Original document shell. @returns Native command state. */
      getState: (owner) => ({
        enabled:
          owner.GetWrtShell()?.GetViewOptions().IsReadonly() === false &&
          CanReviewAllRedlines(owner.GetDoc().GetIDocumentRedlineAccess(), accept),
      }),
    }),
  );
}

/** Reviews the live redline table in the native last-to-first order. @param owner - Original document shell. @param accept - Whether to accept all. @returns Whether the command executed. */
function AcceptAllRedline(owner: SwDocShell, accept: boolean): boolean {
  const shell = owner.GetWrtShell(),
    access = owner.GetDoc().GetIDocumentRedlineAccess();
  if (!shell || shell.GetViewOptions().IsReadonly() || !CanReviewAllRedlines(access, accept))
    return false;
  return shell.RunNotificationTransaction(
    /** Temporarily exposes pending structural deletions while performing the original review. @returns Whether reviewed. */ () => {
      const layout = shell.GetLayout(),
        shown =
          layout.IsHideRedlines() &&
          access
            .GetRedlineTable()
            .entries()
            .some(
              /** Looks for a pending table deletion in the native table. @param change - Live redline. @returns Whether its frames must be exposed. */
              (change) => {
                if (change.GetRedlineData().GetType() !== RedlineType.Delete) return false;
                const table = change.GetPoint().GetNode().FindTableNode()?.GetTable();
                return table !== undefined && HasDeletedRowOrCell(table);
              },
            );
      try {
        if (access.ShowChanges() && !CanReviewAllRedlines(access, accept)) return false;
        if (shown) layout.SetHideRedlines(false);
        const before = shell.CaptureCursorState();
        try {
          return shell.ApplyAction(new SwUndoReviewRedlines([], accept, before, "document"));
        } finally {
          before.pendingCharacterItems.Dispose();
        }
      } finally {
        if (shown) layout.SetHideRedlines(true);
      }
    },
  );
}
