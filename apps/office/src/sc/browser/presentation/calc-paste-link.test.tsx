/** @fileoverview Native Calc clipboard links, absolute references, transpose and history. */
import { act, fireEvent, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { createCalcClipboardFixture } from "../../../test/calc-clipboard-fixture";
import { ScAddress, ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { ScPatternAttr } from "../../inc/patattr";
import { ATTR_BACKGROUND } from "../../inc/scitems";
import { Color } from "../../../tools/inc/color";
import { SvxBrushItem } from "../../../editeng/inc/brushitem";

const { mount, transfer, browserClipboard, grid, select, openPasteSpecial, dispatcher } =
  createCalcClipboardFixture();

/** Copies the active rectangle or marks to the browser clipboard. @returns Nothing. */
function copy(): void {
  const clip = transfer();
  fireEvent.copy(grid(), { clipboardData: clip });
  browserClipboard(clip);
}

/** Requests the native Paste Special dialog variant. @param transpose - Rotate the clipboard. @param all - Select the original All contents mode. @returns Completed command. */
async function pasteLink(transpose = false, all = false): Promise<void> {
  const dialog = await openPasteSpecial();
  fireEvent.click(dialog.getByRole("checkbox", { name: "As Link" }));
  if (transpose) fireEvent.click(dialog.getByRole("checkbox", { name: "Transpose" }));
  if (all) fireEvent.click(dialog.getByRole("checkbox", { name: "All" }));
  await act(
    /** Dispatches the selected source link command. @returns Event result. */ async () =>
      fireEvent.click(dialog.getByRole("button", { name: "OK" })),
  );
}

/** Reads and releases the native formula serialization. @param doc - Workbook. @param at - Destination. @returns Formula text. */
function formula(doc: ScDocument, at: ScAddress): string | undefined {
  const stored = doc.GetFormulaCell(at)?.GetFormula(doc.GetGrammar());
  try {
    return stored && text(stored);
  } finally {
    stored?.dispose();
  }
}

it("ports tdf90101 through the native PasteAsLink command and preserves destination styles", /** Uses the original VSFD command mask and live source dependencies. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const target = new ScAddress(2, 0);
  doc.SetValue(new ScAddress(), 1);
  select("A2");
  act(
    /** Writes source text and a dependent formula. @returns Nothing. */ () => {
      expect(controller.EnterString("some text")).toBe(true);
      controller.Select(0, 2);
      expect(controller.EnterString("=A1")).toBe(true);
    },
  );
  const pattern = new ScPatternAttr(doc.getCellAttributeHelper());
  pattern.ItemSetPut(new SvxBrushItem(new Color(0xff0000), ATTR_BACKGROUND));
  doc.ApplyPattern(0, 1, 0, pattern);
  pattern.Dispose();
  const destStyle = doc.GetPattern(new ScAddress(2, 1))?.GetItem(ATTR_BACKGROUND);
  expect(doc.GetPattern(new ScAddress(0, 1))?.GetItem(ATTR_BACKGROUND)).not.toBe(destStyle);
  select("A1:A3");
  copy();
  select("C1");
  await act(
    /** Executes the actual registered native slot. @returns Completion. */ async () => {
      const request = dispatcher().Execute(".uno:PasteAsLink");
      if (request.status !== "executed") throw Error("Native Paste As Link slot unavailable");
      expect(await request.value).toBe(true);
    },
  );
  expect(formula(doc, target)).toBe("=$Sheet1.$A$1");
  expect(formula(doc, new ScAddress(2, 1))).toBe("=$Sheet1.$A$2");
  expect(formula(doc, new ScAddress(2, 2))).toBe("=$Sheet1.$A$3");
  expect(doc.GetPattern(new ScAddress(2, 1))?.GetItem(ATTR_BACKGROUND)).toBe(destStyle);
  doc.SetValue(new ScAddress(), 17);
  expect(doc.GetValue(target)).toBe(17);
  act(
    /** Undo and Redo preserve a single linked insertion and its live dependency. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
      expect(doc.GetRefCellValue(target).isEmpty()).toBe(true);
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(doc.GetValue(target)).toBe(17);
});

it("pastes absolute links into a different worksheet through the original dialog", /** Ports testCopyPasteAsLink across sheets using normal copy, positioning and Paste Special. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const name = unicode("Sheet2");
  doc.InsertTab(1, name);
  name.dispose();
  doc.SetValue(new ScAddress(), 8);
  doc.SetValue(new ScAddress(0, 1), 9);
  select("A1:A2");
  copy();
  act(/** Activates the destination worksheet. @returns Nothing. */ () => controller.SelectTab(1));
  select("B2");
  await pasteLink();
  expect(formula(doc, new ScAddress(1, 1, 1))).toBe("=$Sheet1.$A$1");
  expect(formula(doc, new ScAddress(1, 2, 1))).toBe("=$Sheet1.$A$2");
  doc.SetValue(new ScAddress(0, 1), 13);
  expect(doc.GetValue(new ScAddress(1, 2, 1))).toBe(13);
});

