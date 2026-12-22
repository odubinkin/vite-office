/** @fileoverview Calc worksheet clipboard transfer for merged cells and grouped history. */
import { act, fireEvent, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { createCalcClipboardFixture } from "../../../test/calc-clipboard-fixture";
import { ScAddress } from "../../inc/address";
import type { ScMergeAttr } from "../../inc/attrib";
import type { ScDocument } from "../../inc/document";
import { GetMergeFlags } from "../../source/core/data/document10";
import { ATTR_MERGE } from "../../inc/scitems";

const { mount, transfer, browserClipboard, grid, select } = createCalcClipboardFixture();

/** Reads the dimensions of the original anchor attribute. @param doc - Worksheet document. @param column - Column. @param row - Row. @returns Active column and row spans. */
function mergeSize(doc: ScDocument, column: number, row: number): [number, number] {
  const merge = doc.GetPattern(new ScAddress(column, row))?.GetItem(ATTR_MERGE) as ScMergeAttr;
  return [merge.GetColMerge(), merge.GetRowMerge()];
}

/** Copies the active worksheet selection through the grid's clipboard event. @returns Owned clipboard transfer. */
function copy() {
  const clipboardData = transfer();
  fireEvent.copy(grid(), { clipboardData });
  return clipboardData;
}

/** Executes the native command and accepts an optional overwrite question. @param clipboardData - Native clipboard payload. @returns Completed paste. */
async function paste(clipboardData: ReturnType<typeof transfer>): Promise<void> {
  await act(
    /** Dispatches a real grid paste. @returns Event result. */ async () =>
      fireEvent.paste(grid(), { clipboardData }),
  );
  const confirmation = screen.queryByRole("button", { name: "Yes" });
  if (confirmation)
    await act(
      /** Accepts overwrite at the original clipboard destination. @returns Event result. */ async () =>
        fireEvent.click(confirmation),
    );
}

it("pastes a copied merge over a differently merged destination with one Undo action", /** Exercises the original destination overlap handling and grouped history through worksheet Copy and Paste. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0), 7);
  doc.DoMerge(0, 0, 1, 0, 0);
  doc.SetValue(new ScAddress(3, 1), 99);
  doc.DoMerge(3, 1, 4, 2, 0);
  select("A1:B1");
  const clipboard = copy();
  act(
    /** Places the cursor on the existing merge without selecting its full extent. @returns Nothing. */ () => {
      controller.Select(3, 1);
      controller.viewData.GetMarkData().ResetMark();
      controller.SyncSheetView();
    },
  );
  const before = controller.shell.GetUndoManager().GetUndoActionCount();
  expect(clipboard.getData("text/plain")).toBe("7\t");
  await paste(clipboard);
  expect(screen.queryByRole("alert")?.textContent).toBeUndefined();
  expect(screen.queryByRole("alertdialog")).toBeNull();
  expect(doc.GetValue(new ScAddress(3, 1))).toBe(7);
  expect(mergeSize(doc, 3, 1)).toEqual([2, 1]);
  expect(GetMergeFlags.call(doc, 4, 2, 0)?.IsOverlapped()).toBe(false);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(before + 1);

  act(
    /** Restores the old destination and then replays the new geometry. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
      expect(doc.GetValue(new ScAddress(3, 1))).toBe(99);
      expect(mergeSize(doc, 3, 1)).toEqual([2, 2]);
      expect(GetMergeFlags.call(doc, 4, 2, 0)?.IsOverlapped()).toBe(true);
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(mergeSize(doc, 3, 1)).toEqual([2, 1]);
  expect(GetMergeFlags.call(doc, 4, 1, 0)?.IsHorOverlapped()).toBe(true);
  expect(GetMergeFlags.call(doc, 4, 2, 0)?.IsOverlapped()).toBe(false);
});

for (const filter of [false, true]) {
  it(`ports the native merged transpose fixture with filter=${filter}`, /** Adapts both pinned merged-cell transpose cases to the original command and browser view. @returns Completion. */ async () => {
    const controller = mount();
    const doc = controller.shell.GetDocument();
    for (let row = 0; row < 4; row++) doc.SetValue(new ScAddress(0, row), row + 1);
    doc.DoMerge(0, 1, 1, 1, 0);
    doc.DoMerge(0, 2, 1, 2, 0);
    if (filter) doc.SetRowFiltered(1, 1, 0, true);
    select("A1:B4");
    browserClipboard(copy());
    select("D6");
    fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Paste Special" }));
    await act(
      /** Activates the source Paste Transposed slot. @returns Event result. */ async () =>
        fireEvent.click(screen.getByRole("menuitem", { name: "Paste Transposed" })),
    );
    expect(mergeSize(doc, 3, 5)).toEqual([0, 0]);
    expect(mergeSize(doc, 4, 5)).toEqual([1, 2]);
    expect(doc.GetValue(new ScAddress(4, 5))).toBe(filter ? 3 : 2);
    expect(GetMergeFlags.call(doc, 4, 6, 0)?.IsVerOverlapped()).toBe(true);
    if (!filter) {
      expect(mergeSize(doc, 5, 5)).toEqual([1, 2]);
      expect(doc.GetValue(new ScAddress(5, 5))).toBe(3);
    }
    const last = filter ? 5 : 6;
    expect(mergeSize(doc, last, 5)).toEqual([0, 0]);
    expect(doc.GetValue(new ScAddress(last, 5))).toBe(4);
    act(
      /** Replays the rotated merge through the native undo action. @returns Nothing. */ () => {
        expect(controller.Undo()).toBe(true);
        expect(mergeSize(doc, 4, 5)).toEqual([0, 0]);
        expect(controller.Redo()).toBe(true);
      },
    );
    expect(mergeSize(doc, 4, 5)).toEqual([1, 2]);
  });
}

