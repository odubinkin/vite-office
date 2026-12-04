/** @fileoverview Native Calc Paste Special Comments, warning and note history. */
import { act, fireEvent, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { createCalcClipboardFixture } from "../../../test/calc-clipboard-fixture";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { ScPostIt, type NoteEntry } from "../../inc/postit";
import { ScRangeList } from "../../inc/rangelst";

const { mount, transfer, browserClipboard, grid, select, openPasteSpecial, dispatcher } =
  createCalcClipboardFixture();

/** Seeds a native note with independently verifiable source metadata. @param doc - Active workbook. @param position - Note address. @param contents - Note text. @returns Stored source note. */
function note(doc: ScDocument, position: ScAddress, contents: string): ScPostIt {
  const entry = new ScPostIt(false, contents);
  entry.SetAuthor("Clipboard Tester");
  entry.SetDate("2025-10-15T06:30:00");
  doc.SetNote(position, entry);
  return entry;
}

/** Copies the actual current worksheet marks. @param clipboard - Current browser fixture. @returns Active owned clipboard. */
function copy(clipboard = transfer()) {
  fireEvent.copy(grid(), { clipboardData: clipboard });
  return clipboard;
}

/** Selects only the original Comments content check. @param dialog - Original Paste Special options. @returns Nothing. */
function commentsOnly(dialog: Awaited<ReturnType<typeof openPasteSpecial>>): void {
  for (const label of ["Numbers", "Text", "Date & time"]) {
    const checkbox = dialog.getByRole<HTMLInputElement>("checkbox", { name: label });
    if (checkbox.checked) fireEvent.click(checkbox);
  }
  const checkbox = dialog.getByRole<HTMLInputElement>("checkbox", { name: "Comments" });
  if (!checkbox.checked) fireEvent.click(checkbox);
}

/** Confirms the original mode through Paste Special. @param dialog - Original options. @returns Completion. */
async function paste(dialog: Awaited<ReturnType<typeof openPasteSpecial>>): Promise<void> {
  await act(
    /** Applies the chosen flags and opens the overwrite question if needed. @returns Nothing. */
    async () => {
      fireEvent.click(dialog.getByRole("button", { name: "OK" }));
    },
  );
}

/** Answers the source replacement question. @param answer - Confirmation button. @returns Completion. */
async function overwrite(answer: "Yes" | "No"): Promise<void> {
  const warning = within(screen.getByRole("alertdialog", { name: "Paste" }));
  await act(
    /** Answers the source warning. @returns Nothing. */
    async () => {
      fireEvent.click(warning.getByRole("button", { name: answer }));
    },
  );
}

it("ports tdf139858 and tdf160765 including original text, remembered comments and note history", /** Uses the source note-only option, same-workbook note and native overlap warning. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const left = new ScAddress(0, 0, 0);
  const right = new ScAddress(1, 0, 0);
  const from = new ScAddress(0, 1, 0);
  doc.SetString(left, unicode("A1 sample text"));
  doc.SetString(right, unicode("B1 sample text"));
  note(doc, right, "Comment 1");
  const source = note(doc, from, "Comment 2");
  select("A2");
  browserClipboard(copy());
  select("A1");
  let dialog = await openPasteSpecial();
  commentsOnly(dialog);
  await paste(dialog);
  expect(screen.queryByRole("alertdialog")).toBeNull();
  const inserted = doc.GetNote(left);
  expect(inserted?.GetText()).toBe("Comment 2");
  expect(inserted?.GetAuthor()).toBe(source.GetAuthor());
  expect(inserted?.GetDate()).toBe(source.GetDate());
  expect(inserted?.GetId()).toBe(source.GetId());
  expect(inserted).not.toBe(source);
  select("B1");
  dialog = await openPasteSpecial();
  expect(dialog.getByRole("checkbox", { name: "Comments" })).toBeChecked();
  await paste(dialog);
  await overwrite("Yes");
  expect(doc.GetNote(right)?.GetText()).toBe("Comment 2");
  expect(text(doc.GetSharedString(left).getString())).toBe("A1 sample text");
  expect(text(doc.GetSharedString(right).getString())).toBe("B1 sample text");
  act(
    /** Replays both original note-only operations. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
      expect(doc.GetNote(right)?.GetText()).toBe("Comment 1");
      expect(controller.Undo()).toBe(true);
      expect(doc.GetNote(left)).toBeNull();
      expect(controller.Redo()).toBe(true);
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(doc.GetNote(left)?.GetText()).toBe("Comment 2");
  expect(doc.GetNote(right)?.GetText()).toBe("Comment 2");
});

it("ports both tdf158110 cases for sparse note-only rectangles and the overwrite warning", /** Replaces only source note locations and preserves destination notes under empty source cells. @returns Completion. */ async () => {
  const doc = mount().shell.GetDocument();
  const clipboard = transfer();
  note(doc, new ScAddress(0, 0, 0), "Comment 1");
  select("A1:A2");
  browserClipboard(copy(clipboard));
  select("B1");
  let dialog = await openPasteSpecial();
  commentsOnly(dialog);
  await paste(dialog);
  expect(doc.GetNote(new ScAddress(1, 0, 0))?.GetText()).toBe("Comment 1");

  note(doc, new ScAddress(0, 1, 0), "Comment 1");
  note(doc, new ScAddress(1, 2, 0), "Comment 1");
  const existing = new ScAddress(3, 1, 0);
  const retained = new ScAddress(4, 1, 0);
  note(doc, existing, "Previous");
  note(doc, retained, "Retained");
  select("A1:B3");
  copy(clipboard);
  select("D1");
  dialog = await openPasteSpecial();
  await paste(dialog);
  await overwrite("No");
  expect(doc.GetNote(existing)?.GetText()).toBe("Previous");
  dialog = await openPasteSpecial();
  await paste(dialog);
  await overwrite("Yes");
  expect(doc.GetNote(existing)?.GetText()).toBe("Comment 1");
  expect(doc.GetNote(retained)?.GetText()).toBe("Retained");
  expect(doc.GetNote(new ScAddress(4, 2, 0))?.GetText()).toBe("Comment 1");
});

it("transposes cell comments over their original sparse coordinates", /** Moves note-only rows through the original transpose and clipboard owners. @returns Completion. */ async () => {
  const doc = mount().shell.GetDocument();
  note(doc, new ScAddress(0, 0, 0), "First");
  note(doc, new ScAddress(0, 2, 0), "Last");
  select("A1:A3");
  browserClipboard(copy());
  select("C2");
  const dialog = await openPasteSpecial();
  commentsOnly(dialog);
  fireEvent.click(dialog.getByRole("checkbox", { name: "Transpose" }));
  await paste(dialog);
  expect(doc.GetNote(new ScAddress(2, 1, 0))?.GetText()).toBe("First");
  expect(doc.GetNote(new ScAddress(3, 1, 0))).toBeNull();
  expect(doc.GetNote(new ScAddress(4, 1, 0))?.GetText()).toBe("Last");
});

it("preserves the original single-row and multi-row Skip empty cells behavior", /** Exercises the native optimization and general clipboard block processing with empty scalar cells. @returns Completion. */ async () => {
  const doc = mount().shell.GetDocument();
  const clipboard = transfer();
  note(doc, new ScAddress(0, 0, 0), "Note from empty cell");
  select("A1");
  browserClipboard(copy(clipboard));
  select("C1");
  let dialog = await openPasteSpecial();
  commentsOnly(dialog);
  fireEvent.click(dialog.getByRole("checkbox", { name: "Skip empty cells" }));
  await paste(dialog);
  expect(doc.GetNote(new ScAddress(2, 0, 0))?.GetText()).toBe("Note from empty cell");
  select("A1:A2");
  copy(clipboard);
  select("D1");
  dialog = await openPasteSpecial();
  await paste(dialog);
  expect(doc.GetNote(new ScAddress(3, 0, 0))).toBeNull();
});

it("retains the native formula deletion mask on Comments-only paste (CALC-1019)", /** Tracks the original deletion flag and restores the formula on undo. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const destination = new ScAddress(1, 0, 0);
  doc.SetFormula(destination, unicode("=12+3"), doc.GetGrammar());
  note(doc, new ScAddress(0, 0, 0), "Comment");
  select("A1");
  browserClipboard(copy());
  select("B1");
  const dialog = await openPasteSpecial();
  commentsOnly(dialog);
  await paste(dialog);
  expect(doc.GetFormulaCell(destination)).toBeNull();
  expect(doc.GetNote(destination)?.GetText()).toBe("Comment");
  act(
    /** Restores the deleted formula and its original note state. @returns Nothing. */
    () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(doc.GetValue(destination)).toBe(15);
  expect(doc.GetNote(destination)).toBeNull();
});

