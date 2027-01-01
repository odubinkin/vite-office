/** @fileoverview Checks keyboard and pointer motion across Writer table frames using real ODT nodes. */
import { reverseWriterPageStep } from "../test-support/writer-page-keys";
import { hoverBrowserMenuItem, openBrowserMenu } from "../test-support/menu-pointer-e2e";
import { SvxPrintItem } from "../src/editeng/inc/prntitem";
import { RedlineType } from "../src/svx/inc/ctredlin";
import { DateTime } from "../src/tools/source/datetime/datetime";
import { RedlineFlags } from "../src/sw/inc/IDocumentRedlineAccess";
import { SwPosition } from "../src/sw/source/core/crsr/pam";
import {
  InsertRedlineAuthor,
  SwRangeRedline,
  SwRedlineData,
} from "../src/sw/source/core/doc/docredln";
import { nativeBoxFormat } from "../src/test/table-box-test-helpers";
import { expect, test, type Page } from "@playwright/test";
import { SvxFrameDirectionItem } from "../src/editeng/inc/frmdiritem";
import { SvxFrameDirection } from "../src/editeng/inc/frmdir";
import { SvxBrushItem } from "../src/editeng/source/items/frmitems.brush";
import { Color } from "../src/tools/inc/color";
import { RES_BACKGROUND, RES_PRINT, RES_FRAMEDIR } from "../src/sw/inc/hintids";
import { SwFormatFrameSize, SwFrameSize } from "../src/sw/inc/fmtfsize";
import { SwDoc } from "../src/sw/source/core/doc/doc";
import { createDocument } from "../src/sfx2/source/doc/objsh";
import { writeOdtDocument } from "../src/sw/source/filter/xml/wrtxml";

/** Opens actual body and table nodes through the primary filter. @param page - Chromium page. @param doc - Fixture owner. @returns Completion. */
async function openTables(page: Page, doc: SwDoc): Promise<void> {
  const bytes = await writeOdtDocument(
    doc,
    createDocument({ id: "travel", suiteId: "writer", title: "Travel" }),
  );
  doc.Dispose();
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles({
    buffer: Buffer.from(bytes),
    mimeType: "application/vnd.oasis.opendocument.text",
    name: "travel.odt",
  });
  await expect(page.getByRole("dialog", { name: "Open", exact: true })).toBeHidden();
}

/** Verifies the active DOM endpoint after one physical motion. @param page - Chromium page. @param key - Keyboard input. @param text - Destination paragraph. @returns Completion. */
async function travel(page: Page, key: string, text: string): Promise<void> {
  await page.keyboard.press(key);
  await expectEndpoint(page, text);
}

/** Checks the moving endpoint without changing the selection. @param page - Writer tab. @param text - Expected paragraph. @returns Completion. */
async function expectEndpoint(page: Page, text: string): Promise<void> {
  await expect
    .poll(
      /** Reads the real focused paragraph. @returns Current text. */ () =>
        page.evaluate(
          /** Finds the caret independently of duplicate row labels. @returns Paragraph text. */
          () => {
            const node = window.getSelection()?.focusNode;
            return (node instanceof Element ? node : node?.parentElement)?.closest(
              "[data-writer-paragraph-id]",
            )?.textContent;
          },
        ),
      { timeout: 2500 },
    )
    .toBe(text);
}

test("vertical travel keeps the column between adjacent Writer tables", /** Checks forward and reverse transitions and actual typing. @param root0 - Fixtures. @param root0.page - Browser. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  for (const name of ["First", "Second"]) {
    const table = doc.nodes.MakeTableNode(name, { width: 4500 });
    table.AddColumnWidth(2250);
    table.AddColumnWidth(2250);
    const row = doc.nodes.AppendTableRow(table, 2);
    for (const [index, box] of row.GetTabBoxes().entries())
      box.GetParagraphs()[0]?.SetText(name + index);
  }
  await openTables(page, doc);
  await page.getByText("First1", { exact: true }).click();
  await travel(page, "ArrowDown", "Second1");
  await travel(page, "ArrowUp", "First1");
  await travel(page, "ArrowDown", "Second1");
  await page.keyboard.press("End");
  await page.keyboard.type("!");
  await expect(page.getByText("Second1!", { exact: true })).toBeVisible();
});

/** Opens a single nested row surrounded by text. @param page - Writer. @param extraParagraph - Optional second paragraph in the inner cell. @param frameSize - Authored inner size. @returns Completion. */
async function openNestedRow(
  page: Page,
  extraParagraph?: string,
  frameSize?: SwFormatFrameSize,
): Promise<void> {
  const doc = new SwDoc();
  const outer = doc.nodes.MakeTableNode("Outer", { width: 4500 });
  outer.AddColumnWidth(4500);
  const box = doc.nodes.AppendTableRow(outer, 1).GetTabBoxes()[0];
  if (!box) throw new Error("Missing outer box");
  box.GetParagraphs()[0]?.SetText("Before");
  const inner = doc.nodes.MakeTableNodeBefore(box.GetStartNode().EndOfSectionNode(), "Inner", {
    width: 3600,
  });
  inner.AddColumnWidth(3600);
  const cell = doc.nodes.AppendTableRow(inner, 1, frameSize ? { frameSize } : {}).GetTabBoxes()[0];
  if (!cell) throw new Error("Missing inner box");
  cell.GetParagraphs()[0]?.SetText("Inside");
  if (extraParagraph) doc.nodes.AppendTableCellParagraph(cell).SetText(extraParagraph);
  doc.nodes.AppendTableCellParagraph(box).SetText("After");
  await openTables(page, doc);
}

test("Writer keyboard resizing uses the natural height of a nested table row", /** Checks a multi-paragraph row and undo. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await openNestedRow(page, "Next line");
  const editor = page.getByText("Inside", { exact: true });
  await editor.click();
  const row = page.getByRole("table", { name: "Inner" }).getByRole("row");
  const height = async () => Math.round((await row.boundingBox())?.height ?? 0);
  const before = await height();
  expect(before).toBeGreaterThan(32);
  await editor.dispatchEvent("keydown", { key: "ArrowDown", altKey: true, modifierCapsLock: true });
  await expect.poll(height, { timeout: 2500 }).toBeGreaterThan(before + 17);
  expect(await height()).toBeLessThan(before + 21);
  await page.keyboard.press("Control+z");
  await expect.poll(height, { timeout: 2500 }).toBe(before);
});

test("Writer grows the enclosing row from the resized nested table height", /** Checks independent inner and outer keyboard steps and undo. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await openNestedRow(page, "Next line");
  const inner = page.getByText("Inside", { exact: true });
  const outer = page.getByText("Before", { exact: true });
  const row = outer.locator("xpath=ancestor::tr[1]");
  const height = async () => Math.round((await row.boundingBox())?.height ?? 0);
  const grow = { key: "ArrowDown", altKey: true, modifierCapsLock: true };
  await inner.click();
  const before = await height();
  await inner.dispatchEvent("keydown", grow);
  await expect.poll(height, { timeout: 2500 }).toBeGreaterThan(before + 17);
  await outer.click();
  const resized = await height();
  await outer.dispatchEvent("keydown", grow);
  await expect.poll(height, { timeout: 2500 }).toBeGreaterThan(resized + 17);
  expect(await height()).toBeLessThan(resized + 21);
  await page.keyboard.press("Control+z");
  await expect.poll(height, { timeout: 2500 }).toBe(resized);
  await page.keyboard.press("Control+z");
  await expect.poll(height, { timeout: 2500 }).toBe(before);
});

test("Writer measures the enclosing row with fixed nested content clipped", /** Checks a fixed row shorter than two lines of text. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await openNestedRow(page, "Next line", new SwFormatFrameSize(SwFrameSize.Fixed, 0, 300));
  const outer = page.getByText("Before", { exact: true });
  await outer.click();
  const row = outer.locator("xpath=ancestor::tr[1]");
  const height = async () => Math.round((await row.boundingBox())?.height ?? 0);
  const before = await height();
  await outer.dispatchEvent("keydown", { key: "ArrowDown", altKey: true, modifierCapsLock: true });
  await expect.poll(height, { timeout: 2500 }).toBeGreaterThan(before + 17);
  expect(await height()).toBeLessThan(before + 21);
  await page.keyboard.press("Control+z");
  await expect.poll(height, { timeout: 2500 }).toBe(before);
});

test("Writer rejects shrinking a fixed nested heading through its second paragraph", /** Checks content limits and the previous undo action. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await openNestedRow(page, "Next line", new SwFormatFrameSize(SwFrameSize.Fixed, 0, 600));
  const table = page.getByRole("table", { name: "Inner" });
  const clip = table.locator("th > [data-writer-fixed-row-content]");
  await expect(clip).toHaveCSS("height", "40px");
  const editor = table.getByText("Inside", { exact: true });
  await editor.click();
  await page.keyboard.press("End");
  await page.keyboard.insertText("X");
  const edited = table.getByText("InsideX", { exact: true });
  await edited.dispatchEvent("keydown", { key: "ArrowUp", altKey: true, modifierCapsLock: true });
  await expect(clip).toHaveCSS("height", "40px");
  await page.keyboard.press("Control+z");
  await expect(editor).toBeVisible({ timeout: 2500 });
  await expect(clip).toHaveCSS("height", "40px");
});

test("Writer paginates outer rows using the nested tables' displayed heights", /** Checks that each inner table fits on its own page. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  doc.GetPageDesc().SetValue({
    ...doc.GetPageDesc().GetValue(),
    height: 5400,
    topMargin: 450,
    bottomMargin: 450,
  });
  const outer = doc.nodes.MakeTableNode(
    "Outer",
    { width: 4500, layoutSplit: true },
    doc.paragraphs[0],
  );
  outer.SetRowsToRepeat(0);
  outer.AddColumnWidth(4500);
  for (const [index, type] of [SwFrameSize.Minimum, SwFrameSize.Fixed].entries()) {
    const box = doc.nodes.AppendTableRow(outer, 1).GetTabBoxes()[0];
    if (!box) throw new Error("Missing outer box");
    const inner = doc.nodes.MakeTableNodeBefore(
      box.GetStartNode().EndOfSectionNode(),
      "Inner" + index,
      {
        width: 3600,
      },
    );
    inner.AddColumnWidth(3600);
    const row = doc.nodes.AppendTableRow(inner, 1, {
      frameSize: new SwFormatFrameSize(type, 0, 2600),
    });
    row
      .GetTabBoxes()[0]
      ?.GetParagraphs()[0]
      ?.SetText("Inside" + index);
  }
  await openTables(page, doc);
  const pages = page.locator("[data-writer-page]");
  await expect(pages.nth(0).getByText("Inside0", { exact: true })).toBeVisible();
  await expect(pages.nth(1).getByText("Inside1", { exact: true })).toBeVisible();
});

test("vertical travel enters and exits the nested table in text order", /** Checks the table in its parent box. @param root0 - Fixtures. @param root0.page - Browser. @returns Completion. */ async ({
  page,
}) => {
  await openNestedRow(page);
  await expect(page.getByRole("table", { name: "Inner" })).toBeVisible();
  await page.getByText("Before", { exact: true }).click();
  await travel(page, "ArrowDown", "Inside");
  await travel(page, "ArrowDown", "After");
  await travel(page, "ArrowUp", "Inside");
  await travel(page, "ArrowUp", "Before");
});

test("Writer paragraph arrows enter a table through a trailing merge from body text", /** Checks the return from body text across a covered final box. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("EndSpan", { width: 6000 });
  table.AddColumnWidth(3000);
  table.AddColumnWidth(3000);
  const top = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
  top[1]?.setRowSpan(2);
  top[1]?.GetParagraphs()[0]?.SetText("Master");
  const [left, covered] = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
  if (!left || !covered) throw Error("Missing table cells");
  covered.setRowSpan(-1);
  left.GetParagraphs()[0]?.SetText("First");
  doc.nodes.AppendTableCellParagraph(left).SetText("Second");
  doc.nodes.MakeTextNode("Outside");
  await openTables(page, doc);
  await page.getByText("Outside", { exact: true }).click();
  await page.keyboard.press("Home");
  await travel(page, "Control+ArrowUp", "First");
  expect(await caretIndex(page)).toBe(0);
  await travel(page, "Control+ArrowDown", "Second");
  await travel(page, "Control+ArrowDown", "Outside");
});

test("Writer paragraph arrows skip a covered box to the first paragraph of the adjacent cell", /** Checks paragraph travel and selection across a vertical merge. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("SpanParagraphs", { width: 6000 });
  for (let col = 0; col < 3; col++) table.AddColumnWidth(2000);
  const top = doc.nodes.AppendTableRow(table, 3).GetTabBoxes();
  top[1]?.setRowSpan(2);
  top[1]?.GetParagraphs()[0]?.SetText("Master");
  const [left, covered, right] = doc.nodes.AppendTableRow(table, 3).GetTabBoxes();
  if (!left || !covered || !right) throw Error("Missing table cells");
  covered.setRowSpan(-1);
  left.GetParagraphs()[0]?.SetText("First");
  doc.nodes.AppendTableCellParagraph(left).SetText("Second");
  right.GetParagraphs()[0]?.SetText("Third");
  doc.nodes.AppendTableCellParagraph(right).SetText("Fourth");
  await openTables(page, doc);
  await page.getByText("Fourth", { exact: true }).click();
  await page.keyboard.press("Home");
  await travel(page, "Control+ArrowUp", "Third");
  await travel(page, "Control+ArrowUp", "First");
  expect(await caretIndex(page)).toBe(0);
  await travel(page, "Control+ArrowDown", "Second");
  await travel(page, "Control+ArrowDown", "Third");
  await travel(page, "Control+Shift+ArrowUp", "First");
  expect(await caretIndex(page)).toBe(0);
  await page.keyboard.press("Escape");
  await page.getByText("Second", { exact: true }).click();
  await page.keyboard.press("End");
  await travel(page, "Control+Shift+ArrowDown", "Third");
  expect(await caretIndex(page)).toBe(0);
  await expect(page.locator('[data-writer-editor-selected="true"]')).toContainText([
    "First",
    "Third",
  ]);
});

for (const empty of [false, true]) {
  test(
    "Writer word arrows retain the covered row through " +
      (empty ? "empty" : "populated") +
      " merged cells",
    /** Checks word steps and Shift extension across a covered row. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
      page,
    }) => {
      const doc = new SwDoc();
      const table = doc.nodes.MakeTableNode("SpanWords", { width: 6000 });
      for (let col = 0; col < 3; col++) table.AddColumnWidth(2000);
      for (const [row, span] of [3, -2, -1].entries()) {
        const boxes = doc.nodes.AppendTableRow(table, 3).GetTabBoxes();
        boxes[0]?.GetParagraphs()[0]?.SetText("Left" + row);
        boxes[1]?.setRowSpan(span);
        if (span > 0 && !empty) boxes[1]?.GetParagraphs()[0]?.SetText("Alpha beta");
        boxes[2]?.GetParagraphs()[0]?.SetText("Right" + row);
      }
      await openTables(page, doc);
      await page.getByText("Left2", { exact: true }).click();
      await page.keyboard.press("End");
      if (!empty) {
        for (const offset of [0, 6, 10]) {
          await travel(page, "Control+ArrowRight", "Alpha beta");
          expect(await caretIndex(page)).toBe(offset);
        }
      }
      await travel(page, "Control+ArrowRight", "Right2");
      expect(await caretIndex(page)).toBe(0);
      if (!empty) {
        for (const offset of [10, 6, 0]) {
          await travel(page, "Control+ArrowLeft", "Alpha beta");
          expect(await caretIndex(page)).toBe(offset);
        }
      }
      await travel(page, "Control+ArrowLeft", "Left2");
      expect(await caretIndex(page)).toBe(5);
      await travel(page, "Control+Shift+ArrowRight", empty ? "Right2" : "Alpha beta");
      if (!empty) await travel(page, "Shift+ArrowRight", "Right2");
      await expect(page.locator('[data-writer-editor-selected="true"]')).toContainText([
        "Left2",
        "Right2",
      ]);
    },
  );
}

test("horizontal arrows resume the covered row after character travel and Tab", /** Checks logical rows on both sides of a vertical merge. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("SpanArrows", { width: 6000 });
  for (let col = 0; col < 3; col++) table.AddColumnWidth(2000);
  for (const [row, span] of [3, -2, -1].entries()) {
    const boxes = doc.nodes.AppendTableRow(table, 3).GetTabBoxes();
    boxes[0]?.GetParagraphs()[0]?.SetText("Left" + row);
    boxes[1]?.setRowSpan(span);
    if (span > 0) boxes[1]?.GetParagraphs()[0]?.SetText("AB");
    boxes[2]?.GetParagraphs()[0]?.SetText("Right" + row);
  }
  await openTables(page, doc);
  await page.getByText("Left1", { exact: true }).click();
  await page.keyboard.press("End");
  for (const direction of ["ArrowRight", "ArrowLeft"]) {
    await travel(page, direction, "AB");
    await travel(page, direction, "AB");
    await travel(page, direction, "AB");
    await travel(page, direction, direction === "ArrowRight" ? "Right1" : "Left1");
  }
  await page.getByText("Right2", { exact: true }).click();
  await page.keyboard.press("Home");
  await travel(page, "ArrowLeft", "AB");
  await travel(page, "Shift+Tab", "Left2");
  await travel(page, "Tab", "AB");
  await travel(page, "ArrowLeft", "Left2");
  await page.keyboard.type("!");
  await expect(page.getByText("Left2!", { exact: true })).toBeVisible();
  await travel(page, "Shift+ArrowRight", "AB");
  const selected = page.locator('[data-writer-editor-selected="true"]');
  await expect(selected).toContainText(["AB", "Left2!"]);
  await travel(page, "Shift+ArrowRight", "Right2");
  await expect(selected).toContainText(["Left2!", "Right2"]);
  await travel(page, "Shift+ArrowLeft", "AB");
  await travel(page, "Shift+ArrowLeft", "Left2!");
  await expect(selected).toHaveCount(1);
});

for (const [label, direction, cellsOnly, advance, back, extend] of [
  ["LTR", SvxFrameDirection.Horizontal_LR_TB, false, "ArrowRight", "ArrowLeft", "ArrowRight"],
  ["RTL", SvxFrameDirection.Horizontal_RL_TB, false, "ArrowLeft", "ArrowRight", "ArrowLeft"],
  ["vertical table", SvxFrameDirection.Vertical_RL_TB, false, "ArrowDown", "ArrowUp", "ArrowDown"],
  ["vertical cells", SvxFrameDirection.Vertical_RL_TB, true, "ArrowDown", "ArrowUp", "ArrowRight"],
  ["bottom-up cells", SvxFrameDirection.Vertical_LR_BT, true, "ArrowUp", "ArrowDown", "ArrowRight"],
] as const) {
  test(`Writer crosses a merged column with ${label} arrows and Shift`, /** Exercises direction changes between text and box selection. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    const doc = new SwDoc();
    const table = doc.nodes.MakeTableNode("DirectionSpan", { width: 6000 });
    const item = new SvxFrameDirectionItem(direction, RES_FRAMEDIR);
    const [start, middle, end] =
      label === "RTL" ? (["אב", "גד", "הו"] as const) : (["AB", "CD", "EF"] as const);
    try {
      if (!cellsOnly) table.GetFrameFormat().SetFormatAttr(item);
      for (let col = 0; col < 3; col++) table.AddColumnWidth(2000);
      for (const [row, span] of [2, -1].entries()) {
        const boxes = doc.nodes.AppendTableRow(table, 3).GetTabBoxes();
        for (const [col, box] of boxes.entries()) {
          if (cellsOnly) box.GetFrameFormat().SetFormatAttr(item);
          if (col === 1) box.setRowSpan(span);
          if (col === 1 && row === 1) continue;
          box
            .GetParagraphs()[0]
            ?.SetText(col === 1 ? middle : row === 0 ? "T" + col : col === 0 ? start : end);
        }
      }
    } finally {
      item.Dispose();
    }
    await openTables(page, doc);
    await page.getByText(start, { exact: true }).click();
    await page.keyboard.press("End");
    await travel(page, advance, middle);
    await travel(page, advance, middle);
    await travel(page, advance, middle);
    await travel(page, advance, end);
    await travel(page, back, middle);
    await travel(page, "Shift+Tab", start);
    await page.keyboard.press("End");
    await travel(page, "Shift+" + advance, middle);
    await travel(page, "Shift+" + extend, end);
    const selected = page.locator('[data-writer-editor-selected="true"]');
    await expect(selected).toContainText([start, end]);
    await travel(page, extend, end);
    await expect(selected).toHaveCount(0, { timeout: 2000 });
    await page.keyboard.type("!");
    await expect(page.getByText(end.slice(0, 1) + "!" + end.slice(1), { exact: true })).toBeVisible(
      { timeout: 2000 },
    );
  });
}

test("Tab traverses the covered position through its visible master and preserves the logical row", /** Exercises span offsets, reverse movement and protected editing. @param root0 - Fixtures. @param root0.page - Browser. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("Spans", { width: 4500 });
  table.AddColumnWidth(2250);
  table.AddColumnWidth(2250);
  for (const [row, span] of [2, -1, 1].entries()) {
    const boxes = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
    boxes[0]?.setRowSpan(span);
    if (span > 0) boxes[0]?.GetParagraphs()[0]?.SetText("Left" + row);
    boxes[1]?.GetParagraphs()[0]?.SetText("Right" + row);
  }
  await openTables(page, doc);
  const master = page.getByText("Left0", { exact: true });
  await master.click();
  await travel(page, "ArrowDown", "Left2");
  await travel(page, "ArrowUp", "Left0");
  await travel(page, "Tab", "Right0");
  await travel(page, "Tab", "Left0");
  await travel(page, "Tab", "Right1");
  await travel(page, "Shift+Tab", "Left0");
  await travel(page, "Shift+Tab", "Right0");
  await page.getByRole("button", { name: "Protect Cells", exact: true }).click();
  const locked = page.locator("[data-writer-table-cell]", { hasText: "Right0" });
  await expect(locked).toHaveAttribute("aria-readonly", "true");
  await page.getByText("Right1", { exact: true }).click();
  await travel(page, "ArrowUp", "Right0");
  await page.keyboard.type("blocked");
  await expect(locked).toHaveText("Right0");
  await travel(page, "ArrowDown", "Right1");
});

for (const [direction, mode, advance, nextLine] of [
  [SvxFrameDirection.Vertical_RL_TB, "vertical-rl", "ArrowDown", "ArrowLeft"],
  [SvxFrameDirection.Vertical_LR_BT, "sideways-lr", "ArrowUp", "ArrowRight"],
] as const) {
  test(`physical arrows follow ${mode} cell text and then move to the next row`, /** Exercises real frame direction and native device shaping. @param root0 - Fixtures. @param root0.page - Browser. @returns Completion. */ async ({
    page,
  }) => {
    const doc = new SwDoc();
    const table = doc.nodes.MakeTableNode("Direction", { width: 4500 });
    table.AddColumnWidth(4500);
    const item = new SvxFrameDirectionItem(direction, RES_FRAMEDIR);
    try {
      for (const text of ["ABC", "DEF"]) {
        const cell = doc.nodes.AppendTableRow(table, 1).GetTabBoxes()[0];
        cell?.GetFrameFormat().SetFormatAttr(item);
        cell?.GetParagraphs()[0]?.SetText(text);
      }
    } finally {
      item.Dispose();
    }
    await openTables(page, doc);
    const first = page.locator("[data-writer-table-cell]", { hasText: "ABC" });
    await expect(first).toHaveCSS("writing-mode", mode);
    await first.click();
    await page.keyboard.press("Home");
    await travel(page, advance, "ABC");
    expect(
      await page.evaluate(
        /** Captures the UTF-16 character position. @returns Offset. */ () =>
          window.getSelection()?.focusOffset,
      ),
    ).toBe(1);
    await travel(page, nextLine, "DEF");
    await page.keyboard.type("!");
    await expect(page.getByText("D!EF", { exact: true })).toBeVisible();
  });
}

