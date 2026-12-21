/** @fileoverview Checks actual Chromium clipboard insertion into native selected table cell rings. */
import { selectBrowserTableRow } from "../test-support/table-mouse-e2e";
import { test, expect } from "@playwright/test";
test("Writer selected row paste appends in every cell and retains native Undo selection", /** Exercises native clipboard ownership and history. @param root0 - Native test input. @param root0.page - Native test input. @returns Test result. */ async ({
  page,
}) => {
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
  const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true }),
    second = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true }),
    keep = page.getByLabel("Row 2 column 1 paragraph 1", { exact: true });
  await first.click();
  await page.keyboard.type("First");
  await page.keyboard.press("Enter");
  await page.keyboard.type("Tail");
  await page.keyboard.press("Tab");
  await page.keyboard.type("Second");
  await page.keyboard.press("Tab");
  await page.keyboard.type("Keep");
  await selectBrowserTableRow(page, "Table1", 1);
  const table = page.getByRole("table", { name: "Table1" });
  await expect(table.locator('[data-writer-editor-selected="true"]')).toHaveCount(2);
  await first.evaluate(
    /** Exercises native clipboard ownership and history. @param element - Native test input. @returns Test result. */ (
      element,
    ) => {
      const clipboardData = new DataTransfer();
      clipboardData.setData("text/plain", "X");
      element.dispatchEvent(
        new ClipboardEvent("paste", { bubbles: true, cancelable: true, clipboardData }),
      );
    },
  );
  await expect(first).toHaveText("First");
  await expect(second).toHaveText("SecondX");
  await expect(page.getByLabel("Row 1 column 1 paragraph 2", { exact: true })).toHaveText("TailX");
  await expect(keep).toHaveText("Keep");
  await expect(table.locator('[data-writer-editor-selected="true"]')).toHaveCount(2);
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(second).toHaveText("Second");
  await expect(page.getByLabel("Row 1 column 1 paragraph 2", { exact: true })).toHaveText("Tail");
  await expect(table.locator('[data-writer-editor-selected="true"]')).toHaveCount(2);
  await page.getByRole("button", { name: "Redo", exact: true }).click();
  await expect(second).toHaveText("SecondX");
  await expect(page.getByLabel("Row 1 column 1 paragraph 2", { exact: true })).toHaveText("TailX");
  await expect(table.locator("th, td")).toHaveCount(4);
  await expect(keep).toHaveText("Keep");
});

test("Writer copies a row over cells and reinserts a cut row before existing content", /** Checks both clipboard formats, cell boundaries and grouped history. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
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
  const first = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true }),
    second = page.getByLabel("Row 1 column 2 paragraph 1", { exact: true }),
    keep = page.getByLabel("Row 2 column 1 paragraph 1", { exact: true });
  await first.click();
  await page.keyboard.type("First");

  await page.keyboard.press("Tab");
  await page.keyboard.type("Second");
  await page.keyboard.press("Tab");
  await page.keyboard.type("Keep");
  await selectBrowserTableRow(page, "Table1", 1);
  const payload = await first.evaluate(
    /** Reads both MIME representations from Writer. @param element - Selected cell. @returns Clipboard contents. */ (
      element,
    ) => {
      const clipboardData = new DataTransfer();
      element.dispatchEvent(
        new ClipboardEvent("copy", { bubbles: true, cancelable: true, clipboardData }),
      );
      return {
        html: clipboardData.getData("text/html"),
        text: clipboardData.getData("text/plain"),
      };
    },
  );
  expect(payload.text).toBe("First\tSecond\n");
  expect(payload.html).toContain("<table>");
  expect(payload.html).not.toContain("Keep");
  await selectBrowserTableRow(page, "Table1", 2);
  await keep.evaluate(
    /** Replays the captured row over another selected row. @param element - Target. @param data - Exported row. @returns Nothing. */ (
      element,
      data,
    ) => {
      const clipboardData = new DataTransfer();
      clipboardData.setData("text/html", data.html);
      clipboardData.setData("text/plain", data.text);
      element.dispatchEvent(
        new ClipboardEvent("paste", { bubbles: true, cancelable: true, clipboardData }),
      );
    },
    payload,
  );
  await expect(keep).toHaveText("First");
  await expect(page.getByLabel("Row 2 column 2 paragraph 1", { exact: true })).toHaveText("Second");
  await expect(page.getByRole("table", { name: "Table1" }).locator("td, th")).toHaveCount(4);
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(keep).toHaveText("Keep");
  await selectBrowserTableRow(page, "Table1", 1);
  const cut = await first.evaluate(
    /** Cuts both selected cells. @param element - Selected cell. @returns Plain clipboard text. */ (
      element,
    ) => {
      const clipboardData = new DataTransfer();
      element.dispatchEvent(
        new ClipboardEvent("cut", { bubbles: true, cancelable: true, clipboardData }),
      );
      return clipboardData.getData("text/plain");
    },
  );
  expect(cut).toBe(payload.text);
  const rows = page.getByRole("table", { name: "Table1" }).locator("tr");
  await expect(rows).toHaveCount(1);
  await expect(first).toHaveText("Keep");
  await first.click();
  await first.evaluate(
    /** Replays the same clipboard after cutting. @param element - Surviving cell. @param data - Row payload. @returns Nothing. */
    (element, data) => {
      const clipboardData = new DataTransfer();
      clipboardData.setData("text/html", data.html);
      clipboardData.setData("text/plain", data.text);
      element.dispatchEvent(
        new ClipboardEvent("paste", { bubbles: true, cancelable: true, clipboardData }),
      );
    },
    payload,
  );
  await expect(rows).toHaveCount(2);
  await expect(first).toHaveText("First");
  await expect(second).toHaveText("Second");
  await expect(keep).toHaveText("Keep");
  await page.keyboard.press("Control+z");
  await expect(rows).toHaveCount(1);
  await expect(first).toHaveText("Keep");
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(first).toHaveText("First");
  await expect(second).toHaveText("Second");
});

