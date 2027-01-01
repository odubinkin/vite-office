/** @fileoverview Checks that provisional pagination cannot clamp a scrolled Writer canvas. */
import { expect, test, type Page } from "@playwright/test";
import { selectBrowserTableRow } from "../test-support/table-mouse-e2e";
import { reverseWriterPageStep } from "../test-support/writer-page-keys";
import { hoverBrowserMenuItem, openBrowserMenu } from "../test-support/menu-pointer-e2e";

test("adding a comment to a long paragraph retains the body viewport", /** Exercises a real reflow while focus changes. @param root0 - Fixture. @param root0.page - Browser. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  const body = page.getByLabel("Writer document body", { exact: true });
  await body.click({ position: { x: 220, y: 130 } });
  await page.keyboard.insertText("Long paragraph\n".repeat(105));
  await expect(body.locator("[data-writer-page]").nth(2)).toBeVisible();
  await body.locator("[data-writer-paragraph-id]").last().click();
  const scroll = /** Reads the browser viewport offset. @returns Current scroll position. */ () =>
    canvas.evaluate(
      /** Reads actual layout. @param element - Writer canvas. @returns Offset. */ (element) =>
        element.scrollTop,
    );
  const before = await scroll();
  expect(before).toBeGreaterThan(1000);
  await page.getByRole("button", { name: "Comment", exact: true }).click();
  await expect(page.locator('[data-writer-editing-host="annotation"]')).toBeFocused();
  await page.keyboard.type("Review");
  await page.keyboard.press("Escape");
  await expect(body).toBeFocused();
  expect(await scroll()).toBe(before);
});

test("typing and redoing a multi-page insertion reveal the actual caret line", /** Checks caret bounds against the clipped document canvas after repagination. @param fixtures - Browser fixture. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  const body = page.getByLabel("Writer document body", { exact: true });
  await body.click({ position: { x: 220, y: 130 } });
  const visible =
    /** Reads the projected insertion line in the actual scroll port. @returns Whether the insertion line is visible. */ () =>
      canvas.evaluate(
        /** Reads a collapsed range at the selection focus. @param element - Canvas. @returns Visible caret. */ (
          element,
        ) => {
          const sel = element.ownerDocument.getSelection();
          if (!sel?.focusNode || !element.contains(sel.focusNode)) return false;
          const range = element.ownerDocument.createRange();
          range.setStart(sel.focusNode, sel.focusOffset);
          range.collapse(true);
          const rect = range.getBoundingClientRect(),
            clip = element.getBoundingClientRect();
          return rect.height > 0 && rect.top >= clip.top && rect.bottom <= clip.bottom;
        },
      );
  await page.keyboard.insertText("Printed line\n".repeat(112) + "Last line");
  await expect(body.locator("[data-writer-page]").nth(2)).toBeVisible();
  await expect.poll(visible, { timeout: 3000 }).toBe(true);
  await page.keyboard.press("Control+z");
  await expect(body).not.toContainText("Last line");
  await page.keyboard.press("Control+y");
  await expect(body).toContainText("Last line");
  await expect.poll(visible, { timeout: 3000 }).toBe(true);
  await page.keyboard.insertText("!");
  await expect(body).toContainText("Last line!");
  await expect.poll(visible).toBe(true);
});
test("editing and formatting on a later page leave the same visible line in place", /** Checks Writer selection and scroll after commands in a split paragraph. @param fixtures - Browser fixture. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  const body = page.getByLabel("Writer document body", { exact: true });
  await body.click({ position: { x: 220, y: 130 } });
  await page.keyboard.insertText("Rendered line\n".repeat(110) + "Current line");
  const last = body.locator("[data-writer-paragraph-id]").last();
  await expect(last).toContainText("Current line");
  await last.click({ position: { x: 15, y: 10 } });
  await page.keyboard.press("End");
  const top = /** Reads scroll position. @returns Canvas offset. */ () =>
    canvas.evaluate(
      /** Reads scroll. @param el - Canvas. @returns Scroll position. */ (el) => el.scrollTop,
    );
  await canvas.evaluate(
    /** Positions the entire line inside the canvas. @param el - Document canvas. @returns Nothing. */ (
      el,
    ) => {
      el.scrollTop -= 65;
    },
  );
  const before = await top();
  expect(before).toBeGreaterThan(1000);
  await page.keyboard.insertText("!");
  await expect(last).toContainText("!");
  expect(await top()).toBe(before);
  await page.keyboard.press("Shift+Home");
  await page
    .getByRole("toolbar", { name: "Writer formatting toolbar" })
    .getByRole("button", { name: "Bold", exact: true })
    .click();
  await expect(last.locator("strong")).toContainText("!");
  expect(await top()).toBe(before);
  for (const label of ["Undo", "Redo"]) {
    await page.getByRole("button", { name: label, exact: true }).click();
    await expect(last.locator("strong")).toHaveCount(label === "Undo" ? 0 : 1);
    expect(await top()).toBe(before);
  }
});

test("toolbar redo brings a restored insertion back into view", /** Checks undo and redo on the standard toolbar after the body shrinks. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const body = page.getByLabel("Writer document body", { exact: true });
  await body.click({ position: { x: 220, y: 130 } });
  await page.keyboard.insertText("Body line\n".repeat(110) + "Restored text");
  const end = body.locator("[data-writer-paragraph-id]").last();
  await expect(end).toContainText("Restored text");
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(body).not.toContainText("Restored text");
  const redo = page.getByRole("button", { name: "Redo", exact: true });
  await redo.click();
  await expect(end).toContainText("Restored text");
  await expect(end).toBeInViewport({ timeout: 3000 });
  await expect(body).toBeFocused();
});
test("a new empty paragraph scrolls into view on a narrow screen", /** Checks a body caret with no text rect. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 640 });
  await page.goto("/writer");
  const body = page.getByLabel("Writer document body", { exact: true });
  await body.click({ position: { x: 180, y: 130 } });
  await page.keyboard.insertText("Paragraph\n".repeat(80) + "End");
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  await expect
    .poll(
      /** Waits for the insertion to scroll. @returns Offset. */ () =>
        canvas.evaluate(
          /** Reads scroll. @param el - Document canvas. @returns Offset. */ (el) => el.scrollTop,
        ),
    )
    .toBeGreaterThan(600);
  await canvas.evaluate(
    /** Scrolls away from the active caret. @param el - Document canvas. @returns Nothing. */ (
      el,
    ) => {
      el.scrollTop = 0;
    },
  );
  await page.keyboard.press("Enter");
  const empty = body.locator("[data-writer-paragraph-id]").last();
  await expect(empty).toHaveText("");
  await expect(empty).toBeInViewport({ timeout: 3000 });
  await page.keyboard.insertText("Next");
  await expect(empty).toHaveText("Next");
});

test("editing a clipped caret leaves Writer's default thirty percent scroll margin", /** Checks the native CalcPt offset against a real split paragraph. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const body = page.getByLabel("Writer document body", { exact: true });
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  await body.click({ position: { x: 220, y: 130 } });
  await page.keyboard.insertText("Printed line\n".repeat(112) + "Last");
  const end = body.locator("[data-writer-paragraph-id]").last();
  await expect(end).toContainText("Last");
  await end.click();
  await page.keyboard.press("End");
  const offset =
    /** Reads the caret line as a fraction of canvas height. @returns Relative top. */ () =>
      canvas.evaluate(
        /** Measures the current caret. @param el - Canvas. @returns Distance to top. */ (el) => {
          const rect = el.ownerDocument.getSelection()?.getRangeAt(0).getBoundingClientRect();
          if (!rect?.height) throw Error("No painted insertion line");
          return (rect.top - el.getBoundingClientRect().top) / el.clientHeight;
        },
      );
  await canvas.evaluate(
    /** Clips only the top of the caret. @param el - Document canvas. @returns Nothing. */ (el) => {
      const rect = el.ownerDocument.getSelection()?.getRangeAt(0).getBoundingClientRect();
      if (!rect?.height) throw Error("No painted insertion line");
      el.scrollTop += rect.top - el.getBoundingClientRect().top + 3;
    },
  );
  expect(await offset()).toBeLessThan(0);
  await page.keyboard.insertText("!");
  await expect(end).toContainText("!");
  await expect.poll(offset).toBeCloseTo(0.3, 2);
});

test("document shortcuts reveal the moving end across physical pages", /** Checks navigation through a split paragraph without typing after the move. @param fixtures - Browser fixture. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const body = page.getByLabel("Writer document body", { exact: true });
  await body.click({ position: { x: 220, y: 130 } });
  await page.keyboard.insertText("First\n" + "Printed line\n".repeat(112) + "Last");
  const pages = body.locator("[data-writer-page]");
  await expect(pages.nth(2)).toBeVisible();
  const position =
    /** Reads the visible focus line relative to its physical page. @returns Page index or minus one if clipped. */ () =>
      pages.evaluateAll(
        /** Checks the focus independently of selection direction. @param elements - Physical pages. @returns Index. */ (
          elements,
        ) => {
          const selection = window.getSelection();
          const node = selection?.focusNode;
          const canvas = elements[0]?.closest('[data-layout-mode="paged"]');
          if (!node || !selection || !canvas) return -1;
          const range = document.createRange();
          range.setStart(node, selection.focusOffset);
          range.collapse(true);
          const rect = range.getBoundingClientRect(),
            clip = canvas.getBoundingClientRect();
          if (!rect.height || rect.top < clip.top || rect.bottom > clip.bottom) return -1;
          return elements.findIndex(
            /** Locates the moving endpoint. @param element - Page. @returns Whether this page owns the focus. */ (
              element,
            ) => element.contains(node),
          );
        },
      );
  const last = (await pages.count()) - 1;
  await expect.poll(position).toBe(last);
  await page.keyboard.press("Control+Shift+Home");
  await expect.poll(position).toBe(0);
  await page.keyboard.press("Control+End");
  await expect.poll(position).toBe(last);
});

test("Navigator reveals the bookmarked line inside a large paragraph after manual scrolling", /** Checks the exact focus line and native downward scroll allowance. @param fixtures - Browser fixture. @param fixtures.page - Writer workspace. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1200, height: 475 });
  await page.goto("/writer");
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  const editor = page.getByRole("textbox", { name: "Writer document text" });
  await editor.fill("ordinary words ".repeat(144) + "Bookmark");
  await page.keyboard.press("Control+End");
  await page
    .getByRole("toolbar", { name: "Writer standard toolbar" })
    .getByRole("button", { name: /Bookmark/ })
    .click();
  const dialog = page.getByRole("dialog", { name: "Bookmark", exact: true });
  await dialog.getByLabel("Name", { exact: true }).fill("Destination");
  await dialog.getByRole("button", { name: "Insert", exact: true }).click();
  await expect(dialog).toBeHidden();
  await page.keyboard.press("Control+Home");
  await canvas.evaluate(
    /** Scrolls independently of the document point. @param el - Canvas. @returns Nothing. */ (
      el,
    ) => {
      el.scrollTop = 0;
    },
  );
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  await navigator.getByRole("treeitem", { name: "Destination", exact: true }).dblclick();
  await expect
    .poll(
      /** Measures the actual line rather than its enclosing paragraph. @returns Relative caret bottom. */ () =>
        canvas.evaluate(
          /** Reads the on-screen insertion location. @param el - Canvas. @returns Fraction of viewport height. */ (
            el,
          ) => {
            const selection = el.ownerDocument.getSelection();
            if (!selection?.focusNode || !el.contains(selection.focusNode)) return -1;
            const line = selection.getRangeAt(0).getBoundingClientRect();
            return (line.bottom - el.getBoundingClientRect().top) / el.clientHeight;
          },
        ),
      { timeout: 3000 },
    )
    .toBeCloseTo(0.7, 1);
});