test("Shift arrows extend a box selection by cells even when the next cell contains several paragraphs", /** Checks the active table cursor rather than the browser's character selection. @param root0 - Fixtures. @param root0.page - Browser. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("Selection", { width: 4500 });
  for (let i = 0; i < 3; i++) table.AddColumnWidth(1500);
  const boxes = doc.nodes.AppendTableRow(table, 3).GetTabBoxes();
  for (const [index, box] of boxes.entries()) {
    box.GetParagraphs()[0]?.SetText("Column" + index);
    if (index === 1) doc.nodes.AppendTableCellParagraph(box).SetText("Extra");
  }
  await openTables(page, doc);
  await page.getByText("Column0", { exact: true }).click();
  await page.keyboard.press("End");
  await travel(page, "Shift+ArrowRight", "Column1");
  const selected = page.locator("[data-writer-editor-selected]");
  await expect(selected).toHaveCount(2);
  await travel(page, "Shift+ArrowRight", "Column2");
  await expect(selected).toHaveCount(3);
  await travel(page, "Shift+ArrowLeft", "Column1");
  await expect(selected).toHaveCount(2);
});

for (const rtl of [false, true]) {
  test(`Writer moves in logical order through mixed text in an ${rtl ? "RTL" : "LTR"} cell`, /** Tracks character boundaries, selection direction and insertion across bidi runs. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    const doc = new SwDoc();
    const table = doc.nodes.MakeTableNode("Mixed", { width: 6000 });
    table.AddColumnWidth(3000);
    table.AddColumnWidth(3000);
    const [first, last] = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
    const item = new SvxFrameDirectionItem(
      rtl ? SvxFrameDirection.Horizontal_RL_TB : SvxFrameDirection.Horizontal_LR_TB,
      RES_FRAMEDIR,
    );
    table.GetFrameFormat().SetFormatAttr(item);
    item.Dispose();
    const text = rtl ? "אבABגד" : "ABאבCD";
    first?.GetParagraphs()[0]?.SetText(text);
    last?.GetParagraphs()[0]?.SetText("Next");
    await openTables(page, doc);
    const forward = rtl ? "ArrowLeft" : "ArrowRight",
      back = rtl ? "ArrowRight" : "ArrowLeft";
    const cell = page.getByText(text, { exact: true });
    await cell.click();
    await page.keyboard.press("Home");
    const caret =
      /** Reads the insertion offset from the actual DOM selection. @returns Focus index. */ () =>
        page.evaluate(() => window.getSelection()?.focusOffset);
    expect(await caret()).toBe(0);
    for (let i = 1; i <= text.length; i++) {
      await page.keyboard.press(forward);
      expect(await caret()).toBe(i);
    }
    await travel(page, forward, "Next");
    await travel(page, back, text);
    for (let i = text.length - 1; i >= 2; i--) {
      await page.keyboard.press(back);
      expect(await caret()).toBe(i);
    }
    await page.keyboard.press("Shift+" + forward);
    await page.keyboard.press("Shift+" + forward);
    expect(await page.evaluate(() => window.getSelection()?.toString())).toBe(text.slice(2, 4));
    await page.keyboard.press(back);
    expect(await caret()).toBe(3);
    await page.keyboard.press(forward);
    await page.keyboard.press("Shift+" + back);
    await page.keyboard.press("Shift+" + back);
    expect(await page.evaluate(() => window.getSelection()?.toString())).toBe(text.slice(2, 4));
    await page.keyboard.press(forward);
    expect(await caret()).toBe(3);
    await page.keyboard.type("!");
    await expect(
      page.getByText(text.slice(0, 3) + "!" + text.slice(3), { exact: true }),
    ).toBeVisible({ timeout: 2000 });
  });
}

test("RTL table text uses visual left to advance and preserves the column on vertical travel", /** Checks right-to-left cell text with real Writer frame direction. @param root0 - Fixtures. @param root0.page - Browser. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("RTL", { width: 4500 });
  table.AddColumnWidth(2250);
  table.AddColumnWidth(2250);
  const item = new SvxFrameDirectionItem(SvxFrameDirection.Horizontal_RL_TB, RES_FRAMEDIR);
  try {
    table.GetFrameFormat().SetFormatAttr(item);
    for (const row of [
      ["אחד", "שתים"],
      ["שלוש", "ארבע"],
    ]) {
      for (const [column, cell] of doc.nodes.AppendTableRow(table, 2).GetTabBoxes().entries()) {
        const text = cell.GetParagraphs()[0];
        text?.SetText(row[column] ?? "");
        text?.SetAttr(item);
      }
    }
  } finally {
    item.Dispose();
  }
  await openTables(page, doc);
  const first = page.locator("[data-writer-table-cell]", { hasText: "אחד" });
  await expect(first).toHaveAttribute("dir", "rtl");
  await first.click();
  await page.keyboard.press("End");
  await travel(page, "ArrowLeft", "שתים");
  await travel(page, "ArrowDown", "ארבע");
  await travel(page, "ArrowUp", "שתים");
  await page.keyboard.press("Home");
  await travel(page, "ArrowRight", "אחד");
});

for (const [label, direction] of [
  ["RTL", SvxFrameDirection.Horizontal_RL_TB],
  ["vertical-rl", SvxFrameDirection.Vertical_RL_TB],
  ["vertical-lr", SvxFrameDirection.Vertical_LR_TB],
] as const)
  test(`selects ${label} Writer rows and columns from the physical table edges`, /** Checks actual frame hits, pointer direction and captured drag. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    const doc = new SwDoc(),
      table = doc.nodes.MakeTableNode("Edges", { width: 4500, marginTop: 600 });
    const item = new SvxFrameDirectionItem(direction, RES_FRAMEDIR);
    table.GetFrameFormat().SetFormatAttr(item);
    item.Dispose();
    for (let i = 0; i < 3; i++) table.AddColumnWidth(1500);
    for (let r = 0; r < 3; r++)
      for (const [c, box] of doc.nodes.AppendTableRow(table, 3).GetTabBoxes().entries())
        box.GetParagraphs()[0]?.SetText(`R${r}C${c}`);
    await openTables(page, doc);
    const grid = page.getByRole("table", { name: "Edges" }),
      selected = grid.locator('[data-writer-editor-selected="true"]');
    const body = page.getByLabel("Writer document body", { exact: true });
    const first = await grid.locator("td,th").first().boundingBox(),
      last = await grid.locator("td,th").last().boundingBox();
    if (!first || !last) throw Error("Missing table geometry");
    const edge = label === "vertical-lr" ? first.x - 7 : first.x + first.width + 7,
      top = first.y - 7,
      x = first.x + first.width / 2,
      y = first.y + first.height / 2;
    const vertical = label !== "RTL";
    await page.mouse.move(edge, y);
    await expect(body).toHaveCSS("cursor", /url\(.+\) 1 8, default/);
    await page.mouse.down();
    await expect(selected).toHaveText(
      vertical ? ["R0C0", "R1C0", "R2C0"] : ["R0C0", "R0C1", "R0C2"],
    );
    await page.mouse.move(x, last.y + last.height / 2);
    await expect(selected).toHaveCount(9);
    await page.mouse.move(x, y);
    await expect(selected).toHaveCount(3);
    await page.mouse.up();
    await page
      .getByRole("toolbar", { name: "Writer formatting toolbar" })
      .getByRole("button", { name: "Bold", exact: true })
      .click();
    await expect(grid.locator("strong")).toHaveText(
      vertical ? ["R0C0", "R1C0", "R2C0"] : ["R0C0", "R0C1", "R0C2"],
    );
    await page.keyboard.press("Control+z");
    await expect(grid.locator("strong")).toHaveCount(0);
    await page.mouse.move(x, top);
    await expect(body).toHaveCSS("cursor", /url\(.+\) 7 14, default/);
    await page.mouse.down();
    await expect(selected).toHaveText(
      vertical ? ["R0C0", "R0C1", "R0C2"] : ["R0C0", "R1C0", "R2C0"],
    );
    await page.mouse.move(last.x + last.width / 2, y);
    await page.mouse.up();
    await expect(selected).toHaveCount(9);
    await page.mouse.click(x, y);
    await expect(selected).toHaveCount(0);
    await page.mouse.move(edge, top);
    await expect(body).toHaveCSS("cursor", /url\(.+\) 1 14, default/);
    await page.mouse.click(edge, top);
    await expect(selected).toHaveCount(9);
  });

test("a mouse drag back to its starting cell releases the other selected boxes", /** Checks mouse release and subsequent editing after reversing a selection. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc(),
    table = doc.nodes.MakeTableNode("Drag", { width: 6000 });
  for (let i = 0; i < 3; i++) table.AddColumnWidth(2000);
  for (const [index, box] of doc.nodes.AppendTableRow(table, 3).GetTabBoxes().entries())
    box.GetParagraphs()[0]?.SetText(["Original", "Neighbor", "Final"][index] ?? "");
  await openTables(page, doc);
  const grid = page.getByRole("table", { name: "Drag" }),
    cells = grid.locator("[data-writer-table-cell]"),
    selected = grid.locator('[data-writer-editor-selected="true"]');
  const first = await cells.first().boundingBox(),
    last = await cells.last().boundingBox();
  if (!first || !last) throw Error("Missing table text");
  const x = first.x + 20,
    y = first.y + first.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(last.x + 20, y, { steps: 5 });
  await expect(selected).toHaveCount(3, { timeout: 3000 });
  await page.mouse.move(x, y, { steps: 5 });
  await page.mouse.up();
  await expect(selected).toHaveCount(0, { timeout: 3000 });
  await page.keyboard.insertText("!");
  await expect(cells.first()).toHaveText(/!/);
  await expect(cells.nth(1)).toHaveText("Neighbor");
  await expect(cells.last()).toHaveText("Final");
});

/** Creates a row taller than the document viewport with a short intermediate paragraph. @param page - Writer window. @returns Completion. */
async function openTallRow(page: Page): Promise<void> {
  await page.setViewportSize({ width: 1280, height: 580 });
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("Tall", { width: 6000 });
  table.AddColumnWidth(3000);
  table.AddColumnWidth(3000);
  const [first, second] = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
  if (!first || !second) throw Error("Missing fixture cells");
  first.GetParagraphs()[0]?.SetText("ABCD");
  doc.nodes.AppendTableCellParagraph(first).SetText("A");
  doc.nodes.AppendTableCellParagraph(first).SetText("WXYZ");
  for (let i = 0; i < 20; i++) doc.nodes.AppendTableCellParagraph(first).SetText("Line" + i);
  second.GetParagraphs()[0]?.SetText("Second");
  for (const [index, box] of doc.nodes.AppendTableRow(table, 2).GetTabBoxes().entries())
    box.GetParagraphs()[0]?.SetText("Bottom" + index);
  await openTables(page, doc);
}

test("Tab and Shift Tab reveal both ends of a tall row", /** Checks offscreen forward and backward travel. @param fixtures - Fixture. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await openTallRow(page);
  await page.getByText("Second", { exact: true }).click();
  await travel(page, "Tab", "Bottom0");
  await expect(page.getByText("Bottom0", { exact: true })).toBeInViewport({ timeout: 2500 });
  await travel(page, "Shift+Tab", "Second");
  await expect(page.getByText("Second", { exact: true })).toBeInViewport({ timeout: 2500 });
});

test("Shift arrows preserve the inline coordinate through a short paragraph", /** Checks repeated Shift keydowns within one cell. @param fixtures - Fixture. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await openTallRow(page);
  await page.getByText("ABCD", { exact: true }).click();
  await page.keyboard.press("End");
  await travel(page, "Shift+ArrowDown", "A");
  await travel(page, "Shift+ArrowDown", "WXYZ");
  expect(
    await page.evaluate(
      /** Reads the selection focus. @returns Text offset. */ () =>
        window.getSelection()?.focusOffset,
    ),
  ).toBe(4);
});

test("Shift arrows reveal the active box across a tall row", /** Checks horizontal box extension into the next row. @param fixtures - Fixture. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await openTallRow(page);
  await page.getByText("Line19", { exact: true }).click();
  await page.keyboard.press("End");
  await travel(page, "Shift+ArrowRight", "Second");
  await expect(page.getByText("Second", { exact: true })).toBeInViewport({ timeout: 2500 });
  await travel(page, "Shift+ArrowRight", "Bottom0");
  await expect(page.getByText("Bottom0", { exact: true })).toBeInViewport({ timeout: 2500 });
});

test("Vertical arrows follow the insertion line inside a tall row", /** Checks that a paragraph larger than the scroll port reveals its active line. @param fixtures - Fixture. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await openTallRow(page);
  await page.getByText("Second", { exact: true }).click();
  await page.keyboard.press("End");
  await page.keyboard.insertText(" text".repeat(155));
  await page.keyboard.press("Control+Home");
  const caret =
    /** Measures the next-line side of a soft wrap. @returns Current location relative to the scroll port. */ () =>
      page.evaluate(
        /** Uses the final rectangle at ambiguous line breaks. @returns Visible position and inline displacement. */ () => {
          const selection = window.getSelection();
          const canvas = document.querySelector('[data-layout-mode="paged"]');
          if (!selection?.focusNode || !canvas) throw Error("Missing selection");
          const rects = selection.getRangeAt(0).getClientRects();
          const rect = rects[rects.length - 1];
          const clip = canvas.getBoundingClientRect();
          if (!rect) throw Error("No painted caret");
          return {
            left: rect.left,
            top: rect.top + canvas.scrollTop,
            visible: rect.top >= clip.top && rect.bottom <= clip.bottom,
          };
        },
      );
  const initial = await caret();
  let previous = initial;
  for (const key of ["ArrowDown", "ArrowUp"]) {
    for (let step = 0; step < 14; step++) {
      await page.keyboard.press(key);
      await expect
        .poll(
          /** Waits for the scroll frame. @returns Whether the current insertion line is visible. */ async () =>
            (await caret()).visible,
          { timeout: 1500 },
        )
        .toBe(true);
      const current = await caret();
      if (key === "ArrowDown") expect(current.top).toBeGreaterThan(previous.top);
      else expect(current.top).toBeLessThan(previous.top);
      expect(Math.abs(current.left - initial.left)).toBeLessThan(1);
      previous = current;
    }
  }
  expect(previous.top).toBeCloseTo(initial.top, 0);
});

/** Reads the real caret index in the current single-run fixture. @param page - Browser. @returns UTF-16 offset. */
async function caretIndex(page: Page) {
  return page.evaluate(
    /** Reads the selection focus. @returns Text offset. */ () =>
      window.getSelection()?.focusOffset,
  );
}

test("vertical travel preserves the inline coordinate from body through short text into a cell", /** Tests crossing the editing boundary in both directions. @param fixtures - Fixture. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  doc.paragraphs[0]?.SetText("MMMMMM first");
  const before = doc.nodes.MakeTextNode("M");
  const table = doc.nodes.MakeTableNode("BodyTravel", { width: 4500 }, before);
  table.AddColumnWidth(4500);
  doc.nodes.AppendTableRow(table, 1).GetTabBoxes()[0]?.GetParagraphs()[0]?.SetText("MMMMMM cell");
  doc.nodes.MakeTextNode("N");
  doc.nodes.MakeTextNode("MMMMMM last");
  await openTables(page, doc);
  await page.getByText("MMMMMM first", { exact: true }).click();
  await page.keyboard.press("Home");
  for (let index = 0; index < 5; index++) await page.keyboard.press("ArrowRight");
  expect(await caretIndex(page)).toBe(5);
  await travel(page, "ArrowDown", "M");
  await travel(page, "ArrowDown", "MMMMMM cell");
  expect(await caretIndex(page)).toBe(5);
  await travel(page, "ArrowDown", "N");
  await travel(page, "ArrowDown", "MMMMMM last");
  expect(await caretIndex(page)).toBe(5);
  await travel(page, "ArrowUp", "N");
  await travel(page, "ArrowUp", "MMMMMM cell");
  expect(await caretIndex(page)).toBe(5);
  await travel(page, "ArrowUp", "M");
  await travel(page, "ArrowUp", "MMMMMM first");
  expect(await caretIndex(page)).toBe(5);
  // Bare modifiers generate a VCL ModKeyChange, not a cursor command.
  await travel(page, "ArrowDown", "M");
  await page.keyboard.press("Control");
  await travel(page, "ArrowDown", "MMMMMM cell");
  expect(await caretIndex(page)).toBe(5);
  await travel(page, "ArrowDown", "N");
  await page.keyboard.press("Meta");
  await travel(page, "ArrowUp", "MMMMMM cell");
  expect(await caretIndex(page)).toBe(5);
});

test("body line travel retains the column through Shift and resets it on a repeated boundary key", /** Checks the document edge and editing after a reversed selection. @param fixtures - Fixture. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  doc.paragraphs[0]?.SetText("MMMMMM top");
  doc.nodes.MakeTextNode("M");
  doc.nodes.MakeTextNode("MMMMMM bottom");
  await openTables(page, doc);
  await page.getByText("MMMMMM top", { exact: true }).click();
  await page.keyboard.press("Home");
  for (let index = 0; index < 4; index++) await page.keyboard.press("ArrowRight");
  await travel(page, "ArrowUp", "MMMMMM top");
  expect(await caretIndex(page)).toBe(0);
  await travel(page, "Shift+ArrowDown", "M");
  await travel(page, "Shift+ArrowDown", "MMMMMM bottom");
  expect(await caretIndex(page)).toBe(4);
  expect(
    await page.evaluate(
      /** Reads the fixed mark. @returns Anchor offset. */ () =>
        window.getSelection()?.anchorOffset,
    ),
  ).toBe(0);
  await travel(page, "Shift+ArrowUp", "M");
  await travel(page, "Shift+ArrowUp", "MMMMMM top");
  expect(await caretIndex(page)).toBe(4);
  await travel(page, "ArrowUp", "MMMMMM top");
  await travel(page, "ArrowUp", "MMMMMM top");
  await travel(page, "ArrowDown", "M");
  expect(await caretIndex(page)).toBe(0);
  await page.keyboard.type("!");
  await expect(page.getByText("!M", { exact: true })).toBeVisible();
});

/** Opens text surrounding two adjacent tables. @param page - Browser client. @returns Completion. */
async function openSelectionBoundaries(page: Page): Promise<void> {
  const doc = new SwDoc();
  doc.paragraphs[0]?.SetText("Before tables");
  for (const name of ["Alpha", "Beta"]) {
    const table = doc.nodes.MakeTableNode(name, { width: 4500 });
    table.AddColumnWidth(2250);
    table.AddColumnWidth(2250);
    for (let r = 0; r < 2; r++) {
      const row = doc.nodes.AppendTableRow(table, 2);
      for (const [index, box] of row.GetTabBoxes().entries())
        box.GetParagraphs()[0]?.SetText(name + r + index);
    }
  }
  doc.nodes.MakeTextNode("After tables");
  await openTables(page, doc);
}

test("Shift travel from body text skips adjacent tables in either direction", /** Checks the native table overrun rule with ordinary and vertical travel. @param fixtures - Fixture. @param fixtures.page - Writer client. @returns Completion. */ async ({
  page,
}) => {
  await openSelectionBoundaries(page);
  await page.getByText("Before tables", { exact: true }).click();
  await page.keyboard.press("End");
  await travel(page, "Shift+ArrowRight", "After tables");
  expect(await caretIndex(page)).toBe(0);
  await travel(page, "Shift+ArrowLeft", "Before tables");
  expect(await caretIndex(page)).toBe("Before tables".length);
  await page.getByText("After tables", { exact: true }).click();
  await page.keyboard.press("Home");
  await travel(page, "Shift+ArrowLeft", "Before tables");
  expect(await caretIndex(page)).toBe("Before tables".length);
  await travel(page, "Shift+ArrowRight", "After tables");
  await travel(page, "Shift+ArrowUp", "Before tables");
  await travel(page, "Shift+ArrowDown", "After tables");
  await expect(page.locator("[data-writer-editor-selected]")).toHaveCount(0);
});

