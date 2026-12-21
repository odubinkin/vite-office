/** @fileoverview Verifies the Writer Find bar while its query owns browser focus. */
import { expect, test } from "@playwright/test";

test("Writer Find toolbar keeps icon commands and keyboard search focus", /** Drives the native repeat accelerator and Find All entry lifetime. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByRole("textbox", { name: "Writer document text", exact: true });
  await editor.fill("one TWO one");
  await page.keyboard.press("Control+f");
  const bar = page.getByRole("toolbar", { name: "Find", exact: true });
  const query = bar.getByRole("combobox", { name: "Find", exact: true });
  for (const name of ["Find Next", "Find Previous", "Close Find Bar", "Find and Replace"]) {
    const button = bar.getByRole("button", { name, exact: true });
    await expect(button.locator("svg")).toBeVisible();
    await expect(button).toHaveText("");
  }
  await query.fill("one");
  await query.press("Shift+Enter");
  await expect(query).toBeFocused();
  /** Reads the exact position of the painted match even while the input owns the caret. @returns Document offset. */
  const start = () =>
    editor.evaluate(
      /** Measures the text prefix across rendered runs. @param root - Writer paragraph. @returns Start of the highlighted word. */ (
        root,
      ) => {
        const range = CSS.highlights.get("writer-additional-selection")?.values().next().value;
        if (!range || !root.contains(range.startContainer)) return -1;
        const prefix = document.createRange();
        prefix.selectNodeContents(root);
        prefix.setEnd(range.startContainer, range.startOffset);
        return prefix.toString().length;
      },
    );
  await expect.poll(start).toBe(8);
  await query.press("Control+Shift+f");
  await expect.poll(start).toBe(0);
  await query.press("End");
  await bar.getByRole("button", { name: "Find All", exact: true }).click();
  await expect(query).toBeFocused();
  await expect
    .poll(
      /** Checks that both the primary and additional result remain visible. @returns Count of painted selections. */ () =>
        page.evaluate(
          /** Reads the browser highlight registry. @returns Count. */ () =>
            CSS.highlights.get("writer-additional-selection")?.size,
        ),
    )
    .toBe(2);
  await page.keyboard.type("more");
  await expect(query).toHaveValue("onemore");
  await bar.getByRole("button", { name: "Find All", exact: true }).click();
  await expect(bar.getByRole("status")).toHaveText("Search key not found");
  await expect.poll(start).toBe(-1);
  await bar.getByRole("button", { name: "Close Find Bar" }).click();
  await expect(bar).toBeHidden();
});