for (const all of [false, true]) {
  it(`transposes filtered source links with All=${all}`, /** Ports the filtered transpose native fixtures including empty-cell admission. @returns Completion. */ async () => {
    const controller = mount();
    const doc = controller.shell.GetDocument();
    doc.SetValue(new ScAddress(), 1);
    doc.SetValue(new ScAddress(0, 1), 2);
    doc.SetValue(new ScAddress(0, 3), 4);
    doc.SetRowFiltered(1, 1, 0, true);
    select("A1:A4");
    copy();
    select("C6");
    await pasteLink(true, all);
    expect(formula(doc, new ScAddress(2, 5))).toBe("=$Sheet1.$A$1");
    expect(formula(doc, new ScAddress(3, 5))).toBe(all ? "=$Sheet1.$A$3" : undefined);
    expect(formula(doc, new ScAddress(4, 5))).toBe("=$Sheet1.$A$4");
  });
}

it("retains the original empty-run start when transposing all as links", /** Exercises the native use of the start position for each iteration of a consecutive empty run. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(), 1);
  doc.SetValue(new ScAddress(0, 3), 4);
  select("A1:A4");
  copy();
  select("C6");
  await pasteLink(true, true);
  expect(formula(doc, new ScAddress(3, 5))).toBe("=$Sheet1.$A$2");
  expect(formula(doc, new ScAddress(4, 5))).toBeUndefined();
  expect(formula(doc, new ScAddress(5, 5))).toBe("=$Sheet1.$A$4");
});

it("rejects an already marked filtered target when As Link is selected", /** Uses the original filtered-destination link guard. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(), 8);
  doc.SetValue(new ScAddress(0, 1), 9);
  doc.SetRowFiltered(4, 4, 0, true);
  select("A1:A2");
  copy();
  select("C4:C6");
  await pasteLink();
  expect(screen.getByRole("alert")).toHaveTextContent(
    "Insert into multiple selection not possible",
  );
  expect(doc.GetRefCellValue(new ScAddress(2, 3)).isEmpty()).toBe(true);
});

it("keeps the native unlinking behavior for disjoint targets", /** Documents the original target-specific CopyFromClip false link parameter. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(), 7);
  select("A1");
  copy();
  act(
    /** Sets real disconnected worksheet marks. @returns Nothing. */ () => {
      controller.Select(2, 0);
      const marks = controller.viewData.GetMarkData();
      marks.ResetMark();
      marks.SetMultiMarkArea(new ScRange(new ScAddress(2, 0)));
      marks.SetMultiMarkArea(new ScRange(new ScAddress(2, 2)));
      controller.SyncSheetView();
    },
  );
  await pasteLink();
  expect(doc.GetValue(new ScAddress(2, 0))).toBe(7);
  expect(doc.GetValue(new ScAddress(2, 2))).toBe(7);
  expect(formula(doc, new ScAddress(2, 2))).toBeUndefined();
});

it("links empty cells in the native single-row fast path", /** Captures the fast-path link admission before checking the usual content flags. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  doc.SetValue(new ScAddress(), 1);
  doc.SetValue(new ScAddress(2, 0), 3);
  select("A1:C1");
  copy();
  select("E3");
  await pasteLink();
  const linked = new ScAddress(5, 2);
  expect(formula(doc, linked)).toBe("=$Sheet1.$B$1");
  expect(doc.GetValue(linked)).toBe(0);
  doc.SetValue(new ScAddress(1, 0), 11);
  expect(doc.GetValue(linked)).toBe(11);
});

for (const transpose of [false, true]) {
  it(`links compacted disjoint source ranges with transpose=${transpose}`, /** Applies the original two source blocks at their compact or rotated destination. @returns Completion. */ async () => {
    const controller = mount();
    const doc = controller.shell.GetDocument();
    doc.SetValue(new ScAddress(), 5);
    doc.SetValue(new ScAddress(0, 2), 7);
    act(
      /** Marks two independent source rows. @returns Nothing. */ () => {
        controller.Select(0, 0);
        const marks = controller.viewData.GetMarkData();
        marks.ResetMark();
        marks.SetMultiMarkArea(new ScRange(new ScAddress()));
        marks.SetMultiMarkArea(new ScRange(new ScAddress(0, 2)));
        controller.SyncSheetView();
      },
    );
    copy();
    select("D6");
    await pasteLink(transpose);
    expect(formula(doc, new ScAddress(3, 5))).toBe("=$Sheet1.$A$1");
    const target = transpose ? new ScAddress(4, 5) : new ScAddress(3, 6);
    expect(formula(doc, target)).toBe("=$Sheet1.$A$3");
    doc.SetValue(new ScAddress(0, 2), 9);
    expect(doc.GetValue(target)).toBe(9);
  });
}