test("Shift travel stays in its starting table at body and adjacent table boundaries", /** Exercises all edges without changing ordinary cursor travel. @param fixtures - Fixture. @param fixtures.page - Writer client. @returns Completion. */ async ({
  page,
}) => {
  await openSelectionBoundaries(page);
  await page.getByText("Alpha00", { exact: true }).click();
  await page.keyboard.press("Home");
  await travel(page, "Shift+ArrowLeft", "Alpha00");
  await travel(page, "Shift+ArrowUp", "Alpha00");
  await travel(page, "ArrowLeft", "Before tables");
  await page.getByText("Alpha11", { exact: true }).click();
  await page.keyboard.press("End");
  await travel(page, "Shift+ArrowRight", "Alpha11");
  await travel(page, "Shift+ArrowDown", "Alpha11");
  await travel(page, "ArrowRight", "Beta00");
  await travel(page, "Shift+ArrowLeft", "Beta00");
  await travel(page, "Shift+ArrowUp", "Beta00");
});

test("Shift travel back to the anchor keeps the original box selected", /** Verifies vertical reversal and subsequent horizontal box extension. @param fixtures - Fixture. @param fixtures.page - Writer client. @returns Completion. */ async ({
  page,
}) => {
  await openSelectionBoundaries(page);
  await page.getByText("Alpha00", { exact: true }).click();
  await page.keyboard.press("End");
  const selected = page.locator("[data-writer-editor-selected]");
  await travel(page, "Shift+ArrowDown", "Alpha10");
  await expect(selected).toHaveCount(2, { timeout: 2000 });
  await travel(page, "Shift+ArrowUp", "Alpha00");
  await expect(selected).toHaveCount(1, { timeout: 2000 });
  await travel(page, "Shift+ArrowRight", "Alpha01");
  await expect(selected).toHaveCount(2, { timeout: 2000 });
});

test("Shift travel stops at the paragraph edge on blocked vertical movement", /** Verifies SwCursor::UpDown fallback in the first and last table rows. @param fixtures - Browser fixture. @param fixtures.page - Writer client. @returns Completion. */ async ({
  page,
}) => {
  await openSelectionBoundaries(page);
  await page.getByText("Alpha00", { exact: true }).click();
  await page.keyboard.press("End");
  await travel(page, "Shift+ArrowUp", "Alpha00");
  expect(await caretIndex(page)).toBe(0);
  expect(
    await page.evaluate(
      /** Reads the selected text. @returns Active range. */ () => getSelection()?.toString(),
    ),
  ).toBe("Alpha00");
  await page.keyboard.press("Escape");
  await page.getByText("Alpha11", { exact: true }).click();
  await page.keyboard.press("Home");
  await travel(page, "Shift+ArrowDown", "Alpha11");
  expect(await caretIndex(page)).toBe("Alpha11".length);
  expect(
    await page.evaluate(
      /** Reads the selected text. @returns Active range. */ () => getSelection()?.toString(),
    ),
  ).toBe("Alpha11");
});

test("Shift travel preserves the single box after horizontal reversal and releases it on Escape", /** Checks a collapsed DOM range representing a full-cell selection. @param fixtures - Browser fixture. @param fixtures.page - Writer client. @returns Completion. */ async ({
  page,
}) => {
  await openSelectionBoundaries(page);
  await page.getByText("Alpha01", { exact: true }).click();
  await page.keyboard.press("Home");
  await travel(page, "Shift+ArrowLeft", "Alpha00");
  const selected = page.locator("[data-writer-editor-selected]");
  await expect(selected).toHaveCount(2, { timeout: 2000 });
  await travel(page, "Shift+ArrowRight", "Alpha01");
  await expect(selected).toHaveCount(1, { timeout: 2000 });
  await page.keyboard.press("Escape");
  await expect(selected).toHaveCount(0, { timeout: 2000 });
  await page.keyboard.type("X");
  await expect(page.getByText("XAlpha01", { exact: true })).toBeVisible({ timeout: 2000 });
});

/** Opens an inner table in an outer cell. @param page - Writer page. @param leading - Start the cell with the inner table. @returns Completion. */
async function openNestedTable(page: Page, leading = false): Promise<void> {
  const doc = new SwDoc();
  doc.paragraphs[0]?.SetText("Body");
  const outer = doc.nodes.MakeTableNode("Outer", { width: 6000 }, doc.paragraphs[0]);
  for (let i = 0; i < 3; i++) outer.AddColumnWidth(2000);
  const [left, box, right] = doc.nodes.AppendTableRow(outer, 3).GetTabBoxes();
  if (!left || !box || !right) throw new Error("Missing outer boxes");
  left.GetParagraphs()[0]?.SetText("Left");
  right.GetParagraphs()[0]?.SetText("Right");
  const placeholder = box.GetParagraphs()[0];
  if (!placeholder) throw Error("Missing paragraph");
  const inner = doc.nodes.MakeTableNodeBefore(
    leading ? placeholder : box.GetStartNode().EndOfSectionNode(),
    "Inner",
    {
      width: 1800,
    },
  );
  inner.AddColumnWidth(900);
  inner.AddColumnWidth(900);
  const cells = doc.nodes.AppendTableRow(inner, 2).GetTabBoxes();
  cells[0]?.GetParagraphs()[0]?.SetText("Inside1");
  cells[1]?.GetParagraphs()[0]?.SetText("Inside2");
  placeholder.SetText("Before");
  doc.nodes.AppendTableCellParagraph(box).SetText("After");
  await openTables(page, doc);
}

test("Writer nested table permits border resizing without selecting inner columns from the edge", /** Checks both hit kinds in the same table. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await openNestedTable(page);
  const inner = page.getByRole("table", { name: "Inner", exact: true });
  const cell = inner.locator("[data-writer-table-box]").first();
  await expect(cell).toBeVisible();
  await cell.scrollIntoViewIfNeeded();
  const bounds = await cell.boundingBox();
  if (!bounds) throw new Error("Missing inner cell");
  const host = page.locator("[data-writer-editing-host]");
  await page.mouse.move(bounds.x + bounds.width, bounds.y + bounds.height / 2);
  await expect(host).toHaveCSS("cursor", "col-resize");
  await page.mouse.down();
  await page.mouse.move(bounds.x + bounds.width + 12, bounds.y + bounds.height / 2, { steps: 4 });
  await page.mouse.up();
  await expect
    .poll(async () => (await cell.boundingBox())?.width)
    .toBeGreaterThan(bounds.width + 5);
  await page.keyboard.press("Control+z");
  await expect.poll(async () => (await cell.boundingBox())?.width).toBeCloseTo(bounds.width, 0);
  await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height);
  await expect(host).toHaveCSS("cursor", "row-resize", { timeout: 2500 });
  await page.mouse.down();
  await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height + 22, { steps: 5 });
  await page.mouse.up();
  await expect
    .poll(async () => (await cell.boundingBox())?.height, { timeout: 3000 })
    .toBeGreaterThan(bounds.height + 10);
  await page.keyboard.press("Control+z");
  await expect.poll(async () => (await cell.boundingBox())?.height).toBeCloseTo(bounds.height, 0);
  await page.mouse.move(bounds.x + bounds.width / 2, bounds.y - 3);
  await expect(host).toHaveCSS("cursor", "auto", { timeout: 2000 });
  await page.mouse.down();
  await page.mouse.up();
  await expect(inner.locator('[data-writer-editor-selected="true"]')).toHaveCount(0);
});

test("Ctrl+A expands a nested table through its enclosing table to the body", /** Checks successive table owners in an imported document. @param root0 - Fixtures. @param root0.page - Browser. @returns Completion. */ async ({
  page,
}) => {
  await openNestedTable(page);
  await page.getByText("Inside1", { exact: true }).click();
  const selected = '[data-writer-editor-selected="true"]',
    inside = page.getByRole("table", { name: "Inner", exact: true }).locator(selected);
  await page.keyboard.press("Control+a");
  expect(await page.evaluate(() => getSelection()?.toString())).toBe("Inside1");
  await page.keyboard.press("Control+a");
  await expect(inside).toHaveCount(2);
  await page.keyboard.press("Control+a");
  await expect(page.locator(selected)).toHaveCount(0);
  const cellText = await page.evaluate(() => getSelection()?.toString());
  expect(cellText).toContain("Before");
  expect(cellText).toContain("Inside2");
  expect(cellText).toContain("After");
  expect(cellText).not.toContain("Right");
  await page.keyboard.press("Control+a");
  await expect(page.locator(selected)).toHaveCount(3);
  await expect(inside).toHaveCount(0);
  await page.keyboard.press("Control+a");
  await expect(page.locator(selected)).toHaveCount(0);
  expect(await page.evaluate(() => getSelection()?.toString())).toContain("Body");
});

test("Writer changes borders in the nested table only and restores them on undo", /** Checks the existing table formatting command on imported inner cells. @param fixtures - Writer fixtures. @param fixtures.page - Document. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("Parent", { width: 6000 }, doc.paragraphs[0]);
  table.AddColumnWidth(6000);
  const format = nativeBoxFormat({ border: "1pt solid #112233", padding: 80 });
  const parent = doc.nodes.AppendTableRow(table, 1, {}, [format]).GetTabBoxes()[0];
  if (!parent) throw new Error("Missing parent");
  parent.GetParagraphs()[0]?.SetText("Outer text");
  const child = doc.nodes.MakeTableNodeBefore(parent.GetStartNode().EndOfSectionNode(), "Child", {
    width: 3000,
  });
  child.AddColumnWidth(1500);
  child.AddColumnWidth(1500);
  const boxes = doc.nodes.AppendTableRow(child, 2, {}, [format, format]).GetTabBoxes();
  boxes[0]?.GetParagraphs()[0]?.SetText("Child text");
  boxes[1]?.GetParagraphs()[0]?.SetText("Neighbor");
  await openTables(page, doc);
  const outer = page
    .getByRole("table", { name: "Parent", exact: true })
    .locator("[data-writer-table-box]")
    .first();
  const cells = page
    .getByRole("table", { name: "Child", exact: true })
    .locator("[data-writer-table-box]");
  await expect(outer).toHaveCSS("border-top-style", "solid");
  await expect(cells.first()).toHaveCSS("border-top-style", "solid");
  await page.getByText("Child text", { exact: true }).click();
  /** Applies the existing border preset to the active table. @returns Completion. */
  async function clearBorders(): Promise<void> {
    await page
      .getByRole("toolbar", { name: "Table options" })
      .getByRole("button", { name: "More Options", exact: true })
      .click();
    await page.getByRole("tab", { name: "Borders", exact: true }).click();
    await page.getByRole("button", { name: "No Borders", exact: true }).click();
    await page.getByRole("button", { name: "OK", exact: true }).click();
  }
  await clearBorders();
  await expect(cells.first()).toHaveCSS("border-top-style", "none", { timeout: 2500 });
  await expect(cells.last()).toHaveCSS("border-top-style", "none");
  await expect(outer).toHaveCSS("border-top-style", "solid");
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(cells.first()).toHaveCSS("border-top-style", "solid");
  await expect(cells.last()).toHaveCSS("border-top-style", "solid");
  await page.getByText("Outer text", { exact: true }).click();
  await clearBorders();
  await expect(outer).toHaveCSS("border-top-style", "none", { timeout: 3000 });
  await expect(cells.first()).toHaveCSS("border-top-style", "solid");
  await expect(cells.last()).toHaveCSS("border-top-style", "solid");
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(outer).toHaveCSS("border-top-style", "solid");
});

test("Writer Tab follows the active nested table and keeps its new row through history", /** Checks outer skips, inner boundaries and actual typing. @param fixtures - Browser fixtures. @param fixtures.page - Writer document. @returns Completion. */ async ({
  page,
}) => {
  await openNestedTable(page);
  await page.getByText("Left", { exact: true }).click();
  await travel(page, "Tab", "Before");
  await travel(page, "Tab", "Right");
  await travel(page, "Shift+Tab", "Before");
  await page.getByText("Inside1", { exact: true }).click();
  await travel(page, "Shift+Tab", "Inside1");
  await travel(page, "Tab", "Inside2");
  await travel(page, "Shift+Tab", "Inside1");
  await travel(page, "Tab", "Inside2");
  const inner = page.getByRole("table", { name: "Inner", exact: true });
  const cells = inner.locator("[data-writer-table-box]");
  await page.keyboard.press("Tab");
  await expect(cells).toHaveCount(4, { timeout: 2500 });
  await page.keyboard.type("Fresh");
  await expect(cells.nth(2)).toHaveText("Fresh", { timeout: 2500 });
  await page.keyboard.press("Control+z");
  await page.keyboard.press("Control+z");
  await expect(cells).toHaveCount(2, { timeout: 2500 });
  await page.keyboard.press("Control+y");
  await page.keyboard.press("Control+y");
  await expect(cells.nth(2)).toHaveText("Fresh", { timeout: 2500 });
  await travel(page, "Shift+Tab", "Inside2");
  await page.keyboard.type("Z");
  await expect(cells.nth(1)).toHaveText("ZInside2");
  await expect(page.getByText("After", { exact: true })).toBeVisible();
});

/** Opens a table with a vertical merge beside three editable paragraphs. @param page - Writer window. @returns Visible table elements. */
async function openVerticalMerge(page: Page) {
  const doc = new SwDoc(),
    table = doc.nodes.MakeTableNode("Vertical", { width: 4800 });
  table.AddColumnWidth(2400);
  table.AddColumnWidth(2400);
  for (const [r, span] of [3, -2, -1].entries()) {
    const boxes = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
    boxes[0]?.setRowSpan(span);
    if (r === 0) boxes[0]?.GetParagraphs()[0]?.SetText("Merged");
    boxes[1]?.GetParagraphs()[0]?.SetText("Side" + r);
  }
  await openTables(page, doc);
  const grid = page.getByRole("table", { name: "Vertical", exact: true });
  const first = grid.locator("[data-writer-table-box]").first();
  const rows = grid.locator("tr");
  await expect(first).toHaveAttribute("rowspan", "3");
  return { first, rows };
}

