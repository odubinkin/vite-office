/** @fileoverview Writer status fields with physical mouse and keyboard events. */
import { expect, test } from "@playwright/test";

for (const field of ["page", "words"] as const) {
  test(`Writer activates the ${field} field on press`, /** Checks the native press and release separately. @param fixtures - Fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    const status = page.getByRole("status", { name: "Writer status bar" });
    const button = status.getByRole("button", {
      name: field === "page" ? /^Page 1 of/ : /characters/,
    });
    const target =
      field === "page"
        ? page.getByRole("spinbutton", { name: "Page:" })
        : page.getByRole("dialog", { name: "Word Count" });
    await button.press(field === "page" ? "Enter" : "Space");
    await expect(target).toBeVisible();
    const dialog = page.getByRole("dialog");
    await dialog
      .getByRole("button", { name: field === "page" ? "Cancel" : "Close", exact: true })
      .last()
      .click();
    await expect(target).toBeHidden();
    await button.hover();
    await page.mouse.down();
    try {
      await expect(target).toBeVisible({ timeout: 3000 });
    } finally {
      await page.mouse.up();
    }
    await expect(target).toBeVisible();
  });
}

test("Writer page field keeps document focus and supports keyboard bookmark navigation", /** Uses a real document mark. @param fixtures - Fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByRole("textbox", { name: "Writer document text" });
  await editor.fill("Start");
  const host = page.locator("[data-writer-editing-host]");
  await host.focus();
  await expect(host).toBeFocused();
  const field = page
    .getByRole("status", { name: "Writer status bar" })
    .getByRole("button", { name: /^Page 1 of/ });
  const popup = page.getByRole("menu", { name: "Bookmarks" });
  await field.click({ button: "right" });
  await expect(popup).toBeHidden();
  await expect(host).toBeFocused({ timeout: 2000 });
  await editor.press("Home");
  await page
    .getByRole("toolbar", { name: "Writer standard toolbar" })
    .getByRole("button", { name: "Bookmark", exact: true })
    .click();
  const bookmark = page.getByRole("dialog", { name: "Bookmark", exact: true });
  await bookmark.getByLabel("Name", { exact: true }).fill("Opening");
  await bookmark.getByRole("button", { name: "Insert", exact: true }).click();
  await expect(bookmark).toBeHidden();
  await editor.press("End");
  await field.click({ button: "right" });
  await expect(popup).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(host).toBeFocused();
  await field.focus();
  await page.keyboard.press("Shift+F10");
  await expect(popup).toBeVisible({ timeout: 2000 });
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(host).toBeFocused();
  await page.keyboard.insertText("At ");
  await expect(editor).toHaveText("At Start");
});
