/** @fileoverview Internal Calc hyperlink addressing through the worksheet. */
import { expect, test } from "@playwright/test";

test("Calc follows a relative R1C1 document link from the active cell within a block", /** Checks the actual field hit and retained mark. @param fixtures - Browser. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Hyperlink" });
  await dialog.getByRole("tab", { name: "Document" }).click();
  await dialog.getByRole("textbox", { name: "Target", exact: true }).fill("R[1]C[1]");
  await dialog.getByRole("textbox", { name: "Text", exact: true }).fill("Jump");
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await page.getByRole("textbox", { name: "Edit cell A1" }).press("Enter");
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