it("retains the original packed source content clearing (CALC-1020)", /** Exercises Comments-only paste with the native disjoint source geometry. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  note(doc, new ScAddress(0, 0, 0), "First");
  note(doc, new ScAddress(2, 0, 0), "Second");
  doc.SetValue(new ScAddress(5, 0, 0), 71);
  doc.SetValue(new ScAddress(6, 0, 0), 72);
  act(
    /** Prepares two original disjoint marks. @returns Nothing. */
    () => {
      controller.Select(0, 0);
      const marks = controller.viewData.GetMarkData();
      marks.SetMultiMarkArea(new ScRange(0, 0, 0));
      marks.SetMultiMarkArea(new ScRange(2, 0, 0));
      controller.SyncSheetView();
    },
  );
  browserClipboard(copy());
  select("F1");
  const dialog = await openPasteSpecial();
  commentsOnly(dialog);
  await paste(dialog);
  expect(doc.GetValue(new ScAddress(5, 0, 0))).toBe(0);
  expect(doc.GetValue(new ScAddress(6, 0, 0))).toBe(0);
  expect(doc.GetNote(new ScAddress(5, 0, 0))?.GetText()).toBe("First");
  expect(doc.GetNote(new ScAddress(6, 0, 0))?.GetText()).toBe("Second");
});