test("Writer keeps typing visible after deleting inside a vertical merge", /** Checks the next editable box and history. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const { first, rows } = await openVerticalMerge(page);
  await page.getByText("Side1", { exact: true }).click();
  await page
    .getByRole("toolbar", { name: "Writer table toolbar" })
    .getByRole("button", { name: "Delete Rows", exact: true })
    .click({ timeout: 2500 });
  await expect(rows).toHaveCount(2, { timeout: 2500 });
  await expect(first).toHaveAttribute("rowspan", "2", { timeout: 2500 });
  await page.keyboard.type("X");
  await expect(page.getByText("XSide2", { exact: true })).toBeVisible({ timeout: 2500 });
  await page.keyboard.press("Control+z");
  await page.keyboard.press("Control+z");
  await expect(first).toHaveAttribute("rowspan", "3");
  await expect(rows).toHaveCount(3);
  await page.keyboard.press("Control+y");
  await expect(first).toHaveAttribute("rowspan", "2");
  await page.keyboard.type("Y");
  await expect(page.getByText("YSide2", { exact: true })).toBeVisible({ timeout: 2500 });
});

for (const behind of [false, true]) {
  test(`Writer inserts a row ${behind ? "below" : "above"} the cursor inside a vertical merge`, /** Checks rendered spans, native caret and history. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    const { first, rows } = await openVerticalMerge(page);
    await page.getByText("Side1", { exact: true }).click();
    await page.keyboard.press("End");
    await page
      .getByRole("toolbar", { name: "Writer table toolbar" })
      .getByRole("button", {
        name: behind ? "Insert Rows Below" : "Insert Rows Above",
        exact: true,
      })
      .click();
    await expect(rows).toHaveCount(4, { timeout: 2500 });
    await expect(first).toHaveAttribute("rowspan", "4", { timeout: 2500 });
    await expect(rows.nth(behind ? 2 : 1).locator("[data-writer-table-box]")).toHaveCount(1);
    await page.keyboard.press("Control+z");
    await expect(first).toHaveAttribute("rowspan", "3");
    await expect(rows).toHaveCount(3);
    await page.keyboard.press("Control+y");
    await expect(first).toHaveAttribute("rowspan", "4");
    await page.keyboard.type("X");
    await expect(page.getByText("Side1X", { exact: true })).toBeVisible({ timeout: 2500 });
  });
}

for (const behind of [false, true]) {
  test(`Writer inserts a column ${behind ? "after" : "before"} a vertical merge`, /** Checks rendered row spans, caret and history. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    const { rows } = await openVerticalMerge(page);
    const top = rows.first().locator("[data-writer-table-box]");
    await page.getByText("Merged", { exact: true }).click();
    await page.keyboard.press("End");
    await page
      .getByRole("toolbar", { name: "Writer table toolbar" })
      .getByRole("button", {
        name: behind ? "Insert Columns After" : "Insert Columns Before",
        exact: true,
      })
      .click({ timeout: 2500 });
    await expect(top).toHaveCount(3, { timeout: 2500 });
    const inserted = top.nth(behind ? 1 : 0);
    await expect(inserted).toHaveAttribute("rowspan", "3", { timeout: 2500 });
    await expect(rows.nth(1).locator("[data-writer-table-box]")).toHaveCount(1);
    await page.keyboard.press("Control+z");
    await expect(top).toHaveCount(2);
    await expect(top.first()).toHaveAttribute("rowspan", "3");
    await page.keyboard.press("Control+y");
    await expect(top).toHaveCount(3);
    await expect(inserted).toHaveAttribute("rowspan", "3");
    await page.keyboard.type("X");
    await expect(top.nth(behind ? 0 : 1)).toHaveText("MergedX", { timeout: 2500 });
    await page.keyboard.press(behind ? "Tab" : "Shift+Tab");
    await page.keyboard.type("Z");
    await expect(inserted).toHaveText("Z", { timeout: 2500 });
  });
}

test("Writer deletes another author's pending row insertion", /** Ports the imported insertion case of tdf#150666 through the Writer toolbar. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("Tracked", { width: 4800 });
  table.AddColumnWidth(2400);
  table.AddColumnWidth(2400);
  const row = doc.nodes.AppendTableRow(table, 2);
  const node = row.GetTabBoxes()[0]?.GetParagraphs()[0];
  if (!node) throw new Error("Missing first row");
  node.SetText("Pending");
  doc.nodes.AppendTableRow(table, 2).GetTabBoxes()[0]?.GetParagraphs()[0]?.SetText("Keep");
  const access = doc.GetIDocumentRedlineAccess();
  access.SetRedlineFlags(RedlineFlags.On | RedlineFlags.ShowMask);
  row.ClaimFrameFormat().SetFormatAttr(new SvxPrintItem(RES_PRINT, false));
  const start = new SwPosition(node),
    end = new SwPosition(node, node.Len());
  access
    .GetRedlineTable()
    .Insert(
      new SwRangeRedline(
        new SwRedlineData(
          RedlineType.Insert,
          InsertRedlineAuthor("Earlier reviewer"),
          new DateTime(DateTime.SYSTEM),
          0,
          "Initial row",
        ),
        end,
        start,
      ),
    );
  end.Dispose();
  start.Dispose();
  await openTables(page, doc);
  const rows = page.getByRole("table", { name: "Tracked", exact: true }).locator("tr");
  await expect(rows).toHaveCount(2);
  await page.getByText("Pending", { exact: true }).click({ timeout: 3000 });
  const remove = page
    .getByRole("toolbar", { name: "Writer table toolbar" })
    .getByRole("button", { name: "Delete Rows", exact: true });
  await expect(remove).toBeEnabled({ timeout: 2500 });
  await remove.click();
  await expect(rows).toHaveCount(2, { timeout: 2500 });
  await page.keyboard.press("Control+z");
  await page.keyboard.press("Control+y");
  await openBrowserMenu(page, "Edit");
  await hoverBrowserMenuItem(
    page,
    page
      .getByRole("menu", { name: "Edit menu" })
      .getByRole("menuitem", { name: "Track Changes", exact: true }),
  );
  await page.getByRole("menuitem", { name: "Accept All", exact: true }).click({ timeout: 3000 });
  await expect(rows).toHaveCount(1, { timeout: 3000 });
  await expect(rows.first()).toContainText("Keep");
  await page.keyboard.press("Control+z");
  await expect(rows).toHaveCount(2);
  await page.keyboard.press("Control+y");
  await expect(rows).toHaveCount(1);
  expect(await page.pageErrors()).toEqual([]);
});

test("vertical travel skips nested tables in the other column of uneven rows", /** Checks the inline hit against nested boxes in both directions. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("Outside", { width: 7200 });
  table.AddColumnWidth(3600);
  table.AddColumnWidth(3600);
  for (const row of [1, 2]) {
    const [left, right] = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
    if (!left || !right) throw new Error("Missing cells");
    left.GetParagraphs()[0]?.SetText("Left" + row);
    right.GetParagraphs()[0]?.SetText("Right" + row);
    const parent = row === 1 ? right : left;
    const inner = doc.nodes.MakeTableNodeBefore(
      parent.GetStartNode().EndOfSectionNode(),
      "Inner" + row,
      { width: 3000 },
    );
    inner.AddColumnWidth(3000);
    doc.nodes
      .AppendTableRow(inner, 1)
      .GetTabBoxes()[0]
      ?.GetParagraphs()[0]
      ?.SetText("Nested" + row);
    doc.nodes.AppendTableCellParagraph(parent).SetText("Tail" + row);
  }
  await openTables(page, doc);
  await page.getByText("Left1", { exact: true }).click();
  await travel(page, "ArrowDown", "Left2");
  await travel(page, "ArrowDown", "Nested2");
  await travel(page, "ArrowDown", "Tail2");
  await page.getByText("Right2", { exact: true }).click();
  await travel(page, "ArrowUp", "Tail1");
  await travel(page, "ArrowUp", "Nested1");
  await travel(page, "ArrowUp", "Right1");
});

test("vertical travel from a short paragraph chooses the cell at the actual caret", /** Checks destination box and retained text coordinate independently. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const long = "MMMMMMMMMMMMMMMM";
  doc.paragraphs[0]?.SetText(long);
  const before = doc.nodes.MakeTextNode("X");
  const table = doc.nodes.MakeTableNode("ShortLine", { width: 4800 }, before);
  table.AddColumnWidth(1800);
  table.AddColumnWidth(3000);
  const [first, second] = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
  first?.GetParagraphs()[0]?.SetText("First");
  second?.GetParagraphs()[0]?.SetText("Second");
  doc.nodes.MakeTextNode("Y");
  doc.nodes.MakeTextNode(long + "!");
  await openTables(page, doc);
  await page.getByText(long, { exact: true }).click();
  await page.keyboard.press("End");
  await travel(page, "ArrowDown", "X");
  await travel(page, "ArrowDown", "First");
  expect(await caretIndex(page)).toBe(5);
  await travel(page, "ArrowDown", "Y");
  await travel(page, "ArrowDown", long + "!");
  expect(await caretIndex(page)).toBe(long.length);
  await travel(page, "ArrowUp", "Y");
  await travel(page, "ArrowUp", "First");
});

/** Opens a multi-page table with two columns and repeated headings. @param page - Writer window. @param merge - Span the first column across pages. @param headings - Repeated heading row count. @returns Canvas and table fragments. */
async function openPagedTable(page: Page, merge = false, headings = 1) {
  await page.setViewportSize({ width: 1100, height: 660 });
  const doc = new SwDoc();
  doc.GetPageDesc().SetValue({
    ...doc.GetPageDesc().GetValue(),
    height: 5400,
    width: 9000,
    topMargin: 450,
    bottomMargin: 450,
    leftMargin: 650,
    rightMargin: 650,
  });
  const table = doc.nodes.MakeTableNode(
    "Many",
    { width: 6600, layoutSplit: true },
    doc.paragraphs[0],
  );
  table.SetRowsToRepeat(headings);
  table.AddColumnWidth(3300);
  table.AddColumnWidth(3300);
  for (let r = 0; r < 48; r++) {
    const row = doc.nodes.AppendTableRow(table, 2);
    for (const [index, box] of row.GetTabBoxes().entries()) {
      if (merge && index === 0 && r >= 1 && r <= 40) {
        box.setRowSpan(r === 1 ? 40 : r - 41);
        if (r > 1) continue;
      }
      box.GetParagraphs()[0]?.SetText("R" + r + "C" + index);
    }
  }
  await openTables(page, doc);
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  const tables = canvas.getByRole("table", { name: "Many", exact: true });
  return { canvas, tables };
}

for (const down of [true, false])
  test(`Writer skips covered fragments of a merged cell across pages down=${down}`, /** Checks movement through a vertical merge with repeated headers. @param fixtures - Browser. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    const { tables } = await openPagedTable(page, true);
    const start = down ? "R1C0" : "R41C0";
    const end = down ? "R41C0" : "R1C0";
    const source = tables.getByText(start, { exact: true });
    const target = tables.getByText(end, { exact: true });
    await expect(tables.nth(1)).toBeAttached({ timeout: 4000 });
    await source.click();
    await travel(page, down ? "ArrowDown" : "ArrowUp", end);
    await expect(target).toBeInViewport();
    await page.keyboard.press("End");
    await page.keyboard.insertText("!");
    await expect(tables.getByText(end + "!", { exact: true })).toBeVisible({ timeout: 2500 });
  });

test("Writer resolves a pointer in a covered page fragment to nearby content", /** Checks the nearest text on the same page through input and history. @param fixtures - Browser. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const { tables } = await openPagedTable(page, true);
  const follow = tables.nth(1);
  const continuation = follow.locator("[data-writer-covered-cell]").first();
  const neighbour = follow
    .locator("tr:not([data-writer-repeated-headline])")
    .nth(5)
    .locator("td")
    .last();
  await neighbour.scrollIntoViewIfNeeded();
  const box = await continuation.boundingBox();
  const row = await neighbour.boundingBox();
  if (!box || !row) throw new Error("Missing follow cell");
  const text = await neighbour.innerText();
  await page.mouse.click(box.x + box.width - 18, row.y + row.height / 2);
  await page.keyboard.insertText("!");
  await expect(neighbour).toHaveText("!" + text, { timeout: 2500 });
  await expect(continuation).toHaveText("");
  await expect(neighbour).toBeInViewport();
  await page.keyboard.press("Control+z");
  await expect(neighbour).toHaveText(text);
  await page.keyboard.press("Control+y");
  await expect(neighbour).toHaveText("!" + text);
  await expect(neighbour).toBeInViewport();
});

test("Writer resolves a pointer in a covered fragment below a repeated header to its text end", /** Checks page-local placement instead of jumping to the original heading. @param fixtures - Browser. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const { tables } = await openPagedTable(page, true);
  const follow = tables.nth(1);
  const continuation = follow.locator("[data-writer-covered-cell]").first();
  await continuation.click({ position: { x: 20, y: 12 } });
  await page.keyboard.insertText("!");
  await expect(follow.getByText("R0C0!", { exact: true })).toBeInViewport({ timeout: 2500 });
  await expect(continuation).toHaveText("");
});

test("Writer paragraph arrows skip covered fragments while horizontal travel visits the master", /** Checks the first regular row of a follow page in a spanning column. @param fixtures - Browser. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const { tables } = await openPagedTable(page, true);
  const first = tables
    .nth(1)
    .locator("tr:not([data-writer-repeated-headline])")
    .first()
    .locator("td")
    .last();
  const label = await first.innerText();
  const row = Number(/^R(\d+)C1$/.exec(label)?.[1]);
  expect(row).toBeGreaterThan(2);
  expect(row).toBeLessThan(41);
  const previous = `R${row - 1}C1`;
  await first.click();
  await page.keyboard.press("Home");
  await travel(page, "Control+ArrowUp", previous);
  await travel(page, "Control+ArrowDown", label);
  await travel(page, "ArrowLeft", "R1C0");
  await travel(page, "ArrowRight", label);
  await expect(first).toBeInViewport();
});

test("Writer Shift+Down extends past covered fragments of a split merge", /** Checks that selection reaches the first separate cell in the same column. @param fixtures - Browser. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const { tables } = await openPagedTable(page, true);
  await tables.getByText("R1C0", { exact: true }).click();
  await page.keyboard.press("Shift+ArrowDown");
  const selected = tables.locator('[data-writer-editor-selected="true"]');
  await expect(selected.getByText("R41C0", { exact: true })).toBeInViewport({ timeout: 2500 });
  await expect(selected.getByText("R1C0", { exact: true })).toBeAttached();
  const fragments = tables.locator("[data-writer-covered-cell]");
  const painted = tables.locator("[data-writer-covered-cell][data-writer-editor-selected]");
  const count = await fragments.count();
  expect(count).toBeGreaterThan(0);
  await expect(painted).toHaveCount(count, { timeout: 2000 });
  await expect(selected.getByText(/C1$/)).toHaveCount(0);
  await travel(page, "Shift+ArrowUp", "R1C0");
  await expect(selected.getByText("R41C0", { exact: true })).toHaveCount(0);
  await expect(selected.getByText("R1C0", { exact: true })).toBeInViewport();
  await expect(painted).toHaveCount(count, { timeout: 2000 });
  const outlines = page.locator("[data-writer-selection-outline] path");
  // One outline for the master and one for each selected follow fragment.
  await expect(outlines).toHaveCount(count + 1);
  await travel(page, "Shift+ArrowDown", "R41C0");
  await expect(selected.getByText("R41C0", { exact: true })).toBeInViewport();
  await page.keyboard.press("Escape");
  await expect(selected).toHaveCount(0);
  await expect(outlines).toHaveCount(0);
});

/** Opens the active copy of the heading and checks its editing restrictions. @param page - Writer window. @param reverse - Start in the right cell. @returns Live cell locators and table command. */
async function focusFollowHeadline(page: Page, reverse: boolean) {
  const { tables } = await openPagedTable(page);
  const heading = tables.last().locator("[data-writer-repeated-headline]");
  await expect(heading).toHaveCount(1);
  const source = heading.getByText(reverse ? "R0C1" : "R0C0", { exact: true });
  const target = heading.locator("[data-writer-paragraph-id]").nth(reverse ? 0 : 1);
  await source.click();
  const insert = page
    .getByRole("toolbar", { name: "Writer table toolbar" })
    .getByRole("button", { name: "Insert Rows Below", exact: true });
  await expect(insert).toBeDisabled({ timeout: 2000 });
  return { source, target, insert, heading, table: tables.last() };
}

test("Writer history chooses the nearest physical headline across a page break", /** Checks the native closest-frame rule near the end of a preceding page. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const { tables } = await openPagedTable(page);
  const heading = tables.last().locator("[data-writer-repeated-headline]");
  const cell = heading.locator("[data-writer-table-box]").first();
  await heading.getByText("R0C0", { exact: true }).click();
  await page.keyboard.press("End");
  await page.keyboard.insertText("X");
  await expect(cell).toHaveText("R0C0X");
  const previous = tables.nth((await tables.count()) - 2);
  const near = previous.locator("tr").last().getByText(/C0$/);
  await near.click();
  await page.keyboard.press("Control+z");
  await expect(cell).toHaveText("R0C0");
  await expect
    .poll(() => cell.evaluate((element) => element.contains(getSelection()?.focusNode ?? null)), {
      timeout: 2000,
    })
    .toBe(true);
  await expect(cell).toBeInViewport({ ratio: 0.9 });
});

for (const action of ["type", "split", "format"] as const) {
  test(`Writer follow heading edits stay on the last page through history action=${action}`, /** Checks the caret, command restrictions and viewport on the active physical table. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    const { insert, heading, table } = await focusFollowHeadline(page, false);
    const cell = heading.locator("[data-writer-table-box]").first();
    await page.keyboard.press("End");
    /** Checks that the actual caret remains in the last copy of the edited cell. @returns Completion. */
    async function checkFocus() {
      await expect
        .poll(
          () => cell.evaluate((element) => element.contains(getSelection()?.focusNode ?? null)),
          { timeout: 2000 },
        )
        .toBe(true);
      await expect(cell).toBeInViewport({ ratio: 0.9 });
      await expect(insert).toBeDisabled({ timeout: 2000 });
    }
    await checkFocus();
    if (action === "type") await page.keyboard.insertText("X");
    else if (action === "split") await page.keyboard.press("Enter");
    else {
      await page.keyboard.press("Shift+Home");
      await page.keyboard.press("Control+b");
    }
    /** Verifies the document mutation actually ran before checking its location. @param applied - Edit is active. @returns Completion. */
    async function checkEdit(applied: boolean) {
      if (action === "type") await expect(cell).toHaveText(applied ? "R0C0X" : "R0C0");
      else if (action === "split")
        await expect(cell.locator("[data-writer-paragraph-id]")).toHaveCount(applied ? 2 : 1);
      else await expect(cell.locator("strong")).toHaveCount(applied ? 1 : 0);
      await checkFocus();
    }
    await checkEdit(true);
    const neighbor =
      action === "type"
        ? table
            .locator("tr:not([data-writer-repeated-headline]) [data-writer-paragraph-id]")
            .first()
        : heading.getByText("R0C1", { exact: true });
    for (const undo of [true, false]) {
      await neighbor.click();
      await expect
        .poll(() =>
          neighbor.evaluate((element) => element.contains(getSelection()?.focusNode ?? null)),
        )
        .toBe(true);
      if (action === "format")
        await page.getByRole("button", { name: undo ? "Undo" : "Redo", exact: true }).click();
      else await page.keyboard.press(undo ? "Control+z" : "Control+y");
      await checkEdit(!undo);
    }
  });
}

for (const reverse of [false, true]) {
  test(`Writer headline arrows retain the copy on the last page reverse=${reverse}`, /** Checks the moving point and visible fragment after a cell change and reversal. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    const { source, target, insert } = await focusFollowHeadline(page, reverse);
    await page.keyboard.press(reverse ? "Home" : "End");
    const arrow = reverse ? "ArrowLeft" : "ArrowRight";
    await travel(page, arrow, reverse ? "R0C0" : "R0C1");
    await expect
      .poll(
        () => target.evaluate((element) => element.contains(getSelection()?.focusNode ?? null)),
        { timeout: 2000 },
      )
      .toBe(true);
    await expect(target).toBeInViewport({ ratio: 0.9 });
    await expect(insert).toBeDisabled({ timeout: 2000 });
    await travel(page, reverse ? "ArrowRight" : "ArrowLeft", reverse ? "R0C1" : "R0C0");
    await expect(source).toBeInViewport({ ratio: 0.9 });
    await page.keyboard.press("Shift+" + arrow);
    await expect(page.locator("[data-writer-editor-selected]")).toHaveCount(0);
    await expect
      .poll(
        () => source.evaluate((element) => element.contains(getSelection()?.focusNode ?? null)),
        { timeout: 2000 },
      )
      .toBe(true);
    await expect(insert).toBeDisabled({ timeout: 2000 });
    await travel(page, "Control+" + arrow, reverse ? "R0C0" : "R0C1");
    await expect(target).toBeInViewport({ ratio: 0.9 });
    await expect(insert).toBeDisabled({ timeout: 2000 });
    if (!reverse) {
      await page.keyboard.press("End");
      await travel(page, "ArrowRight", "R1C0");
      await expect(insert).toBeEnabled({ timeout: 2000 });
    }
  });
  test(`Writer Tab retains the physical headline on the last page reverse=${reverse}`, /** Checks the moving point and visible fragment after a cell change and typing. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    const { source, target, insert } = await focusFollowHeadline(page, reverse);
    await travel(page, reverse ? "Shift+Tab" : "Tab", reverse ? "R0C0" : "R0C1");
    await expect
      .poll(
        () => target.evaluate((element) => element.contains(getSelection()?.focusNode ?? null)),
        { timeout: 2000 },
      )
      .toBe(true);
    await expect(target).toBeInViewport({ ratio: 0.9 });
    await expect(insert).toBeDisabled({ timeout: 2000 });
    await page.keyboard.insertText("X");
    await expect(target).toHaveText(reverse ? "XR0C0" : "XR0C1");
    await expect(target).toBeInViewport({ ratio: 0.9 });
    await travel(page, reverse ? "Tab" : "Shift+Tab", reverse ? "R0C1" : "R0C0");
    await expect(source).toBeInViewport({ ratio: 0.9 });
    await page.keyboard.press("End");
    await page.keyboard.press("Shift+ArrowLeft");
    await page.keyboard.press(reverse ? "Shift+Tab" : "Tab");
    await expect(page.locator("[data-writer-editor-selected]")).toHaveCount(0);
    await expect
      .poll(
        () => source.evaluate((element) => element.contains(getSelection()?.focusNode ?? null)),
        { timeout: 2000 },
      )
      .toBe(true);
    await expect(source).toBeInViewport({ ratio: 0.9 });
  });
}

for (const column of [0, 1]) {
  test(`Writer vertical travel at a repeated heading uses physical rows column=${column}`, /** Checks layout order and cross-cell selection restrictions. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    const { source, table, insert } = await focusFollowHeadline(page, column === 1);
    const row = table.locator("tr").nth(1).locator("[data-writer-table-box]").nth(column);
    const value = await row.innerText();
    await page.keyboard.press("Home");
    await page.keyboard.press("Shift+ArrowDown");
    await expect(page.locator("[data-writer-editor-selected]")).toHaveCount(0);
    await expect
      .poll(
        () =>
          source.evaluate(
            /** Checks the original physical copy. @param el - Heading. @returns Whether selected. */ (
              el,
            ) => el.contains(getSelection()?.focusNode ?? null),
          ),
        { timeout: 1800 },
      )
      .toBe(true);
    await travel(page, "ArrowDown", value);
    await expect(insert).toBeEnabled();
    await expect(row).toBeInViewport();
    const number = Number(value.match(/^R(\d+)/u)?.[1]);
    await travel(page, "ArrowUp", `R${number - 1}C${column}`);
    await travel(page, "ArrowDown", value);
  });
}

test("Writer reports the physical cursor page after Tab between two repeated heading rows", /** Checks the current frame even when the command menu owns focus. @param fixtures - Browser fixtures. @param fixtures.page - Writer tab. @returns Completion. */ async ({
  page,
}) => {
  const { tables } = await openPagedTable(page, false, 2);
  const follow = tables.last();
  await expect(follow.locator("[data-writer-repeated-headline]")).toHaveCount(2);
  const physical = await follow.evaluate(
    /** Gets the displayed page number. @param el - Table frame. @returns Number. */ (el) =>
      el.closest("[data-writer-page]")?.getAttribute("data-writer-page"),
  );
  expect(Number(physical)).toBeGreaterThan(1);
  const inFollow = () =>
    follow.evaluate(
      /** Checks the selected physical table. @param el - Table. @returns Whether selected. */ (
        el,
      ) => el.contains(getSelection()?.focusNode ?? null),
    );
  await follow.getByText("R0C1", { exact: true }).click();
  await travel(page, "Tab", "R1C0");
  await expect.poll(inFollow, { timeout: 1800 }).toBe(true);
  await openBrowserMenu(page, "Edit");
  await page.getByRole("menuitem", { name: "Go to Page…", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Go to Page", exact: true });
  await expect(dialog.getByRole("spinbutton")).toHaveValue(String(physical), { timeout: 2000 });
  await page.keyboard.press("Escape");
  await travel(page, "Shift+Tab", "R0C1");
  await expect.poll(inFollow, { timeout: 1800 }).toBe(true);
});

/** Starts a row selection on the first page of a table with repeating headings. @param page - Writer window. @returns Live canvas and selection. */
async function startPagedRowDrag(page: Page) {
  const { canvas, tables } = await openPagedTable(page);
  const follow = tables.nth(1);
  await expect(follow.locator('[data-writer-repeated-headline="true"]')).toHaveCount(1, {
    timeout: 3500,
  });
  const selected = canvas.locator('[data-writer-editor-selected="true"]');
  const start = tables.first().locator("tr").nth(2).locator("td,th").first();
  await start.scrollIntoViewIfNeeded();
  const box = await start.boundingBox();
  if (!box) throw Error("Missing starting row");
  const x = box.x - 7;
  await page.mouse.move(x, box.y + box.height / 2);
  await page.mouse.down();
  await expect(selected).toHaveText(["R2C0", "R2C1"], { timeout: 2000 });
  return { canvas, selected, follow, x };
}

test("a captured row drag retains the original row across a scroll and a repeated heading", /** Checks a manually scrolled follow frame. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const { follow, selected } = await startPagedRowDrag(page);
  const target = follow.locator("tr").nth(2).locator("td,th").first();
  await target.evaluate(
    /** Scrolls the real follow frame into view. @param element - Destination. @returns Nothing. */ (
      element,
    ) => element.scrollIntoView({ block: "center" }),
  );
  const box = await target.boundingBox();
  if (!box) throw Error("Missing follow row");
  const row = Number((await target.textContent())?.match(/R(\d+)/)?.[1]);
  await page.mouse.move(box.x + 20, box.y + box.height / 2);
  await page.mouse.up();
  await expect(selected).toHaveCount((row - 1) * 2, { timeout: 2000 });
  await expect(selected.first()).toHaveText("R2C0");
  await expect(selected.last()).toHaveText("R" + row + "C1");
});

test("a stationary row drag outside the canvas scrolls until reentry or release", /** Follows the selection beyond the visible rows. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const { canvas, selected, x } = await startPagedRowDrag(page);
  const box = await canvas.boundingBox();
  if (!box) throw Error("Missing document canvas");
  const scroll = () =>
    canvas.evaluate(
      /** Reads the document origin. @param element - Canvas. @returns Scroll offset. */ (
        element,
      ) => element.scrollTop,
    );
  const before = await scroll();
  await page.mouse.move(x + 30, box.y + box.height + 15);
  await expect.poll(scroll, { timeout: 3200 }).toBeGreaterThan(before);
  const moved = await scroll();
  await expect.poll(scroll, { timeout: 3200 }).toBeGreaterThan(moved);
  await page.mouse.move(x + 30, box.y + box.height - 40);
  const inside = await scroll();
  expect(inside).toBeGreaterThan(moved);
  await page.waitForTimeout(900);
  expect(await scroll()).toBe(inside);
  await page.mouse.move(x + 30, box.y + box.height + 15);
  await page.mouse.up();
  const after = await scroll();
  await expect(selected.first()).toHaveText("R2C0");
  expect(await selected.count()).toBeGreaterThan(4);
  await page.waitForTimeout(900);
  expect(await scroll()).toBe(after);
});

test("Writer aligns an oversized row at its top during a captured edge drag", /** Measures the first timer step and extension past a tall row. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1100, height: 560 });
  const doc = new SwDoc();
  doc.GetPageDesc().SetValue({
    ...doc.GetPageDesc().GetValue(),
    height: 26000,
    topMargin: 500,
    bottomMargin: 500,
  });
  const table = doc.nodes.MakeTableNode("Oversized", { width: 6000 }, doc.paragraphs[0]);
  table.SetRowsToRepeat(0);
  table.AddColumnWidth(3000);
  table.AddColumnWidth(3000);
  for (const label of ["Start", "Tall", "End"]) {
    const row = doc.nodes.AppendTableRow(table, 2);
    for (const [index, box] of row.GetTabBoxes().entries()) {
      box.GetParagraphs()[0]?.SetText(label + index);
      if (label === "Tall" && !index)
        for (let line = 0; line < 48; line++)
          doc.nodes.AppendTableCellParagraph(box).SetText("Line" + line);
    }
  }
  await openTables(page, doc);
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  const rows = canvas.getByRole("table", { name: "Oversized", exact: true }).locator("tr");
  const start = await rows.first().boundingBox();
  const clip = await canvas.boundingBox();
  const tall = await rows.nth(1).boundingBox();
  if (!start || !clip || !tall) throw Error("Missing table geometry");
  expect(tall.height).toBeGreaterThan(2 * clip.height);
  const selected = canvas.locator('[data-writer-editor-selected="true"]');
  await page.mouse.move(start.x - 7, start.y + start.height / 2);
  await page.mouse.down();
  await expect(selected).toHaveCount(2, { timeout: 2000 });
  await page.mouse.move(start.x + 15, clip.y + clip.height + 10);
  await expect(selected).toHaveCount(4, { timeout: 2500 });
  const projected = await rows.nth(1).boundingBox();
  expect(Math.abs((projected?.y ?? 0) - clip.y)).toBeLessThan(3);
  await expect(selected).toHaveCount(6, { timeout: 2500 });
  await expect(rows.last()).toBeInViewport({ ratio: 1 });
  await page.mouse.move(start.x + 15, clip.y - 10);
  await expect(selected).toHaveCount(4, { timeout: 2500 });
  await page.mouse.up();
  await expect(selected.first()).toHaveText("Start0");
  // A direct press midway through the tall row must expose its start too.
  await rows.nth(1).evaluate(
    /** Clips only the document canvas, leaving ancestor scroll positions alone. @param el - Tall row. @returns Nothing. */
    (el) => {
      const port = el.closest<HTMLElement>('[data-layout-mode="paged"]');
      if (!port) throw Error("Missing viewport");
      const row = el.getBoundingClientRect();
      port.scrollTop +=
        row.top - port.getBoundingClientRect().top + (row.height - port.clientHeight) / 2;
    },
  );
  const viewport = await canvas.boundingBox();
  if (!viewport) throw Error("Missing viewport");
  await page.mouse.move(start.x - 7, viewport.y + viewport.height / 2);
  await page.mouse.down();
  await expect(selected).toHaveCount(2);
  expect(Math.abs(((await rows.nth(1).boundingBox())?.y ?? 0) - viewport.y)).toBeLessThan(3);
  await page.mouse.up();
});

