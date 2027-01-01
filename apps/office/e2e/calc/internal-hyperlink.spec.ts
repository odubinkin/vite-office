/** @fileoverview Internal Calc hyperlink addressing through the worksheet. */
import { expect, test, type Page } from "@playwright/test";

/** Inserts an internal hyperlink at the current cell. @param page - Worksheet. @param cell - Editing address. @param target - Destination. @param label - Display text. @returns Completion. */
async function insertLink(page: Page, cell: string, target: string, label: string) {
  const grid = page.getByRole("grid");
  await grid.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Hyperlink" });
  await dialog.getByRole("tab", { name: "Document" }).click();
  await dialog.getByRole("textbox", { name: "Target", exact: true }).fill(target);
  await dialog.getByRole("textbox", { name: "Text", exact: true }).fill(label);
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await page.getByRole("textbox", { name: "Edit cell " + cell }).press("Enter");
}

test("Calc follows a relative R1C1 document link from the active cell within a block", /** Checks the actual field hit and retained mark. @param fixtures - Browser. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await insertLink(page, "A1", "R[1]C[1]", "Jump");
  const field = page.getByRole("textbox", { name: "Name Box" });
  await field.fill("B2:D5");
  await field.press("Enter");
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-1-1$/, { timeout: 3000 });
  await grid
    .locator("[data-calc-hyperlink]")
    .getByText("Jump", { exact: true })
    .click({ modifiers: ["ControlOrMeta"], timeout: 5000 });
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-2-2$/, { timeout: 3000 });
  await expect(field).toHaveValue("B2:D5");
});

for (const early of [true, false]) {
  test(`Calc checks the hyperlink modifier at press time early=${early}`, /** Changes Ctrl between press and release. @param fixtures - Browser. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    await insertLink(page, "A1", "C3", "Jump");
    const field = page.getByRole("textbox", { name: "Name Box" });
    await page.locator("[data-calc-hyperlink]").getByText("Jump").hover();
    if (early) await page.keyboard.down("ControlOrMeta");
    await page.mouse.down();
    if (early) await page.keyboard.up("ControlOrMeta");
    else await page.keyboard.down("ControlOrMeta");
    await page.mouse.up();
    if (!early) await page.keyboard.up("ControlOrMeta");
    await expect(field).toHaveValue(early ? "C3" : "A1", { timeout: 2000 });
  });
}

test("Calc activates the hyperlink under the release point", /** Checks release hit testing across cells. @param fixtures - Browser. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await insertLink(page, "A1", "C3", "First");
  await insertLink(page, "A2", "D4", "Second");
  const links = page.locator("[data-calc-hyperlink]");
  await links.getByText("First").hover();
  await page.keyboard.down("ControlOrMeta");
  await page.mouse.down();
  await links.getByText("Second").hover();
  await page.mouse.up();
  await page.keyboard.up("ControlOrMeta");
  await expect(page.getByRole("textbox", { name: "Name Box" })).toHaveValue("D4", {
    timeout: 2000,
  });
});

test("Calc cancels a hyperlink press and keeps a modified double click out of cell editing", /** Checks termination and subsequent repeated activation. @param fixtures - Browser. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await insertLink(page, "A1", "C3", "Jump");
  const link = page.locator("[data-calc-hyperlink]").getByText("Jump");
  const field = page.getByRole("textbox", { name: "Name Box" });
  await link.hover();
  await page.keyboard.down("ControlOrMeta");
  await page.mouse.down();
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await page.keyboard.up("ControlOrMeta");
  await expect(field).toHaveValue("A2", { timeout: 2000 });
  await link.dblclick({ modifiers: ["ControlOrMeta"] });
  await expect(field).toHaveValue("C3", { timeout: 2000 });
  await expect(page.getByRole("textbox", { name: /^Edit cell/ })).toHaveCount(0);
});
