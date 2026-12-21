/** @fileoverview Native Paste Special structural modes and combined worksheet history. */
import { readFile } from "node:fs/promises";
import { act, fireEvent, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { createCalcClipboardFixture } from "../../../test/calc-clipboard-fixture";
import { ScAddress } from "../../inc/address";
import { readOdsDocument } from "../../source/filter/xml/xmlwrap";

const { mount, transfer, browserClipboard, grid, select, openPasteSpecial, dispatcher } =
  createCalcClipboardFixture();

/** Transfers the actual source cells through the browser clipboard. @param cut - Whether taking a cut clipboard. @returns Owned transfer fixture. */
function copy(cut = false) {
  const clip = transfer();
  if (cut) fireEvent.cut(grid(), { clipboardData: clip });
  else fireEvent.copy(grid(), { clipboardData: clip });
  browserClipboard(clip);
  return clip;
}

/** Applies the selected option of the original clipboard dialog. @param dialog - Active options. @returns Completion. */
async function apply(dialog: Awaited<ReturnType<typeof openPasteSpecial>>): Promise<void> {
  await act(
    /** Completes the native Paste Special command. @returns Nothing. */ async () => {
      fireEvent.click(dialog.getByRole("button", { name: "OK" }));
    },
  );
  expect(screen.queryByRole("alertdialog")).toBeNull();
}

/** Uses each pinned LibreOffice fixture in the mounted workbook. @param controller - Clipboard test worksheet. @param name - Upstream ODS filename. @returns Native workbook. */
async function loadShiftFixture(controller: ReturnType<typeof mount>, name: string) {
  const bytes = await readFile("../../vendor/libreoffice-reference/sc/qa/uitest/data/" + name);
  const doc = await readOdsDocument(new Uint8Array(bytes));
  act(
    /** Binds the pinned file to the existing worksheet and clipboard session. @returns Nothing. */
    () =>
      controller.shell.ReplaceDocument(
        doc,
        createDocument({ id: name, title: name, suiteId: "calc" }),
        { kind: "input", name, source: { kind: "external", reference: {} } },
      ),
  );
  return doc;
}

it("ports tdf65856 and tdf69750 with the pinned overlapping-copy fixtures", /** Checks the original horizontal shifts, references and remembered radio choice. @returns Completion. */ async () => {
  const controller = mount();
  const first = await loadShiftFixture(controller, "tdf65856.ods");
  select("D1:E14");
  const clip = copy();
  select("D1");
  const firstDialog = await openPasteSpecial();
  fireEvent.click(firstDialog.getByRole("radio", { name: "Right" }));
  await apply(firstDialog);
  for (const row of [0, 13]) {
    for (const col of [3, 4, 5, 6]) {
      const value = first.GetSharedString(new ScAddress(col, row));
      try {
        expect(text(value.getString())).toBe("TEST" + (row + 1));
      } finally {
        value.dispose();
      }
    }
  }
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(1);

  const second = await loadShiftFixture(controller, "tdf65856_2.ods");
  select("C2:D4");
  fireEvent.copy(grid(), { clipboardData: clip });
  select("B2");
  const secondDialog = await openPasteSpecial();
  expect(secondDialog.getByRole("radio", { name: "Right" })).toBeChecked();
  await apply(secondDialog);
  for (let row = 1; row < 4; ++row)
    for (let col = 1; col < 6; ++col) expect(second.GetValue(new ScAddress(col, row))).toBe(row);
  for (const [col, row, ending] of [
    [4, 1, "=D2"],
    [5, 1, "=D2"],
    [3, 2, "=E3"],
    [5, 2, "=E3"],
    [3, 3, "=F4"],
    [4, 3, "=F4"],
  ] as const) {
    const formula = second.GetFormulaCell(new ScAddress(col, row))?.GetFormula(second.GetGrammar());
    try {
      expect(formula && text(formula)).toBe(ending);
    } finally {
      formula?.dispose();
    }
  }
});

it("shifts down in the marked clipboard width and undoes and redoes both operations together", /** Verifies movement, source reference updates and one composed action. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const target = new ScAddress(2, 1, 0);
  const shifted = new ScAddress(2, 2, 0);
  const other = new ScAddress(3, 1, 0);
  const formula = new ScAddress(4, 0, 0);
  doc.SetValue(new ScAddress(0, 0, 0), 5);
  doc.SetValue(target, 29);
  doc.SetValue(other, 99);
  doc.SetFormula(formula, unicode("=C2"), doc.GetGrammar());
  select("A1");
  copy();
  select("C2");
  const dialog = await openPasteSpecial();
  fireEvent.click(dialog.getByRole("radio", { name: "Down" }));
  await apply(dialog);
  expect(doc.GetValue(target)).toBe(5);
  expect(doc.GetValue(shifted)).toBe(29);
  expect(doc.GetValue(other)).toBe(99);
  expect(doc.GetValue(formula)).toBe(29);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(1);
  act(
    /** Verifies both history directions. @returns Nothing. */
    () => {
      expect(controller.Undo()).toBe(true);
      expect(doc.GetValue(target)).toBe(29);
      expect(doc.GetValue(shifted)).toBe(0);
      expect(doc.GetValue(formula)).toBe(29);
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(doc.GetValue(target)).toBe(5);
  expect(doc.GetValue(shifted)).toBe(29);
  expect(doc.GetValue(formula)).toBe(29);
});

it("disables occupied edge directions and retains the native cancel and preset transitions", /** Checks runtime admission and remembered shift state without applying an edit. @returns Completion. */ async () => {
  const doc = mount().shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0, 0), 5);
  doc.SetValue(new ScAddress(doc.MaxCol(), 1, 0), 44);
  select("A1");
  copy();
  select("C2");
  let dialog = await openPasteSpecial();
  expect(dialog.getByRole("radio", { name: "Right" })).toBeDisabled();
  expect(dialog.getByRole("radio", { name: "Down" })).toBeEnabled();
  fireEvent.click(dialog.getByRole("radio", { name: "Down" }));
  await act(
    /** Cancels the original modal and retains its destruction-time move choice. @returns Nothing. */
    async () => {
      fireEvent.click(dialog.getByRole("button", { name: "Cancel" }));
    },
  );
  dialog = await openPasteSpecial();
  expect(dialog.getByRole("radio", { name: "Down" })).toBeChecked();
  fireEvent.click(dialog.getByRole("checkbox", { name: "Run immediately" }));
  fireEvent.click(dialog.getByRole("button", { name: "Values Only" }));
  expect(dialog.getByRole("radio", { name: "Don't shift" })).toBeChecked();
});

