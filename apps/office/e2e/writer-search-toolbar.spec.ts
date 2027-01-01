/** @fileoverview Verifies the Writer Find bar while its query owns browser focus. */
import { expectCommandImages } from "./shared/command-images";
import { expect, test, type Page } from "@playwright/test";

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
  const { canvas, visible } = await distantMatches(page);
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

/** Inserts searchable text across three pages. @param page - Writer window. @returns Document and line visibility probe. */
async function distantMatches(page: Page) {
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
  return { body, canvas, visible };
}

test("Writer reveals distant matches when Enter is pressed in the search and replacement fields", /** Exercises the command while a text input owns the browser selection. @param fixtures - Browser fixture. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const { body, visible } = await distantMatches(page);
  const first = () => visible("needle first");
  const last = () => visible("needle last");
  await expect.poll(last).toBe(true);
  await page.keyboard.press("Control+h");
  const dialog = page.getByRole("dialog", { name: "Find and Replace", exact: true });
  const query = dialog.getByLabel("Find", { exact: true });
  const replacement = dialog.getByLabel("Replace with", { exact: true });
  await query.fill("needle");
  await query.press("Enter");
  await expect(query).toBeFocused();
  await expect.poll(first, { timeout: 2500 }).toBe(true);
  await replacement.fill("changed");
  await replacement.press("Enter");
  await expect(replacement).toBeFocused();
  await expect.poll(last, { timeout: 2500 }).toBe(true);
  await dialog.getByRole("button", { name: "Replace", exact: true }).click();
  await expect.poll(first, { timeout: 2500 }).toBe(true);
  await expect(body).toContainText("changed last");
});

test("Writer Replace All keeps the distant insertion point and canvas origin", /** Checks the saved cursor when both preceding matches change length. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  const { body, canvas, visible } = await distantMatches(page);
  await expect
    .poll(
      /** Checks the initial insertion line. @returns Visibility. */ () => visible("needle last"),
    )
    .toBe(true);
  await page.keyboard.press("Control+h");
  const dialog = page.getByRole("dialog", { name: "Find and Replace", exact: true });
  await dialog.getByLabel("Find", { exact: true }).fill("needle");
  await dialog.getByLabel("Replace with", { exact: true }).fill("substitution");
  const scroll = () =>
    canvas.evaluate(
      /** Reads the canvas origin. @param node - Canvas. @returns Offset. */ (node) =>
        node.scrollTop,
    );
  const before = await scroll();
  await dialog.getByRole("button", { name: "Replace All", exact: true }).click();
  await expect(dialog.getByRole("status")).toHaveText("Search key replaced 2 times.");
  await page.keyboard.press("Escape");
  await expect(body).toBeFocused();
  await expect
    .poll(
      /** Checks the restored insertion line. @returns Visibility. */ () =>
        visible("substitution last"),
    )
    .toBe(true);
  expect(await scroll()).toBe(before);
  await page.keyboard.type("!");
  await expect(body).toContainText("substitution last!");
});

test("Writer follows the active end of a long Find match across pages", /** Verifies directional reveal without stealing focus from the Find bar. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1100, height: 570 });
  await page.goto("/writer");
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  const body = page.getByLabel("Writer document body", { exact: true });
  await body.click({ position: { x: 220, y: 130 } });
  const match = "FirstWord " + "wrapped text ".repeat(610) + "LastWord";
  await page.keyboard.insertText("Prefix " + match + " suffix");
  await expect(body.locator("[data-writer-page]").nth(1)).toBeVisible();
  await page.keyboard.press("Control+Home");
  await page.keyboard.press("Control+f");
  const query = page
    .getByRole("toolbar", { name: "Find", exact: true })
    .getByRole("combobox", { name: "Find", exact: true });
  await query.fill(match);
  for (const backwards of [false, true, false]) {
    await query.press(backwards ? "Shift+Enter" : "Enter");
    await expect(query).toBeFocused();
    await expect
      .poll(
        /** Reads only the first or last painted line of the actual highlight. @returns Whether that line fits. */ () =>
          canvas.evaluate(
            /** Measures the requested endpoint. @param frame - Writer viewport. @param start - Use the leading edge. @returns Visibility. */ (
              frame,
              start,
            ) => {
              const highlight = CSS.highlights.get("writer-additional-selection");
              const range = highlight?.values().next().value;
              if (!(range instanceof Range)) return "missing";
              const rects = Array.from(range.getClientRects());
              const rect = start ? rects[0] : rects.at(-1);
              const clip = frame.getBoundingClientRect();
              if (!rect) return "empty";
              return rect.top >= clip.top && rect.bottom <= clip.bottom
                ? "visible"
                : [rect.top, rect.bottom, clip.top, clip.bottom, frame.scrollTop];
            },
            backwards,
          ),
        { timeout: 2500 },
      )
      .toBe("visible");
  }
  await query.press("Escape");
  await expect(body).toBeFocused();
  const last = body.locator("[data-writer-paragraph-id]").last();
  await expect(last).toBeInViewport();
  await page.keyboard.press("Control+End");
  await page.keyboard.type("!");
  await expect(last).toContainText("LastWord suffix!");
  await expect(last).toBeInViewport();
});