test("Writer paste stays in column C below a horizontal merge in A1 and B1", /** Checks actual mixed row widths through Merge Cells and relative paste. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.getByRole("button", { name: "Insert Table", exact: true }).click();
  await page.getByRole("button", { name: "3 columns, 2 rows", exact: true }).click();
  const table = page.getByRole("table", { name: "Table1" });
  const top = table.locator("tr").first().locator("td, th");
  const bottom = table.locator("tr").last().locator("td, th");
  await bottom.nth(1).click();
  await page.keyboard.type("Keep");
  await top.first().click();
  await page.keyboard.press("Shift+ArrowRight");
  await expect(table.locator('[data-writer-editor-selected="true"]')).toHaveCount(2, {
    timeout: 2500,
  });
  await page.getByRole("menuitem", { name: "Table", exact: true }).click();
  await page.getByRole("menuitem", { name: "Merge Cells", exact: true }).click();
  await expect(top).toHaveCount(2);
  await top.last().click();
  await top.last().evaluate(
    /** Pastes two rows at the single native caret. @param cell - Top right box. @returns Nothing. */ (
      cell,
    ) => {
      const clipboardData = new DataTransfer();
      clipboardData.setData(
        "text/html",
        "<table><tr><td>Alpha</td></tr><tr><td>Beta</td></tr></table>",
      );
      cell.dispatchEvent(
        new ClipboardEvent("paste", { bubbles: true, cancelable: true, clipboardData }),
      );
    },
  );
  await expect(top.last()).toHaveText("Alpha", { timeout: 2500 });
  await expect(bottom.nth(1)).toHaveText("Keep", { timeout: 2500 });
  await expect(bottom.last()).toHaveText("Beta");
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(bottom.last()).toHaveText("");
  await expect(top).toHaveCount(2);
  await page.getByRole("button", { name: "Redo", exact: true }).click();
  await expect(bottom.last()).toHaveText("Beta");
  await expect(bottom.nth(1)).toHaveText("Keep");
});