for (const mode of ["press", "inside", "outside", "right press"] as const) {
  test(`Writer reveals the clipped column during ${mode} selection`, /** Checks the original column and print margin during horizontal capture. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    const doc = new SwDoc();
    const table = doc.nodes.MakeTableNode("Wide", { width: 9600, marginTop: 600 });
    for (let i = 0; i < 8; i++) table.AddColumnWidth(1200);
    for (let r = 0; r < 2; r++)
      for (const [c, box] of doc.nodes.AppendTableRow(table, 8).GetTabBoxes().entries())
        box.GetParagraphs()[0]?.SetText("R" + r + "C" + c);
    await openTables(page, doc);
    await page.setViewportSize({ width: 490, height: 720 });
    const canvas = page.getByRole("region", { name: "Writer document canvas" });
    const grid = canvas.getByRole("table", { name: "Wide", exact: true });
    const selected = grid.locator('[data-writer-editor-selected="true"]');
    const first = grid.locator("td,th").first();
    await expect(first).toHaveText("R0C0");
    const right = mode === "right press";
    const clipped = right ? grid.locator("td,th").nth(5) : first;
    const clip = await clipped.evaluate(
      /** Clips a column at the requested edge. @param cell - Table cell. @param right - Clip the right edge. @returns Expected page origin. */ (
        cell,
        right,
      ) => {
        const port = cell.closest<HTMLElement>('[data-layout-mode="paged"]');
        const frame = cell.closest<HTMLElement>("[data-writer-page]");
        if (!port || !frame) throw Error("Missing table viewport");
        const bounds = frame.getBoundingClientRect();
        const scale = bounds.width / parseFloat(frame.style.width);
        const x = port.getBoundingClientRect().left + port.clientLeft;
        if (right) {
          const end = cell.getBoundingClientRect().right - x + port.scrollLeft;
          port.scrollLeft = end - port.clientWidth - 32;
          return { x, expected: end - port.clientWidth * 0.7, top: port.scrollTop };
        }
        const print =
          bounds.left - x + port.scrollLeft + scale * parseFloat(frame.style.paddingLeft);
        port.scrollLeft += cell.getBoundingClientRect().left - x + 32;
        return { x, expected: print - (370 * scale) / 15, top: port.scrollTop };
      },
      right,
    );
    const origin = right ? 5 : mode === "press" ? 0 : 2;
    const cell = grid.locator("td,th").nth(origin);
    const start = await cell.boundingBox();
    if (!start) throw Error("Missing column");
    const y = start.y - 7;
    await page.mouse.move(start.x + start.width * (right ? 0.25 : 0.75), y);
    await page.mouse.down();
    await expect(selected).toHaveText(["R0C" + origin, "R1C" + origin]);
    if (mode === "inside" || mode === "outside") {
      await page.mouse.move(clip.x + (mode === "inside" ? 12 : -16), y);
      await expect(selected).toHaveCount(6, { timeout: 3000 });
    }
    const read = () =>
      canvas.evaluate(
        /** Reads the scroll port. @param el - Canvas. @returns Coordinates. */ (el) => ({
          left: el.scrollLeft,
          top: el.scrollTop,
        }),
      );
    await expect
      .poll(async () => Math.abs((await read()).left - clip.expected), { timeout: 2200 })
      .toBeLessThan(3);
    expect((await read()).top).toBe(clip.top);
    const restored = await cell.boundingBox();
    if (!restored) throw Error("Missing original column");
    await page.mouse.move(restored.x + restored.width / 2, y);
    await page.mouse.up();
    await expect(selected).toHaveText(["R0C" + origin, "R1C" + origin]);
  });
}

for (const mode of ["top press", "bottom press", "drag up"] as const) {
  test(`Writer reveals a clipped row on ${mode}`, /** Checks the selected cell frame against SwView's default margin. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1100, height: 550 });
    const doc = new SwDoc();
    doc.GetPageDesc().SetValue({ ...doc.GetPageDesc().GetValue(), height: 26000 });
    const table = doc.nodes.MakeTableNode("Clipped", { width: 6000 }, doc.paragraphs[0]);
    table.SetRowsToRepeat(0);
    table.AddColumnWidth(3000);
    table.AddColumnWidth(3000);
    for (let r = 0; r < 48; r++) {
      for (const [c, box] of doc.nodes.AppendTableRow(table, 2).GetTabBoxes().entries())
        box.GetParagraphs()[0]?.SetText("R" + r + "C" + c);
    }
    await openTables(page, doc);
    const grid = page.getByRole("table", { name: "Clipped", exact: true });
    const rows = grid.locator("tr");
    const row = rows.nth(22);
    await expect(row).toContainText("R22C0");
    const bottom = mode === "bottom press";
    const clip = await row.evaluate(
      /** Leaves part of the requested row inside the viewport. @param tr - Target. @param bottom - Clip at bottom. @returns Device clip. */ (
        tr,
        bottom,
      ) => {
        const port = tr.closest<HTMLElement>('[data-layout-mode="paged"]');
        if (!port) throw Error("Missing Writer canvas");
        const rect = tr.getBoundingClientRect();
        const y = port.getBoundingClientRect().top + port.clientTop;
        port.scrollTop += bottom
          ? rect.bottom - y - port.clientHeight - 0.3 * rect.height
          : rect.top - y + 0.3 * rect.height;
        return { y, height: port.clientHeight, x: port.scrollLeft };
      },
      bottom,
    );
    const target = await row.boundingBox();
    const start = await rows.nth(mode === "drag up" ? 24 : 22).boundingBox();
    if (!target || !start) throw Error("Missing row");
    const selected = grid.locator('[data-writer-editor-selected="true"]');
    await page.mouse.move(start.x - 7, start.y + start.height / 2);
    await page.mouse.down();
    await expect(selected).toHaveCount(2);
    // The press opens the table toolbar, so the subsequent move has a smaller viewport.
    let height = clip.height;
    if (mode === "drag up") {
      height = await page.getByRole("region", { name: "Writer document canvas" }).evaluate(
        /** Reads the viewport at the time of the next gesture. @param el - Canvas. @returns Clip height. */
        (el) => el.clientHeight,
      );
      await page.mouse.move(target.x + 10, target.y + target.height / 2);
      await expect(selected).toHaveCount(6);
    }
    await expect(selected.first()).toHaveText("R22C0");
    const rect = await row.boundingBox();
    if (!rect) throw Error("Missing selected row");
    const gap = bottom ? clip.y + height - rect.y - rect.height : rect.y - clip.y;
    expect(Math.abs(gap - 0.3 * height)).toBeLessThan(3);
    await page.mouse.up();
    expect(
      await grid.evaluate(
        /** Reads the horizontal scroll. @param el - Table. @returns Canvas left. */ (el) =>
          el.closest('[data-layout-mode="paged"]')?.scrollLeft,
      ),
    ).toBe(clip.x);
  });
}

test("Shift End and Home preserve the table cursor after reversing to one cell", /** Checks margin travel when the projected DOM range has collapsed. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1100, height: 550 });
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("MarginTravel", { width: 6000 }, doc.paragraphs[0]);
  table.SetRowsToRepeat(0);
  table.AddColumnWidth(3000);
  table.AddColumnWidth(3000);
  for (let row = 0; row < 64; row++) {
    for (const [column, box] of doc.nodes.AppendTableRow(table, 2).GetTabBoxes().entries())
      box.GetParagraphs()[0]?.SetText("R" + row + "C" + column);
  }
  await openTables(page, doc);
  await page.getByText("R52C1", { exact: true }).click();
  await page.keyboard.press("Home");
  const selected = page.locator("[data-writer-editor-selected]");
  await travel(page, "Shift+ArrowLeft", "R52C0");
  await travel(page, "Shift+ArrowRight", "R52C1");
  await expect(selected).toHaveCount(1, { timeout: 2000 });
  await travel(page, "Shift+End", "R52C1");
  await expect(selected).toHaveCount(1, { timeout: 2000 });
  expect(await caretIndex(page)).toBe("R52C1".length);
  await travel(page, "Shift+Home", "R52C1");
  await expect(selected).toHaveCount(1, { timeout: 2000 });
  expect(await caretIndex(page)).toBe(0);
  await travel(page, "Shift+ArrowRight", "R53C0");
  await expect(selected).toHaveCount(4, { timeout: 2000 });
  await travel(page, "End", "R53C0");
  await expect(selected).toHaveCount(0, { timeout: 2000 });
  await expect(page.getByText("R53C0", { exact: true })).toBeInViewport({ ratio: 0.95 });
  await page.keyboard.type("!");
  await expect(page.getByText("R53C0!", { exact: true })).toBeInViewport({
    ratio: 0.95,
    timeout: 2000,
  });
});

/** Opens adjacent tables taller than a screen with text on either side. @param page - Writer page. @returns Completion. */
async function openPageSelectionTables(page: Page) {
  await page.setViewportSize({ width: 1100, height: 550 });
  const doc = new SwDoc();
  doc.paragraphs[0]?.SetText("Before blocks");
  for (const name of ["First", "Second"]) {
    const table = doc.nodes.MakeTableNode(name, { width: 5800 });
    table.SetRowsToRepeat(0);
    table.AddColumnWidth(2900);
    table.AddColumnWidth(2900);
    for (let row = 0; row < 38; row++) {
      for (const [col, box] of doc.nodes.AppendTableRow(table, 2).GetTabBoxes().entries())
        box.GetParagraphs()[0]?.SetText(name + row + "c" + col);
    }
  }
  doc.nodes.MakeTextNode("After blocks");
  await openTables(page, doc);
}

for (const down of [true, false]) {
  test(
    "Shift page selection from body skips adjacent tables " + (down ? "forward" : "backward"),
    /** Checks selection overrun and caret reveal. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
      page,
    }) => {
      await openPageSelectionTables(page);
      const before = "Before blocks",
        after = "After blocks";
      await page.getByText(down ? before : after, { exact: true }).click();
      await page.keyboard.press(down ? "End" : "Home");
      await travel(page, down ? "Shift+PageDown" : "Shift+PageUp", down ? after : before);
      expect(await caretIndex(page)).toBe(down ? 0 : before.length);
      await expect(page.getByText(down ? after : before, { exact: true })).toBeInViewport({
        timeout: 2500,
      });
      await expect(page.locator("[data-writer-editor-selected]")).toHaveCount(0);
    },
  );

  test(
    "Shift page selection in a table rejects the adjacent table " + (down ? "below" : "above"),
    /** Checks that rejected travel scrolls while preserving selected cells. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
      page,
    }) => {
      await openPageSelectionTables(page);
      const row = down ? "First37" : "Second0";
      await page.getByText(row + "c0", { exact: true }).click();
      await page.keyboard.press("End");
      await travel(page, "Shift+ArrowRight", row + "c1");
      const selected = page.locator("[data-writer-editor-selected]");
      await expect(selected).toHaveCount(2);
      const canvas = page.locator('[data-layout-mode="paged"]').first();
      const top = /** Reads the active viewport. @returns Scroll offset. */ () =>
        canvas.evaluate(
          /** Reads scroll. @param node - Canvas. @returns Pixel position. */ (node) =>
            node.scrollTop,
        );
      const start = await top();
      await travel(page, down ? "Shift+PageDown" : "Shift+PageUp", row + "c1");
      await expect(selected).toHaveCount(2);
      await expect
        .poll(async () => ((await top()) - start) * (down ? 1 : -1), { timeout: 2000 })
        .toBeGreaterThan(0);
    },
  );
}

test("Shift page selection keeps the active point inside a tall selected box", /** Checks the same-section early return from SwCursorShell::SetCursor. @param fixtures - Browser fixture. @param fixtures.page - Writer client. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1100, height: 550 });
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("Tall", { width: 5800 });
  table.AddColumnWidth(2900);
  table.AddColumnWidth(2900);
  const [first, second] = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
  if (!first || !second) throw Error("Missing cells");
  first.GetParagraphs()[0]?.SetText("Start");
  second.GetParagraphs()[0]?.SetText("Selected");
  for (let i = 0; i < 32; i++) doc.nodes.AppendTableCellParagraph(second).SetText("Line " + i);
  await openTables(page, doc);
  await page.getByText("Start", { exact: true }).click();
  await page.keyboard.press("End");
  await travel(page, "Shift+ArrowRight", "Selected");
  await expect(page.locator("[data-writer-editor-selected]")).toHaveCount(2);
  await travel(page, "Shift+PageDown", "Selected");
  await expect(page.locator("[data-writer-editor-selected]")).toHaveCount(2);
  await expect(page.getByText("Selected", { exact: true })).not.toBeInViewport({ timeout: 2500 });
  await travel(page, "Escape", "Selected");
  await expect(page.getByText("Selected", { exact: true })).toBeInViewport({ timeout: 2500 });
});

test("Shift page selection checks the saved return position against the new anchor", /** Checks a change from ordinary movement to selection on reversal. @param fixtures - Browser fixture. @param fixtures.page - Writer client. @returns Completion. */ async ({
  page,
}) => {
  await openPageSelectionTables(page);
  await page.getByText("Before blocks", { exact: true }).click();
  await page.keyboard.press("End");
  await page.keyboard.press("PageDown");
  const focused = /** Reads the current text paragraph. @returns Text. */ () =>
    page.evaluate(
      /** Reads the focus text. @returns Text. */ () =>
        window.getSelection()?.focusNode?.textContent,
    );
  const cell = await focused();
  expect(cell).toMatch(/^First\d+c0$/u);
  await page.keyboard.press("Shift+PageUp");
  expect(await focused()).toBe(cell);
  await expect(page.locator("[data-writer-editor-selected]")).toHaveCount(0);
});

for (const [column, merged] of [
  [0, false],
  [1, false],
  [0, true],
  [1, true],
] as const) {
  test(
    "Screen travel hits the short cell beside tall paragraphs " +
      (merged ? "across a row span" : "within one row") +
      " in column " +
      (column + 1),
    /** Checks original horizontal position after finding a page-step ordinate. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1100, height: 540 });
      const doc = new SwDoc();
      const table = doc.nodes.MakeTableNode("ScreenHit", { width: 6200 });
      table.AddColumnWidth(3100);
      table.AddColumnWidth(3100);
      table.SetRowsToRepeat(0);
      const first = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
      first[column]?.GetParagraphs()[0]?.SetText("Above");
      first[1 - column]?.GetParagraphs()[0]?.SetText("Other");
      for (let r = 0; r < (merged ? 2 : 1); r++) {
        const cells = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
        const short = cells[column],
          tall = cells[1 - column];
        if (!short || !tall) throw Error("Missing row");
        if (merged) short.setRowSpan(r === 0 ? 2 : -1);
        if (r === 0) short.GetParagraphs()[0]?.SetText("Short");
        tall.GetParagraphs()[0]?.SetText("Long " + r);
        for (let i = 1; i < (merged ? 16 : 32); i++)
          doc.nodes.AppendTableCellParagraph(tall).SetText("Extra " + r + "-" + i);
      }
      const last = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
      last[column]?.GetParagraphs()[0]?.SetText("Below");
      last[1 - column]?.GetParagraphs()[0]?.SetText("Last");
      await openTables(page, doc);
      for (const down of [true, false]) {
        await page.getByText(down ? "Above" : "Below", { exact: true }).click();
        await page.keyboard.press("Home");
        await travel(page, down ? "PageDown" : "PageUp", "Short");
        expect(await caretIndex(page)).toBe("Short".length);
        await expect(page.getByText("Short", { exact: true })).toBeInViewport({ timeout: 2500 });
      }
      await page.getByText("Above", { exact: true }).click();
      await page.keyboard.press("Home");
      await travel(page, "Shift+PageDown", "Short");
      const selected = page.locator('[data-writer-editor-selected="true"]');
      await expect(selected).toHaveCount(2, { timeout: 2000 });
      await expect(selected).toHaveText(["Above", "Short"]);
    },
  );
}

for (const [direction, mode] of [
  [SvxFrameDirection.Vertical_RL_TB, "vertical-rl"],
  [SvxFrameDirection.Vertical_LR_BT, "sideways-lr"],
] as const) {
  test(
    "Writer rotated shortcuts in a " + mode + " table cell",
    /** Verifies Apple accelerators after Writer rotates physical arrows. @param fixtures - Browser fixture. @param fixtures.page - Writer. @returns Completion. */ async ({
      page,
    }) => {
      await page.addInitScript(
        /** Exercises the Mac shortcut map on every Chromium host. @returns Nothing. */ () => {
          Object.defineProperty(navigator, "platform", { value: "MacIntel", configurable: true });
        },
      );
      const doc = new SwDoc();
      const table = doc.nodes.MakeTableNode("VerticalKeys", { width: 5200 });
      table.AddColumnWidth(2600);
      table.AddColumnWidth(2600);
      const [first, second] = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
      if (!first || !second) throw Error("Missing table boxes");
      const item = new SvxFrameDirectionItem(direction, RES_FRAMEDIR);
      try {
        first.GetFrameFormat().SetFormatAttr(item);
      } finally {
        item.Dispose();
      }
      first.GetParagraphs()[0]?.SetText("Alpha beta");
      doc.nodes.AppendTableCellParagraph(first).SetText("Gamma delta");
      second.GetParagraphs()[0]?.SetText("Other");
      await openTables(page, doc);
      const source = page.getByText("Alpha beta", { exact: true });
      await expect(source).toHaveCSS("writing-mode", mode);
      await source.click();
      await page.keyboard.press("Home");
      const clockwise = mode === "sideways-lr";
      const next = clockwise ? "ArrowRight" : "ArrowLeft";
      const previous = clockwise ? "ArrowLeft" : "ArrowRight";
      const forward = clockwise ? "ArrowUp" : "ArrowDown";
      const cell = source.locator("xpath=ancestor::*[@data-writer-table-box][1]");
      const width =
        /** Measures the physical column after keyboard sizing. @returns Width in CSS pixels. */ async () =>
          (await cell.boundingBox())?.width ?? 0;
      const before = await width();
      await page.keyboard.press("Alt+" + forward);
      await expect.poll(width, { timeout: 2500 }).toBeGreaterThan(before + 17);
      await expectEndpoint(page, "Alpha beta");
      expect(await caretIndex(page)).toBe(0);
      await travel(page, "Alt+" + next, "Gamma delta");
      expect(await caretIndex(page)).toBe(0);
      await travel(page, "Meta+" + previous, "Alpha beta");
      expect(await caretIndex(page)).toBe(0);
      await travel(page, "Meta+" + forward, "Alpha beta");
      expect(await caretIndex(page)).toBe(6);
      await travel(page, "Meta+" + next, "Gamma delta");
      expect(await caretIndex(page)).toBe(11);
    },
  );

  test(
    "Screen travel restores a " + mode + " cell caret after a page step",
    /** Checks vertical text geometry, reversal and the actual insertion point. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1100, height: 540 });
      const doc = new SwDoc();
      const table = doc.nodes.MakeTableNode("VerticalTravel", { width: 5200 });
      table.AddColumnWidth(2600);
      table.AddColumnWidth(2600);
      table.SetRowsToRepeat(0);
      const item = new SvxFrameDirectionItem(direction, RES_FRAMEDIR);
      try {
        for (let r = 0; r < 24; r++) {
          const [left, right] = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
          left?.GetParagraphs()[0]?.SetText("Left" + r);
          right?.GetFrameFormat().SetFormatAttr(item);
          right?.GetParagraphs()[0]?.SetText("AB" + String(r).padStart(2, "0"));
        }
      } finally {
        item.Dispose();
      }
      await openTables(page, doc);
      const start = page.getByText("AB00", { exact: true });
      await start.click();
      await expect(start).toHaveCSS("writing-mode", mode);
      await page.keyboard.press("Home");
      await travel(page, mode === "vertical-rl" ? "ArrowDown" : "ArrowUp", "AB00");
      expect(await caretIndex(page)).toBe(1);
      const focus =
        /** Reads the actual text at the insertion point. @returns Current cell. */ () =>
          page.evaluate(
            /** Reads the browser selection. @returns Text. */ () =>
              getSelection()?.focusNode?.textContent,
          );
      const intermediate = await reverseWriterPageStep(page);
      expect(intermediate).toMatch(/^AB(?!00)\d\d$/u);
      expect(await focus()).toBe("AB00");
      expect(await caretIndex(page)).toBe(1);
      await page.keyboard.press("PageDown");
      await expect.poll(focus, { timeout: 2500 }).toMatch(/^AB(?!00)\d\d$/u);
      const next = await focus();
      if (!next) throw Error("Missing target");
      await expect(page.getByText(next, { exact: true })).toBeInViewport({ timeout: 2000 });
      await travel(page, "PageUp", "AB00");
      expect(await caretIndex(page)).toBe(1);
      await page.keyboard.type("!");
      await expect(page.getByText("A!B00", { exact: true })).toBeInViewport({ timeout: 2500 });
      await page.keyboard.press("Home");
      await page.keyboard.press("Shift+End");
      await page.keyboard.press("Backspace");
      const empty = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true }).first();
      await expect(empty).toHaveText("", { timeout: 2500 });
      await page.keyboard.press("PageDown");
      await expect.poll(focus, { timeout: 2500 }).toMatch(/^AB(?!00)\d\d$/u);
      await page.keyboard.press("PageUp");
      await page.keyboard.type("Q");
      await expect(empty).toHaveText("Q", { timeout: 2500 });
      await expect(empty).toBeInViewport({ timeout: 2000 });
    },
  );
}