test("Navigator returns to the start of a tall table from a later cell", /** Keeps the beginning of the target cell visible on upward navigation. @param fixtures - Browser fixture. @param fixtures.page - Writer workspace. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1200, height: 480 });
  await page.goto("/writer");
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  await page.getByRole("button", { name: "Insert Table" }).click();
  await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
  const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  await first.click();
  await page.keyboard.insertText("Tall cell ".repeat(145));
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.insertText("Later row");
  await expect
    .poll(
      /** Reads the actual canvas. @returns Offset. */ () =>
        canvas.evaluate(
          /** Reads vertical scroll. @param el - Canvas. @returns Pixels. */ (el) => el.scrollTop,
        ),
    )
    .toBeGreaterThan(250);
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  await navigator.getByRole("treeitem", { name: "Table1", exact: true }).dblclick();
  await expect
    .poll(
      /** Verifies the active line is visible. @returns Caret visibility. */ () =>
        canvas.evaluate(
          /** Checks focus against the actual canvas bounds. @param el - Scrollport. @returns Visibility. */ (
            el,
          ) => {
            const selection = el.ownerDocument.getSelection();
            if (!selection?.focusNode || !el.contains(selection.focusNode)) return false;
            const line = selection.getRangeAt(0).getBoundingClientRect();
            const clip = el.getBoundingClientRect();
            return line.height > 0 && line.top >= clip.top && line.bottom <= clip.bottom;
          },
        ),
      { timeout: 3000 },
    )
    .toBe(true);
});

test("Writer screen travel preserves the selection when the entire document fits", /** Checks SwView's lower page limit. @param fixtures - Browser. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1100, height: 1313 });
  await page.goto("/writer");
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  const body = page.getByLabel("Writer document body", { exact: true });
  await body.click({ position: { x: 220, y: 130 } });
  await page.keyboard.insertText("First paragraph\n" + "A\n".repeat(43) + "Last");
  await page.keyboard.press("Control+Home");
  await page.keyboard.press("Shift+ArrowRight");
  const height = await body.evaluate(
    /** Measures the page grid without the canvas padding. @param host - Editor. @returns Height. */ (
      host,
    ) => host.getBoundingClientRect().height,
  );
  expect(
    await canvas.evaluate(
      /** Reads the visible document height. @param node - Canvas. @returns Height. */ (node) =>
        node.clientHeight,
    ),
  ).toBeGreaterThan(height);
  const selected = /** Reads the active range. @returns Selected text. */ () =>
    page.evaluate(
      /** Reads the selection. @returns Text. */ () => window.getSelection()?.toString(),
    );
  expect(await selected()).toBe("F");
  await page.keyboard.press("Shift+PageDown");
  expect(await selected()).toBe("F");
  await page.keyboard.press("PageDown");
  expect(await selected()).toBe("F");
});

for (const split of [false, true]) {
  test(
    "Writer first character arrow after Ctrl+Home in " +
      (split ? "a split paragraph" : "short text"),
    /** Checks where subsequent typing lands. @param fixtures - Browser. @returns Completion. */ async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1100, height: 560 });
      await page.goto("/writer");
      const body = page.getByLabel("Writer document body", { exact: true });
      await body.click({ position: { x: 220, y: 130 } });
      await page.keyboard.insertText(
        "First paragraph" + (split ? "\n" + "A\n".repeat(130) : "") + "Last🙂",
      );
      if (split) await expect(body.locator("[data-writer-page]").nth(2)).toBeVisible();
      await page.keyboard.press("Control+Home");
      await page.keyboard.press("ArrowRight");
      await expect(body.locator("[data-writer-page]").first()).toBeInViewport();
      await page.keyboard.type("!");
      await expect(body).toContainText("F!irst paragraph", { timeout: 2000 });
      await page.keyboard.press("Control+End");
      await page.keyboard.press("ArrowLeft");
      await expect(body.locator("[data-writer-page]").last()).toBeInViewport();
      await page.keyboard.type("?");
      await expect(body).toContainText("Last?🙂", { timeout: 2000 });
    },
  );
}

test("Writer screen travel reverses before the next paint", /** Checks the insertion point after two rapid keystrokes. @param fixtures - Browser. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1100, height: 560 });
  await page.goto("/writer");
  const body = page.getByLabel("Writer document body", { exact: true });
  await body.click({ position: { x: 220, y: 130 } });
  await page.keyboard.insertText("First paragraph\n" + "A\n".repeat(130));
  await expect(body.locator("[data-writer-page]").nth(2)).toBeVisible();
  await page.keyboard.press("Control+Home");
  await expect(body.locator("[data-writer-page]").first()).toBeInViewport();
  await page.keyboard.press("End");
  const offset = /** Reads the actual paragraph offset. @returns Active index. */ () =>
    page.evaluate(
      /** Reads the focus endpoint. @returns Character position. */ () =>
        window.getSelection()?.focusOffset,
    );
  expect(await offset()).toBe("First paragraph".length);
  expect(await reverseWriterPageStep(page)).toBeTruthy();
  expect(await offset()).toBe("First paragraph".length);
  await page.keyboard.type("!");
  await expect(body).toContainText("First paragraph!", { timeout: 2500 });
});

test("Writer screen travel follows the native page step and returns to the saved caret", /** Checks the projected content coordinate and selection anchor. @param fixtures - Browser. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1100, height: 560 });
  await page.goto("/writer");
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  const body = page.getByLabel("Writer document body", { exact: true });
  await body.click({ position: { x: 220, y: 130 } });
  await page.keyboard.insertText("First paragraph\n" + "A\n".repeat(130));
  await expect(body.locator("[data-writer-page]").nth(2)).toBeVisible();
  await page.keyboard.press("Control+Home");
  await page.keyboard.press("ArrowRight");
  const read =
    /** Reads physical coordinates independently of document scrolling. @returns Content and view. */ () =>
      canvas.evaluate(
        /** Measures the actual focus range. @param host - Canvas. @returns Caret and canvas coordinates. */ (
          host,
        ) => {
          const selection = window.getSelection();
          if (!selection?.focusNode) throw new Error("Missing body focus");
          const range = document.createRange();
          range.setStart(selection.focusNode, selection.focusOffset);
          range.collapse(true);
          const rect = range.getBoundingClientRect();
          return {
            start: selection.anchorOffset,
            end: selection.focusOffset,
            collapsed: selection.isCollapsed,
            y: rect.top + rect.height / 2 - host.getBoundingClientRect().top + host.scrollTop,
            height: host.clientHeight,
            line: rect.height,
            scroll: host.scrollTop,
          };
        },
      );
  await expect.poll(async () => (await read()).scroll).toBeLessThan(130);
  const before = await read();
  await page.keyboard.press("Shift+PageDown");
  const after = await read();
  expect(after.collapsed).toBe(false);
  expect(after.start).toBe(before.start);
  expect(Math.abs(after.y - before.y - before.height * 0.85)).toBeLessThan(before.line);
  await body.evaluate(
    /** Routes an IME-owned key without losing the return position. @param host - Editor. @returns Nothing. */ (
      host,
    ) => {
      host.dispatchEvent(new KeyboardEvent("keydown", { key: "Process", bubbles: true }));
    },
  );
  await page.keyboard.press("Shift+PageUp");
  await expect.poll(async () => (await read()).y).toBe(before.y);
  expect((await read()).collapsed).toBe(true);
  expect((await read()).end).toBe(before.end);
  // A short destination line cannot supply the saved horizontal position.
  await page.keyboard.press("End");
  const original = await read();
  await page.keyboard.press("PageDown");
  expect((await read()).y).toBeGreaterThan(original.y);
  await page.keyboard.press("Control");
  await page.keyboard.press("PageUp");
  await expect.poll(async () => (await read()).y).toBe(original.y);
  expect((await read()).end).toBe(original.end);

  // SwView::OuterResizePixel discards the saved positions for the old viewport.
  await page.keyboard.press("Control+Home");
  await page.keyboard.press("PageDown");
  const middle = await read();
  await canvas.evaluate(
    /** Centers the caret. @param host - Canvas. @param y - Document position. */ (host, y) => {
      host.scrollTop = y - host.clientHeight / 2;
    },
    middle.y,
  );
  await page.keyboard.press("PageDown");
  const lower = await read();
  expect(lower.y).toBeGreaterThan(middle.y);
  await page.setViewportSize({ width: 1100, height: 820 });
  await expect.poll(async () => (await read()).height).toBeGreaterThan(lower.height);
  const resized = await read();
  const nearTop = resized.y - resized.scroll - resized.line / 2 < resized.height * 0.15;
  const expected = resized.y - resized.height * (nearTop ? 0.7 : 0.85);
  expect(expected).toBeLessThan(middle.y - middle.line);
  await page.keyboard.press("PageUp");
  await expect.poll(async () => Math.abs((await read()).y - expected)).toBeLessThan(middle.line);
});

test("Writer physical page shortcut uses the first visible page for a horizontally clipped caret", /** Checks both axes on a narrow canvas. @param fixtures - Browser. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 410, height: 740 });
  await page.goto("/writer");
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  const body = page.getByLabel("Writer document body", { exact: true });
  await body.click({ position: { x: 200, y: 130 } });
  await page.keyboard.insertText("Printed line\n".repeat(135));
  const pages = body.locator("[data-writer-page]");
  await expect(pages.nth(2)).toBeVisible();
  await page.keyboard.press("Control+Home");
  await page.keyboard.press("Alt+PageDown");
  const current = /** Reads the projected physical page. @returns Page number. */ () =>
    page.evaluate(
      /** Reads the focus frame. @returns Page attribute. */ () => {
        const node = getSelection()?.focusNode;
        return (node instanceof Element ? node : node?.parentElement)
          ?.closest("[data-writer-page]")
          ?.getAttribute("data-writer-page");
      },
    );
  await expect.poll(current).toBe("2");
  await expect(pages.nth(1)).toBeInViewport();
  const scroll = await canvas.evaluate(
    /** Clips the caret horizontally while leaving two consecutive pages visible. @param host - View. @returns Horizontal offset. */ (
      host,
    ) => {
      const second = host.querySelector('[data-writer-page="2"]');
      if (!second) throw new Error("Missing second page");
      host.scrollTop += second.getBoundingClientRect().top - host.getBoundingClientRect().top - 80;
      host.scrollLeft = host.scrollWidth;
      return host.scrollLeft;
    },
  );
  expect(scroll).toBeGreaterThan(200);
  await expect(pages.first()).toBeInViewport();
  await page.keyboard.press("Alt+PageDown");
  await expect(pages.first()).not.toBeInViewport({ timeout: 3000 });
  expect(await current()).toBe("2");
  expect(
    await canvas.evaluate(
      /** Checks the horizontal origin. @param host - Canvas. @returns Left offset. */ (host) =>
        host.scrollLeft,
    ),
  ).toBe(scroll);
});

test("Writer screen travel starts from the viewport centre after manual scrolling", /** Verifies that offscreen selection geometry does not pull the document to its beginning. @param fixtures - Browser. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1200, height: 560 });
  await page.goto("/writer");
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  const body = page.getByLabel("Writer document body", { exact: true });
  await body.click({ position: { x: 220, y: 130 } });
  await page.keyboard.insertText("one two three four five six seven eight nine ".repeat(340));
  await expect(body.locator("[data-writer-page]").nth(2)).toBeVisible();
  await page.keyboard.press("Control+Home");
  await expect(body.locator("[data-writer-page]").first()).toBeInViewport();
  const expected = await canvas.evaluate(
    /** Scrolls to the second page without moving the caret. @param host - Canvas. @returns Target y coordinate. */ (
      host,
    ) => {
      const second = host.querySelector('[data-writer-page="2"]');
      if (!second) throw new Error("Missing follow");
      host.scrollTop += second.getBoundingClientRect().top - host.getBoundingClientRect().top;
      return host.scrollTop + host.clientHeight * 1.35;
    },
  );
  await page.keyboard.press("PageDown");
  const result = await canvas.evaluate(
    /** Reads the caret measured relative to the document. @param host - Canvas. @returns Current document ordinate. */ (
      host,
    ) => {
      const selection = window.getSelection();
      if (!selection?.focusNode) throw new Error("Missing focus");
      const range = document.createRange();
      range.setStart(selection.focusNode, selection.focusOffset);
      // A collapsed range at a soft wrap also has the previous line's trailing edge.
      // Measure the glyph the caret precedes, independently of the editor's rectangle choice.
      range.setEnd(selection.focusNode, selection.focusOffset + 1);
      const rect = range.getBoundingClientRect();
      const frame = range.startContainer.parentElement?.closest("[data-writer-paragraph-id]");
      if (!frame) throw new Error("Missing target paragraph");
      return {
        inline: rect.left - frame.getBoundingClientRect().left,
        y: rect.top + rect.height / 2 - host.getBoundingClientRect().top + host.scrollTop,
        line: rect.height,
      };
    },
  );
  expect(result.inline).toBeLessThan(2);
  expect(Math.abs(result.y - expected)).toBeLessThan(result.line / 2);
});