it("locks all three shift radios when a cut intersects the destination", /** Verifies the original protected cut/copy distinction. @returns Completion. */ async () => {
  const doc = mount().shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0, 0), 5);
  select("A1:B1");
  copy(true);
  select("B1");
  const dialog = await openPasteSpecial();
  for (const name of ["Don't shift", "Down", "Right"])
    expect(dialog.getByRole("radio", { name })).toBeDisabled();
});

it("repeats the shifted paste using the current owned clipboard", /** Replays both native steps through Repeat with a newly copied value. @returns Completion. */ async () => {
  const doc = mount().shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0, 0), 2);
  doc.SetValue(new ScAddress(0, 1, 0), 8);
  doc.SetValue(new ScAddress(3, 0, 0), 77);
  select("A1");
  const clip = copy();
  select("C1");
  const dialog = await openPasteSpecial();
  fireEvent.click(dialog.getByRole("radio", { name: "Down" }));
  await apply(dialog);
  select("A2");
  fireEvent.copy(grid(), { clipboardData: clip });
  select("D1");
  const dispatch = dispatcher();
  expect(dispatch.QueryState(".uno:Repeat").enabled).toBe(true);
  await act(
    /** Waits for the repeated native clipboard command. @returns Completion. */
    async () => {
      const outcome = dispatch.Execute(".uno:Repeat");
      expect(outcome.status).toBe("executed");
      if (outcome.status === "executed") expect(await outcome.value).toBe(true);
    },
  );
  expect(doc.GetValue(new ScAddress(3, 0, 0))).toBe(8);
  expect(doc.GetValue(new ScAddress(3, 1, 0))).toBe(77);
});