for (const dialog of [false, true]) {
  test(`Writer multi-page Find All starts single searches at the correct boundary in the ${dialog ? "dialog" : "bar"}`, /** Checks the main match and both repeat directions after selecting everything. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    const { visible } = await distantMatches(page);
    const first = () => visible("needle first");
    const last = () => visible("needle last");
    await expect.poll(last).toBe(true);
    await page.keyboard.press(dialog ? "Control+h" : "Control+f");
    const owner = dialog
      ? page.getByRole("dialog", { name: "Find and Replace", exact: true })
      : page.getByRole("toolbar", { name: "Find", exact: true });
    const query = owner.getByRole("combobox", { name: "Find", exact: true });
    await query.fill("needle");
    for (const backwards of [false, true]) {
      await owner.getByRole("button", { name: "Find All", exact: true }).click();
      await expect.poll(first, { timeout: 2200 }).toBe(true);
      await owner
        .getByRole("button", { name: backwards ? "Find Previous" : "Find Next", exact: true })
        .click();
      await expect.poll(backwards ? last : first, { timeout: 2200 }).toBe(true);
    }
  });
}

test("Writer backward replacement skips its own text and reveals the preceding match", /** Checks a replacement containing the query on the last page. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  const { body, visible } = await distantMatches(page);
  await page.keyboard.press("Control+h");
  const dialog = page.getByRole("dialog", { name: "Find and Replace", exact: true });
  await dialog.getByLabel("Find", { exact: true }).fill("needle");
  await dialog.getByLabel("Replace with", { exact: true }).fill("blue needle");
  await dialog.getByText("Other options", { exact: true }).click();
  await dialog.getByRole("checkbox", { name: "Replace backwards" }).check();
  await dialog.getByRole("button", { name: "Find Previous", exact: true }).click();
  await expect.poll(() => visible("needle last")).toBe(true);
  await dialog.getByRole("button", { name: "Replace", exact: true }).click();
  await expect(body).toContainText("blue needle last", { timeout: 2000 });
  await expect.poll(() => visible("needle first"), { timeout: 2200 }).toBe(true);
  await page.keyboard.press("Escape");
  await expect(body).toBeFocused();
  expect(await page.evaluate(() => getSelection()?.toString())).toBe("needle");
});

for (const covered of [true, false]) {
  test(`Writer checks dialog coverage before scrolling to a match (covered: ${covered})`, /** Places a result behind or beside the search window. @param fixtures - Browser fixtures. @param fixtures.page - Writer document. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width: 940, height: 1100 });
    await page.goto("/writer");
    const canvas = page.getByRole("region", { name: "Writer document canvas" });
    const body = page.getByLabel("Writer document body", { exact: true });
    await body.click({ position: { x: 220, y: 130 } });
    await page.keyboard.insertText(
      "before\n".repeat(65) +
        (covered ? "wide ".repeat(10) : "") +
        "needle\n" +
        "after\n".repeat(65),
    );
    await expect(body.locator("[data-writer-page]").nth(2)).toBeVisible();
    await page.keyboard.press("Control+Home");
    await page.keyboard.press("Control+h");
    const dialog = page.getByRole("dialog", { name: "Find and Replace", exact: true });
    const query = dialog.getByLabel("Find", { exact: true });
    await query.fill("needle");
    /** Locates the matched text independently of the focused dialog input. @returns Text and viewport coordinates. */
    const measure = () =>
      canvas.evaluate(
        /** Reads the search text line and the current scroll origin. @param element - Writer canvas. @returns Line geometry. */ (
          element,
        ) => {
          const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
          for (let text = walker.nextNode(); text; text = walker.nextNode()) {
            const index = text.textContent?.indexOf("needle") ?? -1;
            if (index < 0) continue;
            const range = document.createRange();
            range.setStart(text, index);
            range.setEnd(text, index + 6);
            const rect = range.getBoundingClientRect();
            return {
              right: rect.right,
              top: rect.top,
              bottom: rect.bottom,
              scroll: element.scrollTop,
              origin: element.getBoundingClientRect().top,
            };
          }
          throw new Error("Missing Writer search target");
        },
      );
    const bounds = await dialog.boundingBox();
    if (!bounds) throw new Error("Missing search dialog");
    const line = await measure();
    expect(bounds.y - line.origin).toBeGreaterThan(60);
    await canvas.evaluate(
      /** Positions the line at the dialog midpoint. @param element - Canvas. @param dy - Relative scroll. @returns Nothing. */ (
        element,
        dy,
      ) => {
        element.scrollTop += dy;
      },
      line.top - bounds.y - bounds.height / 2,
    );
    const before = await measure();
    expect(before.top).toBeGreaterThan(bounds.y);
    expect(before.bottom).toBeLessThan(bounds.y + bounds.height);
    expect(before.right > bounds.x).toBe(covered);
    await query.press("Enter");
    await expect(query).toBeFocused();
    await page.evaluate(
      /** Waits for the post-layout cursor reveal. @returns Frame completion. */ () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
    );
    const after = await measure();
    if (covered) {
      expect(after.top).toBeGreaterThanOrEqual(after.origin);
      expect(after.bottom).toBeLessThanOrEqual(bounds.y);
    } else expect(after.scroll).toBe(before.scroll);
    await page.keyboard.press("Escape");
    await expect(body).toBeFocused();
    expect(await page.evaluate(() => getSelection()?.toString())).toBe("needle");
  });
}