test("Writer word deletion retains the visible caret on the final page", /** Verifies word removal and undo in a split paragraph. @param fixtures - Browser fixture. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  const body = page.getByLabel("Writer document body", { exact: true });
  await body.click({ position: { x: 220, y: 130 } });
  await page.keyboard.insertText("Long paragraph\n".repeat(105) + "last word");
  const scroll = /** Reads the viewport. @returns Offset. */ () =>
    canvas.evaluate(
      /** Returns scroll. @param el - Canvas. @returns Offset. */ (el) => el.scrollTop,
    );
  await expect.poll(scroll).toBeGreaterThan(1000);
  const before = await scroll();
  await page.keyboard.press("Control+Backspace");
  await expect(body).not.toContainText("last w", { timeout: 2500 });
  await expect(body).toContainText("last");
  expect(await scroll()).toBe(before);
  await page.keyboard.press("Control+z");
  await expect(body).toContainText("last word");
  expect(await scroll()).toBe(before);
});

for (const target of ["body", "table"] as const) {
  /** Positions the insertion point at the end of the last line. @param page - Writer window. @returns Active paragraph and passive scroll helper. */
  async function laterLine(page: Page) {
    await page.goto("/writer");
    const canvas = page.getByRole("region", { name: "Writer document canvas" });
    const body = page.getByLabel("Writer document body", { exact: true });
    await body.click({ position: { x: 220, y: 130 } });
    await page.keyboard.insertText("Earlier page\n".repeat(115) + "Earlier line");
    const last = body.locator("[data-writer-paragraph-id]").last();
    await expect(last).toContainText("Earlier line");
    await page.keyboard.press("Control+End");
    await page.keyboard.press("Enter");
    if (target === "table") {
      await page.getByRole("button", { name: "Insert Table", exact: true }).click();
      await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
      await page.getByLabel("Row 2 column 1 paragraph 1", { exact: true }).click();
    }
    await page.keyboard.insertText("Last line");
    const line =
      target === "table" ? page.getByLabel("Row 2 column 1 paragraph 1", { exact: true }) : last;
    await expect(line).toContainText("Last line", { timeout: 1800 });
    /** Scrolls away without moving the native point or mark. @returns Completion. */
    async function scrollAway() {
      await canvas.evaluate(
        /** Moves the viewport without changing the selection. @param el - Canvas. @returns Nothing. */ (
          el,
        ) => {
          el.scrollTop = 0;
        },
      );
      await expect(line).not.toBeInViewport();
    }
    return { body, line, scrollAway };
  }

  test(`Writer bookmark navigation reveals the ${target} destination while the dialog stays open`, /** Checks repeated activation and editing at the destination. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    const { body, line, scrollAway } = await laterLine(page);
    if (target === "body") for (let i = 0; i < 4; i++) await page.keyboard.press("Shift+ArrowLeft");
    const open = page
      .getByRole("toolbar", { name: "Writer standard toolbar" })
      .getByRole("button", { name: /Bookmark/ });
    const dialog = page.getByRole("dialog", { name: "Bookmark", exact: true });
    await open.click();
    await dialog.getByLabel("Name", { exact: true }).fill("Destination");
    await dialog.getByRole("button", { name: "Insert", exact: true }).click();
    await expect(dialog).toBeHidden();
    await scrollAway();
    await open.click();
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(body).toBeFocused();
    await expect(line).not.toBeInViewport();
    await expect(page.getByRole("region", { name: "Writer document canvas" })).toHaveJSProperty(
      "scrollTop",
      0,
    );
    await page.keyboard.press("Control+Home");
    await scrollAway();
    await open.click();
    const list = dialog.getByRole("listbox", { name: "Existing bookmarks" });
    await list.selectOption("Destination");
    const go = dialog.getByRole("button", { name: "Go to", exact: true });
    await go.click();
    await expect(line).toBeInViewport({ timeout: 2200 });
    await expect(go).toBeFocused();
    await scrollAway();
    await list.press("Enter");
    await expect(line).toBeInViewport({ timeout: 2200 });
    await expect(list).toBeFocused();
    await dialog.getByRole("button", { name: "Close", exact: true }).last().click();
    await expect(body).toBeFocused();
    await page.keyboard.type("!");
    await expect(line).toContainText(target === "body" ? "Last !" : "Last line!");
  });

  test(`Writer follows hyperlink formatting in the ${target} only after acceptance`, /** Checks link edits without changing text or the selected range. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    const { body, line, scrollAway } = await laterLine(page);
    for (let i = 0; i < 4; i++) await page.keyboard.press("Shift+ArrowLeft");
    const hyperlink = page.getByRole("button", { name: "Hyperlink", exact: true });
    const link = line.getByRole("link", { name: "line", exact: true });
    const url = page.getByRole("textbox", { name: "URL", exact: true });
    const first = "https://example.test/first",
      second = "https://example.test/second";
    for (const address of [undefined, first, second]) {
      await scrollAway();
      await hyperlink.click();
      await url.fill(address ?? first);
      await page.getByRole("button", { name: address ? "Apply" : "Cancel", exact: true }).click();
      await expect(body).toBeFocused({ timeout: 2500 });
      if (!address) {
        await expect(link).toHaveCount(0);
        await expect(line).not.toBeInViewport();
        continue;
      }
      await expect(link).toHaveAttribute("href", address);
      await expect(line).toBeInViewport({ timeout: 2500 });
      expect(await page.evaluate(() => getSelection()?.toString())).toBe("line");
    }
    for (const [command, address] of [
      ["Undo", first],
      ["Redo", second],
    ] as const) {
      await scrollAway();
      await page.getByRole("button", { name: command, exact: true }).click();
      await expect(link).toHaveAttribute("href", address);
      await expect(line).toBeInViewport({ timeout: 2500 });
      await expect(body).toBeFocused();
    }
    await page.keyboard.type("X");
    await expect(line).toHaveText("Last X");
  });

  test(`Writer resumes ${target} editing after Character on a later page`, /** Checks both dismissal paths and the original selected range. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    const { body, line, scrollAway } = await laterLine(page);
    const canvas = page.getByRole("region", { name: "Writer document canvas" });
    await page.keyboard.press("Shift+ArrowLeft");
    const before = await canvas.evaluate((el) => el.scrollTop);
    expect(before).toBeGreaterThan(1000);
    for (const accept of [false, true]) {
      if (accept) await scrollAway();
      await openBrowserMenu(page, "Format");
      await page.getByRole("menuitem", { name: "Character…", exact: true }).click();
      const dialog = page.getByRole("dialog", { name: "Character", exact: true });
      await dialog.getByRole("spinbutton", { name: "Size", exact: true }).fill("18");
      if (accept) await dialog.getByRole("button", { name: "OK", exact: true }).click();
      else await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(body).toBeFocused({ timeout: 1800 });
      await expect(line).toBeInViewport({ timeout: 1800 });
      if (!accept) expect(await canvas.evaluate((el) => el.scrollTop)).toBe(before);
    }
    const formatted = line.getByText("e", { exact: true });
    await expect(formatted).toHaveCSS("font-size", "24px", { timeout: 1800 });
    for (const key of ["Control+z", "Control+y"]) {
      await scrollAway();
      await page.keyboard.press(key);
      await expect(line).toBeInViewport({ timeout: 2000 });
      if (key === "Control+z") await expect(formatted).toHaveCount(0, { timeout: 1800 });
      else await expect(formatted).toHaveCSS("font-size", "24px", { timeout: 1800 });
    }
    await page.keyboard.type("Z");
    await expect(line).toHaveText("Last linZ", { timeout: 1800 });
  });

  for (const tab of ["Borders", "Tabs"]) {
    test(`Writer reveals the ${target} caret after paragraph ${tab} and history`, /** Checks paragraph-only geometry changes without moving the point. @param fixtures - Playwright fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
      page,
    }) => {
      const { body, line, scrollAway } = await laterLine(page);
      await scrollAway();
      await openBrowserMenu(page, "Format");
      await page.getByRole("menuitem", { name: "Paragraph…", exact: true }).click();
      const dialog = page.getByRole("dialog", { name: "Paragraph", exact: true });
      await dialog.getByRole("tab", { name: tab, exact: true }).click();
      if (tab === "Borders")
        await dialog.getByRole("button", { name: "All Four Borders", exact: true }).click();
      else {
        await dialog.getByRole("combobox", { name: "Position", exact: true }).fill("2.54 cm");
        await dialog.getByRole("button", { name: "New", exact: true }).click();
      }
      await dialog.getByRole("button", { name: "OK", exact: true }).click();
      await expect(dialog).toBeHidden();
      await expect(body).toBeFocused();
      await expect(line).toBeInViewport({ timeout: 2500 });
      for (const name of ["Undo", "Redo"]) {
        await scrollAway();
        await page.getByRole("button", { name, exact: true }).click();
        await expect(line).toHaveText("Last line");
        await expect(line).toBeInViewport({ timeout: 2500 });
      }
      await scrollAway();
      await openBrowserMenu(page, "Format");
      await page.getByRole("menuitem", { name: "Paragraph…", exact: true }).click();
      await dialog.getByRole("button", { name: "Cancel", exact: true }).click();
      await expect(body).toBeFocused();
      await expect(line).not.toBeInViewport();
      await page.keyboard.insertText("!");
      await expect(line).toHaveText("Last line!");
      await expect(line).toBeInViewport();
    });
  }

  test(`Writer reveals the ${target} paragraph when reapplying its style`, /** Checks direct character and tab stop resets at the same cursor position. @param fixtures - Playwright fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    const { body, line, scrollAway } = await laterLine(page);
    const dialog = page.getByRole("dialog", { name: "Paragraph", exact: true });
    const stops = dialog.getByRole("listbox", { name: "Tab stops", exact: true }).locator("option");
    /** Opens the active paragraph's tab stops. @returns Completion. */
    async function openTabs() {
      await openBrowserMenu(page, "Format");
      await page.getByRole("menuitem", { name: "Paragraph…", exact: true }).click();
      await dialog.getByRole("tab", { name: "Tabs", exact: true }).click();
    }
    /** Applies the same collection through the Styles menu. @returns Completion. */
    async function applyStyle() {
      await openBrowserMenu(page, "Styles");
      await page.getByRole("menuitemradio", { name: "Heading 1", exact: true }).click();
    }
    await scrollAway();
    await applyStyle();
    await expect(line).toBeInViewport({ timeout: 2500 });
    await page.keyboard.press(target === "table" ? "Control+a" : "Shift+Home");
    await page.keyboard.press("Control+i");
    await expect(line.locator("em")).toHaveText("Last line");
    await line.click();
    await page.keyboard.press("End");
    await openTabs();
    await expect(stops).toHaveCount(0);
    await dialog.getByRole("combobox", { name: "Position", exact: true }).fill("2.54 cm");
    await dialog.getByRole("button", { name: "New", exact: true }).click();
    await expect(stops).toHaveCount(1);
    await dialog.getByRole("button", { name: "OK", exact: true }).click();
    await expect(body).toBeFocused();
    for (const name of ["Reapply", "Undo", "Redo"]) {
      await scrollAway();
      if (name === "Reapply") await applyStyle();
      else await page.getByRole("button", { name, exact: true }).click();
      await expect(body).toBeFocused();
      await expect(line).toBeInViewport({ timeout: 2500 });
      await expect(line.locator("em")).toHaveCount(name === "Undo" ? 1 : 0);
      await openTabs();
      await expect(stops).toHaveCount(name === "Undo" ? 1 : 0);
      await dialog.getByRole("button", { name: "Cancel", exact: true }).click();
      await expect(body).toBeFocused();
    }
  });

  test(`Writer formats the interior word at a collapsed ${target} caret`, /** Checks direct formatting, history and subsequent input at the original point. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    const { body, line, scrollAway } = await laterLine(page);
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await scrollAway();
    const bold = page
      .getByRole("toolbar", { name: "Writer formatting toolbar" })
      .getByRole("button", { name: "Bold", exact: true });
    if (target === "body") await page.keyboard.press("Control+b");
    else await bold.click();
    await expect(line.locator("strong")).toHaveText("line", { timeout: 2500 });
    await expect(line).toBeInViewport();
    await expect(body).toBeFocused();
    await expect(bold).toHaveAttribute("aria-pressed", "true");
    await scrollAway();
    await page.keyboard.press("Control+z");
    await expect(line.locator("strong")).toHaveCount(0);
    await expect(line).toHaveText("Last line");
    await expect(line).toBeInViewport({ timeout: 2200 });
    await scrollAway();
    await page.keyboard.press("Control+y");
    await expect(line.locator("strong")).toHaveText("line");
    await expect(line).toBeInViewport({ timeout: 2200 });
    expect(await page.evaluate(() => getSelection()?.isCollapsed)).toBe(true);
    await page.keyboard.type("X");
    await expect(line).toHaveText("Last liXne");
    await expect(line.locator("strong")).toHaveText("liXne");
  });

  test(`Writer reveals pending italic at the ${target} caret after passive scrolling`, /** Exercises the typing state before any text changes. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    const { body, line, scrollAway } = await laterLine(page);
    await scrollAway();
    const italic = page
      .getByRole("toolbar", { name: "Writer formatting toolbar" })
      .getByRole("button", { name: "Italic", exact: true });
    if (target === "body") await page.keyboard.press("Control+i");
    else await italic.click();
    await expect(italic).toHaveAttribute("aria-pressed", "true");
    await expect(body).toBeFocused();
    await expect(line).toBeInViewport({ timeout: 2500 });
    await page.keyboard.type("X");
    await expect(line).toHaveText("Last lineX");
    await expect(line.locator("em")).toHaveText("X");
  });

  test(`Writer reveals the restored ${target} selection after scrolling away from formatting`, /** Checks the same-position history transition after manual scrolling. @param fixtures - Playwright fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    const { body, line, scrollAway } = await laterLine(page);
    await page.keyboard.press(target === "table" ? "Control+a" : "Shift+Home");
    expect(await page.evaluate(() => getSelection()?.toString())).toBe("Last line");
    await scrollAway();
    await page
      .getByRole("toolbar", { name: "Writer formatting toolbar" })
      .getByRole("button", { name: "Bold", exact: true })
      .click();
    await expect(line.locator("strong")).toContainText("Last line", { timeout: 2000 });
    await expect(body).toBeFocused({ timeout: 2000 });
    await expect(line).toBeInViewport({ timeout: 2500 });
    expect(await page.evaluate(() => getSelection()?.toString())).toBe("Last line");
    for (const redo of [false, true]) {
      await scrollAway();
      if (target === "body") await page.keyboard.press(redo ? "Control+y" : "Control+z");
      else await page.getByRole("button", { name: redo ? "Redo" : "Undo", exact: true }).click();
      await expect(line.locator("strong")).toHaveCount(redo ? 1 : 0);
      await expect(line).toBeInViewport({ timeout: 2500 });
      await expect(body).toBeFocused();
    }
  });
}

for (const action of ["travel", "edit", "replace"] as const) {
  test(`Writer split paragraph ${action} stays on the caret page at a shared boundary`, /** Checks the third physical page of one paragraph. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1100, height: 570 });
    await page.goto("/writer");
    const canvas = page.getByRole("region", { name: "Writer document canvas" });
    const body = page.getByLabel("Writer document body", { exact: true });
    await body.click({ position: { x: 220, y: 130 } });
    const text = "A short sample of wrapping text. ".repeat(500);
    await page.keyboard.insertText(text);
    const frames = body.locator("[data-writer-paragraph-id]");
    const third = frames.nth(2);
    await expect(third).toBeVisible();
    await third.click({ position: { x: 40, y: 8 } });
    await page.keyboard.press("Home");
    const start = Number(await third.getAttribute("data-writer-fragment-start"));
    expect(start).toBeGreaterThan(1000);
    const read =
      /** Measures paragraph-relative focus and viewport clipping. @returns Active offset, physical page and visibility. */ () =>
        canvas.evaluate((el) => {
          const sel = window.getSelection();
          if (!sel?.focusNode) return;
          const p = (
            sel.focusNode instanceof Element ? sel.focusNode : sel.focusNode.parentElement
          )?.closest<HTMLElement>("[data-writer-paragraph-id]");
          if (!p) return;
          const range = document.createRange();
          range.selectNodeContents(p);
          range.setEnd(sel.focusNode, sel.focusOffset);
          const offset = Number(p.dataset.writerFragmentStart) + range.toString().length;
          range.collapse(false);
          const rect = range.getBoundingClientRect(),
            clip = el.getBoundingClientRect();
          return {
            offset,
            page: Number(p.closest<HTMLElement>("[data-writer-page]")?.dataset.writerPage),
            visible: rect.height > 0 && rect.top >= clip.top - 1 && rect.bottom <= clip.bottom + 1,
            scrolled: el.scrollTop > 1000,
          };
        });
    /** Checks model offset and the actual line independently of page height. @param offset - Paragraph position. @param physicalPage - Target page. @returns Completion. */
    async function checkCaret(offset: number, physicalPage: number) {
      await expect
        .poll(read, { timeout: 2500 })
        .toMatchObject({ offset, page: physicalPage, visible: true, scrolled: true });
    }
    await checkCaret(start, 3);
    if (action === "edit") {
      await page.keyboard.type("!");
      await checkCaret(start + 1, 3);
      await page.keyboard.press("Control+z");
      await checkCaret(start, 3);
      await page.keyboard.press("Control+y");
      await checkCaret(start + 1, 3);
      await page.keyboard.press("Backspace");
    } else {
      await page.keyboard.press("ArrowLeft");
      await checkCaret(start - 1, 2);
      await page.keyboard.press("ArrowRight");
      await checkCaret(start, 3);
      await page.keyboard.press("Shift+ArrowLeft");
      await checkCaret(start - 1, 2);
      if (action === "replace") {
        await page.keyboard.type("!");
        const content =
          /** Joins the projected fragments without synthesizing paragraph breaks. @returns Paragraph text. */ async () =>
            (await frames.allTextContents()).join("");
        await expect.poll(content).toBe(text.slice(0, start - 1) + "!" + text.slice(start));
        await expect.poll(read).toMatchObject({ offset: start, visible: true, scrolled: true });
        await page.keyboard.press("Control+z");
        await expect.poll(content).toBe(text);
        await expect.poll(read).toMatchObject({ visible: true, scrolled: true });
        return;
      }
      await page.keyboard.press("ArrowRight");
    }
    await checkCaret(start, 3);
  });
}

