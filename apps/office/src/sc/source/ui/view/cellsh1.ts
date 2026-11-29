/** @fileoverview Calc cell-shell commands over the selected sheets' comment captions. */
import type { SfxSlotState } from "../../../../sfx2/source/control/bindings";
import { SfxUnoAnyItem } from "../../../../sfx2/source/view/frame";
import type { SfxRequest } from "../../../../sfx2/source/control/request";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SfxStringItem } from "../../../../svl/source/items/stritem";
import {
  SID_ATTR_POSTIT_AUTHOR,
  SID_ATTR_POSTIT_DATE,
  SID_ATTR_POSTIT_ID,
  SID_ATTR_POSTIT_TEXT,
} from "../../../../svx/inc/svxids";
import { toUInt32 } from "../../../../o3tl/inc/string_view";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScRangeList } from "../../../inc/rangelst";
import { ScMarkData } from "../../../inc/markdata";
import { InsertDeleteFlags } from "../../../inc/global";
import type { ScTabViewShell } from "../inc/tabvwsh";
import type { ScDocument } from "../../../inc/document";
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
  showNotes(shell, notes, show, true);
  if (!request.GetArgs().length) request.AppendItem(new SfxBoolItem(request.GetSlot(), show));
  request.Done();
}

/** Original caption visibility command kinds. */
export type ScNoteVisibility = "cursor" | "show" | "hide" | "showAll" | "hideAll";

/** Resolves the cursor cell used by the original cell-shell note slots. @param view - Active view. @returns Native cursor address. */
function cursorAddress(view: ScViewData): ScAddress {
  return new ScAddress(view.GetCurX(), view.GetCurY(), view.CurrentTabForData());
}

/** Checks the editability of one note cell. @param doc - Workbook. @param pos - Note address. @param tab - Native test sheet. @returns Whether editable. */
function noteEditable(doc: ScDocument, pos: ScAddress, tab = pos.Tab()): boolean {
  return doc.IsBlockEditable(tab, pos.Col(), pos.Row(), pos.Col(), pos.Row());
}

/** Reads source comment slot state. @param view - Active view. @param kind - Source command. @returns Current command state. */
export function GetNoteVisibilityState(view: ScViewData, kind: ScNoteVisibility): SfxSlotState {
  const doc = view.GetDocument();
  const marks = view.GetMarkData();
  if (kind === "showAll" || kind === "hideAll") return { enabled: selectedNotes(view).length > 0 };

  if (kind === "cursor" || (!marks.IsMarked() && !marks.IsMultiMarked())) {
    const pos = cursorAddress(view);
    const note = doc.GetNote(pos);
    if (!note || !noteEditable(doc, pos)) return { enabled: false };
    const checked = note.IsCaptionShown();
    return kind === "cursor"
      ? { enabled: true, checked }
      : { enabled: checked !== (kind === "show") };
  }

  const notes: NoteEntry[] = [];
  doc.GetNotesInRange(view.GetMultiArea(), notes);
  return {
    enabled: notes.some(
      /** Finds one editable note that can change layer. @param entry - Borrowed note entry. @returns Whether this entry enables the slot. */
      ({ maPos, mpNote }) =>
        mpNote.IsCaptionShown() !== (kind === "show") && noteEditable(doc, maPos),
    ),
  };
}

/** Changes a group of comment captions with the original list action label. @param shell - Document shell. @param notes - Affected note entries. @param show - Desired layer. @param all - Whole selected sheets. @returns Nothing. */
function showNotes(
  shell: ScDocShell,
  notes: readonly NoteEntry[],
  show: boolean,
  all: boolean,
): void {
  const manager = shell.GetUndoManager();
  const label = (show ? "Show" : "Hide") + (all ? " All Comments" : " Comment");
  manager.EnterListAction(label, label);
  try {
    for (const { maPos } of notes) shell.GetDocFunc().ShowNote(maPos, show);
  } finally {
    manager.LeaveListAction();
  }
}

/** Executes native comment visibility cases for the cursor, marks, or selected sheets. @param view - Active view. @param shell - Document shell. @param request - Native request. @param kind - Slot case. @returns Nothing. */
export function ExecuteNoteVisibility(
  view: ScViewData,
  shell: ScDocShell,
  request: SfxRequest,
  kind: ScNoteVisibility,
): void {
  const doc = view.GetDocument();
  if (kind === "showAll" || kind === "hideAll") {
    showNotes(shell, selectedNotes(view), kind === "showAll", true);
    return;
  }

  const pos = cursorAddress(view);
  const note = doc.GetNote(pos);
  if (kind === "cursor") {
    if (!note) {
      request.Ignore();
      return;
    }
    const args = request.GetArgs();
    const item = args.find(
      /** Matches the original bool Which ID. @param candidate - Request item. @returns Whether this item is the visibility argument. */
      (candidate) => candidate.Which() === request.GetSlot(),
    );
    const show = item instanceof SfxBoolItem ? item.GetValue() : !note.IsCaptionShown();
    shell.GetDocFunc().ShowNote(pos, show);
    if (!args.length) request.AppendItem(new SfxBoolItem(request.GetSlot(), show));
    request.Done();
    return;
  }

  const show = kind === "show";
  const marks = view.GetMarkData();
  if (!marks.IsMarked() && !marks.IsMultiMarked()) {
    if (note) shell.GetDocFunc().ShowNote(pos, show);
    return;
  }

  const ranges = view.GetMultiArea();
  const notes = selectedNotes(view).filter(
    /** Uses the matching range's start sheet, as in the native execution case. @param entry - Borrowed note entry. @returns Whether the command visits this note. */
    ({ maPos }) => {
      const range = ranges.Find(maPos);
      return range !== null && noteEditable(doc, maPos, range.aStart.Tab());
    },
  );
  showNotes(shell, notes, show, false);
  if (notes.length) request.Done();
  else request.Ignore();
}

