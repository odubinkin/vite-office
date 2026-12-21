/** @fileoverview Verifies the Writer Find bar while its query owns browser focus. */
import { expectCommandImages } from "./shared/command-images";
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
    await expectCommandImages(button);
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

test("Writer brings distant Find matches into the canvas without taking the query caret", /** Checks the first and last matches in a multipage document. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  const body = page.getByLabel("Writer document body", { exact: true });
  await body.click({ position: { x: 220, y: 130 } });
  await page.keyboard.insertText("needle first\n" + "in between\n".repeat(125) + "needle last");
  await expect(body.locator("[data-writer-page]").nth(2)).toBeVisible();
  /** Locates the text itself inside a paragraph split across pages. @param text - Match and suffix. @returns Whether the line is inside the canvas. */
  const visible = (text: string) =>
    canvas.evaluate(
      /** Measures the target run in the visible document. @param element - Canvas. @param value - Match. @returns Visibility. */ (
        element,
        value,
      ) => {
        const clip = element.getBoundingClientRect();
        for (const paragraph of element.querySelectorAll(
          "[data-writer-page] [data-writer-paragraph-id]",
        )) {
          const walker = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT);
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            const index = node.textContent?.indexOf(value) ?? -1;
            if (index < 0) continue;
            const range = document.createRange();
            range.setStart(node, index);
            range.setEnd(node, index + value.length);
            const rect = range.getBoundingClientRect();
            return rect.height > 0 && rect.top >= clip.top && rect.bottom <= clip.bottom;
          }
        }
        return false;
      },
      text,
    );
  const first = () => visible("needle first");
  const last = () => visible("needle last");
  await expect.poll(last).toBe(true);
  await expect.poll(first).toBe(false);
  await page.keyboard.press("Control+f");
  const bar = page.getByRole("toolbar", { name: "Find", exact: true });
  const query = bar.getByRole("combobox", { name: "Find", exact: true });
  await query.fill("needle");
  await query.press("Enter");
  await expect(query).toBeFocused();
  await expect.poll(first).toBe(true);
  await query.press("F3");
  await expect(query).toBeFocused();
  await expect.poll(last).toBe(true);
  await query.press("Shift+F3");
  await expect.poll(first).toBe(true);
  await bar.getByRole("button", { name: "Find Next", exact: true }).click();
  await expect.poll(last).toBe(true);
  const scroll = () =>
    canvas.evaluate(
      /** Reads the actual canvas scroll offset. @param node - Canvas. @returns Vertical position. */ (
        node,
      ) => node.scrollTop,
    );
  const before = await scroll();
  await query.fill("absent");
  await query.press("Enter");
  await expect(bar.getByRole("status")).toHaveText("Search key not found");
  expect(await scroll()).toBe(before);
});
