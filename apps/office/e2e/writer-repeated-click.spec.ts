/** @fileoverview Checks native Writer multi-click boundaries in live body and cell text. */
import { expect, test } from "@playwright/test";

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
    const point = await target.evaluate(
      /** Locates the middle of the word. @param host - Text owner. @returns Client coordinates. */ (
        host,
      ) => {
        const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
          const node = walker.currentNode;
          const at = node.textContent?.indexOf("word") ?? -1;
          if (at < 0) continue;
          const range = document.createRange();
          range.setStart(node, at + 2);
          range.collapse(true);
          const rect = range.getBoundingClientRect();
          return { x: rect.left, y: rect.top + rect.height / 2 };
        }
        throw new Error("Missing word");
      },
    );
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