test("Writer page wheel follows physical pages without moving the selection", /** Distinguishes wheel navigation from PageDown and Navigator. @param fixtures - Browser. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 410, height: 740 });
  await page.goto("/writer");
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  const body = page.getByLabel("Writer document body", { exact: true });
  await body.click({ position: { x: 200, y: 130 } });
  await page.keyboard.insertText("Printed line\n".repeat(135));
  await expect(body.locator("[data-writer-page]").nth(2)).toBeVisible();
  await page.keyboard.press("Control+Home");
  await page.keyboard.press("Shift+ArrowRight");
  await expect(body.locator("[data-writer-page]").first()).toBeInViewport();
  const result = await canvas.evaluate(
    /** Sends real DOM wheel modes synchronously. @param el - Canvas. @returns Measurements. */ (
      el,
    ) => {
      const pages = el.querySelectorAll("[data-writer-page]");
      const offset = (i: number) =>
        pages.item(i).getBoundingClientRect().top - el.getBoundingClientRect().top;
      const wheel = (deltaY: number) =>
        el.dispatchEvent(
          new WheelEvent("wheel", {
            deltaMode: WheelEvent.DOM_DELTA_PAGE,
            deltaY,
            bubbles: true,
            cancelable: true,
          }),
        );
      el.scrollLeft = 160;
      el.scrollTop += offset(1) - 80;
      const handled = !wheel(1);
      const second = offset(1);
      wheel(2);
      const third = offset(2);
      wheel(-1);
      const reverse = offset(1);
      wheel(-1);
      const top = el.scrollTop;
      wheel(-1);
      return {
        handled,
        second,
        third,
        reverse,
        top,
        stop: el.scrollTop,
        left: el.scrollLeft,
        text: getSelection()?.toString(),
      };
    },
  );
  expect(result.handled).toBe(true);
  for (const y of [result.second, result.third, result.reverse])
    expect(Math.abs(y)).toBeLessThan(4);
  expect(result.stop).toBe(result.top);
  expect(result.left).toBe(160);
  expect(result.text).toBe("P");
});

test("Writer line wheel uses the document scrollbar step on both axes", /** Preserves fractional steps and leaves pixel scrolling to the browser. @param fixtures - Browser. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 410, height: 640 });
  await page.goto("/writer");
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  const result = await canvas.evaluate(
    /** Runs line, pixel and modified wheel commands. @param el - Canvas. @returns Measured offsets. */ (
      el,
    ) => {
      const wheel = (init: WheelEventInit) =>
        el.dispatchEvent(
          new WheelEvent("wheel", {
            bubbles: true,
            cancelable: true,
            deltaMode: WheelEvent.DOM_DELTA_LINE,
            ...init,
          }),
        );
      for (let i = 0; i < 6; i++) wheel({ deltaY: 0.5 });
      wheel({ deltaY: 3, shiftKey: true });
      wheel({ deltaX: 3 });
      const pixel = wheel({ deltaY: 10, deltaMode: WheelEvent.DOM_DELTA_PIXEL });
      const modified = wheel({ deltaY: 3, ctrlKey: true });
      return { pixel, modified, x: el.scrollLeft, y: el.scrollTop };
    },
  );
  expect(result).toEqual({ pixel: true, modified: true, x: 100, y: 50 });
});

test("Writer page wheel skips the automatic blank before a right page", /** Uses a real alternating page style without changing the document cursor. @param fixtures - Browser. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const text = page.getByRole("textbox", { name: "Writer document text", exact: true });
  await text.fill("Right page");
  await text.press("Home");
  await openBrowserMenu(page, "Insert");
  await hoverBrowserMenuItem(
    page,
    page.getByRole("menuitem", { name: "More Breaks", exact: true }),
  );
  await page.getByRole("menuitem", { name: /^Manual Break/ }).click();
  const dialog = page.getByRole("dialog", { name: "Insert Break", exact: true });
  await dialog
    .getByRole("combobox", { name: "Page Style:", exact: true })
    .selectOption({ label: "Right Page" });
  await dialog.getByRole("button", { name: "Insert", exact: true }).click();
  const pages = page.locator("[data-writer-page]");
  await expect(pages.nth(2)).toContainText("Right page", { timeout: 3000 });
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  await canvas.evaluate(
    /** Returns to the first page. @param el - Canvas. @returns Nothing. */ (el) => {
      el.scrollTop = 0;
    },
  );
  for (const step of [1, -1]) {
    await canvas.dispatchEvent("wheel", {
      deltaMode: 2,
      deltaY: step,
      bubbles: true,
      cancelable: true,
    });
    await expect(pages.nth(step === 1 ? 2 : 0)).toBeInViewport({ timeout: 2000 });
    await expect(pages.nth(1)).not.toBeInViewport();
  }
});

