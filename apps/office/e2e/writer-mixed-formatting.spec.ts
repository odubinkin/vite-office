/** @fileoverview Checks one character request across mixed Writer paragraphs and table cursor rings. */
import { expect, test } from "@playwright/test";
import { hoverBrowserMenuItem, openBrowserMenu } from "../test-support/menu-pointer-e2e";

for (const table of [false, true]) {
  test(`Writer applies one bold state across mixed ${table ? "cells" : "paragraphs"}`, /** Checks the toolbar, real keyboard command and grouped history. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    const body = page.getByLabel("Writer document body", { exact: true });
    const bold = page
      .getByRole("toolbar", { name: "Writer formatting toolbar" })
      .getByRole("button", { name: "Bold", exact: true });
    await body.click({ position: { x: 220, y: 130 } });
    if (table) {
      await page.getByRole("button", { name: "Insert Table", exact: true }).click();
      await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
      await page.getByLabel("Row 2 column 1 paragraph 1", { exact: true }).click();
      await page.keyboard.insertText("Alpha");
      await page.keyboard.press("Tab");
      await page.keyboard.insertText("Bravo");
    } else {
      await page.keyboard.insertText("Alpha");
      await page.keyboard.press("Enter");
      await page.keyboard.insertText("Bravo");
    }
    const first = body.locator("[data-writer-paragraph-id]").filter({ hasText: "Alpha" });
    const last = body.locator("[data-writer-paragraph-id]").filter({ hasText: "Bravo" });
    await page.keyboard.press("Shift+Home");
    await page.keyboard.press("Control+b");
    await expect(last.locator("strong")).toHaveText("Bravo");
    if (table) {
      await page.evaluate(
        /** Selects the two original table owners. @returns Nothing. */ () => {
          const [a, b] = Array.from(
            document.querySelectorAll('[data-writer-table-row="1"] [data-writer-node-index]'),
          );
          if (!a || !b) throw new Error("Missing cells");
          const start = document.createTreeWalker(a, NodeFilter.SHOW_TEXT).nextNode();
          const end = document.createTreeWalker(b, NodeFilter.SHOW_TEXT).nextNode();
          if (!start || !end) throw new Error("Missing cell content");
          getSelection()?.setBaseAndExtent(start, 1, end, 2);
          document.dispatchEvent(new Event("selectionchange"));
        },
      );
      await expect(page.locator('[data-writer-editor-selected="true"]')).toHaveCount(2);
    } else await page.keyboard.press("Control+a");
    await expect(bold).toHaveAttribute("aria-pressed", "mixed", { timeout: 2500 });
    if (table) await page.keyboard.press("Control+b");
    else await bold.click();
    await expect(first.locator("strong")).toHaveText("Alpha");
    await expect(last.locator("strong")).toHaveText("Bravo", { timeout: 2000 });
    await expect(bold).toHaveAttribute("aria-pressed", "true");
    await page.keyboard.press("Control+z");
    await expect(first.locator("strong")).toHaveCount(0);
    await expect(last.locator("strong")).toHaveText("Bravo");
    await page.keyboard.press("Control+y");
    await expect(first.locator("strong")).toHaveText("Alpha");
    await expect(last.locator("strong")).toHaveText("Bravo");
  });
}

test("Writer includes an empty cell in a mixed bold row", /** Checks the typing state of the previously empty cell after a whole-row format. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.getByRole("button", { name: "Insert Table", exact: true }).click();
  await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
  const first = page.getByLabel("Row 2 column 1 paragraph 1", { exact: true });
  const second = page.getByLabel("Row 2 column 2 paragraph 1", { exact: true });
  await first.click();
  await page.keyboard.insertText("Alpha");
  await page.keyboard.press("Shift+Home");
  await page.keyboard.press("Control+b");
  await expect(first.locator("strong")).toHaveText("Alpha");
  await openBrowserMenu(page, "Table");
  await hoverBrowserMenuItem(page, page.getByRole("menuitem", { name: "Select", exact: true }));
  await page.getByRole("menuitem", { name: "Select Row", exact: true }).click();
  await expect(page.locator('[data-writer-editor-selected="true"]')).toHaveCount(2);
  const bold = page
    .getByRole("toolbar", { name: "Writer formatting toolbar" })
    .getByRole("button", { name: "Bold", exact: true });
  await expect(bold).toHaveAttribute("aria-pressed", "mixed", { timeout: 2500 });
  await bold.click();
  await expect(bold).toHaveAttribute("aria-pressed", "true", { timeout: 2500 });
  await second.click();
  await page.keyboard.type("X");
  await expect(second.locator("strong")).toHaveText("X", { timeout: 2500 });
  await expect(first.locator("strong")).toHaveText("Alpha");
});
