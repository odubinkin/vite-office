/** @fileoverview Exercises pinned Writer bullets and numbering commands in the production Chromium bundle. */

import { expect, test } from "@playwright/test";

test("Writer bullets and numbering" /** Verifies Format submenu and persistent formatting/list toolbar controls retain editable text while rendering Writer markers. @param root0 - Playwright fixture object. @param root0.page - Chromium page exercising the built browser application. @returns A promise resolved after list commands, inheritance, and removal are asserted. */, async function verifiesWriterLists({
  page,
}): Promise<void> {
  await page.goto("/writer");
  const firstParagraph = page.getByRole("textbox", { name: "Writer document text" });
  await firstParagraph.fill("First list item");
  await page.getByRole("menuitem", { name: "Format" }).click();
  await page.getByRole("menuitem", { name: "Lists" }).click();
  await page.getByRole("menuitemradio", { exact: true, name: "Ordered List" }).click();
  const firstProjectionId = await firstParagraph.getAttribute("data-writer-paragraph-id");
  const firstMarker = page.locator(`[data-writer-list-marker="${firstProjectionId}"]`);
  await expect(firstMarker).toHaveText("1.");
  await expect(firstParagraph).toHaveText("First list item");
  await expect(firstParagraph).toHaveAttribute("data-list-kind", "numbered");
  await firstParagraph.evaluate(
    /** Places a collapsed selection at the editable paragraph end before Writer Enter handling. @param element - Browser paragraph that owns the caret. @returns Nothing; the browser selection is updated. */
    function placeCaretAtEnd(element: HTMLElement): void {
      const selection = window.getSelection();
      if (selection === null)
        throw new Error("Writer list E2E requires browser selection support.");
      const range = document.createRange();
      range.selectNodeContents(element);
      range.collapse(false);
      selection.removeAllRanges();
      selection.addRange(range);
    },
  );
  await firstParagraph.press("Enter");
  const secondParagraph = page.getByRole("textbox", { name: "Writer paragraph 2" });
  const secondProjectionId = await secondParagraph.getAttribute("data-writer-paragraph-id");
  await secondParagraph.fill("Second list item");
  const secondMarker = page.locator(`[data-writer-list-marker="${secondProjectionId}"]`);
  await expect(secondMarker).toHaveText("2.");
  const formattingToolbar = page.getByRole("toolbar", { name: "Writer formatting toolbar" });
  await expect(formattingToolbar.getByRole("button", { name: "Bold" })).toBeVisible();
  await expect(
    formattingToolbar.getByRole("button", { exact: true, name: "Decrease" }),
  ).toBeDisabled();
  await page.getByRole("menuitem", { name: "Format" }).click();
  await page.getByRole("menuitem", { name: "Lists" }).click();
  await page.getByRole("menuitemradio", { exact: true, name: "Unordered List" }).click();
  await expect(secondMarker).toHaveText("•");
  await expect(secondParagraph).toHaveText("Second list item");
  await expect(secondParagraph).toHaveAccessibleDescription("");
  await page.getByRole("menuitem", { name: "Format" }).click();
  await page.getByRole("menuitem", { name: "Lists" }).click();
  await page.getByRole("menuitem", { name: "Demote Outline Level" }).click();
  await expect(secondParagraph).toHaveAttribute("data-list-level", "1");
  expect(
    await secondParagraph.evaluate(
      /** Reads document indentation applied to the list wrapper rather than editable paragraph text. @param element - Nested Writer list paragraph. @returns Rendered inline start margin. */
      function readListIndent(element: HTMLElement): string {
        return (element.parentElement as HTMLElement).style.marginInlineStart;
      },
    ),
  ).toBe("36pt");
  await page
    .getByRole("toolbar", { name: "Writer formatting toolbar" })
    .getByRole("button", { exact: true, name: "Decrease" })
    .click();
  await expect(secondParagraph).toHaveAttribute("data-list-level", "0");
  await page.getByRole("menuitem", { name: "Format" }).click();
  await page.getByRole("menuitem", { name: "Lists" }).click();
  await page.getByRole("menuitemradio", { name: "No List" }).click();
  await expect(secondMarker).toHaveCount(0);
  await expect(secondParagraph).toHaveText("Second list item");
});

