/** @fileoverview Checks the real Writer direct document focus key and modal precedence. */
import { expect, test } from "@playwright/test";

for (const origin of ["toolbar", "root", "child"] as const) {
  test(`Ctrl-F6 from the Writer ${origin} focuses the document and retains editing`, /** Checks frame routing and menu teardown in Chromium. @param fixtures - Browser fixture. @returns Nothing. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    const owner = page
      .getByRole("toolbar", { name: "Writer formatting toolbar" })
      .getByRole("combobox", { name: "Paragraph style", exact: true });
    await owner.focus();
    if (origin === "root") {
      await page.keyboard.press("F10");
      await expect(page.getByRole("menuitem", { name: "File", exact: true })).toBeFocused();
    } else if (origin === "child") {
      await page.getByRole("menuitem", { name: "View", exact: true }).click();
      const rulers = page.getByRole("menuitem", { name: "Rulers", exact: true });
      await rulers.focus();
      await rulers.press("ArrowRight");
      await expect(
        page.getByRole("menuitemcheckbox", { name: "Rulers", exact: true }),
      ).toBeFocused();
    }
    await page.keyboard.press("Control+F6");
    if (origin === "child") {
      await expect(page.getByRole("menuitemcheckbox", { name: "Rulers", exact: true })).toHaveCount(
        0,
      );
      await expect(page.getByRole("menuitem", { name: "Rulers", exact: true })).toBeFocused();
      await expect(page.getByRole("menu")).toHaveCount(1);
      await page.keyboard.press("Control+F6");
    }
    const editor = page.getByLabel("Writer document body", { exact: true });
    await expect(editor).toBeFocused();
    await expect(page.getByRole("menu")).toHaveCount(0);
    await expect(page.getByLabel("Writer horizontal ruler")).toBeVisible();
    await page.keyboard.insertText("DocumentKeyProof");
    await expect(editor).toContainText("DocumentKeyProof");
    await page.keyboard.press("F10");
    await page.keyboard.press("F10");
    await expect(editor).toBeFocused();
  });
}

test("Ctrl-F6 retains the Writer Hyperlink modal's input focus", /** Checks blocked document focus and resumed eligibility. @param fixtures - Browser fixture. @returns Nothing. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.getByRole("menuitem", { name: "Insert", exact: true }).click();
  await page.getByRole("menuitem", { name: "Hyperlink…", exact: true }).click();
  const url = page.getByRole("textbox", { name: "URL", exact: true });
  await expect(url).toBeFocused();
  await page.keyboard.press("Control+F6");
  await expect(url).toBeFocused();
  await page.getByRole("button", { name: "Cancel", exact: true }).click();
  await page
    .getByRole("toolbar", { name: "Writer formatting toolbar" })
    .getByRole("combobox", { name: "Paragraph style", exact: true })
    .focus();
  await page.keyboard.press("Control+F6");
  await expect(page.getByLabel("Writer document body", { exact: true })).toBeFocused();
});

test("Writer Hyperlink cycles fields and waits for an intentional response", /** Exercises resource keys, cancellation and edit focus on a short screen. @param fixtures - Browser fixtures. @param fixtures.page - Writer tab. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const body = page.getByLabel("Writer document body", { exact: true });
  const open = page.getByRole("button", { name: "Hyperlink", exact: true });
  await open.click();
  const dialog = page.getByRole("dialog", { name: "Hyperlink", exact: true });
  const url = dialog.getByLabel("URL");
  const text = dialog.getByRole("textbox", { name: "Text", exact: true });
  const apply = dialog.getByRole("button", { name: "Apply", exact: true });
  const cancel = dialog.getByRole("button", { name: "Cancel", exact: true });
  await expect(url).toBeFocused();
  await page.setViewportSize({ width: 360, height: 390 });
  await url.fill("https://example.test/new?x#part");
  await page.keyboard.press("Shift+Tab");
  await expect(text).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(apply).toBeFocused({ timeout: 1500 });
  await expect(apply).toBeInViewport();
  await page.keyboard.press("ArrowLeft");
  await expect(cancel).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Tab");
  await expect(text).toBeFocused();
  await expect(text).toBeInViewport();
  await page.keyboard.press("Alt+q");
  await expect(url).toHaveValue("https://example.test/new#part");
  await page.keyboard.press("Alt+r");
  await expect(dialog.getByLabel("Target")).toBeFocused();
  await page.keyboard.press("Alt+a");
  await expect(dialog.getByRole("textbox", { name: "Name", exact: true })).toBeFocused();
  await page.keyboard.press("Alt+a");
  await expect(apply).toBeFocused();
  await page.keyboard.down("Enter");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await page.keyboard.up("Enter");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Alt+x");
  await expect(text).toBeFocused();
  await text.fill("Example");
  await page.keyboard.down("Enter");
  await expect(dialog).toBeVisible();
  await page.keyboard.up("Enter");
  await expect(body).toBeFocused();
  const link = body.getByRole("link", { name: "Example" });
  await expect(link).toHaveAttribute("href", "https://example.test/new#part");
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.keyboard.press("Shift+Home");
  await open.click();
  await expect(url).toBeFocused();
  await expect(text).toHaveCount(0);
  await page.keyboard.press("Shift+Tab");
  await expect(apply).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(url).toBeFocused();
  await url.fill("https://example.test/discard");
  await page.keyboard.down("Escape");
  await expect(dialog).toBeVisible();
  await page.keyboard.up("Escape");
  await expect(body).toBeFocused();
  await expect(link).toHaveAttribute("href", "https://example.test/new#part");
});
