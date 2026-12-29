/** @fileoverview Writer annotation travel and document-relative placement. */
import { expect, test } from "@playwright/test";

test("Writer follows comment anchors across pages and stops at the first and last notes", /** Exercises real sidebar and document focus. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const body = page.getByLabel("Writer document body", { exact: true });
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  const paragraphs = body.locator("[data-writer-paragraph-id]");
  const add = page.getByRole("button", { name: "Comment", exact: true });
  const notes = page.locator('[data-writer-editing-host="annotation"]');
  const first = notes.first(),
    last = notes.last();
  await body.click({ position: { x: 220, y: 130 } });
  await page.keyboard.insertText("Review paragraph\n".repeat(105));
  await expect(body.locator("[data-writer-page]").nth(2)).toBeVisible();
  await paragraphs.first().click();
  await add.click();
  await expect(first).toBeFocused();
  await page.keyboard.type("Start");
  await page.keyboard.press("Escape");
  await paragraphs.last().click();
  await add.click();
  await expect(notes).toHaveCount(2);
  await expect(last).toBeFocused();
  await page.keyboard.type("End");
  await page.keyboard.press("Control+Alt+PageDown");
  await expect(last).toBeFocused({ timeout: 2000 });
  await expect(first).not.toBeInViewport();
  await expect(last).toBeInViewport();
  await page.keyboard.press("Control+Alt+PageUp");
  await expect(first).toBeFocused();
  await expect(first).toBeInViewport();
  await expect(paragraphs.first()).toBeInViewport();
  await page.keyboard.press("Control+Alt+PageUp");
  await expect(first).toBeFocused();
  await page.keyboard.press("Control+Alt+PageDown");
  await expect(last).toBeFocused();
  await expect(last).toBeInViewport();
  await expect(paragraphs.last()).toBeInViewport();
  await canvas.evaluate(
    /** Scrolls away while the note still owns input. @param element - Canvas. @returns Nothing. */ (
      element,
    ) => {
      element.scrollTop = 0;
    },
  );
  await expect(paragraphs.last()).not.toBeInViewport();
  await page.keyboard.press("Control+PageUp");
  await expect(body).toBeFocused();
  await expect(paragraphs.last()).toBeInViewport({ timeout: 2000 });
  await page.keyboard.insertText("Here");
  await expect(paragraphs.last()).toContainText("Here");
  expect(
    await canvas.evaluate(
      /** Reads the actual viewport. @param element - Canvas. @returns Scroll offset. */ (
        element,
      ) => element.scrollTop,
    ),
  ).toBeGreaterThan(1000);
});

