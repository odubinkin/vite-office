/** @fileoverview Calc cell-shell commands over the selected sheets' comment captions. */
import type { SfxSlotState } from "../../../../sfx2/source/control/bindings";
import type { SfxRequest } from "../../../../sfx2/source/control/request";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import type { NoteEntry } from "../../../inc/postit";
import type { ScDocShell } from "../docshell/docsh";
import type { ScViewData } from "../inc/viewdata";

/** Collects sparse native note entries in the marked sheets. @param view - Active Calc view. @returns Borrowed note entries. */
function selectedNotes(view: ScViewData): NoteEntry[] {
  const notes: NoteEntry[] = [];
  const doc = view.GetDocument();
  for (const tab of view.GetMarkData().GetSelectedTabs()) doc.GetAllNoteEntries(tab, notes);
  return notes;
}

/** Reads SID_TOGGLE_NOTES state from the selected sheets. @param view - Active Calc view. @returns Native enabled and checked states. */
export function GetToggleNotesState(view: ScViewData): SfxSlotState {
  const notes = selectedNotes(view);
  if (!notes.length) return { enabled: false };
  return {
    enabled: true,
    checked: notes.every(
      /** Checks the actual caption layer. @param entry - Borrowed note entry. @returns Whether shown. */
      (entry) => entry.mpNote.IsCaptionShown(),
    ),
  };
}

/** Shows all captions when any are hidden, otherwise hides them as one Undo action. @param view - Active Calc view. @param shell - Document shell. @param request - Native request. @returns Nothing. */
export function ToggleNotes(view: ScViewData, shell: ScDocShell, request: SfxRequest): void {
  const notes = selectedNotes(view);
  const show = notes.some(
    /** Finds a caption currently in the hidden layer. @param entry - Borrowed note entry. @returns Whether hidden. */
    (entry) => !entry.mpNote.IsCaptionShown(),
  );
  const manager = shell.GetUndoManager();
  const label = show ? "Show All Comments" : "Hide All Comments";
  manager.EnterListAction(label, label);
  try {
    for (const { maPos } of notes) shell.GetDocFunc().ShowNote(maPos, show);
  } finally {
    manager.LeaveListAction();
  }
  if (!request.GetArgs().length) request.AppendItem(new SfxBoolItem(request.GetSlot(), show));
  request.Done();
}
