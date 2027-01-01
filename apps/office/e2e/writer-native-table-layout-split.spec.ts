/** @fileoverview Verifies production native whole-table page movement and exact ODT split policy. */
import { nativeBoxFormat } from "../src/test/table-box-test-helpers";
import { SvxBoxItem } from "../src/editeng/source/items/frmitems";
import { SfxItemSet } from "../src/svl/inc/itemset";
import { RndStdIds } from "../src/svx/inc/swframetypes";
import { SwFormatFlySplit } from "../src/sw/inc/formatflysplit";
import { RES_BOX } from "../src/sw/inc/hintids";
import { aFrameFormatSetRange } from "../src/sw/source/core/bastyp/init";
import { SwPosition } from "../src/sw/source/core/crsr/pam";
import { MakeFlySection } from "../src/sw/source/core/doc/doclay";
import { SwFormatFrameSize, SwFrameSize } from "../src/sw/inc/fmtfsize";
import { expect, test, type Page } from "@playwright/test";
import { SwDoc } from "../src/sw/source/core/doc/doc";
import { writeOdtDocument } from "../src/sw/source/filter/xml/wrtxml";
for (const width of [1280, 390])
  for (const split of [true, false]) {
    test(`native table split policy uses physical page owners width=${width} split=${split}`, /** Checks ODT page flow and actual editable cell history. @param fixtures - Browser fixtures. @param fixtures.page - Actual browser. @returns Completion. */ async ({
      page,
    }) => {
      const doc = new SwDoc(),
        body = doc.paragraphs[0];
      if (body === undefined) throw new Error("Missing real body");
      body.SetText("Before");
      doc.GetPageDesc().SetValue({
        ...doc.GetPageDesc().GetValue(),
        height: 1600,
        topMargin: 100,
        bottomMargin: 100,
        width: 8000,
        leftMargin: 100,
        rightMargin: 100,
      });
      const table = doc.nodes.MakeTableNode("Split", { width: 6000, layoutSplit: split }, body);
      table.SetRowsToRepeat(0);
      table.AddColumnWidth(6000);
      for (let r = 0; r < 3; r++) {
        const node = doc.nodes
          .AppendTableRow(
            table,
            1,
            { frameSize: new SwFormatFrameSize(SwFrameSize.Minimum, 0, 400) },
            [nativeBoxFormat({ padding: 0, border: "none" })],
          )
          .GetTabBoxes()[0]
          ?.GetParagraphs()[0];
        if (node === undefined) throw new Error("Missing original row");
        node.SetText("Cell" + r);
      }
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/writer");
      await page.getByRole("button", { name: "Open", exact: true }).click();
      await page.getByRole("tab", { name: "On computer" }).click();
      await page.getByLabel("Browse").setInputFiles({
        buffer: Buffer.from(await writeOdtDocument(doc, { title: "Split" })),
        mimeType: "application/vnd.oasis.opendocument.text",
        name: "table-split.odt",
      });
      const tables = page.getByRole("table", { name: "Split", exact: true });
      await expect(tables).toHaveCount(split ? 2 : 1);
      const indexes = await tables.evaluateAll(
        /** Reads existing physical page ownership. @param elements - Actual table frames. @returns Page indexes. */ (
          elements,
        ) =>
          elements.map(
            /** Reads one original frame. @param element - Table frame. @returns Physical page. */ (
              element,
            ) => Number(element.closest("[data-writer-page]")?.getAttribute("data-writer-page")),
          ),
      );
      expect(indexes).toEqual(split ? [1, 2] : [2]);
      const rowRanges = await tables.evaluateAll(
        /** Reads original row ownership without model access. @param elements - Actual frames. @returns Original row indexes. */ (
          elements,
        ) =>
          elements.map(
            /** Reads one frame's original rows. @param element - Table frame. @returns Row indexes. */ (
              element,
            ) =>
              [...element.querySelectorAll("tr[data-writer-table-row]")].map(
                /** Reads the original row identity. @param row - Rendered row. @returns Original index. */ (
                  row,
                ) => Number(row.getAttribute("data-writer-table-row")),
              ),
          ),
      );
      expect(rowRanges).toEqual(split ? [[0, 1], [2]] : [[0, 1, 2]]);
      await expect(page.locator('[data-writer-repeated-headline="true"]')).toHaveCount(0);
      const editor = page.getByRole("textbox", { name: "Row 1 column 1 paragraph 1", exact: true });
      await editor.click();
      await editor.evaluate(
        /** Places the browser caret in an actual original cell. @param element - Editable cell. @returns Nothing. */ (
          element,
        ) => {
          const range = document.createRange();
          range.selectNodeContents(element);
          range.collapse(false);
          const selection = window.getSelection();
          selection?.removeAllRanges();
          selection?.addRange(range);
          document.dispatchEvent(new Event("selectionchange"));
        },
      );
      await page.keyboard.type("X");
      await expect(editor).toHaveText("Cell0X");
      for (let cycle = 0; cycle < 3; cycle++) {
        await editor.press("Control+z");
        await expect(editor).toHaveText("Cell0");
        await editor.press("Control+y");
        await expect(editor).toHaveText("Cell0X");
        await expect(tables).toHaveCount(split ? 2 : 1);
      }
      await expect(
        page.getByRole("textbox", { name: "Writer document text", exact: true }),
      ).toHaveText("Before");
      await expect(
        page.getByRole("textbox", { name: "Row 3 column 1 paragraph 1", exact: true }),
      ).toHaveText("Cell2");
    });
  }

