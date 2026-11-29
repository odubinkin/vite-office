/** @fileoverview Native Calc comment visibility requests, sparse selection and undo. */
import { expect, it } from "vitest";
import { SfxRequest } from "../../../../sfx2/source/control/request";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScProtectionAttr } from "../../../inc/attrib";
import { ScPostIt } from "../../../inc/postit";
import { calcNoteVisibilityCommands } from "../../../sdi/tabvwsh";
import { ScTableProtection } from "../../core/data/tabprotection";
import { ScDocShell } from "../docshell/docsh";
import { ScTabViewShell } from "./tabvwsh4";
import { ExecuteNoteVisibility, GetNoteVisibilityState } from "./cellsh1";

const [cursor, show, hide, showAll, hideAll] = calcNoteVisibilityCommands;

it("preserves the native cursor bool and direct Show/Hide completion rules", /** Runs exact requests without outer Sfx completion. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const view = new ScTabViewShell(shell).GetViewData();
    const doc = shell.GetDocument();
    const a1 = new ScAddress(0, 0, 0);
    const missing = new SfxRequest(cursor.slotId);
    ExecuteNoteVisibility(view, shell, missing, cursor.kind);
    expect(missing.IsIgnored()).toBe(true);

    const note = new ScPostIt(true, "Original");
    doc.SetNote(a1, note);
    expect(GetNoteVisibilityState(view, cursor.kind)).toEqual({ enabled: true, checked: true });
    const explicit = new SfxRequest(cursor.slotId, [new SfxBoolItem(cursor.slotId, false)]);
    ExecuteNoteVisibility(view, shell, explicit, cursor.kind);
    expect(explicit.IsDone()).toBe(true);
    expect(note.IsCaptionShown()).toBe(false);

    const unset = new SfxRequest(cursor.slotId);
    ExecuteNoteVisibility(view, shell, unset, cursor.kind);
    expect(unset.IsDone()).toBe(true);
    expect((unset.GetArgs()[0] as SfxBoolItem).GetValue()).toBe(true);

    expect(GetNoteVisibilityState(view, show.kind).enabled).toBe(false);
    const direct = new SfxRequest(hide.slotId);
    ExecuteNoteVisibility(view, shell, direct, hide.kind);
    expect(direct.IsDone()).toBe(false);
    expect(direct.IsIgnored()).toBe(false);
    expect(note.IsCaptionShown()).toBe(false);
    expect(shell.Undo()).toBe(true);
    expect(note.IsCaptionShown()).toBe(true);
    expect(note.GetText()).toBe("Original");
  } finally {
    shell.Close();
  }
});

it("shows only editable notes within the native multi-area and groups Undo", /** Checks disjoint marks, missing notes and the protected cell exclusion. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    const view = new ScTabViewShell(shell).GetViewData();
    const marks = view.GetMarkData();
    const unlocked = new ScPostIt(false, "Editable");
    const another = new ScPostIt(false, "Second editable");
    const gap = new ScPostIt(false, "Outside mark");
    const locked = new ScPostIt(false, "Protected");
    doc.ApplyAttr(0, 0, 0, new ScProtectionAttr(false, false, false, false));
    doc.ApplyAttr(0, 4, 0, new ScProtectionAttr(false, false, false, false));
    doc.SetNote(new ScAddress(0, 0, 0), unlocked);
    doc.SetNote(new ScAddress(0, 1, 0), gap);
    doc.SetNote(new ScAddress(0, 2, 0), locked);
    doc.SetNote(new ScAddress(0, 4, 0), another);
    const protection = new ScTableProtection();
    protection.setProtected(true);
    doc.SetTabProtection(0, protection);
    marks.SetMultiMarkArea(new ScRange(0, 0, 0));
    marks.SetMultiMarkArea(new ScRange(0, 2, 0));
    marks.SetMultiMarkArea(new ScRange(0, 4, 0));

    expect(GetNoteVisibilityState(view, show.kind)).toEqual({ enabled: true });
    const request = new SfxRequest(show.slotId);
    ExecuteNoteVisibility(view, shell, request, show.kind);
    expect(request.IsDone()).toBe(true);
    expect(unlocked.IsCaptionShown()).toBe(true);
    expect(another.IsCaptionShown()).toBe(true);
    expect(locked.IsCaptionShown()).toBe(false);
    expect(gap.IsCaptionShown()).toBe(false);
    expect(GetNoteVisibilityState(view, show.kind)).toEqual({ enabled: false });
    expect(shell.Undo()).toBe(true);
    expect(unlocked.IsCaptionShown()).toBe(false);
    expect(another.IsCaptionShown()).toBe(false);
  } finally {
    shell.Close();
  }
});

it("limits explicit sheet-wide commands to selected tabs even with a marked cell", /** Checks original selected-sheet iteration, mixed visibility and group history. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    doc.InsertTab(1, unicode("Second"));
    doc.InsertTab(2, unicode("Third"));
    const view = new ScTabViewShell(shell).GetViewData();
    const first = new ScPostIt(false, "First");
    const second = new ScPostIt(false, "Second");
    const third = new ScPostIt(true, "Third");
    doc.SetNote(new ScAddress(1, 2, 0), first);
    doc.SetNote(new ScAddress(1, 2, 1), second);
    doc.SetNote(new ScAddress(1, 2, 2), third);
    view.GetMarkData().SelectTable(2, true);
    view.GetMarkData().SetMarkArea(new ScRange(0, 0, 0));

    const all = new SfxRequest(showAll.slotId);
    ExecuteNoteVisibility(view, shell, all, showAll.kind);
    expect(all.IsDone()).toBe(false);
    expect(first.IsCaptionShown()).toBe(true);
    expect(second.IsCaptionShown()).toBe(false);
    expect(third.IsCaptionShown()).toBe(true);
    ExecuteNoteVisibility(view, shell, new SfxRequest(hideAll.slotId), hideAll.kind);
    expect(first.IsCaptionShown()).toBe(false);
    expect(second.IsCaptionShown()).toBe(false);
    expect(third.IsCaptionShown()).toBe(false);
    expect(shell.Undo()).toBe(true);
    expect(first.IsCaptionShown()).toBe(true);
    expect(third.IsCaptionShown()).toBe(true);
  } finally {
    shell.Close();
  }
});

it("preserves the first-range-sheet protection lookup for a cross-sheet mark", /** Exercises the pinned state and execution asymmetry. @returns Nothing. */ () => {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    doc.InsertTab(1, unicode("Protected"));
    const view = new ScTabViewShell(shell).GetViewData();
    const base = new ScPostIt(false, "Admits command");
    const locked = new ScPostIt(false, "On a protected sheet");
    doc.SetNote(new ScAddress(0, 0, 0), base);
    doc.SetNote(new ScAddress(0, 0, 1), locked);
    const protection = new ScTableProtection();
    protection.setProtected(true);
    doc.SetTabProtection(1, protection);
    view.GetMarkData().SelectTable(1, true);
    view.GetMarkData().SetMarkArea(new ScRange(0, 0, 0, 0, 0, 1));

    expect(GetNoteVisibilityState(view, show.kind)).toEqual({ enabled: true });
    const request = new SfxRequest(show.slotId);
    ExecuteNoteVisibility(view, shell, request, show.kind);
    expect(request.IsDone()).toBe(true);
    expect(base.IsCaptionShown()).toBe(true);
    expect(locked.IsCaptionShown()).toBe(true);
  } finally {
    shell.Close();
  }
});
