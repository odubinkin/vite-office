/** @fileoverview Writer shell tracked-change selection and wrapped movement from crstrvl.cxx and move.cxx. */
import { GotoRedline } from "../../core/doc/DocumentRedlineManager-navigation";
import { SwCursor } from "../../core/crsr/swcrsr";
import { isInProtectedTable } from "../../core/crsr/trvltbl";
import type { SwRangeRedline } from "../../core/doc/docredln";
import { IsTableTextHiddenByRedlines } from "../../core/table/swtable-redline";
import type { SwWrtShell } from "./wrtsh1";

/** Finds the native change at the point, using the mark when the point ends the selected change. @param shell - Active Writer shell. @returns Current change. */
export function GetCurrRedline(shell: SwWrtShell): SwRangeRedline | undefined {
  const manager = shell.GetDoc().GetIDocumentRedlineAccess();
  const cursor = shell.GetCursor();
  return (
    manager.GetRedline(cursor.GetPoint()) ??
    (cursor.HasMark() ? manager.GetRedline(cursor.GetMark()) : undefined)
  );
}

/** Checks that the native projected endpoints can be selected in the current layout. @param cursor - Proposed working cursor. @returns Whether the document shell can enter the range. */
export function CanSelectRedline(cursor: SwCursor): boolean {
  const start = cursor.Start().GetNode();
  const end = cursor.End().GetNode();
  return (
    !isInProtectedTable(start) &&
    !isInProtectedTable(end) &&
    !IsTableTextHiddenByRedlines(start) &&
    !IsTableTextHiddenByRedlines(end)
  );
}

/** Moves through the original tracked ranges, applying the shell's current-section wrap. @param shell - Current editing shell. @param forward - Next or previous. @param trackingId - Optional native slot argument. @param probe - Checks the result without publishing a selection. @returns Selected change when admitted. */
export function MoveRedline(
  shell: SwWrtShell,
  forward: boolean,
  trackingId?: number,
  probe = false,
): SwRangeRedline | undefined {
  if (shell.IsTableMode()) return undefined;
  const manager = shell.GetDoc().GetIDocumentRedlineAccess();
  const ranges = manager.GetRedlineTable().entries();
  if (ranges.length === 0) return undefined;
  const cursor = shell.GetCursor(false);
  const working = new SwCursor(forward ? cursor.End() : cursor.Start());
  try {
    const requested =
      trackingId === undefined
        ? undefined
        : ranges.find(
            /** Resolves the numeric native change ID supplied to Next. @param entry - Original redline. @returns Whether its ID matches. */
            (entry) => entry.GetId() === trackingId,
          );
    let found: SwRangeRedline | undefined;
    if (requested) {
      if (GotoRedline(working, requested)) found = requested;
    } else {
      found = forward ? manager.SelNextRedline(working) : manager.SelPrevRedline(working);
      if (!found) {
        working.MoveSection(forward);
        found = forward ? manager.SelNextRedline(working) : manager.SelPrevRedline(working);
      }
    }
    if (!found || !CanSelectRedline(working)) return undefined;
    if (!probe) shell.SetPaM(working.GetPoint(), working.HasMark() ? working.GetMark() : undefined);
    return found;
  } finally {
    working.Dispose();
  }
}
