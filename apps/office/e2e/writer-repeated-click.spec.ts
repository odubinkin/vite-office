/** @fileoverview Checks native Writer multi-click boundaries in live body and cell text. */
import { expect, test, type Locator } from "@playwright/test";
import { hoverBrowserMenuItem, openBrowserMenu } from "../test-support/menu-pointer-e2e";

for (const inTable of [false, true]) {
  test(`Writer selects words, sentences and paragraphs in ${inTable ? "a cell" : "the body"}`, /** Exercises actual device clicks and replacement through SwEditWin. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    const editor = page.getByRole("textbox", { name: "Writer document text" });
    if (inTable) {
      await page.getByRole("button", { name: "Insert Table" }).click();
      await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
    }
    const target = inTable
      ? page.getByLabel("Row 1 column 1 paragraph 1", { exact: true })
      : editor;
    await target.click();
    const text = "First. Another word here! Last.";
    await page.keyboard.insertText(text);
    await expect(target).toContainText(text);
    const point = await wordPoint(target, "word");
    for (const [clickCount, expected] of [
      [2, "word"],
      [3, "Another word here!"],
      [4, text],
      [5, ""],
      [6, "word"],
      [7, "Another word here!"],
    ] as const) {
      await page.mouse.click(point.x, point.y, { clickCount });
      await expect
        .poll(
          /** Checks the active browser range. @returns Selected text. */ () =>
            page.evaluate(
              /** Reads projected selection. @returns Current text. */ () =>
                document.getSelection()?.toString(),
            ),
          { timeout: 2000 },
        )
        .toBe(expected);
    }
    await page.keyboard.insertText("New.");
    await expect(target).toContainText("First. New. Last.");
  });
}

/** Finds a location inside the requested text. @param target - Text container. @param word - Unique word. @returns Client point. */
async function wordPoint(target: Locator, word: string) {
  return target.evaluate(
    /** Locates the interior of a word. @param word - Text to locate. @param host - Text owner. @returns Client coordinates. */ (
      host,
      word,
    ) => {
      const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        const at = node.textContent?.indexOf(word) ?? -1;
        if (at < 0) continue;
        const range = document.createRange();
        range.setStart(node, at + 2);
        range.collapse(true);
        const rect = range.getBoundingClientRect();
        return { x: rect.left, y: rect.top + rect.height / 2 };
      }
      throw new Error("Missing word");
    },
    word,
  );
}

for (const inTable of [false, true]) {
  for (const clickCount of [2, 3]) {
    test(`Writer extends a ${clickCount}-click drag by whole units across paragraphs and back in ${inTable ? "a cell" : "the body"}`, /** Exercises live range direction, release and replacement. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/writer");
      const editor = page.getByLabel("Writer document body", { exact: true });
      if (inTable) {
        await page.getByRole("button", { name: "Insert Table" }).click();
        await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
        await page.getByLabel("Row 1 column 1 paragraph 1", { exact: true }).click();
      } else await page.getByRole("textbox", { name: "Writer document text" }).click();
      await page.keyboard.insertText("First part. Middle word here! Last one.");
      await page.keyboard.press("Enter");
      await page.keyboard.insertText("Next line continues. End.");
      await expect(editor).toContainText("Next line continues.");
      const anchor = await wordPoint(editor, "word");
      const next = await wordPoint(editor, "line");
      const first = await wordPoint(editor, "First");
      const last = await wordPoint(editor, "Last");
      await page.mouse.click(anchor.x, anchor.y, { clickCount: clickCount - 1 });
      await page.mouse.down({ clickCount });
      const read =
        /** Reads selected text independently of block separators. @returns Normalized range. */ () =>
          page.evaluate(
            /** Reads live selection. @returns Selected content. */ () =>
              document.getSelection()?.toString().replace(/\s+/gu, " "),
          );
      await page.mouse.move(next.x, next.y, { steps: 4 });
      await expect
        .poll(read, { timeout: 2500 })
        .toBe(
          clickCount === 2
            ? "word here! Last one. Next line"
            : "Middle word here! Last one. Next line continues.",
        );
      await page.mouse.move(first.x, first.y, { steps: 4 });
      await expect
        .poll(read, { timeout: 2500 })
        .toBe(clickCount === 2 ? "First part. Middle word" : "First part. Middle word here!");
      await page.mouse.up({ clickCount });
      await page.mouse.move(last.x, last.y);
      await page.keyboard.insertText("Replaced");
      await expect(editor).toContainText(
        clickCount === 2 ? "Replaced here! Last one." : "Replaced Last one.",
      );
    });
  }
}