/** Opens a floating Writer table with a variable heading size. @param page - Browser page. @param headingHeight - Minimum heading height in twips. @returns Frame name. */
async function openFloatingTable(page: Page, headingHeight: number): Promise<string> {
  const doc = new SwDoc();
  const anchor = doc.paragraphs[0];
  if (!anchor) throw Error("Missing native anchor.");
  anchor.SetText("After the table");
  doc.GetPageDesc().SetValue({
    ...doc.GetPageDesc().GetValue(),
    height: 1600,
    topMargin: 100,
    bottomMargin: 100,
    width: 8000,
    leftMargin: 100,
    rightMargin: 100,
  });
  const items = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  items.Put(new SwFormatFrameSize(SwFrameSize.Minimum, 4800, 0), true);
  items.Put(new SwFormatFlySplit(true), true);
  items.Put(new SvxBoxItem(RES_BOX), true);
  const point = new SwPosition(anchor);
  const fly = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, point, items);
  const start = fly.GetContent().GetContentIdx()?.GetNode();
  if (!start?.IsStartNode()) throw Error("Missing native fly content.");
  const seed = doc.GetNodes().at(start.GetIndex() + 1);
  const table = doc.GetNodes().MakeTableNodeBefore(seed, "Floating", {
    width: 4800,
    headerRows: 1,
    repeatHeaderRows: true,
  });
  table.AddColumnWidth(4800);
  for (const [row, height] of [headingHeight, 760, 760, 760].entries()) {
    const cell = doc
      .GetNodes()
      .AppendTableRow(
        table,
        1,
        { frameSize: new SwFormatFrameSize(SwFrameSize.Minimum, 0, height) },
        [nativeBoxFormat({ padding: 0, border: "none" })],
      )
      .GetTabBoxes()[0]
      ?.GetParagraphs()[0];
    if (!cell) throw Error("Missing original cell.");
    cell.SetText(row === 0 ? "Header" : "Cell" + row);
  }
  doc.GetNodes().RemoveNode(seed.GetIndex(), 1, true);
  const flyName = fly.GetName();
  const bytes = await writeOdtDocument(doc, { title: "Floating split" });
  point.Dispose();
  items.Dispose();
  doc.Dispose();

  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles({
    buffer: Buffer.from(bytes),
    mimeType: "application/vnd.oasis.opendocument.text",
    name: "floating-split.odt",
  });
  return flyName;
}