it("compares cut and paste coordinates on the destination sheet (CALC-1017)", /** Preserves the source's same-workbook cross-sheet overlap decision. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  act(
    /** Adds the second sheet to the active workbook. @returns Nothing. */
    () => {
      doc.InsertTab(1, unicode("Other"));
      controller.SyncSheetView();
    },
  );
  doc.SetValue(new ScAddress(0, 0, 0), 5);
  select("A1:B1");
  copy(true);
  fireEvent.click(screen.getByRole("tab", { name: "Other" }));
  select("B1");
  const dialog = await openPasteSpecial();
  expect(dialog.getByRole("radio", { name: "Down" })).toBeDisabled();
  expect(dialog.getByRole("radio", { name: "Right" })).toBeDisabled();
});

it("dispatches original typed MoveMode with the transposed clipboard dimensions", /** Applies the native Insert Contents URL arguments through the Sfx frame. @returns Completion. */ async () => {
  const doc = mount().shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0, 0), 5);
  doc.SetValue(new ScAddress(1, 0, 0), 6);
  doc.SetValue(new ScAddress(3, 0, 0), 22);
  doc.SetValue(new ScAddress(3, 1, 0), 23);
  doc.SetValue(new ScAddress(3, 2, 0), 24);
  select("A1:B1");
  copy();
  select("D1");
  await act(
    /** Runs the native Flags, Transpose and MoveMode args without opening the dialog. @returns Completion. */
    async () => {
      const result = dispatcher().Execute(
        ".uno:InsertContents?Flags:string=V&Transpose:boolean=true&MoveMode:short=1",
      );
      expect(result.status).toBe("executed");
      if (result.status === "executed") expect(await result.value).toBe(true);
    },
  );
  expect(doc.GetValue(new ScAddress(3, 0, 0))).toBe(5);
  expect(doc.GetValue(new ScAddress(3, 1, 0))).toBe(6);
  expect(doc.GetValue(new ScAddress(4, 0, 0))).toBe(22);
  expect(doc.GetValue(new ScAddress(4, 1, 0))).toBe(23);
  expect(doc.GetValue(new ScAddress(3, 2, 0))).toBe(24);
});

it("keeps the original edge sensitivity when the paste is transposed (CALC-1018)", /** Preserves the original preview geometry before the transpose option is applied. @returns Completion. */ async () => {
  const doc = mount().shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0, 0), 5);
  doc.SetValue(new ScAddress(1, 0, 0), 6);
  doc.SetValue(new ScAddress(doc.MaxCol(), 3, 0), 44);
  select("A1:B1");
  copy();
  select("D3");
  const dialog = await openPasteSpecial();
  const right = dialog.getByRole("radio", { name: "Right" });
  expect(right).toBeEnabled();
  fireEvent.click(dialog.getByRole("checkbox", { name: "Transpose" }));
  expect(right).toBeEnabled();
});

it("moves the cursor back to the marked origin when inserting copied cells", /** Checks the native MarkRange cursor flag for a shifted paste. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0, 0), 17);
  doc.SetValue(new ScAddress(0, 1, 0), 29);
  select("A1:A2");
  copy();
  select("C2:C3");
  act(
    /** Moves inside the destination without losing its mark. @returns Nothing. */ () =>
      controller.GetViewShell().MoveCursorKeepingSelection(2, 2),
  );
  expect(controller.Address()).toBe("C3");
  const dialog = await openPasteSpecial();
  fireEvent.click(dialog.getByRole("radio", { name: "Down" }));
  await apply(dialog);
  expect(doc.GetValue(new ScAddress(2, 1, 0))).toBe(17);
  expect(doc.GetValue(new ScAddress(2, 2, 0))).toBe(29);
  expect(controller.Address()).toBe("C2");
});