for (const [clickCount, start, end] of [
  [1, /^art word/, /St$/],
  [2, /^Start word/, /Stair$/],
  [3, /^Start word/, /gamma\.$/],
] as const) {
  test(`Writer scrolls a stationary ${clickCount}-click text drag and releases outside`, /** Follows a captured text range across the viewport. @param fixtures - Browser fixture. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    const editor = page.getByRole("textbox", { name: "Writer document text" }).first();
    const canvas = page.getByLabel("Writer document canvas", { exact: true });
    await editor.click();
    await page.keyboard.insertText("Start word here.\n" + "Stair beta gamma.\n".repeat(115));
    await page.keyboard.press("Control+Home");
    await expect(editor).toContainText("Start word");
    const scroll = () =>
      canvas.evaluate(
        /** Reads the Writer offset. @param el - Canvas. @returns Scroll offset. */ (el) =>
          el.scrollTop,
      );
    await expect.poll(scroll).toBeLessThan(100);
    const box = await canvas.boundingBox();
    if (!box) throw Error("Missing Writer canvas");
    const anchor = await wordPoint(editor, "Start");
    await page.mouse.move(anchor.x, anchor.y);
    if (clickCount > 1) await page.mouse.click(anchor.x, anchor.y, { clickCount: clickCount - 1 });
    await page.mouse.down({ clickCount });
    const selected = () =>
      page.evaluate(
        /** Reads selected text. @returns Normalized content. */ () =>
          document.getSelection()?.toString().trim(),
      );
    const before = await scroll();
    await page.mouse.move(anchor.x, box.y + box.height + 14);
    await page.waitForTimeout(250);
    expect(await scroll()).toBe(before);
    await expect.poll(scroll, { timeout: 2500 }).toBeGreaterThan(before);
    const first = await selected();
    expect(first).toMatch(start);
    await expect
      .poll(async () => (await selected())?.length, { timeout: 2500 })
      .toBeGreaterThan(first?.length ?? 0);
    expect(await selected()).toMatch(end);
    const bottom = await scroll();
    await page.mouse.move(anchor.x, box.y - 15);
    await expect.poll(scroll, { timeout: 2500 }).toBeLessThan(bottom);
    expect((await selected())?.length).toBeLessThan(first?.length ?? 0);
    await page.mouse.up({ clickCount });
    const after = await scroll();
    const final = await selected();
    if (clickCount === 2) expect(final).toMatch(/^Start\b/);
    if (clickCount === 3) expect(final).toMatch(/^Start word here\./);
    await page.mouse.move(anchor.x, anchor.y);
    await page.waitForTimeout(950);
    expect(await scroll()).toBe(after);
    expect(await selected()).toBe(final);
  });
}