test("Writer retains an oversized floating table heading without repeating it on every page", /** Checks original heading ownership during overflow. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await openFloatingTable(page, 1800);
  const frames = page.locator("[data-writer-page] [data-writer-fly-frame]");
  await expect(frames.last()).toContainText("Cell3");
  await expect(frames.first().locator("th")).toHaveText("Header", { timeout: 2500 });
  await expect(frames.locator('[data-writer-repeated-headline="true"]')).toHaveCount(0);
});

test("Writer continues a floating table on physical pages and joins it when Split is disabled", /** Ports the represented enable/disable and three-page floating table regressions. @param fixtures - Browser fixtures. @param fixtures.page - Actual Chromium page. @returns Completion. */ async ({
  page,
}) => {
  const flyName = await openFloatingTable(page, 250);
  const visible = page.locator("[data-writer-page] [data-writer-fly-frame]");
  const follows = visible.and(page.locator("[data-writer-fly-follow]"));
  await expect(visible).toHaveCount(3);
  await expect(follows).toHaveCount(2);
  await expect(page.locator("[data-writer-page='1'] [data-writer-fly-frame]")).toContainText(
    "Cell1",
  );
  await expect(page.locator("[data-writer-page='2'] [data-writer-fly-frame]")).toContainText(
    "Cell2",
  );
  await expect(page.locator("[data-writer-page='3'] [data-writer-fly-frame]")).toContainText(
    "Cell3",
  );
  await expect(follows.locator('[data-writer-repeated-headline="true"]')).toHaveCount(2);
  const second = page.getByRole("textbox", { name: "Row 3 column 1 paragraph 1", exact: true });
  await second.click();
  await second.press("End");
  await page.keyboard.insertText("X");
  await expect(second).toHaveText("Cell2X");

  await page.keyboard.press("F5");
  const flyRow = page
    .getByRole("dialog", { name: "Navigator", exact: true })
    .getByRole("treeitem", { name: flyName, exact: true });
  await flyRow.dblclick();
  await expect(visible.first()).toHaveAttribute("data-writer-object-selected", "");
  await page.keyboard.press("Shift+F10");
  await page
    .getByRole("menu", { name: "Writer context menu" })
    .getByRole("menuitem", { name: /^Properties/ })
    .click();
  const dialog = page.getByRole("dialog", { name: "Frame", exact: true });
  const split = dialog.getByRole("checkbox", { name: "Allow frame to split across pages" });
  await expect(split).toBeChecked();
  await split.uncheck();
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(visible).toHaveCount(1);
  await expect(visible.first()).toContainText("Cell2X");
  const toolbar = page.getByRole("toolbar", { name: "Writer standard toolbar" });
  const undo = toolbar.getByRole("button", { name: "Undo", exact: true });
  const redo = toolbar.getByRole("button", { name: "Redo", exact: true });
  await undo.click();
  await expect(visible).toHaveCount(3);
  await expect(second).toHaveText("Cell2X");

  await flyRow.dblclick();
  await page.keyboard.press("Delete");
  await expect(visible).toHaveCount(0);
  await expect(page.getByRole("table", { name: "Floating", exact: true })).toHaveCount(0);
  await undo.click();
  await expect(visible).toHaveCount(3);
  await expect(second).toHaveText("Cell2X");
  await expect(visible.first()).toHaveAttribute("data-writer-object-selected", "");

  await flyRow.dblclick();
  await page.keyboard.press("Shift+F10");
  await page
    .getByRole("menu", { name: "Writer context menu" })
    .getByRole("menuitem", { name: "Unfloat Frame Content", exact: true })
    .click();
  await expect(visible).toHaveCount(0);
  await expect(second).toHaveText("Cell2X");
  await undo.click();
  await expect(visible).toHaveCount(3);
  await expect(visible.first()).toHaveAttribute("data-writer-object-selected", "");
  await redo.click();
  await expect(visible).toHaveCount(0);
  await expect(second).toHaveText("Cell2X");
});
