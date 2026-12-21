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

test("Writer copies and cuts a row as a table and pastes into existing boxes", /** Checks both clipboard formats, cell boundaries and grouped history. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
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
  await expect(first).toHaveText("");
  await expect(second).toHaveText("");
  await expect(keep).toHaveText("Keep");
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(first).toHaveText("First");
  await expect(second).toHaveText("Second");
});