it("unmerges an overlapping destination even when Paste Only Numbers excludes attributes", /** Preserves the native placement of the unmerge outside the content-mask branch. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(0, 0), 7);
  doc.DoMerge(0, 0, 1, 0, 0);
  doc.DoMerge(3, 1, 4, 2, 0);
  select("A1:B1");
  browserClipboard(copy());
  act(
    /** Uses the cursor position as the native destination origin. @returns Nothing. */ () => {
      controller.Select(3, 1);
      controller.viewData.GetMarkData().ResetMark();
      controller.SyncSheetView();
    },
  );
  fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Paste Special" }));
  await act(
    /** Uses the numbers-only mask from the native submenu. @returns Event result. */ async () =>
      fireEvent.click(screen.getByRole("menuitem", { name: "Paste Only Numbers" })),
  );
  expect(doc.GetValue(new ScAddress(3, 1))).toBe(7);
  expect(mergeSize(doc, 3, 1)).toEqual([0, 0]);
  act(
    /** Undo reinstates the original destination merge in the same action as the value. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(mergeSize(doc, 3, 1)).toEqual([2, 2]);
});

for (const filtered of [true, false]) {
  it(`pastes merged rows with a ${filtered ? "filtered" : "manually hidden"} source row`, /** Exercises packed and physical row mapping, merge flags and grouped history. @returns Completion. */ async () => {
    const controller = mount();
    const doc = controller.shell.GetDocument();
    for (let row = 0; row < 3; ++row) doc.SetValue(new ScAddress(0, row), row + 1);
    doc.DoMerge(0, 2, 1, 2, 0);
    doc.SetRowHidden(1, 1, 0, true);
    if (filtered) doc.SetRowFiltered(1, 1, 0, true);
    select("A1:B3");
    const clipboard = copy();
    select("D6");
    const before = controller.shell.GetUndoManager().GetUndoActionCount();
    await paste(clipboard);
    const last = filtered ? 6 : 7;
    expect(controller.viewData.GetMarkData().GetMarkArea().GetVars()).toEqual([
      3,
      5,
      0,
      4,
      last,
      0,
    ]);
    expect([controller.viewData.GetCurX(), controller.viewData.GetCurY()]).toEqual([3, 5]);
    /** Checks the last pasted row and its adjacent cell. @returns Nothing. */
    function checkPaste() {
      expect(doc.GetValue(new ScAddress(3, 5))).toBe(1);
      expect(doc.GetValue(new ScAddress(3, last))).toBe(3);
      expect(mergeSize(doc, 3, last)).toEqual(filtered ? [0, 0] : [2, 1]);
      expect(GetMergeFlags.call(doc, 4, last, 0)?.IsHorOverlapped()).toBe(!filtered);
      expect(mergeSize(doc, 0, 2)).toEqual([2, 1]);
    }
    checkPaste();
    expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(before + 1);
    act(
      /** Replays the complete paste. @returns Nothing. */ () => {
        expect(controller.Undo()).toBe(true);
        expect(doc.GetValue(new ScAddress(3, last))).toBe(0);
        expect(mergeSize(doc, 3, last)).toEqual([0, 0]);
        expect(controller.Redo()).toBe(true);
      },
    );
    checkPaste();
    select(`D${last + 1}`);
    fireEvent.keyDown(grid(), { key: "ArrowRight" });
    expect(controller.viewData.GetCurX()).toBe(filtered ? 4 : 5);
    expect(controller.viewData.GetCurY()).toBe(last);
  });
}