test("Writer keeps the paragraph indent when starting and switching a list", /** Exercises the live indentation and list commands. @param fixtures - Browser. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByRole("textbox", { name: "Writer document text" });
  await editor.fill("Indented");
  const toolbar = page.getByRole("toolbar", { name: "Writer formatting toolbar" });
  await toolbar.getByRole("button", { name: "Increase", exact: true }).click();
  const indent = await editor.evaluate(
    /** Reads the paragraph margin in points. @param element - Editable paragraph. @returns Margin. */ (
      element: HTMLElement,
    ) => parseFloat(element.style.marginInlineStart),
  );
  expect(indent).toBeGreaterThan(0);
  for (const name of ["Ordered List", "Unordered List"]) {
    await page.getByRole("menuitem", { name: "Format", exact: true }).click();
    await page.getByRole("menuitem", { name: "Lists", exact: true }).click();
    await page.getByRole("menuitemradio", { name, exact: true }).click();
    await expect(editor).toHaveAttribute(
      "data-list-kind",
      name === "Ordered List" ? "numbered" : "bullet",
    );
    expect(
      await editor.evaluate(
        /** Reads the marker offset in points. @param element - Editable paragraph. @returns Outer list indent. */ (
          element,
        ) => parseFloat(element.parentElement?.style.marginInlineStart ?? ""),
      ),
    ).toBeCloseTo(indent + 18, 2);
  }
  await page.keyboard.press("Control+z");
  await expect(editor).toHaveAttribute("data-list-kind", "numbered");
  await page.keyboard.press("Control+z");
  await expect(editor).toHaveAttribute("data-list-kind", "none");
  await expect(editor).toHaveText("Indented");
});

for (const prefix of ["    ", "\t"])
  test(`Writer transfers measured leading ${prefix === "\t" ? "tab" : "spaces"} into a new list`, /** Compares the native margin with the rendered prefix. @param fixtures - Browser. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    const editor = page.getByRole("textbox", { name: "Writer document text" });
    await editor.fill(prefix + "Item");
    const width = await editor.evaluate(
      /** Measures the prefix. @param element - Paragraph frame. @param count - Prefix length. @returns Points. */ (
        element,
        count,
      ) => {
        const range = element.ownerDocument.createRange();
        const text = element.ownerDocument
          .createTreeWalker(element, NodeFilter.SHOW_TEXT)
          .nextNode();
        if (!text) throw Error("Missing text");
        range.setStart(text, 0);
        range.setEnd(text, count);
        return range.getBoundingClientRect().width * 0.75;
      },
      prefix.length,
    );
    expect(width).toBeGreaterThan(0);
    await page.getByRole("menuitem", { name: "Format", exact: true }).click();
    await page.getByRole("menuitem", { name: "Lists", exact: true }).click();
    await page.getByRole("menuitemradio", { name: "Ordered List", exact: true }).click();
    expect(await editor.textContent()).toBe("Item");
    const margin = await editor.evaluate(
      /** Reads the list marker offset. @param element - Paragraph. @returns Points. */ (element) =>
        parseFloat(element.parentElement?.style.marginInlineStart ?? ""),
    );
    expect(Math.abs(margin - 18 - width)).toBeLessThan(0.1);
    await page.keyboard.press("Control+z");
    expect(await editor.textContent()).toBe(prefix + "Item");
    await expect(editor).toHaveAttribute("data-list-kind", "none");
    await page.keyboard.press("Control+y");
    expect(await editor.textContent()).toBe("Item");
    await expect(editor).toHaveAttribute("data-list-kind", "numbered");
  });