test("Shift vertical travel reaches the text edge of the last selected box", /** Verifies the SwCursor::UpDown boundary fallback on a multi-cell table cursor. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await openSelectionBoundaries(page);
  const selected = page.locator("[data-writer-editor-selected]");
  await page.getByText("Alpha00", { exact: true }).click();
  await page.keyboard.press("Home");
  await travel(page, "Shift+ArrowRight", "Alpha00");
  await travel(page, "Shift+ArrowDown", "Alpha10");
  await expect(selected).toHaveCount(2);
  await travel(page, "Shift+ArrowDown", "Alpha10");
  expect(await caretIndex(page)).toBe("Alpha10".length);
  await expect(selected).toHaveCount(2);
  await travel(page, "Shift+ArrowDown", "Alpha10");
  expect(await caretIndex(page)).toBe("Alpha10".length);
  await page.keyboard.press("Escape");
  await page.getByText("Alpha10", { exact: true }).click();
  await page.keyboard.press("End");
  await travel(page, "Shift+ArrowUp", "Alpha00");
  await expect(selected).toHaveCount(2);
  await travel(page, "Shift+ArrowUp", "Alpha00");
  expect(await caretIndex(page)).toBe(0);
  await expect(selected).toHaveCount(2);
});

test("Shift vertical travel skips the remaining paragraphs of a tall selected box", /** Checks entry, movement and return into a tall column. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("TallSelection", { width: 6000 });
  table.SetRowsToRepeat(0);
  table.AddColumnWidth(3000);
  table.AddColumnWidth(3000);
  for (let r = 0; r < 3; r++) {
    const [left, right] = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
    if (!left || !right) throw Error("Missing row");
    left.GetParagraphs()[0]?.SetText("Left" + r);
    right.GetParagraphs()[0]?.SetText("Right" + r);
    if (r === 1)
      for (let i = 0; i < 24; i++) doc.nodes.AppendTableCellParagraph(left).SetText("Tall" + i);
  }
  doc.nodes.MakeTextNode("After table");
  await page.setViewportSize({ width: 1100, height: 490 });
  await openTables(page, doc);
  const selected = page.locator("[data-writer-editor-selected]");
  await page.getByText("Left0", { exact: true }).click();
  await page.keyboard.press("Home");
  await travel(page, "Shift+ArrowDown", "Left1");
  await travel(page, "Shift+ArrowDown", "Left2");
  await expect(selected).toHaveCount(3);
  await expect(page.getByText("Left2", { exact: true })).toBeInViewport({
    ratio: 0.95,
    timeout: 2000,
  });
  await travel(page, "Shift+ArrowUp", "Tall23");
  await expect(selected).toHaveCount(2);
  // Point is in the last paragraph, but SwView::Scroll aligns the oversized frame.
  await expect(page.getByText("Left1", { exact: true })).toBeInViewport({
    ratio: 0.95,
    timeout: 2000,
  });
  await expect(page.getByText("Tall23", { exact: true })).not.toBeInViewport();
  await travel(page, "Shift+ArrowUp", "Left0");
  await expect(selected).toHaveCount(1);
  await expect(page.getByText("Left0", { exact: true })).toBeInViewport({
    ratio: 0.95,
    timeout: 2000,
  });
  await travel(page, "Shift+ArrowDown", "Left1");
  await expect(selected).toHaveCount(2);
});

test("Shift vertical travel resumes from the ordered end after a single box reversal", /** Checks SwCursor::UpDown point exchange in a multi-paragraph cell. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("BoxReversal", { width: 6000 });
  table.SetRowsToRepeat(0);
  table.AddColumnWidth(6000);
  for (const text of ["Before", "First", "After"]) {
    const box = doc.nodes.AppendTableRow(table, 1).GetTabBoxes()[0];
    if (!box) throw Error("Missing row");
    box.GetParagraphs()[0]?.SetText(text);
    if (text === "First") {
      doc.nodes.AppendTableCellParagraph(box).SetText("Second");
      doc.nodes.AppendTableCellParagraph(box).SetText("Third");
    }
  }
  await openTables(page, doc);
  const selected = page.locator("[data-writer-editor-selected]");
  await page.getByText("Third", { exact: true }).click();
  await page.keyboard.press("Home");
  await travel(page, "Shift+ArrowUp", "Second");
  await travel(page, "Shift+ArrowUp", "First");
  await travel(page, "Shift+ArrowUp", "Before");
  await expect(selected).toHaveCount(2);
  await travel(page, "Shift+ArrowDown", "First");
  await expect(selected).toHaveCount(1);
  await travel(page, "Shift+ArrowUp", "Second");
  expect(await caretIndex(page)).toBe("Second".length);
  await expect(selected).toHaveCount(1);
  await travel(page, "Shift+ArrowDown", "After");
  await expect(selected).toHaveCount(2);
});

test("Shift vertical travel aligns an oversized selected cell while moving to its wrapped endpoint", /** Checks the last selected paragraph below the viewport and reverse travel. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1050, height: 480 });
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("WrappedEdge", { width: 3600 });
  table.SetRowsToRepeat(0);
  table.AddColumnWidth(3600);
  const text = "Wide text ".repeat(140) + "Finish";
  for (const value of ["Anchor", text]) {
    const box = doc.nodes.AppendTableRow(table, 1).GetTabBoxes()[0];
    box?.GetParagraphs()[0]?.SetText(value);
  }
  doc.nodes.MakeTextNode("Outside");
  await openTables(page, doc);
  const canvas = page.locator('[data-layout-mode="paged"]').first();
  const selected = page.locator("[data-writer-editor-selected]");
  await page.getByText("Anchor", { exact: true }).click();
  await page.keyboard.press("Home");
  await travel(page, "Shift+ArrowDown", text);
  await expect(selected).toHaveCount(2);
  const topGap =
    /** Checks the cell frame independently of the text endpoint. @returns Distance from the canvas top. */ () =>
      selected.last().evaluate(
        /** Measures the projected frame. @param cell - Selected box. @returns Absolute offset. */ (
          cell,
        ) => {
          const port = cell.closest<HTMLElement>('[data-layout-mode="paged"]');
          if (!port || cell.getBoundingClientRect().height <= port.clientHeight)
            throw Error("Expected an oversized cell");
          return Math.abs(
            cell.getBoundingClientRect().top - port.getBoundingClientRect().top - port.clientTop,
          );
        },
      );
  await expect.poll(topGap, { timeout: 2500 }).toBeLessThan(2);
  await canvas.evaluate(
    /** Move away from the frame origin before extending. @param el - Canvas. @returns Nothing. */ (
      el,
    ) => {
      el.scrollTop += 100;
    },
  );
  expect(await topGap()).toBeGreaterThan(50);
  await travel(page, "Shift+ArrowDown", text);
  expect(await caretIndex(page)).toBe(text.length);
  await expect.poll(topGap, { timeout: 2500 }).toBeLessThan(2);
  await expect(selected).toHaveCount(2);
  await travel(page, "Shift+ArrowUp", "Anchor");
  await expect(selected).toHaveCount(1);
  await expect(page.getByText("Anchor", { exact: true })).toBeInViewport({ timeout: 2500 });
});

test("Shift vertical travel steps one wrapped line up in a single selected cell", /** Checks table cursor affinity within the only marked paragraph. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("WrappedSingle", { width: 6000 });
  for (let i = 0; i < 2; i++) table.AddColumnWidth(3000);
  const [first, last] = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
  const text = "Wrapped line ".repeat(12) + "Finish";
  first?.GetParagraphs()[0]?.SetText("Start");
  last?.GetParagraphs()[0]?.SetText(text);
  doc.nodes.MakeTextNode("Following");
  await openTables(page, doc);
  const selected = page.locator("[data-writer-editor-selected]");
  await page.getByText("Start", { exact: true }).click();
  await travel(page, "Tab", text);
  await travel(page, "Shift+ArrowLeft", "Start");
  await travel(page, "Shift+ArrowRight", text);
  await expect(selected).toHaveCount(1);
  await travel(page, "Shift+ArrowDown", text);
  expect(await caretIndex(page)).toBe(text.length);
  await travel(page, "Shift+ArrowUp", text);
  const previous = await caretIndex(page);
  if (previous === undefined) throw Error("Missing focus");
  expect(previous).toBeGreaterThan(0);
  expect(previous).toBeLessThan(text.length);
  await travel(page, "Shift+ArrowUp", text);
  expect(await caretIndex(page)).toBeLessThan(previous);
  await expect(selected).toHaveCount(1);
});

for (const leading of [true, false])
  for (const key of ["Delete", "Backspace"]) {
    test(`Writer clears selected outer cells with a ${leading ? "leading" : "surrounded"} nested table using ${key}`, /** Checks split deletion at a cell boundary and structural deletion between text paragraphs. @param fixtures - Browser fixture. @param fixtures.page - Writer document. @returns Completion. */ async ({
      page,
    }) => {
      await openNestedTable(page, leading);
      const outer = page.getByRole("table", { name: "Outer", exact: true });
      const inner = page.getByRole("table", { name: "Inner", exact: true });
      const selected = outer.locator('[data-writer-editor-selected="true"]');
      const original = leading
        ? "LeftInside1Inside2BeforeAfterRight"
        : "LeftBeforeInside1Inside2AfterRight";
      await expect(outer).toHaveText(original);
      await page.getByText("Left", { exact: true }).click();
      await page.keyboard.press("Control+a");
      await page.keyboard.press("Control+a");
      await expect(selected).toHaveCount(3);
      await page.keyboard.press(key);
      await expect(outer).toHaveText("");
      await expect(inner).toHaveCount(leading ? 1 : 0);
      await expect(selected).toHaveCount(0);
      await expect(outer.locator("td,th")).toHaveCount(leading ? 5 : 3);
      await page.keyboard.press("Control+z");
      await expect(outer).toHaveText(original);
      await expect(inner).toHaveText("Inside1Inside2");
      await expect(selected).toHaveCount(3);
      await page.keyboard.press("Control+y");
      await expect(outer).toHaveText("");
      await expect(inner).toHaveCount(leading ? 1 : 0);
      await page.keyboard.type("New");
      await expect(outer).toHaveText("New");
    });
  }

for (const from of ["Left", "Right"]) {
  test(`Writer replaces outer cells dragged from ${from} without entering a leading nested table`, /** Checks the moving end and one-step replacement history. @param fixtures - Browser fixture. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await openNestedTable(page, true);
    const outer = page.getByRole("table", { name: "Outer", exact: true });
    const inner = page.getByRole("table", { name: "Inner", exact: true });
    const selected = outer.locator('[data-writer-editor-selected="true"]');
    const middle = outer.locator("tr").first().locator(":scope > td, :scope > th").nth(1);
    await page.getByText(from, { exact: true }).hover();
    await page.mouse.down();
    await page.getByText("After", { exact: true }).hover();
    await page.mouse.up();
    await expect(selected).toHaveCount(2);
    await page.keyboard.press("X");
    await expect(outer).toHaveText(from === "Left" ? "XRight" : "LeftX", { timeout: 2000 });
    await expect(inner).toHaveText("", { timeout: 2000 });
    await expect(middle).toHaveText("X");
    await expect(selected).toHaveCount(0);
    await page.keyboard.press("Control+z");
    await expect(outer).toHaveText("LeftInside1Inside2BeforeAfterRight");
    await expect(selected).toHaveCount(2);
    await page.keyboard.press("Control+y");
    await expect(inner).toHaveText("");
    await page.keyboard.press("Y");
    await expect(outer).toHaveText(from === "Left" ? "XYRight" : "LeftXY");
    await expect(middle).toHaveText("XY");
    await expect(inner).toHaveText("");
    expect(await page.pageErrors()).toEqual([]);
  });
}

test("Writer replaces only the selected inner cells in a leading nested table", /** Checks selection ownership across replacement, undo and redo. @param fixtures - Browser fixture. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await openNestedTable(page, true);
  const outer = page.getByRole("table", { name: "Outer", exact: true });
  const inner = page.getByRole("table", { name: "Inner", exact: true });
  const selected = inner.locator('[data-writer-editor-selected="true"]');
  await page.getByText("Inside2", { exact: true }).click();
  await page.keyboard.press("Control+a");
  await page.keyboard.press("Control+a");
  await expect(selected).toHaveCount(2);
  await page.keyboard.press("X");
  await expect(inner).toHaveText("X");
  await expect(outer).toHaveText("LeftXBeforeAfterRight");
  await page.keyboard.press("Control+z");
  await expect(selected).toHaveCount(2);
  await expect(inner).toHaveText("Inside1Inside2");
  await page.keyboard.press("Control+y");
  await page.keyboard.press("Y");
  await expect(inner).toHaveText("XY");
  await expect(outer).toHaveText("LeftXYBeforeAfterRight");
  expect(await page.pageErrors()).toEqual([]);
});

for (const start of [true, false]) {
  test(`Writer reaches the outer table boundary past a nested table start=${start}`, /** Checks the table step between cell and document travel. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    const doc = new SwDoc(),
      table = doc.nodes.MakeTableNode("Outer", { width: 6000 }, doc.paragraphs[0]);
    table.AddColumnWidth(3000);
    table.AddColumnWidth(3000);
    const boxes = doc.nodes.AppendTableRow(table, 2).GetTabBoxes(),
      edge = boxes[start ? 0 : 1],
      source = boxes[start ? 1 : 0];
    const paragraph = edge?.GetParagraphs()[0];
    if (!paragraph || !edge || !source) throw Error("Missing outer cells");
    paragraph.SetText("Destination");
    source.GetParagraphs()[0]?.SetText("Origin");
    const inner = doc.nodes.MakeTableNodeBefore(
      start ? paragraph : edge.GetStartNode().EndOfSectionNode(),
      "Inner",
      { width: 2000 },
    );
    inner.AddColumnWidth(2000);
    doc.nodes.AppendTableRow(inner, 1).GetTabBoxes()[0]?.GetParagraphs()[0]?.SetText("Nested");
    await openTables(page, doc);
    await expect(page.getByText("Nested", { exact: true })).toBeVisible();
    await page.getByText("Origin", { exact: true }).click();
    await travel(page, start ? "Home" : "End", "Origin");
    await travel(page, start ? "Control+Home" : "Control+End", "Destination");
    await page.keyboard.type("X");
    await expect(
      page.getByText(start ? "XDestination" : "DestinationX", { exact: true }),
    ).toBeVisible();
  });
}

/** Opens a table whose final logical box is covered by the preceding row. @param page - Writer tab. @returns Completion. */
async function openCoveredEnd(page: Page) {
  const doc = new SwDoc(),
    table = doc.nodes.MakeTableNode("Outer", { width: 6000 }, doc.paragraphs[0]);
  table.AddColumnWidth(3000);
  table.AddColumnWidth(3000);
  for (const [row, span] of [2, -1].entries()) {
    const [left, right] = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
    left?.GetParagraphs()[0]?.SetText(row === 0 ? "Origin" : "Destination");
    right?.setRowSpan(span);
    if (row === 0) right?.GetParagraphs()[0]?.SetText("Merged");
  }
  await openTables(page, doc);
  await expect(page.locator('[data-writer-table-box][rowspan="2"]')).toHaveCount(1);
  await page.getByText("Origin", { exact: true }).click();
}

/** Selects the whole table with a covered bottom-right box. @param page - Writer tab. @returns Completion. */
async function selectCoveredTable(page: Page) {
  await openCoveredEnd(page);
  await openBrowserMenu(page, "Table");
  await hoverBrowserMenuItem(page, page.getByRole("menuitem", { name: "Select", exact: true }));
  await page.getByRole("menuitem", { name: "Select Table", exact: true }).click();
}

test("Writer merges the entire table across a covered corner and replays it", /** Verifies menu commands and actual text after history. @param fixtures - Browser fixtures. @param fixtures.page - Writer tab. @returns Completion. */ async ({
  page,
}) => {
  await selectCoveredTable(page);
  const table = page.getByRole("table", { name: "Outer", exact: true });
  const cells = table.locator("[data-writer-table-box]");
  await expect(cells).toHaveCount(3);
  await openBrowserMenu(page, "Table");
  await page.getByRole("menuitem", { name: "Merge Cells", exact: true }).click();
  /** Checks that all three visible paragraphs reside in one cell in row order. @returns Completion. */
  async function checkMerged(): Promise<void> {
    await expect(cells).toHaveCount(1, { timeout: 3000 });
    await expect(cells.locator("[data-writer-paragraph-id]")).toHaveText([
      "Origin",
      "Merged",
      "Destination",
    ]);
  }
  await checkMerged();
  await page.keyboard.press("Control+z");
  await expect(cells).toHaveCount(3);
  await expect(table.locator('[data-writer-editor-selected="true"]')).toHaveCount(3);
  await expect(table.locator('[rowspan="2"]')).toHaveText("Merged");
  await expectEndpoint(page, "Destination");
  await page.keyboard.press("Control+y");
  await checkMerged();
});

test("Writer Select Table skips the last covered box for arrow travel", /** Checks the command point before and after leaving table mode. @param fixtures - Browser fixtures. @param fixtures.page - Writer tab. @returns Completion. */ async ({
  page,
}) => {
  await selectCoveredTable(page);
  const selected = page.locator('[data-writer-editor-selected="true"]');
  await expect(selected.getByText("Destination", { exact: true })).toBeAttached({ timeout: 2500 });
  await expectEndpoint(page, "Destination");
  const merged = selected.locator("[data-writer-paragraph-id]").filter({ hasText: "Merged" });
  await expect(merged).toBeVisible({ timeout: 2500 });
  await page.keyboard.press("Control+b");
  await expect(merged.locator("strong")).toHaveText("Merged", { timeout: 2500 });
  await page.keyboard.press("Control+z");
  await expect(merged).toBeVisible();
  await expect(merged.locator("strong")).toHaveCount(0);
  await expectEndpoint(page, "Destination");
  await travel(page, "ArrowLeft", "Destination");
  await expect(selected).toHaveCount(0);
  await page.keyboard.insertText("X");
  await expect(page.getByText("DestinatioXn", { exact: true })).toBeVisible({ timeout: 2500 });
});

test("Writer Ctrl+End skips the last covered box in a vertical merge", /** Checks the last rendered cell and final text offset. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await openCoveredEnd(page);
  await travel(page, "End", "Origin");
  await travel(page, "Control+End", "Destination");
  await page.keyboard.type("X");
  await expect(page.getByText("DestinationX", { exact: true })).toBeVisible();
});

test("Shift down restores the saved paragraph in a multi-paragraph cell before body text", /** Checks the original point when IsSelOvr rejects the following body frame. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("FinalBox", { width: 6000 });
  table.SetRowsToRepeat(0);
  table.AddColumnWidth(6000);
  doc.nodes.AppendTableRow(table, 1).GetTabBoxes()[0]?.GetParagraphs()[0]?.SetText("Above");
  const box = doc.nodes.AppendTableRow(table, 1).GetTabBoxes()[0];
  if (!box) throw Error("Missing final box");
  box.GetParagraphs()[0]?.SetText("First");
  doc.nodes.AppendTableCellParagraph(box).SetText("Second");
  doc.nodes.AppendTableCellParagraph(box).SetText("Third");
  doc.nodes.MakeTextNode("Outside");
  await openTables(page, doc);
  const selected = page.locator("[data-writer-editor-selected]");
  await page.getByText("First", { exact: true }).click();
  await page.keyboard.press("Home");
  await travel(page, "Shift+ArrowUp", "Above");
  await expect(selected).toHaveCount(2);
  await travel(page, "Shift+ArrowDown", "First");
  await expect(selected).toHaveCount(1);
  await travel(page, "Shift+ArrowDown", "First");
  expect(await caretIndex(page)).toBe("First".length);
  await expect(selected).toHaveCount(1);
  await travel(page, "Shift+ArrowUp", "Above");
});

test("Shift down uses the final caret of a nested merged row after reversal", /** Checks the column hit in the next row after a single box selection. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const outer = doc.nodes.MakeTableNode("Outer", { width: 7200 });
  outer.AddColumnWidth(7200);
  const parent = doc.nodes.AppendTableRow(outer, 1).GetTabBoxes()[0];
  if (!parent) throw Error("Missing parent");
  const inner = doc.nodes.MakeTableNodeBefore(parent.GetStartNode().EndOfSectionNode(), "Inner", {
    width: 6000,
  });
  inner.SetRowsToRepeat(0);
  inner.AddColumnWidth(3000);
  inner.AddColumnWidth(3000);
  const tail = "M".repeat(26);
  for (const [left, right] of [
    ["Above", "Other"],
    ["First", tail],
    ["Left", "Right"],
  ] as const) {
    const cells = doc.nodes.AppendTableRow(inner, 2).GetTabBoxes();
    cells[0]?.GetParagraphs()[0]?.SetText(left);
    cells[1]?.GetParagraphs()[0]?.SetText(right);
  }
  doc.nodes.AppendTableCellParagraph(parent).SetText("Outside");
  await openTables(page, doc);
  const first = page.getByText("First", { exact: true });
  await first.click();
  await page.keyboard.press("End");
  await travel(page, "Shift+ArrowRight", tail);
  await page.getByRole("menuitem", { name: "Table", exact: true }).click();
  await page.getByRole("menuitem", { name: "Merge Cells", exact: true }).click();
  await expect(page.getByRole("table", { name: "Inner" }).locator("td[colspan='2']")).toHaveCount(
    1,
    { timeout: 2000 },
  );
  await first.click();
  await page.keyboard.press("Home");
  await travel(page, "Shift+ArrowUp", "Above");
  await travel(page, "Shift+ArrowDown", "First");
  await expect(page.locator("[data-writer-editor-selected]")).toHaveCount(1);
  await travel(page, "Shift+ArrowDown", "Right");
});

test("Shift travel reveals the selected cell frame when its first line is already visible", /** Compares table and text cursor scrolling. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1250, height: 640 });
  const doc = new SwDoc();
  for (let i = 0; i < 16; i++) doc.nodes.MakeTextNode("Lead " + i);
  const table = doc.nodes.MakeTableNode("BoxReveal", { width: 6000 });
  table.SetRowsToRepeat(0);
  table.AddColumnWidth(6000);
  for (const label of ["Anchor", "First", "After"]) {
    const box = doc.nodes.AppendTableRow(table, 1).GetTabBoxes()[0];
    if (!box) throw Error("Missing box");
    box.GetParagraphs()[0]?.SetText(label);
    if (label === "First")
      for (let i = 0; i < 8; i++) doc.nodes.AppendTableCellParagraph(box).SetText("Line" + i);
  }
  await openTables(page, doc);
  const anchor = page.getByText("Anchor", { exact: true });
  const first = page.getByText("First", { exact: true });
  const box = page.locator("[data-writer-table-box]").filter({ has: first });
  await anchor.click();
  await page.keyboard.press("Home");
  await anchor.evaluate(
    /** Places the first line near the bottom. @param el - Anchor. @returns Nothing. */ (el) => {
      const port = el.closest<HTMLElement>('[data-layout-mode="paged"]');
      if (!port) throw new Error("Missing Writer viewport");
      port.scrollTop +=
        el.getBoundingClientRect().top - port.getBoundingClientRect().top - port.clientHeight + 85;
    },
  );
  await travel(page, "ArrowDown", "First");
  await expect(first).toBeInViewport();
  await expect(box).not.toBeInViewport({ ratio: 0.98 });
  await travel(page, "ArrowUp", "Anchor");
  await travel(page, "Shift+ArrowDown", "First");
  await expect(box).toHaveAttribute("data-writer-editor-selected", "true");
  await expect(box).toBeInViewport({ ratio: 0.98, timeout: 2000 });
});