test("Writer row paste leaves a vertical merge untouched and retains the third source column", /** Checks the mouse row selection over a covered middle cell. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.getByRole("button", { name: "Insert Table", exact: true }).click();
  await page.getByRole("button", { name: "3 columns, 2 rows", exact: true }).click();
  const table = page.getByRole("table", { name: "Table1" });
  const middle = table.locator("tr").first().locator("td, th").nth(1);
  const bottom = table.locator("tr").last().locator("td, th");
  await middle.click();
  await page.keyboard.type("Keep");
  await page.keyboard.press("Shift+ArrowDown");
  await expect(table.locator('[data-writer-editor-selected="true"]')).toHaveCount(2, {
    timeout: 2500,
  });
  await page.getByRole("menuitem", { name: "Table", exact: true }).click();
  await page.getByRole("menuitem", { name: "Merge Cells", exact: true }).click();
  await expect(bottom).toHaveCount(2);
  await selectBrowserTableRow(page, "Table1", 2);
  await expect(table.locator('[data-writer-editor-selected="true"]')).toHaveCount(2, {
    timeout: 2500,
  });
  await bottom.first().evaluate(
    /** Delivers one row across the hidden box. @param cell - Left selected cell. @returns Nothing. */ (
      cell,
    ) => {
      const clipboardData = new DataTransfer();
      clipboardData.setData(
        "text/html",
        "<table><tr><td>Alpha</td><td>Skip</td><td>Gamma</td></tr></table>",
      );
      cell.dispatchEvent(
        new ClipboardEvent("paste", { bubbles: true, cancelable: true, clipboardData }),
      );
    },
  );
  await expect(bottom.first()).toHaveText("Alpha", { timeout: 2500 });
  await expect(bottom.last()).toHaveText("Gamma", { timeout: 2500 });
  await expect(middle).toHaveText("Keep");
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(bottom.last()).toHaveText("");
  await expect(middle).toHaveText("Keep");
  await page.getByRole("button", { name: "Redo", exact: true }).click();
  await expect(bottom.last()).toHaveText("Gamma");
});

for (const later of [false, true]) {
  test(`Writer nested table paste at later paragraph=${later} preserves outer owners`, /** Checks actual rendered table depth, neighbors and history. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    await page.getByRole("button", { name: "Insert Table", exact: true }).click();
    await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
    const table = page.getByRole("table", { name: "Table1", exact: true }).first();
    const left = table.locator("tr").first().locator("td, th").first();
    const right = table.locator("tr").first().locator(":scope > td, :scope > th").last();
    await right.click();
    await page.keyboard.type("Keep");
    await left.click();
    await page.keyboard.type("Original");
    if (later) await page.keyboard.press("Enter");
    const html = later
      ? "<table><tr><td>Inner</td></tr></table>"
      : "<table><tr><td><p>Before</p><table><tr><td>Inner</td></tr></table><p>After</p></td></tr></table>";
    await left.evaluate(
      /** Sends native HTML to the active cell. @param cell - Existing box. @param markup - Source fragment. @returns Nothing. */ (
        cell,
        markup,
      ) => {
        const clipboardData = new DataTransfer();
        clipboardData.setData("text/html", markup);
        cell.dispatchEvent(
          new ClipboardEvent("paste", { bubbles: true, cancelable: true, clipboardData }),
        );
      },
      html,
    );
    const nested = left.locator("table");
    await expect(nested).toHaveCount(1, { timeout: 2500 });
    await expect(nested).toHaveText("Inner");
    await expect(left).toHaveText(later ? "OriginalInner" : "BeforeInnerAfter");
    await expect(right).toHaveText("Keep");
    await page.getByRole("button", { name: "Undo", exact: true }).click();
    await expect(nested).toHaveCount(0);
    await expect(left).toHaveText("Original");
    await page.getByRole("button", { name: "Redo", exact: true }).click();
    await expect(nested).toHaveCount(1);
    await expect(left).toHaveText(later ? "OriginalInner" : "BeforeInnerAfter");
    await expect(right).toHaveText("Keep");
  });
}

test("Writer cuts a column at the top edge and pastes it before the surviving column", /** Checks actual keyboard shortcuts and table history. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/writer");
  await page.getByRole("button", { name: "Insert Table", exact: true }).click();
  await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
  for (const text of ["One", "Two", "Three", "Four"]) {
    if (text !== "One") await page.keyboard.press("Tab");
    await page.keyboard.type(text);
  }
  const table = page.getByRole("table", { name: "Table1" });
  const cells = table.locator("td, th");
  const first = await cells.first().boundingBox();
  if (!first) throw new Error("Missing first Writer cell");
  await page.mouse.click(first.x + first.width / 2, first.y - 7);
  await expect(table.locator('[data-writer-editor-selected="true"]')).toHaveCount(2);
  await page.keyboard.press("Control+x");
  await expect(cells).toHaveText(["Two", "Four"]);
  await cells.first().click();
  await page.keyboard.press("Control+v");
  await expect(cells).toHaveText(["One", "Two", "Three", "Four"]);
  await page.keyboard.press("Control+z");
  await expect(cells).toHaveText(["Two", "Four"]);
  await page.keyboard.press("Control+z");
  await expect(cells).toHaveText(["One", "Two", "Three", "Four"]);
});