for (const target of ["body", "table"] as const)
  test(`Writer follows a stationary caret through list edits in the ${target}`, /** Checks same-point formatting after passive scroll and history on a later physical page. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    const canvas = page.getByRole("region", { name: "Writer document canvas" });
    const body = page.getByLabel("Writer document body", { exact: true });
    await body.click({ position: { x: 220, y: 130 } });
    await page.keyboard.insertText("Earlier page\n".repeat(115) + "Earlier line");
    await page.keyboard.press("Control+End");
    await page.keyboard.press("Enter");
    if (target === "table") {
      await page.getByRole("button", { name: "Insert Table", exact: true }).click();
      await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
      await page.getByLabel("Row 2 column 1 paragraph 1", { exact: true }).click();
    }
    await page.keyboard.insertText("Current item");
    const line =
      target === "table"
        ? page.getByLabel("Row 2 column 1 paragraph 1", { exact: true })
        : body.locator("[data-writer-paragraph-id]").last();
    await expect(line).toHaveText("Current item");
    await page.keyboard.press("Home");
    await expect(line).toBeInViewport();
    /** Scrolls away without disturbing the insertion point. @returns Completion. */
    async function scrollAway() {
      await canvas.evaluate(
        /** Move to the start of the document. @param element - Canvas. @returns Nothing. */ (
          element,
        ) => {
          element.scrollTop = 0;
        },
      );
      await expect(line).not.toBeInViewport();
      await expect(body).toBeFocused();
    }
    await scrollAway();
    await page.getByRole("menuitem", { name: "Format", exact: true }).click();
    await page.getByRole("menuitem", { name: "Lists", exact: true }).click();
    await page.getByRole("menuitemradio", { name: "Ordered List", exact: true }).click();
    await expect(line).toHaveAttribute("data-list-kind", "numbered");
    await expect(body).toBeFocused();
    await expect(line).toBeInViewport({ timeout: 2200 });
    for (const [key, level] of [
      ["Increase", "1"],
      ["Undo", "0"],
      ["Redo", "1"],
    ] as const) {
      await scrollAway();
      const controls =
        key === "Increase"
          ? page.getByRole("toolbar", { name: "Writer formatting toolbar" })
          : page;
      await controls.getByRole("button", { name: key, exact: true }).click();
      await expect(line).toHaveAttribute("data-list-level", level);
      await expect(body).toBeFocused();
      await expect(line).toBeInViewport({ timeout: 2200 });
    }
    await scrollAway();
    await page.keyboard.press("ArrowLeft");
    const labelCaret = line.locator("..").locator("[data-writer-label-caret]");
    await expect(labelCaret).toBeInViewport({ timeout: 2200 });
    await page.keyboard.press("ArrowRight");
    await expect(labelCaret).toHaveCount(0);
    await page.keyboard.type("X");
    await expect(line).toHaveText("XCurrent item");
    await page.keyboard.press("End");
    await page.keyboard.press("Enter");
    await page.keyboard.type("Next");
    const next =
      target === "table" ? page.getByLabel("Row 2 column 1 paragraph 2", { exact: true }) : line;
    await expect(next).toHaveText("Next");
    await expect(next).toBeInViewport();
  });

/** Creates a focused cell on a later physical page. @param page - Writer. @returns Writer controls and active text. */
async function laterTable(page: Page) {
  await page.goto("/writer");
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  const body = page.getByLabel("Writer document body", { exact: true });
  await body.click({ position: { x: 220, y: 130 } });
  await page.keyboard.insertText("Earlier page\n".repeat(115) + "Earlier line");
  await page.keyboard.press("Control+End");
  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: "Insert Table", exact: true }).click();
  await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
  await page.getByLabel("Row 1 column 1 paragraph 1", { exact: true }).click();
  await page.keyboard.insertText("Anchor");
  const anchor = page.getByText("Anchor", { exact: true });
  await expect(anchor).toBeInViewport();
  const toolbar = page.getByRole("toolbar", { name: "Writer table toolbar" });
  return { canvas, body, anchor, toolbar };
}
for (const [operation, edge] of [
  ["Delete Rows", "Row 2 column 1 paragraph 1"],
  ["Delete Columns", "Row 1 column 2 paragraph 1"],
  ["Insert Rows Below", "Row 3 column 1 paragraph 1"],
  ["Insert Columns After", "Row 1 column 3 paragraph 1"],
  ["Insert Rows Above", "Row 3 column 1 paragraph 1"],
  ["Insert Columns Before", "Row 1 column 3 paragraph 1"],
] as const)
  test(`Writer reveals the active cell on later pages after structural table edits with ${operation}`, /** Checks physical caret visibility after scrolling away, changing shape and replaying history. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    const { canvas, body, anchor, toolbar } = await laterTable(page);
    const deleting = operation.startsWith("Delete");
    const survivor = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
    let active = anchor;
    for (const action of [operation, "Undo", "Redo"]) {
      await canvas.evaluate(
        /** Scrolls without changing the model selection. @param el - Canvas. @returns Nothing. */ (
          el,
        ) => {
          el.scrollTop = 0;
        },
      );
      await expect(active).not.toBeInViewport();
      await expect(body).toBeFocused();
      await (action === operation ? toolbar : page)
        .getByRole("button", { name: action, exact: true })
        .click({ timeout: 2500 });
      await expect(page.getByLabel(edge, { exact: true })).toHaveCount(
        (action === "Undo") === deleting ? 1 : 0,
        {
          timeout: 2500,
        },
      );
      await expect(body).toBeFocused();
      active = deleting && action !== "Undo" ? survivor : anchor;
      await expect(active).toBeInViewport({ timeout: 2000 });
    }
    await page.keyboard.type("X");
    await expect(page.getByText(deleting ? "X" : "AnchorX", { exact: true })).toBeInViewport({
      timeout: 2000,
    });
  });

for (const command of [
  "Bottom",
  "Table Cell Background Color",
  "Delete Rows",
  "Delete Columns",
  "Header Rows Repeat Across Pages",
  "Row to Break Across Pages",
]) {
  test(`Writer reveals the active cell after same-size table changes with ${command}`, /** Checks stationary point recovery through history and change recording. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    const { canvas, body, anchor, toolbar } = await laterTable(page);
    const recorded = command.startsWith("Delete");
    const cells = page.locator("[data-writer-table-box]");
    await page.keyboard.press("Home");
    /** Opens review controls. @returns Completion. */
    async function changes() {
      await openBrowserMenu(page, "Edit");
      await hoverBrowserMenuItem(
        page,
        page
          .getByRole("menu", { name: "Edit menu" })
          .getByRole("menuitem", { name: "Track Changes", exact: true }),
      );
    }
    if (recorded) {
      await changes();
      await page.getByRole("menuitemcheckbox", { name: "Record", exact: true }).click();
    }
    for (const action of [command, "Undo", "Redo"]) {
      await canvas.evaluate(
        /** Leaves the caret in the original cell. @param el - Canvas. @returns Nothing. */ (
          el,
        ) => {
          el.scrollTop = 0;
        },
      );
      await expect(anchor).not.toBeInViewport();
      if (action === command && command.endsWith("Across Pages")) {
        await openBrowserMenu(page, "Table");
        await page.getByRole("menuitemcheckbox", { name: command, exact: true }).click();
      } else
        await (action === command ? toolbar : page)
          .getByRole("button", { name: action, exact: true })
          .click();
      await expect(cells).toHaveCount(4);
      if (command === "Bottom")
        await expect(toolbar.getByRole("button", { name: command, exact: true })).toHaveAttribute(
          "aria-pressed",
          String(action !== "Undo"),
        );
      await expect(body).toBeFocused();
      await expect(anchor).toBeInViewport({ timeout: 2200 });
    }
    if (recorded) {
      await changes();
      await page.getByRole("menuitem", { name: "Accept All", exact: true }).click();
      await expect(cells).toHaveCount(2, { timeout: 2500 });
    } else {
      await page.keyboard.type("X");
      await expect(page.getByText("XAnchor", { exact: true })).toBeInViewport({ timeout: 2000 });
    }
  });
}

// SwTableBox removes built-in numeric formats from nonnumeric text, but retains explicit text.
for (const [picture, retained] of [
  ["@", "@"],
  ["0.00", ""],
] as const)
  test(`Writer reveals a stationary cell after number formatting with ${picture} and history but preserves scrolling on Cancel`, /** Checks explicit cell formatting without changing the displayed text. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    const { canvas, body, anchor } = await laterTable(page);
    const dialog = page.getByRole("dialog", { name: "Format Number" });
    const code = dialog.getByRole("textbox", { name: "Format Code" });
    for (const action of ["Cancel", "OK", "Undo", "Redo"]) {
      await canvas.evaluate(
        /** Scrolls away without changing the caret. @param el - Document canvas. @returns Nothing. */ (
          el,
        ) => {
          el.scrollTop = 0;
        },
      );
      await expect(anchor).not.toBeInViewport();
      if (action === "Cancel" || action === "OK") {
        await openBrowserMenu(page, "Table");
        await page.getByRole("menuitem", { name: /Number Format/ }).click();
        await code.fill(picture);
        await dialog.getByRole("button", { name: action, exact: true }).click();
      } else {
        await page.getByRole("button", { name: action, exact: true }).click();
      }
      await expect(body).toBeFocused({ timeout: 2500 });
      await expect(anchor).toHaveCount(1, { timeout: 2500 });
      if (action === "Cancel") await expect(anchor).not.toBeInViewport();
      else await expect(anchor, action).toBeInViewport({ timeout: 2500 });
      await openBrowserMenu(page, "Table");
      await page.getByRole("menuitem", { name: /Number Format/ }).click();
      await expect(code, action).toHaveValue(action === "OK" || action === "Redo" ? retained : "", {
        timeout: 2500,
      });
      await dialog.getByRole("button", { name: "Cancel" }).click();
    }
  });

/** Opens one Writer dimension dialog through Table > Size. @param page - Writer window. @param title - Native command title. @returns Dialog. */
async function openTableDimension(page: Page, title: string) {
  await openBrowserMenu(page, "Table");
  await hoverBrowserMenuItem(page, page.getByRole("menuitem", { name: "Size", exact: true }));
  await page.getByRole("menuitem", { name: title + "…", exact: true }).click();
  return page.getByRole("dialog", { name: title, exact: true });
}

