/** @fileoverview Calc native note deletion admission, snapshots and history. */
import { expect, it } from "vitest";
import { EditTextObjectImpl, TextRotation } from "../../../../editeng/inc/editobj";
import { MapUnit } from "../../../../tools/inc/mapunit";
import { SvtScriptType } from "../../../../svl/inc/languageoptions";
import { SfxRequest } from "../../../../sfx2/source/control/request";
import { SfxStringItem } from "../../../../svl/source/items/stritem";
import { SID_ATTR_POSTIT_ID } from "../../../../svx/inc/svxids";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScPostIt, ScThreadedCommentData, ScThreadedCommentEntry } from "../../../inc/postit";
import { calcNoteDeleteCommands } from "../../../sdi/tabvwsh";
import { ScTableProtection } from "../../core/data/tabprotection";
import { ScDocShell } from "../docshell/docsh";
import { ScTabViewShell } from "./tabvwsh4";
import { ExecuteDeleteNotes, GetDeleteNotesState } from "./cellsh1";

const [deleteNote, deleteAll] = calcNoteDeleteCommands;

it("retains full note ownership across native cursor deletion, Undo and Redo", /** Verifies rich text, scalar preservation and copied discussion metadata. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    const view = new ScTabViewShell(shell);
    const address = new ScAddress(0, 0, 0);
    const edit = new EditTextObjectImpl(
      null,
      MapUnit.Map100thMM,
      false,
      TextRotation.NONE,
      SvtScriptType.LATIN,
    );
    for (const paragraph of ["Question", "Details"]) {
      const value = unicode(paragraph);
      try {
        edit.CreateAndInsertContent().SetText(value);
      } finally {
        value.dispose();
      }
    }
    const note = new ScPostIt(true, edit);
    note.SetAuthor("Author");
    note.SetDate("2026-07-01T11:00:00");
    const thread = new ScThreadedCommentData();
    thread.maRoot.maGuid = "root";
    thread.maRoot.maText = "Question";
    const reply = new ScThreadedCommentEntry();
    reply.maText = "Answer";
    thread.maReplies.push(reply);
    thread.mbDone = true;
    note.SetThreadedCommentData(thread);
    const id = note.GetId();
    doc.SetValue(address, 42);
    doc.SetNote(address, note);
    expect(GetDeleteNotesState(view.GetViewData(), false).enabled).toBe(true);

    const request = new SfxRequest(deleteNote.slotId);
    ExecuteDeleteNotes(view, shell, request, false);
    expect(request.IsDone()).toBe(true);
    expect(doc.HasNote(address)).toBe(false);
    expect(doc.GetValue(address)).toBe(42);
    expect(shell.Undo()).toBe(true);
    const restored = doc.GetNote(address);
    expect(restored?.GetId()).toBe(id);
    expect(restored?.GetAuthor()).toBe("Author");
    expect(restored?.GetDate()).toBe("2026-07-01T11:00:00");
    expect(restored?.IsCaptionShown()).toBe(true);
    expect(restored?.GetText()).toBe("Question\nDetails");
    expect(restored?.GetEditTextObject()).toBeInstanceOf(EditTextObjectImpl);
    expect(restored?.GetEditTextObject()).not.toBe(edit);
    expect(restored?.GetThreadedCommentData()).toEqual(thread);
    expect(restored?.GetThreadedCommentData()?.maReplies[0]).not.toBe(reply);
    expect(shell.Redo()).toBe(true);
    expect(doc.HasNote(address)).toBe(false);
    expect(doc.GetValue(address)).toBe(42);
    expect(shell.Undo()).toBe(true);
    expect(doc.GetNote(address)?.GetText()).toBe("Question\nDetails");
  } finally {
    shell.Close();
  }
});

it("finds notes on the range boundary and retargets a native note-ID deletion", /** Ports the range-admission assertions and exercises original ID lookup. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    doc.InsertTab(1, unicode("Second"));
    const view = new ScTabViewShell(shell);
    const marks = view.GetViewData().GetMarkData();
    marks.SetMarkArea(new ScRange(0, 0, 0, 2, 2, 0));
    expect(GetDeleteNotesState(view.GetViewData(), false).enabled).toBe(false);
    doc.SetNote(new ScAddress(2, 2, 0), new ScPostIt(false, "Boundary note"));
    expect(GetDeleteNotesState(view.GetViewData(), false).enabled).toBe(true);
    marks.SetMarkArea(new ScRange(0, 0, 0, 0, 1, 0));
    expect(GetDeleteNotesState(view.GetViewData(), false).enabled).toBe(false);
    marks.SetMarkArea(new ScRange(0, 0, 0, 3, 3, 0));
    expect(GetDeleteNotesState(view.GetViewData(), false).enabled).toBe(true);

    const address = new ScAddress(2, 2, 1);
    const note = new ScPostIt(false, "Target");
    doc.SetNote(address, note);
    const request = new SfxRequest(deleteNote.slotId, [
      new SfxStringItem(SID_ATTR_POSTIT_ID, String(note.GetId())),
    ]);
    ExecuteDeleteNotes(view, shell, request, false);
    expect(view.GetViewData().CurrentTabForData()).toBe(1);
    expect(doc.HasNote(address)).toBe(false);
    expect(doc.HasNote(new ScAddress(2, 2, 0))).toBe(true);
    expect(shell.Undo()).toBe(true);
    expect(doc.GetNote(address)?.GetText()).toBe("Target");
  } finally {
    shell.Close();
  }
});

it("deletes all notes only on selected sheets and keeps protected notes when deletion is denied", /** Exercises native all-sheet marks and distinct command eligibility. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    doc.InsertTab(1, unicode("Excluded"));
    doc.InsertTab(2, unicode("Selected"));
    const view = new ScTabViewShell(shell);
    const a = new ScAddress(0, 0, 0);
    const b = new ScAddress(1, 0, 1);
    const c = new ScAddress(2, 3, 2);
    doc.SetNote(a, new ScPostIt(false, "First"));
    doc.SetNote(b, new ScPostIt(false, "Second"));
    doc.SetNote(c, new ScPostIt(true, "Third"));
    view.GetViewData().GetMarkData().SelectTable(2, true);
    const all = new SfxRequest(deleteAll.slotId);
    ExecuteDeleteNotes(view, shell, all, true);
    expect(all.IsDone()).toBe(false);
    expect(doc.HasNote(a)).toBe(false);
    expect(doc.HasNote(b)).toBe(true);
    expect(doc.HasNote(c)).toBe(false);
    expect(shell.Undo()).toBe(true);
    expect(doc.GetNote(a)?.GetText()).toBe("First");
    expect(doc.GetNote(c)?.IsCaptionShown()).toBe(true);

    const protection = new ScTableProtection();
    protection.setProtected(true);
    doc.SetTabProtection(0, protection);
    expect(GetDeleteNotesState(view.GetViewData(), false).enabled).toBe(false);
    expect(GetDeleteNotesState(view.GetViewData(), true).enabled).toBe(true);
    ExecuteDeleteNotes(view, shell, new SfxRequest(deleteAll.slotId), true);
    expect(doc.HasNote(a)).toBe(true);
    expect(doc.HasNote(c)).toBe(true);
  } finally {
    shell.Close();
  }
});
