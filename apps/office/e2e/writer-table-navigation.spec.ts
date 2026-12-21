/** @fileoverview Checks the connected Writer table bar and cursor travel against mounted browser frames. */
import { expect, test, type Page } from "@playwright/test";

/** Creates a default two-by-two table. @param page - Browser fixture. @returns Completion. */
async function insertTable(page: Page): Promise<void> {
  await page.goto("/writer");
  await page.getByRole("button", { name: "Insert Table" }).click();
  await page
    .getByLabel("Table size")
    .locator("..")
    .getByRole("button", { name: "More Options" })
    .click();
  await page
    .getByRole("dialog", { name: "Insert Table" })
    .getByRole("button", { name: "Insert" })
    .click();
}

/** Reads the actual browser selection endpoint. @param page - Browser fixture. @returns Cell and paragraph label. */
async function caret(page: Page) {
  return page.evaluate(
    /** Finds the focused text frame even in empty cells. @returns Accessible paragraph name. */
    () => {
      const node = window.getSelection()?.focusNode;
      return (node instanceof Element ? node : node?.parentElement)
        ?.closest("[data-writer-paragraph-id]")
        ?.getAttribute("aria-label");
    },
  );
}

test("table arrows retain column and selection direction across cell and body boundaries", /** Exercises physical travel and keyboard editing. @param root0 - Fixture. @param root0.page - Browser. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  await page.getByLabel("Row 1 column 1 paragraph 1", { exact: true }).click();
  for (const name of [
    "Delete Table",
    "Number Format",
    "Protect Cells",
    "Unprotect Cells",
    "Bold",
    "Italic",
    "Underline",
  ]) {
    const button = page.getByRole("button", { name, exact: true }).first();
    await expect(button.locator("svg")).toBeVisible();
    await expect(button).toHaveText("");
  }
  for (const [key, label] of [
    ["ArrowRight", "Row 1 column 2 paragraph 1"],
    ["ArrowDown", "Row 2 column 2 paragraph 1"],
    ["ArrowRight", "Writer document text"],
    ["ArrowLeft", "Row 2 column 2 paragraph 1"],
    ["ArrowLeft", "Row 2 column 1 paragraph 1"],
    ["ArrowDown", "Writer document text"],
    ["ArrowUp", "Row 2 column 1 paragraph 1"],
    ["Shift+ArrowUp", "Row 1 column 1 paragraph 1"],
  ] as const) {
    await page.keyboard.press(key);
    await expect
      .poll(/** Reads the focused frame. @returns Label. */ () => caret(page))
      .toBe(label);
  }
  await expect(page.locator("[data-writer-editor-selected]")).toHaveCount(2);
});

test("vertical travel preserves inline position through short text and separate cell paragraphs", /** Exercises multi-paragraph cells. @param root0 - Fixture. @param root0.page - Browser. @returns Completion. */ async ({
  page,
}) => {
  await insertTable(page);
  const first = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
  await first.click();
  await page.keyboard.type("ABCD");
  await page.keyboard.press("Enter");
  await page.keyboard.type("A");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.type("ABCD");
  await page.keyboard.press("ArrowUp");
  await expect
    .poll(/** Reads the focused frame. @returns Label. */ () => caret(page))
    .toBe("Row 1 column 2 paragraph 2");
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("Control+Tab");
  await page.keyboard.type("X");
  await expect(first).toHaveText("ABCD\tX", { useInnerText: false });
});

test("the table picker takes keyboard focus, dismisses at the leading edge and opens options past the last column", /** Exercises TableWidget keyboard paths. @param root0 - Fixture. @param root0.page - Browser. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const trigger = page.getByRole("button", { name: "Insert Table", exact: true });
  const grid = page.getByLabel("Table size");
  await trigger.click();
  await expect(grid).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByText("1 × 1", { exact: true })).toBeVisible();
  await page.keyboard.press("ArrowUp");
  await expect(trigger).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(grid).toBeFocused();
  for (let i = 0; i < 10; i++) await page.keyboard.press("ArrowRight");
  await expect(page.getByText("10 × 1", { exact: true })).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("dialog", { name: "Insert Table" })).toBeVisible();
});