for (const title of ["Column Width", "Row Height"]) {
  test(`Writer table metric viewport after ${title} changes and history`, /** Checks cancellation and accepted size changes away from the caret. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    const { canvas, body, anchor } = await laterTable(page);
    for (const action of ["Cancel", "OK", "Undo", "Redo"]) {
      await canvas.evaluate(
        /** Scrolls without moving the table cursor. @param el - Writer canvas. @returns Nothing. */ (
          el,
        ) => {
          el.scrollTop = 0;
        },
      );
      await expect(anchor).not.toBeInViewport();
      if (action === "OK" || action === "Cancel") {
        const dialog = await openTableDimension(page, title);
        await dialog.getByRole("spinbutton", { name: /^(Width|Height)/u }).fill("2 cm");
        await dialog.getByRole("button", { name: action, exact: true }).click();
      } else await page.getByRole("button", { name: action, exact: true }).click();
      await expect(body).toBeFocused({ timeout: 2500 });
      if (action === "Cancel") await expect(anchor).not.toBeInViewport();
      else await expect(anchor, action).toBeInViewport({ timeout: 2500 });
    }
  });

  test(`Writer table metric responses in ${title} follow the focused button`, /** Exercises VCL key release, disarming, stock mnemonics and compact help. @param fixtures - Browser fixtures. @param fixtures.page - Writer document. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    await page.getByRole("button", { name: "Insert Table", exact: true }).click();
    await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
    const dialog = await openTableDimension(page, title);
    const field = dialog.getByRole("spinbutton", { name: /^(Width|Height)/u });
    const original = await field.inputValue();
    const ok = dialog.getByRole("button", { name: "OK", exact: true });
    const cancel = dialog.getByRole("button", { name: "Cancel", exact: true });
    const help = dialog.getByRole("button", { name: "Help", exact: true });
    await field.fill("2 cm");
    await page.keyboard.down("Enter");
    await expect(ok).toHaveAttribute("data-held", "true", { timeout: 1500 });
    await page.keyboard.press("Escape");
    await page.keyboard.up("Enter");
    await expect(field).toBeFocused();
    await page.setViewportSize({ width: 320, height: 260 });
    await expect(field).toBeInViewport({ ratio: 1, timeout: 1500 });
    await expect(ok).toBeInViewport({ ratio: 1 });
    await page.keyboard.down("Alt");
    await expect(dialog.locator(".office-dialog-actions u")).toHaveText(["H", "C", "O"], {
      timeout: 1500,
    });
    if (title === "Row Height") await expect(dialog.locator("fieldset u")).toHaveText("F");
    await page.keyboard.up("Alt");
    await page.keyboard.press("Alt+h");
    await expect(help).toBeFocused();
    await expect(dialog.getByRole("note")).toBeInViewport({ ratio: 1, timeout: 1500 });
    await page.keyboard.press("Shift+Tab");
    if (title === "Row Height") await page.keyboard.press("Shift+Tab");
    await expect(field).toBeFocused();
    await page.keyboard.press("ArrowUp");
    await expect(field).toBeInViewport({ ratio: 1, timeout: 1500 });
    await page.keyboard.press("Alt+h");
    await expect(dialog.getByRole("note")).toBeInViewport({ ratio: 1 });
    await page.keyboard.press("ArrowRight");
    await expect(cancel).toBeFocused();
    await expect(cancel).toHaveClass(/office-dialog-primary/);
    await expect(ok).not.toHaveClass(/office-dialog-primary/);
    await page.keyboard.down("Space");
    await expect(cancel).toHaveAttribute("data-held", "true");
    await page.keyboard.press("Escape");
    await page.keyboard.up("Space");
    await expect(cancel).toBeFocused();
    await page.keyboard.press("Alt+c");
    await expect(dialog).toBeHidden();
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(
      page.getByRole("menubar").getByRole("menuitem", { name: "Table", exact: true }),
    ).toBeVisible();
    await openTableDimension(page, title);
    await expect(field).toHaveValue(original);
    await field.fill("2 cm");
    await page.keyboard.press("Alt+o");
    await expect(dialog).toBeHidden();
    await openTableDimension(page, title);
    await expect(field).toHaveValue("2.00 cm");
    await page.keyboard.press("Escape");
    await page.keyboard.press("Control+z");
    await openTableDimension(page, title);
    await expect(field).toHaveValue(original);
    await page.keyboard.press("Escape");
  });

  test(`Writer table metric keys in ${title} on a compact screen`, /** Checks spin boundaries, keyboard toggles and compact geometry. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    await page.getByRole("button", { name: "Insert Table", exact: true }).click();
    await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
    const dialog = await openTableDimension(page, title);
    const field = dialog.getByRole("spinbutton", { name: /^(Width|Height)/u });
    const first = dialog.getByRole("spinbutton").first();
    await expect(first).toBeFocused();
    await field.fill("1.06 cm");
    await page.keyboard.press("ArrowUp");
    await expect(field).toHaveValue("1.10 cm", { timeout: 1500 });
    await page.keyboard.press("Shift+ArrowDown");
    await expect(field).toHaveValue("1.10 cm");
    await page.keyboard.press("PageUp");
    await expect(field).toHaveAttribute(
      "aria-valuenow",
      String(await field.getAttribute("aria-valuemax")),
    );
    await page.keyboard.press("PageDown");
    await expect(field).toHaveAttribute(
      "aria-valuenow",
      String(await field.getAttribute("aria-valuemin")),
    );
    if (title === "Column Width") {
      await page.keyboard.press("Shift+Tab");
      await expect(first).toBeFocused();
      await page.keyboard.press("PageUp");
      await expect(first).toHaveValue("2");
      await expect(field).toHaveValue("7.62 cm");
      await page.keyboard.press("PageDown");
      await expect(first).toHaveValue("1");
    } else {
      const fit = dialog.getByRole("checkbox");
      const before = await fit.isChecked();
      await page.keyboard.press("Alt+f");
      await expect(fit).toBeFocused();
      await expect(fit).toBeChecked({ checked: !before });
      await page.keyboard.press("Shift+Tab");
    }
    await page.keyboard.press("Shift+Tab");
    await expect(dialog.getByRole("button", { name: "OK" })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(first).toBeFocused();
    await page.addStyleTag({ content: "html {font-size:24px}" });
    await page.setViewportSize({ width: 320, height: 400 });
    await field.focus();
    await expect(field).toBeInViewport({ ratio: 1 });
    expect((await field.boundingBox())?.width).toBeGreaterThan(120);
    await expect(dialog.getByRole("button", { name: "OK" })).toBeInViewport({ ratio: 1 });
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
  });
}

test("Writer table metric column entry accepts replacement typing and resets unapplied width", /** Checks initial selection, empty edits and subsequent column synchronization. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.getByRole("button", { name: "Insert Table", exact: true }).click();
  await page.getByRole("button", { name: "4 columns, 2 rows", exact: true }).click();
  const dialog = await openTableDimension(page, "Column Width");
  const column = dialog.getByRole("spinbutton", { name: "Column", exact: true });
  const width = dialog.getByRole("spinbutton", { name: "Width", exact: true });
  const initial = await width.inputValue();
  await page.keyboard.type("2");
  await expect(column).toHaveValue("2", { timeout: 1500 });
  await width.fill("1.06 cm");
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Backspace");
  await expect(column).toHaveValue("", { timeout: 1500 });
  await page.keyboard.type("3");
  await expect(column).toHaveValue("3");
  await expect(width).toHaveValue(initial);
  await page.keyboard.press("Escape");
});

for (const kind of ["blank", "terminal", "formatted", "wrapped", "end", "body"])
  test(`Writer caret reveal line ${kind} after manual scrolling`, /** Verifies actual line visibility before typing. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1200, height: 460 });
    await page.goto("/writer");
    if (kind !== "body") {
      await page.getByRole("button", { name: "Insert Table", exact: true }).click();
      await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
    }
    const cell =
      kind === "body"
        ? page.getByRole("textbox", { name: "Writer document text", exact: true })
        : page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
    await cell.click();
    const key = page.keyboard;
    for (let i = 0; i < 8; i++) {
      await key.insertText("prefix");
      await key.press("Shift+Enter");
    }
    const wrapped = kind === "wrapped" || kind === "end";
    await key.insertText(wrapped ? "W".repeat(14) + " " : "top");
    if (!wrapped) await key.press("Shift+Enter");
    if (wrapped || kind === "formatted") await key.press("Control+b");
    if (kind !== "terminal") {
      if (!wrapped) await key.press("Shift+Enter");
      await key.insertText(wrapped ? "M".repeat(14) : "below");
    } else await key.press("ArrowUp");
    if (kind === "end") {
      await key.press("Home");
      await key.press("ArrowUp");
    }
    const canvas = page.getByRole("region", { name: "Writer document canvas" });
    await canvas.evaluate(
      /** Scrolls without touching the insertion point. @param el - Canvas. @returns Nothing. */ (
        el,
      ) => {
        el.scrollTop = el.scrollHeight;
      },
    );
    await expect(cell).not.toBeInViewport({ timeout: 2000 });
    await key.press(
      kind === "end" ? "End" : wrapped ? "Home" : kind === "terminal" ? "ArrowDown" : "ArrowUp",
    );
    const fraction =
      /** Measures the expected line against the canvas. @returns Relative offset. */ () =>
        cell.evaluate(
          /** Reads the target line. @param el - Cell paragraph. @param kind - Line fixture. @returns Fraction of viewport height. */ (
            el,
            kind,
          ) => {
            const canvas = el.closest('[data-layout-mode="paged"]') as HTMLElement;
            const rect = el.getBoundingClientRect();
            const lines = kind === "terminal" || kind === "wrapped" || kind === "end" ? 10 : 11;
            return (
              (rect.top +
                (rect.height * (kind === "end" ? 8 : 9)) / lines -
                canvas.getBoundingClientRect().top) /
              canvas.clientHeight
            );
          },
          kind,
        );
    await expect.poll(fraction, { timeout: 2200 }).toBeCloseTo(0.3, 1);
    await key.type("!");
    expect(await cell.textContent()).toContain(
      kind === "end" ? "W! M" : wrapped ? " !M" : kind === "terminal" ? "top\n!" : "top\n!\nbelow",
    );
  });