test("Shift travel reveals the selected cell frame horizontally on a narrow canvas", /** Checks the right edge when the point is already visible. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("WideSelection", { width: 9600 });
  for (let i = 0; i < 3; i++) table.AddColumnWidth(3200);
  for (const [i, box] of doc.nodes.AppendTableRow(table, 3).GetTabBoxes().entries())
    box.GetParagraphs()[0]?.SetText("Column" + i);
  await openTables(page, doc);
  await page.setViewportSize({ width: 490, height: 720 });
  const cells = page.getByRole("table", { name: "WideSelection" }).locator("td,th");
  await page.getByText("Column0", { exact: true }).click();
  await page.keyboard.press("End");
  await cells.nth(1).evaluate(
    /** Leaves the first portion visible. @param cell - Target cell. @returns Nothing. */ (
      cell,
    ) => {
      const port = cell.closest<HTMLElement>('[data-layout-mode="paged"]');
      if (!port) throw new Error("Missing Writer viewport");
      port.scrollLeft +=
        cell.getBoundingClientRect().left -
        port.getBoundingClientRect().left -
        port.clientWidth +
        130;
    },
  );
  await expect(page.getByText("Column1", { exact: true })).toBeInViewport();
  await expect(cells.nth(1)).not.toBeInViewport({ ratio: 0.98 });
  await travel(page, "Shift+ArrowRight", "Column1");
  await expect(cells.nth(1)).toBeInViewport({ ratio: 0.98, timeout: 2000 });
  await travel(page, "Shift+ArrowRight", "Column2");
  await expect(cells.nth(2)).toBeInViewport({ ratio: 0.98, timeout: 2000 });
});

/** Scrolls away from the active row of a multipage table. @param page - Writer tab. @returns Current cell and scroll helper for replay. */
async function distantCell(page: Page) {
  const { canvas, tables } = await openPagedTable(page);
  const text = tables.getByText("R41C0", { exact: true });
  await text.click();
  /** Scrolls independently of the retained current cell. @returns Completion. */
  async function scrollAway(): Promise<void> {
    await canvas.evaluate(
      /** Moves the viewport to the first page. @param el - Canvas. */ (el) => {
        el.scrollTop = 0;
      },
    );
    await expect(text).not.toBeInViewport();
  }
  await scrollAway();
  return { tables, text, scrollAway };
}

/** Opens properties while the current cell is out of view. @param page - Writer tab. @returns Cell and scroll helper. */
async function openDistantCellProperties(page: Page) {
  const { tables, text, scrollAway } = await distantCell(page);
  await page
    .getByRole("toolbar", { name: "Table options" })
    .getByRole("button", { name: "More Options", exact: true })
    .click();
  await expect(text).not.toBeInViewport();
  return { tables, text, scrollAway };
}

test("Writer reveals the active cell after border changes and history", /** Checks table formatting without cursor movement. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const { tables, text, scrollAway } = await openDistantCellProperties(page);
  const cell = tables.locator("[data-writer-table-box]").filter({ hasText: "R41C0" });
  await expect(cell).toHaveCSS("border-left-style", "none", { timeout: 2000 });
  await page.getByRole("tab", { name: "Borders", exact: true }).click();
  await page.getByRole("button", { name: "Outer Border and All Inner Lines", exact: true }).click();
  await page.getByRole("button", { name: "OK", exact: true }).click();
  await expect(cell).toHaveCSS("border-left-style", "solid", { timeout: 2500 });
  await expect(text).toBeInViewport({ timeout: 2500 });
  for (const name of ["Undo", "Redo"]) {
    await scrollAway();
    await page.getByRole("button", { name, exact: true }).click();
    await expect(cell).toHaveCSS("border-left-style", name === "Undo" ? "none" : "solid", {
      timeout: 2500,
    });
    await expect(text).toBeInViewport({ timeout: 2500 });
  }
});

test("Writer reveals the active cell after table alignment and history", /** Checks table formatting without cursor movement. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const { tables, text, scrollAway } = await openDistantCellProperties(page);
  const table = tables.filter({ hasText: "R41C0" });
  const original = await table.evaluate(
    /** Reads the initial print offset. @param el - Table. @returns Offset. */ (el) =>
      getComputedStyle(el).marginLeft,
  );
  await page.getByRole("radio", { name: "Right", exact: true }).check();
  await page.getByRole("spinbutton", { name: "Table width (cm)" }).fill("9");
  await page.getByRole("button", { name: "OK", exact: true }).click();
  await expect(table).not.toHaveCSS("margin-left", original, { timeout: 2500 });
  const shifted = await table.evaluate(
    /** Reads the new print offset. @param el - Table. @returns Offset. */ (el) =>
      getComputedStyle(el).marginLeft,
  );
  await expect(text).toBeInViewport({ timeout: 2500 });
  for (const name of ["Undo", "Redo"]) {
    await scrollAway();
    await page.getByRole("button", { name, exact: true }).click();
    await expect(table).toHaveCSS("margin-left", name === "Undo" ? original : shifted, {
      timeout: 2500,
    });
    await expect(text).toBeInViewport({ timeout: 2500 });
  }
});

for (const row of [true, false])
  test(
    "Writer reveals a keyboard sizing limit without adding history for the " +
      (row ? "row" : "column"),
    /** Checks a minimum row and the outer edge of the first cell after manual scrolling. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
      page,
    }) => {
      const { tables, text, scrollAway } = await distantCell(page);
      const cell = tables.locator("[data-writer-table-box]").filter({ hasText: "R41C0" });
      const focused = page.locator(":focus");
      const undo = page.getByRole("button", { name: "Undo", exact: true });
      const redo = page.getByRole("button", { name: "Redo", exact: true });
      const size =
        /** Reads the cell size without moving the viewport. @returns CSS pixels. */ async () => {
          const bounds = await cell.boundingBox();
          return row ? bounds?.height : bounds?.width;
        };
      const initial = await size();
      await expect(undo).toBeDisabled();
      const offset = await caretIndex(page);
      await focused.dispatchEvent("keydown", {
        key: row ? "ArrowUp" : "ArrowLeft",
        altKey: true,
        ctrlKey: !row,
        shiftKey: !row,
        modifierCapsLock: true,
      });
      await expect(text).toBeInViewport({ timeout: 2500 });
      expect(await size()).toBe(initial);
      await expect(undo).toBeDisabled();
      expect(await caretIndex(page)).toBe(offset);
      await scrollAway();
      await focused.dispatchEvent("keydown", {
        key: row ? "ArrowDown" : "ArrowRight",
        altKey: true,
        modifierCapsLock: true,
      });
      await expect.poll(size, { timeout: 2500 }).not.toBe(initial);
      const changed = await size();
      await expect(text).toBeInViewport({ timeout: 2500 });
      for (const button of [undo, redo]) {
        await scrollAway();
        await button.click();
        await expect.poll(size, { timeout: 2500 }).toBe(button === undo ? initial : changed);
        await expect(text).toBeInViewport({ timeout: 2500 });
        expect(await caretIndex(page)).toBe(offset);
      }
    },
  );

for (const [command, field, dimension] of [
  ["Row Height", "Height (cm)", "height"],
  ["Column Width", "Width", "width"],
] as const)
  test(`Writer reveals the current cell after ${command} and history`, /** Verifies explicit sizing after manual scroll. @param fixtures - Browser. @param fixtures.page - Writer tab. @returns Completion. */ async ({
    page,
  }) => {
    const { tables, text, scrollAway } = await distantCell(page);
    const cell = tables.locator("[data-writer-table-box]").filter({ hasText: "R41C0" });
    /** Reads a layout dimension without scrolling the cell into view. @returns CSS pixels. */
    async function extent() {
      return cell.evaluate(
        /** Reads physical size. @param el - Cell. @param side - Axis. @returns Pixel size. */ (
          el,
          side,
        ) => el.getBoundingClientRect()[side],
        dimension,
      );
    }
    const before = await extent();
    await openBrowserMenu(page, "Table");
    await hoverBrowserMenuItem(page, page.getByRole("menuitem", { name: "Size", exact: true }));
    await page.getByRole("menuitem", { name: command + "…", exact: true }).click();
    const dialog = page.getByRole("dialog", { name: command, exact: true });
    const metric = dialog.getByRole("spinbutton", { name: field, exact: true });
    await metric.fill("2 cm");
    await metric.blur();
    await expect(text).not.toBeInViewport();
    await dialog.getByRole("button", { name: "OK", exact: true }).click();
    await expect.poll(extent, { timeout: 3000 }).not.toBe(before);
    const after = await extent();
    await expect(text).toBeInViewport({ timeout: 2500 });
    for (const name of ["Undo", "Redo"]) {
      await scrollAway();
      await page.getByRole("button", { name, exact: true }).click();
      await expect.poll(extent, { timeout: 3000 }).toBe(name === "Undo" ? before : after);
      await expect(text).toBeInViewport({ timeout: 2500 });
    }
  });

for (const [command, point, key, destination] of [
  ["Select Cell", "R41C1", "ArrowDown", "R42C1"],
  ["Select Row", "R41C0", "ArrowDown", "R42C0"],
  ["Select Column", "R0C1", "ArrowDown", "R1C1"],
  ["Select Table", "R47C1", "ArrowUp", "R46C1"],
] as const)
  test(`Writer reveals the selection endpoint after ${command}`, /** Verifies menu selection and subsequent travel across physical table frames. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    const { canvas, tables } = await openPagedTable(page);
    const source = tables.getByText("R41C1", { exact: true });
    await source.click();
    const endpoint = tables.getByText(point, { exact: true }).first();
    if (command !== "Select Column")
      await canvas.evaluate(
        /** Leaves the point on a later page. @param el - Canvas. */ (el) => {
          el.scrollTop = 0;
        },
      );
    await expect(endpoint).not.toBeInViewport();
    await openBrowserMenu(page, "Table");
    await hoverBrowserMenuItem(page, page.getByRole("menuitem", { name: "Select", exact: true }));
    await page.getByRole("menuitem", { name: command, exact: true }).click();
    const selected = tables.locator('[data-writer-editor-selected="true"]');
    await expect(selected.getByText(point, { exact: true }).first()).toBeAttached({
      timeout: 2500,
    });
    await expect(endpoint).toBeInViewport({ ratio: 0.95, timeout: 2500 });
    await travel(page, key, destination);
    await expect(selected).toHaveCount(0);
    await expect(tables.getByText(destination, { exact: true })).toBeInViewport();
  });

test("Writer Select All keeps manual scrolling when expanding to the table", /** Checks the view lock in SwWrtShell::SelAll. @param fixtures - Browser fixtures. @param fixtures.page - Writer tab. @returns Completion. */ async ({
  page,
}) => {
  const { tables, text } = await distantCell(page);
  const first = tables.first().getByText("R1C0", { exact: true });
  await expect(first).toBeInViewport();
  await page.keyboard.press("Control+a");
  await expect
    .poll(
      /** Reads the cell text selected on the first press. @returns Selected text. */ () =>
        page.evaluate(
          /** Returns the native browser selection. @returns Selection text. */ () =>
            getSelection()?.toString(),
        ),
    )
    .toBe("R41C0");
  await page.keyboard.press("Control+a");
  const selected = tables.locator('[data-writer-editor-selected="true"]');
  await expect(selected.getByText("R47C1", { exact: true })).toBeAttached();
  await expect(selected.getByText("R1C0", { exact: true })).toBeInViewport();
  await expect(text).not.toBeInViewport();
});

test("vertical travel skips a narrow intervening table outside the merged cell column", /** Verifies the retained position across table boundaries. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  for (const name of ["Before", "Narrow", "After"]) {
    const narrow = name === "Narrow";
    const table = doc.nodes.MakeTableNode(name, { width: narrow ? 1800 : 7200, align: "left" });
    const columns = narrow ? 1 : 3;
    for (let i = 0; i < columns; i++) table.AddColumnWidth(narrow ? 1800 : 2400);
    table.SetRowsToRepeat(0);
    for (const span of narrow ? [1] : [2, -1]) {
      const boxes = doc.nodes.AppendTableRow(table, columns).GetTabBoxes();
      for (const [i, box] of boxes.entries()) {
        if (i === 1) box.setRowSpan(span);
        if (i !== 1 || span > 0) box.GetParagraphs()[0]?.SetText(name + i);
      }
    }
  }
  await openTables(page, doc);
  const middle = await page
    .locator("[data-writer-table-box]")
    .filter({ hasText: "Before1" })
    .boundingBox();
  const intervening = await page.getByRole("table", { name: "Narrow" }).boundingBox();
  if (!middle || !intervening) throw Error("Missing table geometry");
  expect(intervening.width).toBeLessThan(middle.width);
  // From the final box the narrow table is the first candidate, so clamp there.
  await page.getByText("Before2", { exact: true }).last().click();
  await travel(page, "ArrowDown", "Narrow0");
  await page.getByText("Before1", { exact: true }).click();
  await travel(page, "ArrowDown", "After1");
  await expect(page.getByText("After1", { exact: true })).toBeInViewport();
  await travel(page, "ArrowUp", "Before1");
  await expect(page.getByText("Before1", { exact: true })).toBeInViewport();
  await page.keyboard.press("End");
  await page.keyboard.type("!");
  await expect(page.getByText("Before1!", { exact: true })).toBeVisible();
});

test("Writer paints selection over authored fills and preserves them for print and Escape", /** Verifies real screen pixels and print CSS. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("Filled", { width: 6000 });
  table.SetRowsToRepeat(0);
  table.AddColumnWidth(6000);
  for (const [index, rgb] of [0xeab073, 0x6cc3be].entries()) {
    const [box] = doc.nodes
      .AppendTableRow(table, 1, {}, [
        nativeBoxFormat({ border: index ? "1pt solid #112233" : "none", padding: 80 }),
      ])
      .GetTabBoxes();
    if (!box) throw Error("Missing cell");
    const brush = new SvxBrushItem(new Color(rgb), RES_BACKGROUND);
    try {
      box.GetFrameFormat().SetFormatAttr(brush);
    } finally {
      brush.Dispose();
    }
    box.GetParagraphs()[0]?.SetText("Filled" + index);
  }
  await openTables(page, doc);
  const cells = page.getByRole("table", { name: "Filled" }).locator("[data-writer-table-box]");
  await page.getByText("Filled0", { exact: true }).click();
  const fills = ["rgb(234, 176, 115)", "rgb(108, 195, 190)"];
  /** Samples a clean strip of cell background away from the text and edges. @param index - Row. @returns Rendered pixels. */
  async function strip(index: number) {
    const rect = await cells.nth(index).boundingBox();
    if (!rect) throw Error("Missing cell geometry");
    return page.screenshot({
      clip: {
        x: Math.floor(rect.x + rect.width - 30),
        y: Math.floor(rect.y + rect.height / 2),
        width: 10,
        height: 2,
      },
    });
  }
  for (const [index, fill] of fills.entries())
    await expect(cells.nth(index)).toHaveCSS("background-color", fill);
  const before = [await strip(0), await strip(1)];
  await page.keyboard.press("Shift+ArrowDown");
  await expect(page.locator("[data-writer-editor-selected]")).toHaveCount(2);
  for (const [index, pixels] of before.entries())
    expect.soft((await strip(index)).equals(pixels)).toBe(false);
  await page.emulateMedia({ media: "print" });
  for (const [index, fill] of fills.entries())
    await expect.soft(cells.nth(index)).toHaveCSS("background-color", fill, { timeout: 1000 });
  await expect(
    cells.first().evaluate(
      /** Checks that the selection layer does not print. @param cell - Selected table cell. @returns Generated content. */
      (cell) => getComputedStyle(cell, "::after").content,
    ),
  ).resolves.toBe("none");
  await page.emulateMedia({ media: "screen", forcedColors: "active" });
  const inverted = await strip(0);

  await page.keyboard.press("Escape");
  await expect(page.locator("[data-writer-editor-selected]")).toHaveCount(0);
  expect((await strip(0)).equals(inverted)).toBe(false);
  await page.emulateMedia({ media: "screen", forcedColors: "none" });
  for (const [index, pixels] of before.entries())
    expect((await strip(index)).equals(pixels)).toBe(true);
});

test("Writer removes shared edges of selected cells beside a vertical merge", /** Checks the rendered perimeter and selection lifetime. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await selectCoveredTable(page);
  const table = page.getByRole("table", { name: "Outer", exact: true });
  const cells = table.locator("[data-writer-editor-selected]");
  await expect(cells).toHaveCount(3);
  expect(
    await cells.evaluateAll(
      /** Checks that individual cells retain no separate highlight outlines. @param boxes - Selected cells. @returns Active outlines. */
      (boxes) =>
        boxes.filter((box) => getComputedStyle(box, "::after").outlineStyle !== "none").length,
    ),
  ).toBe(0);
  const path = page.locator("[data-writer-selection-outline] path");
  await expect(path).toHaveCount(1);
  const bounds = await table.boundingBox();
  if (!bounds) throw Error("Missing selected table");
  const length = await path.evaluate(
    /** Measures every drawn segment, including any stray internal edges. @param element - Selection path. @returns Total stroke length. */
    (element) => (element as SVGPathElement).getTotalLength(),
  );
  expect(length).toBeCloseTo(2 * (bounds.width + bounds.height), 0);
  await expect(path).toHaveCSS("pointer-events", "none");
  await page.emulateMedia({ media: "print" });
  await expect(path).toBeHidden();
  await page.emulateMedia({ media: "screen" });
  await page.keyboard.press("Escape");
  await expect(path).toHaveCount(0);
});

test("Writer keeps the selection hairline on a merged table across device scales and scrolling", /** Checks an active perimeter without reselecting cells. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1100, height: 520 });
  await selectCoveredTable(page);
  const table = page.getByRole("table", { name: "Outer", exact: true });
  const path = page.locator("[data-writer-selection-outline] path");
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  const session = await page.context().newCDPSession(page);
  try {
    for (const deviceScaleFactor of [1, 2, 1.25, 1]) {
      await session.send("Emulation.setDeviceMetricsOverride", {
        width: 1100,
        height: 520,
        mobile: false,
        deviceScaleFactor,
      });
      expect(
        await page.evaluate(
          /** Reads the simulated screen density. @returns Device scale. */
          () => window.devicePixelRatio,
        ),
      ).toBe(deviceScaleFactor);
      await expect
        .poll(
          /** Measures the stroke in device pixels after each screen change. @returns Rendered thickness. */
          () =>
            path.evaluate(
              /** Converts the SVG stroke to screen pixels. @param element - Painted perimeter. @returns Device width. */
              (element) =>
                parseFloat(getComputedStyle(element).strokeWidth) *
                Math.abs((element as SVGPathElement).getScreenCTM()?.a ?? 0) *
                window.devicePixelRatio,
            ),
          { timeout: 2000 },
        )
        .toBeCloseTo(1, 3);
      const scrolled = await canvas.evaluate(
        /** Moves the page while retaining the active table cursor. @param port - Document viewport. @returns Distance scrolled. */
        (port) => {
          const start = port.scrollTop;
          port.scrollTop = start > 25 ? start - 20 : start + 20;
          return Math.abs(port.scrollTop - start);
        },
      );
      expect(scrolled).toBeGreaterThan(0);
      const rect = await table.boundingBox();
      const outline = await path.evaluate(
        /** Reads the centerline without the SVG stroke hit area. @param element - Outline. @returns Projected bounds. */
        (element) => element.getBoundingClientRect().toJSON() as DOMRect,
      );
      if (!rect) throw Error("Missing selected table");
      for (const key of ["x", "y", "width", "height"] as const)
        expect(outline[key]).toBeCloseTo(rect[key], 1);
    }
  } finally {
    await session.send("Emulation.clearDeviceMetricsOverride");
    await session.detach();
  }
});