/** Reads the native Delete Comment or Delete All Comments state. @param view - Active view. @param all - Whole selected sheets. @returns Native slot state. */
export function GetDeleteNotesState(view: ScViewData, all: boolean): SfxSlotState {
  if (all) return { enabled: selectedNotes(view).length > 0 };
  const doc = view.GetDocument();
  const marks = view.GetMarkData();
  if (marks.IsMarked() || marks.IsMultiMarked()) {
    if (!doc.IsSelectionEditable(marks)) return { enabled: false };
    const entries: NoteEntry[] = [];
    doc.GetNotesInRange(marks.GetMarkedRanges(), entries);
    return { enabled: entries.length > 0 };
  }
  const pos = cursorAddress(view);
  return { enabled: noteEditable(doc, pos) && doc.HasNote(pos) };
}

/** Selects an existing note addressed by the native post-it ID argument. @param view - Active view shell. @param value - Nonempty original ID. @returns Nothing. */
function SetTabNoAndCursor(view: ScTabViewShell, value: string): void {
  const doc = view.GetViewData().GetDocument();
  const native = unicode(value);
  let id: number;
  try {
    id = toUInt32(native.subView(0));
  } finally {
    native.dispose();
  }
  for (let tab = 0; tab < doc.GetTableCount(); tab++) {
    const notes: NoteEntry[] = [];
    doc.GetAllNoteEntries(tab, notes);
    const entry = notes.find(
      /** Compares the actual session note ID. @param note - Candidate entry. @returns Whether it matches. */
      (note) => note.mpNote.GetId() === id,
    );
    if (!entry) continue;
    view.SetTabNo(tab);
    view.SetCursor(entry.maPos.Col(), entry.maPos.Row());
    return;
  }
}

/** Routes note-only deletion through the actual marked document operations. @param view - Active view shell. @param shell - Document shell. @param request - Native request. @param all - Whole selected sheets. @returns Nothing. */
export function ExecuteDeleteNotes(
  view: ScTabViewShell,
  shell: ScDocShell,
  request: SfxRequest,
  all: boolean,
): void {
  if (!all) {
    const item = request.GetArgs().find(
      /** Finds the native note ID slot when provided. @param candidate - Pooled item. @returns Whether this is the native ID item. */
      (candidate) => candidate.Which() === SID_ATTR_POSTIT_ID,
    );
    if (item instanceof SfxStringItem && item.GetValue()) SetTabNoAndCursor(view, item.GetValue());
    view.DeleteContents(InsertDeleteFlags.NOTE);
    request.Done();
    return;
  }
  const data = view.GetViewData();
  const doc = data.GetDocument();
  const ranges = new ScRangeList();
  for (const tab of data.GetMarkData().GetSelectedTabs())
    ranges.push_back(new ScRange(0, 0, tab, doc.MaxCol(), doc.MaxRow(), tab));
  const marks = new ScMarkData(doc.GetSheetLimits());
  marks.MarkFromRangeList(ranges, true);
  shell.GetDocFunc().DeleteContents(marks, InsertDeleteFlags.NOTE, true, false);
}

/** Reads native Insert Comment and Edit Comment eligibility at the cursor. @param view - Current view. @param edit - Editing an existing note. @returns Slot state. */
export function GetEditNoteState(view: ScViewData, edit: boolean): SfxSlotState {
  const doc = view.GetDocument();
  const position = cursorAddress(view);
  return { enabled: doc.HasNote(position) === edit && noteEditable(doc, position) };
}

/** Reads the corresponding typed string item or the browser's named UNO payload. @param request - Slot request. @param which - Native Which ID. @param name - UNO parameter name. @returns Optional argument. */
export function ReadCellStringArgument(
  request: SfxRequest,
  which: number,
  name: string,
): string | undefined {
  for (const item of request.GetArgs()) {
    if (item instanceof SfxStringItem && item.Which() === which) return item.GetValue();
    if (item instanceof SfxUnoAnyItem) {
      const payload = item.GetValue();
      if (payload && typeof payload === "object" && name in payload) {
        const value = (payload as Record<string, unknown>)[name];
        if (typeof value === "string") return value;
      }
    }
  }
  return undefined;
}

/** Opens the native caption editor or replaces caption text via typed command arguments. @param view - Active shell. @param shell - Actual document owner. @param request - Source request. @returns Nothing. */
export function ExecuteEditNote(
  view: ScTabViewShell,
  shell: ScDocShell,
  request: SfxRequest,
): void {
  const data = view.GetViewData();
  const value = ReadCellStringArgument(request, SID_ATTR_POSTIT_TEXT, "Text");
  if (value === undefined) view.noteEditor.Open(shell, cursorAddress(data));
  else {
    const id = ReadCellStringArgument(request, SID_ATTR_POSTIT_ID, "Id");
    if (id) SetTabNoAndCursor(view, id);
    shell
      .GetDocFunc()
      .ReplaceNote(
        cursorAddress(data),
        value,
        ReadCellStringArgument(request, SID_ATTR_POSTIT_AUTHOR, "Author"),
        ReadCellStringArgument(request, SID_ATTR_POSTIT_DATE, "Date"),
      );
  }
  request.Done();
}