it("ports testNoteCopyPaste through the original typed Note flag", /** Checks native sparse source notes and inclusive end-row ownership. @returns Completion. */ async () => {
  const doc = mount().shell.GetDocument();
  const first = new ScAddress(1, 1, 0);
  const last = new ScAddress(1, 3, 0);
  doc.SetString(first, unicode("Text"));
  doc.SetValue(last, 1.1);
  note(doc, first, "Note1");
  note(doc, last, "Note2");
  select("B2:B4");
  browserClipboard(copy());
  select("B6");
  await act(
    /** Uses the original NOTE-only slot with no Add Notes flag. @returns Completion. */
    async () => {
      const result = dispatcher().Execute(".uno:InsertContents?Flags:string=N");
      expect(result.status).toBe("executed");
      if (result.status === "executed") expect(await result.value).toBe(true);
    },
  );
  expect(doc.GetNote(new ScAddress(1, 5, 0))?.GetText()).toBe("Note1");
  expect(doc.GetNote(new ScAddress(1, 7, 0))?.GetText()).toBe("Note2");
  const entries: NoteEntry[] = [];
  doc.GetNotesInRange(new ScRangeList(new ScRange(1, 7, 0)), entries);
  expect(entries).toHaveLength(1);
});

it("pastes ordinary cell content and its comment through one history action", /** Verifies the original default content mask and independent stored note metadata. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const source = new ScAddress(0, 0, 0);
  const destination = new ScAddress(2, 1, 0);
  doc.SetValue(source, 66);
  note(doc, source, "Source comment");
  note(doc, destination, "Destination comment");
  select("A1");
  browserClipboard(copy());
  select("C2");
  await act(
    /** Pastes the native clipboard with the default flags. @returns Completion. */
    async () => {
      const result = dispatcher().Execute(".uno:Paste");
      expect(result.status).toBe("executed");
      if (result.status === "executed") expect(await result.value).toBe(true);
    },
  );
  expect(doc.GetValue(destination)).toBe(66);
  expect(doc.GetNote(destination)?.GetText()).toBe("Source comment");
  act(
    /** Restores the old independent note and empty value. @returns Nothing. */
    () => {
      expect(controller.Undo()).toBe(true);
      expect(doc.GetValue(destination)).toBe(0);
      expect(doc.GetNote(destination)?.GetText()).toBe("Destination comment");
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(doc.GetNote(destination)?.GetText()).toBe("Source comment");
});

it("uses the native single-row note pass when Numbers and Skip empty cells are selected", /** Verifies note duplication while an unselected or empty scalar stays unchanged. @returns Completion. */ async () => {
  const doc = mount().shell.GetDocument();
  const destination = new ScAddress(2, 0, 0);
  note(doc, new ScAddress(0, 0, 0), "Empty-source note");
  doc.SetString(new ScAddress(1, 0, 0), unicode("Unselected source string"));
  note(doc, new ScAddress(1, 0, 0), "String-source note");
  doc.SetValue(destination, 19);
  select("A1:B1");
  browserClipboard(copy());
  select("C1");
  const dialog = await openPasteSpecial();
  commentsOnly(dialog);
  fireEvent.click(dialog.getByRole("checkbox", { name: "Numbers" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Skip empty cells" }));
  await paste(dialog);
  await overwrite("Yes");
  expect(doc.GetValue(destination)).toBe(19);
  expect(doc.GetNote(destination)?.GetText()).toBe("Empty-source note");
  const right = new ScAddress(3, 0, 0);
  expect(doc.GetSharedString(right).getString().isEmpty()).toBe(true);
  expect(doc.GetNote(right)?.GetText()).toBe("String-source note");
});