for (const inTable of [false, true]) {
  test(`Writer selects identifier components with the mouse in ${inTable ? "a cell" : "the body"}`, /** Checks whole-word drag reversal, punctuation boundaries and replacement. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    if (inTable) {
      await page.getByRole("button", { name: "Insert Table" }).click();
      await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
    }
    const target = inTable
      ? page.getByLabel("Row 1 column 1 paragraph 1", { exact: true })
      : page.getByRole("textbox", { name: "Writer document text" });
    await target.click();
    await page.keyboard.insertText("alpha_beta.txt   next");
    await expect(target).toContainText("alpha_beta.txt");
    const anchor = await wordPoint(target, "beta");
    const left = await wordPoint(target, "alpha");
    const right = await wordPoint(target, "txt");
    const selection = () => page.evaluate(() => document.getSelection()?.toString());
    await page.mouse.click(anchor.x, anchor.y);
    await page.mouse.down({ clickCount: 2 });
    await expect.poll(selection, { timeout: 1500 }).toBe("beta");
    await page.mouse.move(right.x, right.y);
    await expect.poll(selection, { timeout: 1500 }).toBe("beta.txt");
    await page.mouse.move(left.x, left.y);
    await expect.poll(selection, { timeout: 1500 }).toBe("alpha_beta");
    await page.mouse.up({ clickCount: 2 });
    await page.keyboard.type("name");
    await expect(target).toHaveText("name.txt   next", { useInnerText: false });
  });
}

test("Writer restores the initial word when a word drag reaches an empty paragraph", /** Exercises SwWrtShell::ExtSelWrd when SelectWord fails at the destination. @param fixtures - Browser fixtures. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const paragraphs = page.getByRole("textbox", { name: "Writer document text" });
  await paragraphs.first().click();
  await page.keyboard.insertText("First word last");
  await page.keyboard.press("Enter");
  const blank = await page.getByLabel("Writer paragraph 2", { exact: true }).boundingBox();
  if (!blank) throw Error("Missing empty paragraph");
  const anchor = await wordPoint(paragraphs.first(), "word");
  const first = await wordPoint(paragraphs.first(), "First");
  const selection = () => page.evaluate(() => document.getSelection()?.toString());
  await page.mouse.click(anchor.x, anchor.y);
  await page.mouse.down({ clickCount: 2 });
  await page.mouse.move(first.x, first.y);
  await expect.poll(selection, { timeout: 1500 }).toBe("First word");
  await page.mouse.move(blank.x + 1, blank.y + blank.height / 2);
  await expect.poll(selection, { timeout: 1500 }).toBe("word");
  await page.mouse.up({ clickCount: 2 });
});

for (const inTable of [false, true]) {
  test(`Writer triple click preserves nonbreaking spaces and skips a tracked sentence break in ${inTable ? "a cell" : "body text"}`, /** Checks live sentence boundaries before and after undo. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    if (inTable) {
      await page.getByRole("button", { name: "Insert Table" }).click();
      await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
    }
    const target = inTable
      ? page.getByLabel("Row 1 column 1 paragraph 1", { exact: true })
      : page.getByRole("textbox", { name: "Writer document text" });
    await target.click();
    const value = "Alpha. Bravo! Final.";
    await page.keyboard.insertText(value);
    await openBrowserMenu(page, "Edit");
    await hoverBrowserMenuItem(
      page,
      page
        .getByRole("menu", { name: "Edit menu" })
        .getByRole("menuitem", { name: "Track Changes", exact: true }),
    );
    await page.getByRole("menuitemcheckbox", { name: "Record", exact: true }).click();
    await target.click();
    await page.keyboard.press("Home");
    for (let i = 0; i < 5; i++) await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Delete");
    await expect(target).toHaveText(value, { useInnerText: false, timeout: 1800 });
    const selected = () => page.evaluate(() => document.getSelection()?.toString());
    const hit = await wordPoint(target, "Bravo");
    await page.mouse.click(hit.x, hit.y, { clickCount: 3 });
    await expect.poll(selected, { timeout: 1800 }).toBe("Alpha. Bravo!");
    await page.keyboard.press("Control+z");
    const restored = await wordPoint(target, "Bravo");
    await page.mouse.click(restored.x, restored.y, { clickCount: 3 });
    await expect.poll(selected, { timeout: 1800 }).toBe("Bravo!");
    await page.keyboard.press("End");
    await page.keyboard.press("Enter");
    await page.keyboard.insertText("\u00a0Bravo!\u202f  ");
    const next = page.getByLabel(inTable ? "Row 1 column 1 paragraph 2" : "Writer paragraph 2", {
      exact: true,
    });
    const point = await wordPoint(next, "Bravo");
    await page.mouse.click(point.x, point.y, { clickCount: 3 });
    await expect.poll(selected, { timeout: 1800 }).toBe("\u00a0Bravo!\u202f");
  });
}
