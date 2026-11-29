/** @fileoverview Calc caption editor and typed note replacement over the native undo manager. */
import { expect, it } from "vitest";
import { EditTextObjectImpl, TextRotation } from "../../../../editeng/inc/editobj";
import { EE_CHAR_WEIGHT } from "../../../../editeng/inc/eeitem";
import { SvxWeightItem } from "../../../../editeng/source/items/textitem";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { MapUnit } from "../../../../tools/inc/mapunit";
import { FontWeight } from "../../../../tools/inc/fontenum";
import { SvtScriptType } from "../../../../svl/inc/languageoptions";
import { SfxRequest } from "../../../../sfx2/source/control/request";
import { SfxStringItem } from "../../../../svl/source/items/stritem";
import {
  SID_ATTR_POSTIT_AUTHOR,
  SID_ATTR_POSTIT_DATE,
  SID_ATTR_POSTIT_ID,
  SID_ATTR_POSTIT_TEXT,
} from "../../../../svx/inc/svxids";
import { ScAddress } from "../../../inc/address";
import { ScPostIt, ScThreadedCommentData } from "../../../inc/postit";
import { calcNoteEditCommands } from "../../../sdi/tabvwsh";
import { ScTableProtection } from "../../core/data/tabprotection";
import { ScDocShell } from "../docshell/docsh";
import { ScTabViewShell } from "./tabvwsh4";
import { ExecuteEditNote, GetEditNoteState } from "./cellsh1";

const [insert, edit] = calcNoteEditCommands;

it("replaces a caption through native text, author, date and ID items", /** Verifies typed replacement, cursor retargeting and history. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const view = new ScTabViewShell(shell);
    const doc = shell.GetDocument();
    const position = new ScAddress(2, 2, 0);
    const prior = new ScPostIt(true, "Original");
    const id = prior.GetId();
    doc.SetNote(position, prior);
    const request = new SfxRequest(edit.slotId, [
      new SfxStringItem(SID_ATTR_POSTIT_ID, String(id)),
      new SfxStringItem(SID_ATTR_POSTIT_TEXT, "Edited"),
      new SfxStringItem(SID_ATTR_POSTIT_AUTHOR, "Author"),
      new SfxStringItem(SID_ATTR_POSTIT_DATE, "2026-07-01T11:00:00"),
    ]);
    ExecuteEditNote(view, shell, request);
    expect(request.IsDone()).toBe(true);
    expect(view.noteEditor.GetSnapshot()).toBeNull();
    expect(view.GetViewData().GetCurX()).toBe(2);
    expect(doc.GetNote(position)?.GetText()).toBe("Edited");
    expect(doc.GetNote(position)?.GetAuthor()).toBe("Author");
    expect(doc.GetNote(position)?.GetDate()).toBe("2026-07-01T11:00:00");
    expect(doc.GetNote(position)?.GetId()).toBe(id);
    expect(doc.GetNote(position)?.IsCaptionShown()).toBe(false);
    expect(shell.Undo()).toBe(true);
    expect(doc.GetNote(position)?.GetText()).toBe("Original");
    expect(doc.GetNote(position)?.IsCaptionShown()).toBe(true);
  } finally {
    shell.Close();
  }
});

it("preserves unaffected rich formatting and comment metadata through native caption editing", /** Changes the rich caption through incremental input and verifies actual edit items. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const view = new ScTabViewShell(shell);
    const doc = shell.GetDocument();
    const position = new ScAddress(0, 0, 0);
    const rich = new EditTextObjectImpl(
      null,
      MapUnit.Map100thMM,
      false,
      TextRotation.NONE,
      SvtScriptType.LATIN,
    );
    const paragraph = rich.CreateAndInsertContent();
    const source = unicode("Bold normal");
    try {
      paragraph.SetText(source);
    } finally {
      source.dispose();
    }
    paragraph
      .GetCharAttribs()
      .push(rich.CreateAttrib(new SvxWeightItem(FontWeight.WEIGHT_BOLD, EE_CHAR_WEIGHT), 0, 4));
    const note = new ScPostIt(true, rich);
    note.SetAuthor("Original author");
    const thread = new ScThreadedCommentData();
    thread.maRoot.maText = "Discussion";
    note.SetThreadedCommentData(thread);
    doc.SetNote(position, note);
    ExecuteEditNote(view, shell, new SfxRequest(edit.slotId));
    const session = view.noteEditor.GetSnapshot();
    if (!session) throw new Error("Expected a caption editor");
    session.SetText("Bold revised");
    session.SetText("Bold revised\nNext line");
    view.noteEditor.Close(session);
    const updated = doc.GetNote(position);
    expect(updated?.GetText()).toBe("Bold revised\nNext line");
    expect(updated?.GetAuthor()).toBe("Original author");
    expect(updated?.GetThreadedCommentData()).toEqual(thread);
    expect(updated?.IsCaptionShown()).toBe(true);
    const object = updated?.GetEditTextObject() as EditTextObjectImpl;
    expect(object.GetContents()[0]?.GetCharAttribs()).toHaveLength(1);
    expect(shell.Undo()).toBe(true);
    expect(doc.GetNote(position)?.GetText()).toBe("Bold normal");
    expect(shell.Redo()).toBe(true);
    expect(doc.GetNote(position)?.GetText()).toBe("Bold revised\nNext line");
  } finally {
    shell.Close();
  }
});

it("admits only editable cells and ignores an empty freshly opened caption", /** Checks native cursor eligibility and empty insertion history. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const view = new ScTabViewShell(shell);
    const doc = shell.GetDocument();
    const data = view.GetViewData();
    expect(GetEditNoteState(data, false)).toEqual({ enabled: true });
    expect(GetEditNoteState(data, true)).toEqual({ enabled: false });
    ExecuteEditNote(view, shell, new SfxRequest(insert.slotId));
    const session = view.noteEditor.GetSnapshot();
    if (!session) throw new Error("Expected a caption editor");
    view.noteEditor.Close(session);
    expect(doc.HasNote(new ScAddress(0, 0, 0))).toBe(false);
    expect(shell.GetUndoManager().GetUndoActionCount()).toBe(0);
    const protection = new ScTableProtection();
    protection.setProtected(true);
    doc.SetTabProtection(0, protection);
    expect(GetEditNoteState(data, false)).toEqual({ enabled: false });
    ExecuteEditNote(view, shell, new SfxRequest(insert.slotId));
    expect(view.noteEditor.GetSnapshot()).toBeNull();
  } finally {
    shell.Close();
  }
});