test("Writer restores the stationary table caret after unprotecting a cell and replaying history", /** Checks protected and editable projections at the same address. @param fixtures - Browser fixture. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const { canvas, body, anchor, toolbar } = await laterTable(page);
  const cell = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  await toolbar.getByRole("button", { name: "Protect Cells", exact: true }).click();
  await expect(cell).toHaveAttribute("aria-readonly", "true");
  await cell.click();
  await page.keyboard.press("Home");
  const unlock = toolbar.getByRole("button", { name: "Unprotect Cells", exact: true });
  await expect(unlock).toBeEnabled({ timeout: 2000 });
  for (const action of ["Unprotect Cells", "Undo", "Redo"]) {
    await canvas.evaluate((el) => {
      el.scrollTop = 0;
    });
    await expect(anchor).not.toBeInViewport();
    await (
      action === "Unprotect Cells"
        ? unlock
        : page.getByRole("button", { name: action, exact: true })
    ).click({ timeout: 2500 });
    if (action === "Undo")
      await expect(cell).toHaveAttribute("aria-readonly", "true", { timeout: 2000 });
    else await expect(cell).not.toHaveAttribute("aria-readonly", "true", { timeout: 2000 });
    await expect(body).toBeFocused({ timeout: 2000 });
    await expect.soft(anchor, action).toBeInViewport({ timeout: 1800 });
  }
  await page.keyboard.type("X");
  await expect(cell).toHaveText("XAnchor");
});

for (const command of ["Bottom", "Table Cell Background Color"]) {
  test(`Writer reveals a mixed row after applying ${command} to match the active cell`, /** Checks a stationary table selection and its history. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    const { canvas, body, anchor, toolbar } = await laterTable(page);
    const button = toolbar.getByRole("button", { name: command, exact: true });
    await button.click();
    await openBrowserMenu(page, "Table");
    await hoverBrowserMenuItem(page, page.getByRole("menuitem", { name: "Select", exact: true }));
    await page.getByRole("menuitem", { name: "Select Row", exact: true }).click();
    const selected = body.locator('[data-writer-editor-selected="true"]');
    await expect(selected).toHaveCount(2);
    for (const action of [command, "Undo", "Redo"]) {
      await canvas.evaluate((el) => {
        el.scrollTop = 0;
      });
      await expect(anchor).not.toBeInViewport();
      await (
        action === command ? button : page.getByRole("button", { name: action, exact: true })
      ).click({ timeout: 2500 });
      await expect(body).toBeFocused();
      await expect(selected).toHaveCount(2);
      await expect.soft(anchor, action).toBeInViewport({ timeout: 1800 });
      if (command === "Bottom")
        await expect(button).toHaveAttribute("aria-pressed", String(action !== "Undo"), {
          timeout: 1800,
        });
    }
  });
}

for (const tab of ["Background", "Borders"]) {
  test(`Writer reveals a stationary cell after ${tab} changes in Table Properties and history`, /** Checks a dialog command without moving the caret. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    const { canvas, body, anchor } = await laterTable(page);
    await page.keyboard.press("Home");
    await page
      .getByRole("toolbar", { name: "Table options" })
      .getByRole("button", { name: "More Options", exact: true })
      .click();
    const dialog = page.getByRole("dialog", { name: "Table Properties" });
    await dialog.getByRole("tab", { name: tab, exact: true }).click();
    if (tab === "Background") {
      await dialog.getByRole("combobox", { name: "Background destination" }).selectOption("1");
      await dialog.getByRole("button", { name: "Color", exact: true }).click();
      await dialog.getByLabel("Background color", { exact: true }).fill("#f1aa95");
    } else {
      await dialog.getByRole("button", { name: "No Borders", exact: true }).click();
    }
    for (const action of ["OK", "Undo", "Redo"]) {
      await canvas.evaluate((el) => {
        el.scrollTop = 0;
      });
      await expect(anchor).not.toBeInViewport();
      await page.getByRole("button", { name: action, exact: true }).click({ timeout: 2500 });
      await expect(body).toBeFocused();
      await expect.soft(anchor, action).toBeInViewport({ timeout: 1800 });
    }
  });
}

for (const command of ["Header Rows Repeat Across Pages", "Row to Break Across Pages"]) {
  test(`Writer reveals the current cell for pagination command ${command} and history`, /** Checks the table menu and history on a later page. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    const { canvas, body, anchor } = await laterTable(page);
    await page.keyboard.press("Home");
    const toggle = page.getByRole("menuitemcheckbox", { name: command, exact: true });
    for (const action of [command, "Undo", "Redo"]) {
      await canvas.evaluate((el) => {
        el.scrollTop = 0;
      });
      await expect(anchor).not.toBeInViewport();
      if (action === command) {
        await openBrowserMenu(page, "Table");
        await expect(toggle).toHaveAttribute("aria-checked", "true");
        await toggle.click();
      } else await page.getByRole("button", { name: action, exact: true }).click();
      await expect(body).toBeFocused();
      await expect.soft(anchor, action).toBeInViewport({ timeout: 1600 });
      await openBrowserMenu(page, "Table");
      await expect(toggle).toHaveAttribute("aria-checked", String(action === "Undo"));
      await page.keyboard.press("Escape");
    }
  });
}

for (const selection of ["Select Column", "Select Table"]) {
  test(`Writer reveals mixed row pagination after ${selection}`, /** Checks a mixed selection even when its active row already allows splitting. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    const { canvas, body, anchor } = await laterTable(page);
    const toggle = page.getByRole("menuitemcheckbox", {
      name: "Row to Break Across Pages",
      exact: true,
    });
    if (selection === "Select Column")
      await page.getByLabel("Row 2 column 1 paragraph 1", { exact: true }).click();
    await openBrowserMenu(page, "Table");
    await toggle.click();
    await anchor.click();
    await openBrowserMenu(page, "Table");
    await hoverBrowserMenuItem(page, page.getByRole("menuitem", { name: "Select", exact: true }));
    await page.getByRole("menuitem", { name: selection, exact: true }).click();
    for (const action of ["Apply", "Undo", "Redo"]) {
      await canvas.evaluate((el) => {
        el.scrollTop = 0;
      });
      await expect(anchor).not.toBeInViewport();
      if (action === "Apply") {
        await openBrowserMenu(page, "Table");
        await toggle.click();
      } else await page.getByRole("button", { name: action, exact: true }).click();
      await expect(body.locator('[data-writer-editor-selected="true"]')).toHaveCount(
        selection === "Select Column" ? 2 : 4,
      );
      await expect.soft(anchor, action).toBeInViewport({ timeout: 1600 });
      await openBrowserMenu(page, "Table");
      await expect(toggle).toHaveAttribute("aria-checked", String(action !== "Undo"), {
        timeout: 1400,
      });
      await page.keyboard.press("Escape");
    }
  });
}

test("Table Properties keeps keyboard focus and manual scrolling through cancellation", /** Checks response routing and the original cell on a later page. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const { canvas, body, anchor } = await laterTable(page);
  await page.keyboard.press("End");
  const open = page
    .getByRole("toolbar", { name: "Table options" })
    .getByRole("button", { name: "More Options", exact: true });
  const dialog = page.getByRole("dialog", { name: "Table Properties" });
  const table = dialog.getByRole("tab", { name: "Table", exact: true });
  const ok = dialog.getByRole("button", { name: "OK", exact: true });
  const cancel = dialog.getByRole("button", { name: "Cancel", exact: true });
  const name = dialog.getByRole("textbox", { name: "Name", exact: true });
  await open.click();
  await expect(table).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(ok).toBeFocused({ timeout: 2000 });
  await page.keyboard.press("ArrowLeft");
  await expect(cancel).toBeFocused();
  await expect(cancel).toHaveClass(/office-dialog-primary/);
  await page.keyboard.press("ArrowRight");
  await expect(ok).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(table).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(name).toBeFocused();
  const original = await name.inputValue();
  await name.fill("Changed");
  await page.keyboard.press("Alt+r");
  await expect(name).toHaveValue(original);
  await name.fill("Discarded");
  await page.keyboard.down("Enter");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await page.keyboard.up("Enter");
  await expect(dialog).toBeVisible();
  const position = await canvas.evaluate((el) => (el.scrollTop = 170));
  await expect(anchor).not.toBeInViewport();
  await page.keyboard.down("Escape");
  await expect(dialog).toBeVisible();
  await page.keyboard.up("Escape");
  await expect(dialog).toBeHidden();
  await expect(body).toBeFocused();
  await expect(canvas).toHaveJSProperty("scrollTop", position);
  await open.click();
  await expect(name).toHaveValue(original);
  await name.fill("Discarded");
  await page.keyboard.press("Alt+c");
  const center = dialog.getByRole("radio", { name: "Center", exact: true });
  await expect(center).toBeFocused();
  await expect(name).toHaveValue("Discarded");
  await page.keyboard.press("Alt+c");
  await expect(cancel).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(dialog).toBeHidden();
  await open.click();
  await expect(name).toHaveValue(original);
  await dialog.getByRole("tab", { name: "Columns", exact: true }).click();
  await page.keyboard.press("Alt+1");
  await expect(dialog.getByRole("spinbutton", { name: /^Column 1 width/ })).toBeFocused();
  await dialog.getByRole("tab", { name: "Text Flow" }).click();
  await page.keyboard.press("Alt+v");
  await expect(dialog.getByRole("combobox", { name: "Cell vertical alignment" })).toBeFocused();
  await table.click();
  await page.keyboard.press("Alt+n");
  await expect(name).toBeFocused();
  await name.fill("Accepted");
  await page.keyboard.press("Alt+o");
  await expect(dialog).toBeHidden();
  await expect(body).toBeFocused();
  await expect(anchor).toBeInViewport();
  await expect(page.getByRole("table", { name: "Accepted", exact: true })).toBeVisible();
  await page.keyboard.type("!");
  await expect(page.getByText("Anchor!", { exact: true })).toBeVisible();
});

for (const key of ["Delete", "Backspace", "Control+Delete", "Control+Backspace"]) {
  test(`Writer reveals the cell after blocked ${key.startsWith("Control") ? "word" : "character"} deletion with ${key}`, /** Checks a non-idle action at an interior table boundary after passive scrolling. @param fixtures - Browser. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    const forward = key.endsWith("Delete");
    const { canvas, anchor } = await laterTable(page);
    await page.keyboard.press("Tab");
    await page.keyboard.insertText("Neighbor");
    const neighbor = page.getByText("Neighbor", { exact: true });
    if (forward) await page.keyboard.press("Shift+Tab");
    await page.keyboard.press(forward ? "End" : "Home");
    const active = forward ? anchor : neighbor;
    await expect(active).toBeInViewport();
    await canvas.evaluate(
      /** Scrolls independently of the insertion point. @param el - Document canvas. */ (el) => {
        el.scrollTop = 0;
      },
    );
    await expect(active).not.toBeInViewport({ timeout: 2000 });
    await page.keyboard.press(key);
    await expect(active).toBeInViewport({ timeout: 2500 });
    await expect(anchor).toHaveText("Anchor");
    await expect(neighbor).toHaveText("Neighbor");
    await page.keyboard.insertText("X");
    await expect(page.getByText(forward ? "AnchorX" : "XNeighbor", { exact: true })).toBeVisible();
  });
}

test("Writer reveals a stationary cell caret after deletion of an empty paragraph and history", /** Checks a join that changes neither the retained text nor the caret offset. @param fixtures - Browser. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const { canvas, anchor } = await laterTable(page);
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  const empty = page.getByLabel("Row 1 column 1 paragraph 2", { exact: true });
  await expect(empty).toHaveCount(1, { timeout: 2000 });
  await page.keyboard.press("ArrowLeft");
  for (const key of ["Delete", "Control+z", "Control+y"]) {
    await canvas.evaluate(
      /** Leaves the cursor on the last page. @param el - Document canvas. */ (el) => {
        el.scrollTop = 0;
      },
    );
    await expect(anchor).not.toBeInViewport({ timeout: 2000 });
    await page.keyboard.press(key);
    await expect(empty).toHaveCount(key === "Control+z" ? 1 : 0, { timeout: 2000 });
    await expect(anchor).toBeInViewport({ timeout: 2500 });
  }
  await page.keyboard.insertText("X");
  await expect(page.getByText("AnchorX", { exact: true })).toBeVisible();
});

for (const populated of [false, true]) {
  test(`Writer reveals an empty active cell after clearing a row populated=${populated}`, /** Checks cursor, contents and history after clearing a selection below the viewport. @param fixtures - Browser. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    const { canvas, anchor } = await laterTable(page);
    const first = page.getByLabel("Row 2 column 1 paragraph 1", { exact: true });
    const second = page.getByLabel("Row 2 column 2 paragraph 1", { exact: true });
    const selected = page.locator('[data-writer-editor-selected="true"]');
    if (populated) {
      await second.click();
      await page.keyboard.insertText("Neighbor");
    }
    await selectBrowserTableRow(page, "Table1", 2);
    await expect(selected).toHaveCount(2, { timeout: 2000 });
    for (const key of populated ? ["Delete", "Control+z", "Control+y"] : ["Backspace"]) {
      await canvas.evaluate(
        /** Scrolls away from the selected row. @param el - Canvas. */ (el) => {
          el.scrollTop = 0;
        },
      );
      await expect(first).not.toBeInViewport({ timeout: 2000 });
      await page.keyboard.press(key);
      const undo = key === "Control+z";
      await expect(selected).toHaveCount(undo ? 2 : 0, { timeout: 2000 });
      await expect(second).toHaveText(undo ? "Neighbor" : "");
      await expect(first).toBeInViewport({ timeout: 2500 });
    }
    await page.keyboard.insertText("X");
    await expect(first).toHaveText("X");
    await expect(anchor).toHaveText("Anchor");
  });
}

for (const backward of [false, true]) {
  test(`Writer keyboard cell replacement retains the moving end backward=${backward}`, /** Checks a two-cell replacement, original paragraphs, undo and redo after passive scrolling. @param fixtures - Browser. @param fixtures.page - Writer canvas. @returns Completion. */ async ({
    page,
  }) => {
    const { canvas } = await laterTable(page);
    const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
    const second = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
    const active = backward ? first : second;
    const other = backward ? second : first;
    const tail = page.getByLabel(`Row 1 column ${backward ? 1 : 2} paragraph 2`, { exact: true });
    const selected = page.locator('[data-writer-editor-selected="true"]');
    if (backward) {
      await page.keyboard.press("Enter");
      await page.keyboard.insertText("Tail");
    }
    await page.keyboard.press("Tab");
    await page.keyboard.insertText("Neighbor");
    if (!backward) {
      await page.keyboard.press("Enter");
      await page.keyboard.insertText("Tail");
    }
    await other.click();
    await page.keyboard.press(backward ? "Home" : "End");
    await page.keyboard.press(backward ? "Shift+ArrowLeft" : "Shift+ArrowRight");
    await expect(selected).toHaveCount(2, { timeout: 2000 });
    for (const key of ["X", "Control+z", "Control+y"]) {
      await canvas.evaluate(
        /** Leaves the insertion point below the viewport. @param el - Canvas. */ (el) => {
          el.scrollTop = 0;
        },
      );
      await expect(active).not.toBeInViewport({ timeout: 2000 });
      await page.keyboard.press(key);
      const undo = key === "Control+z";
      await expect(selected).toHaveCount(undo ? 2 : 0, { timeout: 2000 });
      await expect(tail).toHaveCount(undo ? 1 : 0, { timeout: 2000 });
      await expect(active).toHaveText(undo ? (backward ? "Anchor" : "Neighbor") : "X", {
        timeout: 2000,
      });
      await expect(other).toHaveText(undo ? (backward ? "Neighbor" : "Anchor") : "", {
        timeout: 2000,
      });
      await expect(active).toBeInViewport({ timeout: 2000 });
    }
    await page.keyboard.insertText("Y");
    await expect(active).toHaveText("XY", { timeout: 2000 });
  });
}

test("Writer rejects protected cell composition and accepts the next editable input", /** Checks the extended input events on a protected selection and its neighbor. @param fixtures - Browser. @param fixtures.page - Writer document. @returns Completion. */ async ({
  page,
}) => {
  const { body, toolbar, anchor } = await laterTable(page);
  const cell = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  const other = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
  await toolbar.getByRole("button", { name: "Protect Cells", exact: true }).click();
  await expect(cell).toHaveAttribute("aria-readonly", "true");
  await selectBrowserTableRow(page, "Table1", 1);
  const selected = page.locator('[data-writer-editor-selected="true"]');
  await expect(selected).toHaveCount(2, { timeout: 2000 });
  /** Sends the Writer composition event sequence. @returns Completion. */
  async function compose(): Promise<boolean> {
    return body.evaluate(
      /** Dispatches the IME events at the active editing host. @param host - Editing host. */ (
        host,
      ) => {
        host.dispatchEvent(new CompositionEvent("compositionstart", { bubbles: true }));
        host.dispatchEvent(
          new CompositionEvent("compositionupdate", { bubbles: true, data: "中" }),
        );
        const allowed = host.dispatchEvent(
          new InputEvent("beforeinput", {
            inputType: "insertCompositionText",
            data: "中",
            isComposing: true,
            bubbles: true,
            cancelable: true,
          }),
        );
        host.dispatchEvent(new CompositionEvent("compositionend", { bubbles: true, data: "中" }));
        return allowed;
      },
    );
  }
  expect(await compose()).toBe(false);
  expect(await page.pageErrors()).toEqual([]);
  await expect(selected).toHaveCount(2);
  await expect(anchor).toHaveText("Anchor");
  await expect(other).toHaveText("");
  await other.click();
  expect(await compose()).toBe(true);
  await expect(other).toHaveText("中", { timeout: 2000 });
  await page.keyboard.press("Control+z");
  await expect(other).toHaveText("");
  await expect(cell).toHaveAttribute("aria-readonly", "true");
});

