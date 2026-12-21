/** @fileoverview Checks native Writer multi-click boundaries in live body and cell text. */
import { expect, test, type Locator } from "@playwright/test";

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