test("Adjacent comment cards stay separate on the same page as their anchors", /** Verifies lane placement after the second note and after resizing. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const body = page.getByLabel("Writer document body", { exact: true });
  await body.click({ position: { x: 220, y: 130 } });
  await page.keyboard.insertText("Paragraph\n".repeat(15));
  const add = page.getByRole("button", { name: "Comment", exact: true });
  for (const label of ["First", "Second"]) {
    await add.click();
    await page.keyboard.type(label);
    await page.keyboard.press("Escape");
  }
  const cards = page.getByRole("complementary", { name: "Comments" }).getByRole("article");
  await expect(cards).toHaveCount(2);
  for (const width of [1200, 980]) {
    await page.setViewportSize({ width, height: 760 });
    const [first, last, paper] = await Promise.all([
      cards.first().boundingBox(),
      cards.last().boundingBox(),
      body.locator("[data-writer-page]").first().boundingBox(),
    ]);
    if (!first || !last || !paper) throw Error("Missing comment or page");
    expect(first.y).toBeGreaterThan(paper.y);
    expect(last.y).toBeGreaterThanOrEqual(first.y + first.height + 7);
    expect(last.y + last.height).toBeLessThan(paper.y + paper.height);
  }
});

test("A crowded Writer margin keeps the active comment accessible", /** Exercises overflow and reverse travel among adjacent notes. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const body = page.getByLabel("Writer document body", { exact: true });
  await body.click({ position: { x: 220, y: 130 } });
  await page.keyboard.insertText("Review");
  const add = page.getByRole("button", { name: "Comment", exact: true });
  const notes = page.locator('[data-writer-editing-host="annotation"]');
  for (let index = 0; index < 19; index++) {
    await add.click();
    await expect(notes.last()).toBeFocused();
    await page.keyboard.insertText(String(index));
    if (index !== 18) await page.keyboard.press("Escape");
  }
  await expect(notes).toHaveCount(19);
  await expect(notes.last()).toBeInViewport();
  await expect(notes.first()).not.toBeInViewport();
  for (let i = 17; i >= 0; i--) {
    await page.keyboard.press("Control+Alt+PageUp");
    await expect(notes.nth(i)).toBeFocused();
  }
  await expect(notes.first()).toBeInViewport();
  await expect(notes.last()).not.toBeInViewport();
});

test("Writer keeps Tab inside a distant comment and returns to its anchor", /** Exercises annotation typing after manual canvas scrolling. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const body = page.getByLabel("Writer document body", { exact: true });
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  await body.click({ position: { x: 220, y: 130 } });
  await page.keyboard.insertText("Review paragraph\n".repeat(105));
  const last = body.locator("[data-writer-paragraph-id]").last();
  await last.click();
  await page.getByRole("button", { name: "Comment", exact: true }).click();
  const note = page.locator('[data-writer-editing-host="annotation"]');
  await expect(note).toBeFocused();
  await page.keyboard.insertText("one");
  await page.keyboard.press("Shift+Tab");
  await expect(note).toBeFocused({ timeout: 1500 });
  await canvas.evaluate(
    /** Moves the visible document away from the active annotation. @param element - Canvas. @returns Nothing. */ (
      element,
    ) => {
      element.scrollTop = 0;
    },
  );
  await expect(note).not.toBeInViewport();
  await page.keyboard.press("Tab");
  await expect(note).toBeFocused({ timeout: 1500 });
  await expect(note).toBeInViewport({ timeout: 2000 });
  await page.keyboard.insertText("two");
  await expect(note).toHaveJSProperty("textContent", "one\ttwo");
  await page.keyboard.press("Control+z");
  await expect(note).toHaveJSProperty("textContent", "one\t");
  await page.keyboard.press("Control+z");
  await expect(note).toHaveJSProperty("textContent", "one");
  await page.keyboard.press("Control+y");
  await expect(note).toHaveJSProperty("textContent", "one\t");
  await page.keyboard.press("Escape");
  await expect(body).toBeFocused();
  await expect(last).toBeInViewport();
  await page.keyboard.insertText("after");
  await expect(last).toContainText("after");
});

for (const action of ["undo", "redo", "long"]) {
  test(`Writer comment caret stays at the edited position after ${action}`, /** Checks the visible annotation line on a later page. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    const body = page.getByLabel("Writer document body", { exact: true });
    const canvas = page.getByRole("region", { name: "Writer document canvas" });
    await body.click({ position: { x: 220, y: 130 } });
    await page.keyboard.insertText("Review paragraph\n".repeat(105));
    await body.locator("[data-writer-paragraph-id]").last().click();
    await page.getByRole("button", { name: "Comment", exact: true }).click();
    const note = page.locator('[data-writer-editing-host="annotation"]');
    await expect(note).toBeFocused();
    const prefix = action === "long" ? "A long comment to review. ".repeat(120) : "Review";
    await page.keyboard.insertText(prefix);
    await page.keyboard.insertText("!");
    if (action !== "long") {
      await page.keyboard.press("Control+z");
      await expect(note).toHaveJSProperty("textContent", prefix);
      if (action === "redo") await page.keyboard.press("Control+y");
    }
    await page.keyboard.insertText("?");
    await expect(note).toHaveJSProperty("textContent", prefix + (action === "undo" ? "?" : "!?"), {
      timeout: 1800,
    });
    await expect
      .poll(
        /** Checks the caret against both scrollports. @returns Whether the line is visible. */ () =>
          note.evaluate(
            /** Measures the DOM selection. @param el - Comment editor. @returns Visibility. */ (
              el,
            ) => {
              const selection = el.ownerDocument.getSelection();
              if (!selection?.rangeCount || !el.contains(selection.focusNode)) return false;
              const rect = selection.getRangeAt(0).getBoundingClientRect();
              if (!rect.height) return false;
              for (let parent = el.parentElement; parent; parent = parent.parentElement) {
                if (getComputedStyle(parent).overflowY === "visible") continue;
                const bounds = parent.getBoundingClientRect();
                if (rect.top < bounds.top - 1 || rect.bottom > bounds.bottom + 1) return false;
              }
              return rect.top >= 0 && rect.bottom <= innerHeight;
            },
          ),
        { timeout: 2000 },
      )
      .toBe(true);
    expect(await canvas.evaluate((el) => el.scrollTop)).toBeGreaterThan(1000);
  });
}