for (const mode of ["editable", "protected", "row", "empty", "selection"] as const) {
  test(`Writer Chrome IME in a table mode=${mode}`, /** Exercises Chromium's actual composition edits and history. @param fixtures - Browser. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    const { toolbar } = await laterTable(page);
    const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
    const second = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
    const locked = mode === "protected" || mode === "row";
    if (locked) {
      await toolbar.getByRole("button", { name: "Protect Cells", exact: true }).click();
      await expect(first).toHaveAttribute("aria-readonly", "true");
    }
    if (mode === "row") await selectBrowserTableRow(page, "Table1", 1);
    else {
      await (mode === "empty" ? second : first).click();
      await page.keyboard.press("Home");
      if (mode !== "empty") await page.keyboard.press("ArrowRight");
      if (mode === "selection") await page.keyboard.press("Shift+ArrowRight");
    }
    const cdp = await page.context().newCDPSession(page);
    /** Updates or cancels the candidate. @param text - Composition string. @returns Chrome acknowledgement. */
    function compose(text: string) {
      return cdp.send("Input.imeSetComposition", {
        text,
        selectionStart: text.length,
        selectionEnd: text.length,
      });
    }
    try {
      await compose("に");
      await compose("にほん");
      const active = mode === "empty" ? second : first;
      const value = mode === "empty" ? "" : "Anchor";
      const suffix = mode === "selection" ? "chor" : "nchor";
      if (locked) await expect(first).toHaveText("Anchor", { timeout: 1200 });
      else
        await expect(active).toHaveText(mode === "empty" ? "にほん" : "Aにほん" + suffix, {
          timeout: 1800,
        });
      await compose("");
      await expect(active).toHaveText(value, { timeout: 1800 });
      await compose("にほん");
      await cdp.send("Input.insertText", { text: "日本" });
      expect(await page.pageErrors()).toEqual([]);
      await expect(first).toHaveText(locked || mode === "empty" ? "Anchor" : "A日本" + suffix, {
        timeout: 1800,
      });
      await expect(second).toHaveText(mode === "empty" ? "日本" : "", { timeout: 1800 });
      if (locked) {
        await expect(first).toHaveAttribute("aria-readonly", "true");
        if (mode === "row")
          await expect(page.locator('[data-writer-editor-selected="true"]')).toHaveCount(2, {
            timeout: 1800,
          });
        await second.click();
        await page.keyboard.insertText("X");
        await expect(second).toHaveText("X", { timeout: 1800 });
        await expect(first).toHaveText("Anchor");
      } else {
        await page.keyboard.press("Control+z");
        await expect(active).toHaveText(value, { timeout: 1800 });
        await page.keyboard.press("Control+y");
        await page.keyboard.insertText("X");
        await expect(active).toHaveText(mode === "empty" ? "日本X" : "A日本X" + suffix, {
          timeout: 1800,
        });
      }
    } finally {
      await cdp.detach();
    }
  });
}

test("Writer leaves IME keys to the candidate window and resumes table travel after commit", /** Simulates IME key boundaries around a Chrome composition. @returns Completion. */ async ({
  page,
}) => {
  await laterTable(page);
  const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  await first.click();
  await page.keyboard.press("End");
  const cdp = await page.context().newCDPSession(page);
  try {
    await cdp.send("Input.imeSetComposition", { text: "ほん", selectionStart: 2, selectionEnd: 2 });
    await expect(first).toHaveText("Anchorほん");
    const allowed = await first.evaluate(
      /** Sends candidate keys including the boundary where isComposing is false. @param element - Active paragraph. @returns Browser handling flags. */ (
        element,
      ) =>
        ["ArrowLeft", "ArrowRight", "Backspace", "Tab", "ArrowDown"].map(
          /** Dispatches a process key. @param key - Reported key. @returns Whether uncanceled. */ (
            key,
          ) =>
            element.dispatchEvent(
              new KeyboardEvent("keydown", {
                key,
                keyCode: key === "ArrowDown" ? 40 : 229,
                isComposing: key === "ArrowDown",
                bubbles: true,
                cancelable: true,
              }),
            ),
        ),
    );
    expect(allowed).toEqual([true, true, true, true, true]);
    await expect(first).toHaveText("Anchorほん");
    await cdp.send("Input.insertText", { text: "本" });
    await expect(first).toHaveText("Anchor本");
    await page.keyboard.press("Shift+ArrowLeft");
    expect(
      await page.evaluate(
        /** Reads selected text. @returns Selected string. */ () => getSelection()?.toString(),
      ),
    ).toBe("本");
    await page.keyboard.insertText("X");
    await expect(first).toHaveText("AnchorX");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.insertText("Y");
    await expect(page.getByLabel("Row 1 column 2 paragraph 1", { exact: true })).toHaveText("Y");
    expect(await page.pageErrors()).toEqual([]);
  } finally {
    await cdp.detach();
  }
});

for (const width of [320, 1600]) {
  test(`Writer keeps later table font size selection in view at ${width}px`, /** Exercises the same command from an overflow entry and a visible combo. @param fixtures - Browser fixtures. @param fixtures.page - Writer document. @returns Completion. */ async ({
    page,
  }) => {
    const { canvas, body } = await laterTable(page);
    await page.setViewportSize({ width, height: 780 });
    const cell = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
    await cell.click({ position: { x: 14, y: 10 } });
    await page.keyboard.press("End");
    await page.keyboard.press("Shift+ArrowLeft");
    await page.keyboard.press("Shift+ArrowLeft");
    const bar = page.getByRole("toolbar", { name: "Writer formatting toolbar" });
    const size = bar.getByRole("combobox", { name: /^Font size$/i });
    const selected = () => page.evaluate(() => getSelection()?.toString());
    expect(await selected()).toBe("or");
    await canvas.evaluate((el) => {
      el.scrollTop -= 40;
      el.dataset.minTop = String(el.scrollTop);
      el.addEventListener("scroll", () => {
        el.dataset.minTop = String(Math.min(el.scrollTop, Number(el.dataset.minTop)));
      });
    });
    const top = () => canvas.evaluate((el) => el.scrollTop);
    const before = await top();
    expect(before).toBeGreaterThan(1000);
    const initial = await size.inputValue();
    if (width === 320) {
      await bar.getByRole("button", { name: "More Commands" }).click();
      await bar
        .getByRole("menu", { name: "More Commands" })
        .getByText("Show Font size", { exact: true })
        .click();
    } else await bar.getByRole("button", { name: "Show Font size", exact: true }).click();
    const list = bar.getByRole("listbox", { name: /font size/i });
    await list.getByRole("option", { name: /^18( pt)?$/ }).click({ timeout: 2500 });
    await expect(size).toHaveValue(/^18( pt)?$/, { timeout: 1800 });
    for (const action of ["apply", "undo", "redo"]) {
      if (action !== "apply")
        await page.keyboard.press(action === "undo" ? "Control+z" : "Control+y");
      await expect(size).toHaveValue(action === "undo" ? initial : /^18( pt)?$/, { timeout: 1800 });
      await expect(body).toBeFocused({ timeout: 1800 });
      expect(await selected()).toBe("or");
      await expect(cell).toBeInViewport();
      expect(await top()).toBe(before);
    }
    expect(await canvas.evaluate((el) => Number(el.dataset.minTop))).toBe(before);
    await page.keyboard.insertText("X");
    await expect(cell).toHaveText("AnchX");
  });
}

for (const [label, candidate] of [
  ["Font name", "明朝"],
  ["Font size", "18"],
] as const) {
  test(`Writer leaves the table font draft to the IME in ${label}`, /** Simulates a process key at the end of candidate input. @param fixtures - Browser fixtures. @param fixtures.page - Writer document. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1600, height: 780 });
    const { canvas, body } = await laterTable(page);
    await page.keyboard.press("Shift+Home");
    const field = page
      .getByRole("toolbar", { name: "Writer formatting toolbar" })
      .getByRole("combobox", { name: label, exact: true });
    const before = await canvas.evaluate((el) => el.scrollTop);
    expect(before).toBeGreaterThan(1000);
    const initial = await field.inputValue();
    await field.focus();
    await field.selectText();
    const cdp = await page.context().newCDPSession(page);
    try {
      await cdp.send("Input.imeSetComposition", {
        text: candidate,
        selectionStart: candidate.length,
        selectionEnd: candidate.length,
      });
      await cdp.send("Input.insertText", { text: candidate });
      await expect(field).toHaveValue(candidate, { timeout: 1800 });
      for (const key of ["Enter", "Tab", "ArrowDown", "Escape"]) {
        const allowed = await field.evaluate(
          (el, key) =>
            el.dispatchEvent(
              new KeyboardEvent("keydown", { key, keyCode: 229, bubbles: true, cancelable: true }),
            ),
          key,
        );
        expect(allowed, key).toBe(true);
        await expect(field).toBeFocused();
        await expect(field).toHaveValue(candidate);
      }
      await page.keyboard.press("Escape");
      await expect(body).toBeFocused({ timeout: 1800 });
      await expect(field).toHaveValue(initial);
      expect(await page.evaluate(() => getSelection()?.toString())).toBe("Anchor");
      expect(await canvas.evaluate((el) => el.scrollTop)).toBe(before);
      await page.keyboard.insertText("X");
      await expect(page.getByLabel("Row 1 column 1 paragraph 1", { exact: true })).toHaveText("X");
    } finally {
      await cdp.detach();
    }
  });
}

test("Writer reveals the late formula cell on typing, apply and history", /** Checks preview and saved formula coordinates independently of the toolbar input. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  const { canvas, body } = await laterTable(page);
  const cell = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  await page.keyboard.press("F2");
  const entry = page.getByRole("textbox", { name: "Formula Text" });
  const preview = page.locator("[data-writer-formula-preview]");
  await expect(entry).toBeFocused({ timeout: 3000 });
  await expect(entry).toBeInViewport();
  await expect(preview).toBeInViewport({ timeout: 2000 });
  for (const action of ["preview", "apply", "Undo", "Redo"]) {
    await canvas.evaluate(
      /** Leaves the active cell offscreen. @param el - Canvas. @returns Nothing. */ (el) => {
        el.scrollTop = 0;
      },
    );
    const editing = action === "preview" || action === "apply";
    await expect(editing ? preview : cell).not.toBeInViewport();
    if (editing) await expect(entry).toBeInViewport();
    if (action === "preview") {
      await entry.fill("=2+4");
      await expect(preview).toHaveText("=2+4");
      await expect(entry).toBeFocused();
      await expect(preview, action).toBeInViewport({ timeout: 1500 });
    } else {
      if (action === "apply") await entry.press("Enter");
      else await page.getByRole("button", { name: action, exact: true }).click();
      await expect(body).toBeFocused({ timeout: 2500 });
      await expect(cell, action).toHaveText(action === "Undo" ? "Anchor" : "6", { timeout: 2500 });
      await expect(cell, action).toBeInViewport({ timeout: 1500 });
    }
  }
});

test("Writer keeps the formula reference visible until typing resumes", /** Checks that picking a remote operand does not pull the viewport back. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1200, height: 480 });
  await page.goto("/writer");
  await page.getByRole("button", { name: "Insert Table" }).click();
  await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
  await page.getByLabel("Row 1 column 1 paragraph 1", { exact: true }).click();
  await page.keyboard.insertText("Tall cell ".repeat(145));
  await page.keyboard.press("Tab");
  await page.keyboard.insertText("4");
  await page.keyboard.press("Tab");
  await page.keyboard.insertText("Later row");
  await page.keyboard.press("F2");
  const entry = page.getByRole("textbox", { name: "Formula Text" });
  const preview = page.locator("[data-writer-formula-preview]");
  await expect(preview).toBeInViewport({ timeout: 2500 });
  const operand = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true });
  await operand.click();
  await expect(entry).toHaveValue("=<B1>", { timeout: 2000 });
  await expect(entry).toBeFocused({ timeout: 2000 });
  await expect(entry).toBeInViewport();
  await expect(operand).toBeInViewport({ timeout: 2000 });
  await expect(preview).not.toBeInViewport();
  await page.keyboard.type("+1");
  await expect(preview).toHaveText("=<B1>+1");
  await expect(preview).toBeInViewport({ timeout: 2000 });
  await entry.press("Escape");
  await expect(page.getByText("Later row", { exact: true })).toBeInViewport({ timeout: 2500 });
});