test("Writer search keyboard responses keep an unconfirmed replacement out of the document", /** Checks default search from a checkbox and key cancellation on buttons. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const { body, visible } = await distantMatches(page);
  await expect.poll(() => visible("needle last")).toBe(true);
  await page.keyboard.press("Control+h");
  const dialog = page.getByRole("dialog", { name: "Find and Replace" });
  await dialog.getByLabel("Find", { exact: true }).fill("needle");
  await dialog.getByLabel("Replace with", { exact: true }).fill("changed");
  const option = dialog.getByRole("checkbox", { name: "Match case" });
  await option.focus();
  await page.keyboard.down("Enter");
  await expect(option).toBeFocused();
  expect(await visible("needle last")).toBe(true);
  await page.keyboard.up("Enter");
  await expect.poll(() => visible("needle first"), { timeout: 2500 }).toBe(true);
  await expect(option).toBeFocused();
  const replace = dialog.getByRole("button", { name: "Replace", exact: true });
  await replace.focus();
  await page.keyboard.down("Enter");
  await page.keyboard.down("Enter");
  await expect(body).not.toContainText("changed");
  await page.keyboard.press("Escape");
  await page.keyboard.up("Enter");
  await expect(replace).toBeFocused();
  await expect(body).not.toContainText("changed");
  await replace.press("Enter");
  await expect(body).toContainText("changed first");
  await expect(body).toContainText("needle last");
  await expect.poll(() => visible("needle last")).toBe(true);
  await option.focus();
  await page.keyboard.down("Space");
  await page.keyboard.press("Escape");
  await page.keyboard.up("Space");
  await expect(option).not.toBeChecked();
  await expect(option).toBeFocused();
  await option.press("Space");
  await expect(option).toBeChecked();
  await option.press("Escape");
  await expect(body).toBeFocused();
});