for (const [key, expected] of [
  ["ArrowLeft", "oneab?cdef"],
  ["ArrowRight", "oneabcd?ef"],
  ["Control+b", "oneab?"],
] as const) {
  test(`Writer comment selection moves from the active end after ${key}`, /** Exercises a backwards selection on the second line. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    await page
      .getByLabel("Writer document body", { exact: true })
      .click({ position: { x: 220, y: 130 } });
    await page.getByRole("button", { name: "Comment", exact: true }).click();
    const note = page.locator('[data-writer-editing-host="annotation"]');
    await expect(note).toBeFocused();
    await page.keyboard.insertText("one\nabcdef");
    for (let i = 0; i < 3; i++) await page.keyboard.press("Shift+ArrowLeft");
    await page.keyboard.press(key);
    if (key === "Control+b") await page.keyboard.press("Shift+ArrowLeft");
    await page.keyboard.insertText("?");
    await expect(note).toHaveJSProperty("textContent", expected, { timeout: 1800 });
  });
}

test("Writer comment selection crosses paragraphs and advances over a whole emoji", /** Moves from a forward selection in a multiline note. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page
    .getByLabel("Writer document body", { exact: true })
    .click({ position: { x: 220, y: 130 } });
  await page.getByRole("button", { name: "Comment", exact: true }).click();
  const note = page.locator('[data-writer-editing-host="annotation"]');
  await expect(note).toBeFocused();
  await page.keyboard.insertText("one\na😀b");
  await page.keyboard.press("Control+Home");
  await page.keyboard.press("Control+Shift+End");
  await expect
    .poll(() => note.evaluate(() => document.getSelection()?.toString().replace(/\s/g, "")))
    .toBe("onea😀b");
  await page.keyboard.press("Control+Home");
  for (let i = 0; i < 5; i++) await page.keyboard.press("Shift+ArrowRight");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.insertText("?");
  await expect(note).toHaveJSProperty("textContent", "onea😀?b", { timeout: 1800 });
});

test("Writer formats the comment word under the caret and retains the insertion point", /** Exercises formatting and replay without selecting the word. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page
    .getByLabel("Writer document body", { exact: true })
    .click({ position: { x: 220, y: 130 } });
  await page.getByRole("button", { name: "Comment", exact: true }).click();
  const note = page.locator('[data-writer-editing-host="annotation"]');
  await expect(note).toBeFocused();
  await page.keyboard.insertText("Start\nCheck review.");
  for (let i = 0; i < 4; i++) await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("Control+b");
  const word = note.getByText("review", { exact: true });
  await expect(word).toHaveCSS("font-weight", "700", { timeout: 2000 });
  await page.keyboard.press("Control+z");
  await expect(note).toHaveJSProperty("textContent", "StartCheck review.");
  await expect(word).toHaveCount(0);
  await page.keyboard.press("Control+y");
  await expect(word).toHaveCSS("font-weight", "700");
  await page.keyboard.insertText("X");
  await expect(note.getByText("revXiew", { exact: true })).toHaveCSS("font-weight", "700");
});