for (const forward of [true, false]) {
  test(`Writer leaves a merged master for ${forward ? "nested content" : "body text"} across a table boundary`, /** Checks that covered row replay stays inside its own table. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    const doc = new SwDoc();
    const body = doc.paragraphs[0];
    body?.SetText("Preceding");
    const table = doc.nodes.MakeTableNode("SpanBoundary", { width: 6000 }, body);
    table.AddColumnWidth(3000);
    table.AddColumnWidth(3000);
    for (const [row, span] of [2, -1].entries()) {
      const [first, second] = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
      if (!first || !second) throw new Error("Missing table cells");
      first.setRowSpan(span);
      second.GetParagraphs()[0]?.SetText("Right" + row);
      if (row) continue;
      first.GetParagraphs()[0]?.SetText("Master");
      if (forward) {
        const nested = doc.nodes.MakeTableNodeBefore(
          first.GetStartNode().EndOfSectionNode(),
          "Nested",
          { width: 2200 },
        );
        nested.AddColumnWidth(2200);
        doc.nodes.AppendTableRow(nested, 1).GetTabBoxes()[0]?.GetParagraphs()[0]?.SetText("Inside");
        doc.nodes.AppendTableCellParagraph(first).SetText("After");
      }
    }
    await openTables(page, doc);
    await page.getByText(forward ? "Right0" : "Right1", { exact: true }).click();
    const edge = forward ? "End" : "Home";
    const arrow = forward ? "ArrowRight" : "ArrowLeft";
    await page.keyboard.press(edge);
    await travel(page, arrow, "Master");
    await page.keyboard.press(edge);
    await travel(page, arrow, forward ? "Inside" : "Preceding");
    await page.keyboard.type("!");
    await expect(page.getByText(forward ? "!Inside" : "Preceding!", { exact: true })).toBeVisible({
      timeout: 2000,
    });
  });
}

test("Writer chooses the column at a merged midpoint on uneven rows", /** Checks upward and downward travel at a column boundary. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("Midpoint", { width: 7200 });
  table.SetRowsToRepeat(0);
  for (const n of [2400, 2400, 2400]) table.AddColumnWidth(n);
  for (const row of ["Above", "Middle", "Below"]) {
    const cells = doc.nodes.AppendTableRow(table, 3).GetTabBoxes();
    for (const [index, cell] of cells.entries()) cell.GetParagraphs()[0]?.SetText(row + index);
  }
  await openTables(page, doc);
  const first = page.getByText("Middle0", { exact: true });
  await first.click();
  await page.keyboard.press("End");
  await travel(page, "Shift+ArrowRight", "Middle1");
  await page.getByRole("menuitem", { name: "Table", exact: true }).click();
  await page.getByRole("menuitem", { name: "Merge Cells", exact: true }).click();
  await expect(
    page.getByRole("table", { name: "Midpoint" }).locator("td[colspan='2']"),
  ).toHaveCount(1);
  await first.click();
  await page.keyboard.press("Home");
  await travel(page, "ArrowUp", "Above1");
  await page.getByText("Middle1", { exact: true }).click();
  await travel(page, "ArrowDown", "Below1");
});

for (const [direction, left, right] of [
  [SvxFrameDirection.Vertical_RL_TB, 2, 0],
  [SvxFrameDirection.Vertical_LR_TB, 0, 2],
] as const)
  test(`Writer body arrows enter vertical rows by screen position direction=${direction}`, /** Checks the source axis when the table changes the writing mode. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    const doc = new SwDoc();
    const before = doc.paragraphs[0];
    if (!before) throw Error("Missing body");
    before.SetText("Before");
    const table = doc.nodes.MakeTableNode("VerticalRows", { width: 3600 }, before);
    table.SetRowsToRepeat(0);
    const item = new SvxFrameDirectionItem(direction, RES_FRAMEDIR);
    table.GetFrameFormat().SetFormatAttr(item);
    item.Dispose();
    for (const width of [900, 1200, 1500]) table.AddColumnWidth(width);
    for (let row = 0; row < 3; row++)
      for (const [col, cell] of doc.nodes.AppendTableRow(table, 3).GetTabBoxes().entries())
        cell.GetParagraphs()[0]?.SetText(`R${row}C${col}`);
    const after = "M".repeat(27);
    doc.nodes.MakeTextNode(after);
    await openTables(page, doc);
    await page.getByText("Before", { exact: true }).click();
    await page.keyboard.press("Home");
    await travel(page, "ArrowDown", `R${left}C0`);
    await page.getByText(after, { exact: true }).click();
    await page.keyboard.press("End");
    await travel(page, "ArrowUp", `R${right}C2`);
  });

for (const direction of [
  SvxFrameDirection.Vertical_LR_TB,
  SvxFrameDirection.Vertical_RL_TB,
] as const)
  test(`Writer leaves a bottom-up table cell using the bottom edge direction=${direction}`, /** Checks travel into a taller adjacent table with either row direction. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    const doc = new SwDoc();
    for (const [name, mode, count] of [
      ["Short", SvxFrameDirection.Vertical_LR_TB, 1],
      ["Tall", direction, 3],
    ] as const) {
      const table = doc.nodes.MakeTableNode(name, { width: 3600 });
      const item = new SvxFrameDirectionItem(mode, RES_FRAMEDIR);
      table.GetFrameFormat().SetFormatAttr(item);
      item.Dispose();
      table.SetRowsToRepeat(0);
      for (let i = 0; i < count; i++) table.AddColumnWidth(3600 / count);
      for (const [index, box] of doc.nodes.AppendTableRow(table, count).GetTabBoxes().entries()) {
        if (name === "Short") {
          const rotated = new SvxFrameDirectionItem(SvxFrameDirection.Vertical_LR_BT, RES_FRAMEDIR);
          box.GetFrameFormat().SetFormatAttr(rotated);
          rotated.Dispose();
        }
        box.GetParagraphs()[0]?.SetText(name === "Short" ? "AB" : "Destination" + index);
      }
    }
    await openTables(page, doc);
    const source = page.getByText("AB", { exact: true });
    await expect(source).toHaveCSS("writing-mode", "sideways-lr", { timeout: 2200 });
    await source.click();
    await page.keyboard.press("Home");
    await travel(page, "ArrowRight", "Destination2");
  });

test("Writer keeps the physical hit when scanning past an adjacent vertical table", /** Checks the second table encountered during a single line move. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  doc.paragraphs[0]?.SetText("Before vertical tables");
  for (const name of ["First", "Next"]) {
    const table = doc.nodes.MakeTableNode(name, { width: 3600 });
    const item = new SvxFrameDirectionItem(SvxFrameDirection.Vertical_RL_TB, RES_FRAMEDIR);
    table.GetFrameFormat().SetFormatAttr(item);
    item.Dispose();
    table.SetRowsToRepeat(0);
    table.AddColumnWidth(1800);
    table.AddColumnWidth(1800);
    for (const [index, box] of doc.nodes.AppendTableRow(table, 2).GetTabBoxes().entries())
      box.GetParagraphs()[0]?.SetText(name + index);
  }
  doc.nodes.MakeTextNode("After vertical tables");
  await openTables(page, doc);
  // The next box is still in this table. After testing it, lcl_UpDown
  // adjusts only for the physical left offset of any further table.
  await page.getByText("First0", { exact: true }).click();
  await travel(page, "ArrowLeft", "After vertical tables");
  await page.getByText("Next1", { exact: true }).click();
  await travel(page, "ArrowRight", "Before vertical tables");
});

test("Writer Navigator Shift activation cannot select across a leading table", /** Checks a table with no preceding paragraph. @param fixtures - Test drivers. @param fixtures.page - Browser tab. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const body = doc.paragraphs[0];
  if (!body) throw new Error("Missing body anchor");
  body.SetText("After");
  const table = doc.nodes.MakeTableNodeBefore(body, "Leading", { width: 4000 });
  table.AddColumnWidth(4000);
  const cell = doc.nodes.AppendTableRow(table, 1).GetTabBoxes()[0]?.GetParagraphs()[0];
  if (!cell) throw new Error("Missing leading table cell");
  cell.SetText("Cell");
  await openTables(page, doc);
  await page.getByText("After", { exact: true }).click();
  await page.keyboard.press("End");
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  const row = navigator.getByRole("treeitem", { name: "Leading", exact: true });
  await row.press("Shift+Enter");
  await expect(page.locator("[data-writer-editing-host]")).toBeFocused();
  await expectEndpoint(page, "Cell");
  expect(
    await page.evaluate(
      /** Reads the browser selection. @returns Whether the range is collapsed. */ () =>
        getSelection()?.isCollapsed,
    ),
  ).toBe(true);
  await expect(page.locator('[data-writer-editor-selected="true"]')).toHaveCount(0);
  await page.keyboard.insertText("X");
  await expect(page.getByText("XCell", { exact: true })).toBeVisible();
  await expect(page.getByText("After", { exact: true })).toBeVisible();
});

for (const extend of [false, true])
  test(`Writer word travel crosses leading spaces to the preceding cell Shift=${extend}`, /** Checks insertion and box selection after skipping an all-space paragraph. @param fixtures - Browser inputs. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    const doc = new SwDoc();
    const table = doc.nodes.MakeTableNode("Leading", { width: 6000 });
    table.AddColumnWidth(3000);
    table.AddColumnWidth(3000);
    const [left, right] = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
    if (!left || !right) throw Error("Missing table boxes");
    left.GetParagraphs()[0]?.SetText("One two");
    right.GetParagraphs()[0]?.SetText("\u00a0");
    doc.nodes.AppendTableCellParagraph(right).SetText("\u00a0Next");
    await openTables(page, doc);
    await page.getByText("Next", { exact: true }).click();
    await page.keyboard.press("End");
    await travel(page, "Control+ArrowLeft", "\u00a0Next");
    expect(await caretIndex(page)).toBe(1);
    await travel(page, extend ? "Control+Shift+ArrowLeft" : "Control+ArrowLeft", "One two");
    if (extend) {
      await expect(page.locator('[data-writer-editor-selected="true"]')).toHaveCount(2);
    } else {
      expect(await caretIndex(page)).toBe(4);
      await page.keyboard.type("X");
      await expect(page.getByText("One Xtwo", { exact: true })).toBeVisible();
    }
  });

test("Writer Tab appends after a final covered cell and keeps the traversal row on undo", /** Exercises both directions through the last vertical merge. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("LastSpan", { width: 4500 });
  table.AddColumnWidth(2250);
  table.AddColumnWidth(2250);
  for (const [row, span] of [2, -1].entries()) {
    const boxes = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
    boxes[0]?.GetParagraphs()[0]?.SetText("Left" + row);
    boxes[1]?.setRowSpan(span);
    if (span > 0) boxes[1]?.GetParagraphs()[0]?.SetText("Master");
  }
  await openTables(page, doc);
  await page.getByText("Left1", { exact: true }).click();
  await travel(page, "Tab", "Master");
  await travel(page, "Tab", "");
  const fresh = page.getByLabel("Row 3 column 1 paragraph 1", { exact: true });
  await expect(fresh).toBeVisible({ timeout: 2000 });
  await travel(page, "Shift+Tab", "Master");
  await travel(page, "Tab", "");
  await page.keyboard.press("Control+z");
  await expect(fresh).toHaveCount(0);
  await expectEndpoint(page, "Master");
  await travel(page, "Tab", "");
  await expect(fresh).toBeVisible({ timeout: 2000 });
  await page.keyboard.type("Appended");
  await expect(fresh).toHaveText("Appended");
});

/** Opens a vertical merge through its second row. @param page - Writer. @returns Completion. */
async function enterMergedRow(page: Page) {
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("EditSpan", { width: 4500 });
  table.AddColumnWidth(2250);
  table.AddColumnWidth(2250);
  for (const [row, span] of [2, -1].entries()) {
    const boxes = doc.nodes.AppendTableRow(table, 2).GetTabBoxes();
    boxes[1]?.GetParagraphs()[0]?.SetText("Right" + row);
    boxes[0]?.setRowSpan(span);
    if (span > 0) boxes[0]?.GetParagraphs()[0]?.SetText("Master");
  }
  await openTables(page, doc);
  await page.getByText("Right0", { exact: true }).click();
  await travel(page, "Tab", "Master");
}

test("Writer keeps the traversal row through merged cell text history", /** Checks Tab after edits and replay. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await enterMergedRow(page);
  await page.keyboard.type("XY");
  await expectEndpoint(page, "XYMaster");
  await travel(page, "Control+z", "Master");
  await travel(page, "Control+y", "XYMaster");
  await travel(page, "Tab", "Right1");
  await travel(page, "Shift+Tab", "XYMaster");
  await travel(page, "Delete", "YMaster");
  await travel(page, "Control+z", "XYMaster");
  await travel(page, "Control+y", "YMaster");
  await travel(page, "Tab", "Right1");
});

test("Writer keeps the row through merged paragraph splits and joins", /** Exercises paragraph history and cell travel. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await enterMergedRow(page);
  await page.keyboard.press("ArrowRight");
  await travel(page, "Enter", "aster");
  await travel(page, "Control+z", "Master");
  await travel(page, "Control+y", "aster");
  await travel(page, "Backspace", "Master");
  await travel(page, "Control+z", "aster");
  await travel(page, "Control+y", "Master");
  await travel(page, "Tab", "Right1");
});

test("Writer retains the merged paragraph row after deleting a selected break", /** Removes the selected paragraph boundary. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await enterMergedRow(page);
  await page.keyboard.press("ArrowRight");
  await travel(page, "Enter", "aster");
  await page.keyboard.press("Shift+ArrowLeft");
  await travel(page, "Delete", "Master");
  await travel(page, "Control+z", "aster");
  await travel(page, "Control+y", "Master");
  await travel(page, "Tab", "Right1");
});

test("Writer Go to Page uses physical boundaries and releases responses over a table", /** Checks dialog keys and the actual destination. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const { tables } = await openPagedTable(page);
  await tables.first().getByText("R1C1", { exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Go to Page", exact: true });
  const input = dialog.getByRole("spinbutton");
  await page.keyboard.press("Control+g");
  await expect(input).toHaveValue("1");
  const last = Number(await input.getAttribute("max"));
  expect(last).toBeGreaterThan(2);
  await page.setViewportSize({ width: 360, height: 240 });
  await expect(dialog.locator("form")).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(input).toBeInViewport({ ratio: 1 });
  await input.press("PageUp");
  await expect(input).toHaveValue(String(last));
  await input.press("PageDown");
  await expect(input).toHaveValue("1");
  await input.press("ArrowUp");
  await expect(input).toHaveValue("2");
  await page.keyboard.down("Enter");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await page.keyboard.up("Enter");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Tab");
  const cancel = dialog.getByRole("button", { name: "Cancel" });
  await expect(cancel).toBeFocused();
  await expect(cancel).toHaveClass(/office-dialog-primary/);
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("button", { name: "OK" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(input).toBeFocused();
  await page.keyboard.press("Alt+c");
  await expect(dialog).toBeHidden();
  await page.setViewportSize({ width: 1100, height: 660 });
  await page.keyboard.press("Control+g");
  await expect(input).toHaveValue("1");
  await input.press("PageUp");
  await input.press("Alt+o");
  await expect(dialog).toBeHidden();
  await expect(page.locator(`[data-writer-page="${last}"]`)).toBeInViewport();
  await page.keyboard.press("Control+g");
  await expect(input).toHaveValue(String(last));
  await page.keyboard.down("Escape");
  await expect(dialog).toBeVisible();
  await page.keyboard.up("Escape");
  await expect(dialog).toBeHidden();
});

for (const mode of ["row", "cells", "missed release", "separator"]) {
  test(`Writer ends interrupted table tracking for ${mode}`, /** Checks capture loss without a matching browser mouseup. @param fixtures - Browser fixtures. @param fixtures.page - Paged document. @returns Completion. */ async ({
    page,
  }) => {
    const { canvas, tables } = await openPagedTable(page);
    const first = tables.first().locator("tr").nth(2).locator("td,th").first();
    await first.scrollIntoViewIfNeeded();
    const rect = await first.boundingBox();
    const port = await canvas.boundingBox();
    if (!rect || !port) throw Error("Missing Writer table geometry");
    const x = rect.x + (mode === "separator" ? rect.width : mode === "cells" ? 14 : -7);
    const y = rect.y + rect.height / 2;
    await page.mouse.move(x, y);
    await canvas.evaluate((element) => {
      element.addEventListener(
        "pointerdown",
        (event) => {
          if (event instanceof PointerEvent) element.dataset.dragPointer = String(event.pointerId);
        },
        { once: true, capture: true },
      );
    });
    await page.mouse.down();
    const guide = page.locator("[data-writer-table-column-guide]");
    const selected = canvas.locator('[data-writer-editor-selected="true"]');
    const scroll = () => canvas.evaluate((el) => el.scrollTop);
    const pointerId = Number(await canvas.getAttribute("data-drag-pointer"));
    const interrupt = (id: number) =>
      canvas.evaluate(
        (element, id) =>
          element.dispatchEvent(
            new PointerEvent("pointercancel", {
              pointerId: id,
              pointerType: "mouse",
              isPrimary: true,
              bubbles: true,
            }),
          ),
        id,
      );
    try {
      expect(pointerId).toBeGreaterThan(0);
      if (mode === "separator") {
        await page.mouse.move(x + 40, y);
        await expect(guide).toBeVisible({ timeout: 1800 });
      } else {
        await page.mouse.move(rect.x + 20, y + rect.height * 2);
        await expect(selected.first()).toHaveText("R2C0", { timeout: 1800 });
        const old = await scroll();
        await page.mouse.move(rect.x + 20, port.y + port.height + 15);
        await expect.poll(scroll, { timeout: 3200 }).toBeGreaterThan(old);
      }
      if (mode === "missed release")
        await page.evaluate(
          ({ x, y }) =>
            document.dispatchEvent(
              new MouseEvent("mousemove", { buttons: 0, clientX: x, clientY: y }),
            ),
          { x, y: port.y + port.height + 15 },
        );
      else {
        if (mode === "separator") {
          await interrupt(pointerId + 1);
          await expect(guide).toBeVisible();
        }
        await interrupt(pointerId);
      }
      if (mode === "separator") {
        await expect(guide).toHaveCount(0, { timeout: 1200 });
      } else {
        const frozen = await scroll();
        const count = await selected.count();
        await page.waitForTimeout(950);
        expect(await scroll()).toBe(frozen);
        expect(await selected.count()).toBe(count);
      }
    } finally {
      await page.mouse.up();
    }
    if (mode === "separator") expect((await first.boundingBox())?.width).toBe(rect.width);
    expect(await page.pageErrors()).toEqual([]);
  });
}

test("Writer holds the outer cell boundary at the start of the document", /** Checks repeated travel and typing without a preceding body paragraph. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const body = doc.paragraphs[0];
  if (!body) throw Error("Missing body");
  body.SetText("Body");
  const table = doc.nodes.MakeTableNodeBefore(body, "Boundary", { width: 4000 });
  table.AddColumnWidth(4000);
  doc.nodes.AppendTableRow(table, 1).GetTabBoxes()[0]?.GetParagraphs()[0]?.SetText("Cell");
  await openTables(page, doc);
  await page.getByText("Cell", { exact: true }).click();
  await page.keyboard.press("Home");
  for (const input of ["ArrowLeft", "Shift+ArrowLeft", "ArrowLeft"]) {
    await travel(page, input, "Cell");
    expect(await caretIndex(page)).toBe(0);
    expect(
      await page.evaluate(
        /** Reads native selection state. @returns Whether the caret is collapsed. */ () =>
          getSelection()?.isCollapsed,
      ),
    ).toBe(true);
  }
  await page.keyboard.type("X");
  await expect(page.getByText("XCell", { exact: true })).toBeVisible({ timeout: 2000 });
  await page.keyboard.press("End");
  await travel(page, "ArrowRight", "Body");
  expect(await caretIndex(page)).toBe(0);
  await travel(page, "ArrowLeft", "XCell");
  expect(await caretIndex(page)).toBe(5);
});

test("Writer moves from the final cell into a trailing empty paragraph", /** Preserves a real adjacent text position in both directions. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const doc = new SwDoc();
  const table = doc.nodes.MakeTableNode("Trailing", { width: 4000 });
  table.AddColumnWidth(4000);
  doc.nodes.AppendTableRow(table, 1).GetTabBoxes()[0]?.GetParagraphs()[0]?.SetText("Cell");
  doc.nodes.MakeTextNode("");
  await openTables(page, doc);
  await page.getByText("Cell", { exact: true }).click();
  await page.keyboard.press("End");
  await travel(page, "ArrowRight", "");
  await travel(page, "ArrowLeft", "Cell");
  expect(await caretIndex(page)).toBe(4);
  await travel(page, "ArrowRight", "");
  await page.keyboard.type("X");
  await expect(page.getByText("X", { exact: true })).toBeVisible({ timeout: 2000 });
});

for (const key of ["Escape", "Enter"]) {
  test(`Writer follow heading formula returns to its physical page with ${key}`, /** Checks saved target after manual scrolling. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    const { heading } = await focusFollowHeadline(page, false);
    const cell = heading.locator("[data-writer-table-box]").first();
    await page.keyboard.press("F2");
    const entry = page.getByRole("textbox", { name: "Formula Text" });
    await expect(entry).toBeFocused({ timeout: 2200 });
    const preview = cell.locator("[data-writer-formula-preview]");
    await expect(preview).toBeInViewport({ timeout: 2200 });
    await page.getByRole("region", { name: "Writer document canvas" }).evaluate(
      /** Looks back at the original table. @param canvas - Scroll port. @returns Nothing. */ (
        canvas,
      ) => {
        canvas.scrollTop = 0;
      },
    );
    await expect(preview).not.toBeInViewport();
    if (key === "Escape") {
      await page.getByText("R1C1", { exact: true }).click();
      await expect(entry).toHaveValue("=<B2>", { timeout: 2000 });
      await expect(preview).not.toBeInViewport();
    }
    await entry.fill("=2+4");
    await expect(preview).toHaveText("=2+4", { timeout: 2000 });
    await expect(preview).toBeInViewport({ timeout: 2000 });
    if (key === "Escape") {
      await page.getByText("R2C1", { exact: true }).click();
      await expect(entry).toHaveValue("=2+4<B3>", { timeout: 2000 });
      await expect(preview).not.toBeInViewport();
    }
    await entry.press(key);
    await expect(cell).toHaveText(key === "Enter" ? "6" : "R0C0", { timeout: 2500 });
    await expect(cell).toBeInViewport({ timeout: 2200 });
    await expect
      .poll(() => cell.evaluate((el) => el.contains(getSelection()?.focusNode ?? null)), {
        timeout: 2000,
      })
      .toBe(true);
  });
}
