/** @fileoverview Chromium native insert inputs, linked repetition and compatibility warnings. */
import { expect, test } from "@playwright/test";
import { SwDoc } from "../src/sw/source/core/doc/doc";
import { writeOdtDocument } from "../src/sw/source/filter/xml/wrtxml";

for (const width of [1280, 390])
  test(`native Insert Table inputs width=${width}`, /** Uses actual controls and model-backed table rendering. @param fixtures - Browser fixtures. @param fixtures.page - Browser. @returns Completion. */ async ({
    page,
  }) => {
    const doc = new SwDoc(),
      table = doc.nodes.MakeTableNode("Budget", { width: 6000, headerRows: 0 });
    table.AddColumnWidth(6000);
    doc.nodes.AppendTableRow(table, 1);
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/writer");
    await page.getByRole("button", { name: "Open", exact: true }).click();
    await page.getByRole("tab", { name: "On computer" }).click();
    await page.getByLabel("Browse").setInputFiles({
      buffer: Buffer.from(await writeOdtDocument(doc, { title: "Inputs" })),
      mimeType: "application/vnd.oasis.opendocument.text",
      name: "insert-inputs.odt",
    });
    await expect(page.getByRole("table", { name: "Budget" })).toHaveCount(1);
    await page.getByRole("button", { name: "Insert Table", exact: true }).click();
    await page
      .getByLabel("Table size", { exact: true })
      .locator("..")
      .getByRole("button", { name: "More Options", exact: true })
      .click();
    const dialog = page.getByRole("dialog", { name: "Insert Table" }),
      rows = dialog.getByLabel("Rows", { exact: true }),
      columns = dialog.getByLabel("Columns", { exact: true }),
      repeat = dialog.getByLabel("Header rows", { exact: true });
    await expect(dialog.getByLabel("Header", { exact: true })).not.toBeChecked();
    await expect(repeat).toBeDisabled();
    await expect(dialog.getByLabel("Repeat header rows on new pages")).toBeChecked();
    await dialog.getByLabel("Name", { exact: true }).fill("B udg.et<>");
    await expect(dialog.getByLabel("Name", { exact: true })).toHaveValue("Budget");
    await expect(dialog.getByRole("button", { name: "Insert", exact: true })).toBeDisabled();
    await dialog.getByLabel("Name", { exact: true }).fill("Native_2");
    await dialog.getByLabel("Header", { exact: true }).check();
    await rows.fill("6");
    await repeat.fill("4");
    await rows.fill("2");
    await expect(repeat).toHaveValue("1");
    await rows.fill("6");
    await expect(repeat).toHaveValue("4");
    await columns.fill("64");
    await expect(dialog.getByRole("status")).toContainText(
      "Large tables may adversely affect performance and compatibility",
    );
    await expect(dialog.getByRole("button", { name: "Insert", exact: true })).toBeEnabled();
    await expect(columns).toHaveAccessibleDescription(/Large tables/);
    await expect(rows).toHaveAccessibleDescription("");
    await columns.fill("");
    await expect(dialog.getByRole("status")).toHaveCount(0);
    await columns.fill("33");
    await rows.fill("256");
    await expect(dialog.getByRole("status")).toBeVisible();
    await expect(rows).toHaveAccessibleDescription(/Large tables/);
    await expect(columns).toHaveAccessibleDescription("");
    await rows.fill("3");
    await expect(dialog.getByRole("status")).toHaveCount(0);
    await expect(repeat).toHaveValue("2");
    await dialog.getByRole("button", { name: "Insert", exact: true }).click();
    await expect(dialog).toHaveCount(0);
    await expect(page.getByRole("table", { name: "Native_2" })).toHaveCount(1);
    await expect(page.getByRole("table", { name: "Native_2" }).locator("tr")).toHaveCount(3);
    await expect(
      page.getByRole("table", { name: "Native_2" }).locator("tr").first().locator("th"),
    ).toHaveCount(33);
    await expect(
      page.getByRole("table", { name: "Native_2" }).locator("tr").last().locator("td"),
    ).toHaveCount(33);
  });

for (const action of ["cancel", "insert"])
  test(`compact Insert Table keyboard ${action}`, /** Checks modal travel and native entry editing. @param fixtures - Browser context. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 420 });
    await page.goto("/writer");
    await page.addStyleTag({ content: "html { font-size: 22px !important }" });
    await page.getByRole("button", { name: "Insert Table", exact: true }).click();
    await page
      .getByLabel("Table size", { exact: true })
      .locator("..")
      .getByRole("button", { name: "More Options", exact: true })
      .click();
    const dialog = page.getByRole("dialog", { name: "Insert Table" });
    const body = page.getByLabel("Writer document body", { exact: true });
    const name = dialog.getByLabel("Name", { exact: true });
    const rows = dialog.getByLabel("Rows", { exact: true });
    const repeat = dialog.getByLabel("Header rows", { exact: true });
    const key = page.keyboard;
    if (action === "cancel") {
      await dialog.getByLabel("Columns", { exact: true }).focus();
      await key.press("Escape");
      await expect(dialog).toHaveCount(0, { timeout: 1800 });
      await expect(page.getByRole("table")).toHaveCount(0);
    } else {
      await expect(name).toBeFocused({ timeout: 1800 });
      await key.type("Expenses");
      await expect(name).toHaveValue("Expenses");
      await key.press("Shift+Tab");
      await expect(dialog.getByRole("button", { name: "Insert", exact: true })).toBeFocused();
      await key.press("Tab");
      await expect(name).toBeFocused();
      await key.press("Alt+c");
      await key.type("3");
      await key.press("Alt+r");
      await key.press("Backspace");
      await expect(rows).toHaveValue("");
      await key.type("5");
      const header = dialog.getByRole("checkbox", { name: "Header", exact: true });
      await header.focus();
      await key.down("Space");
      await key.press("Escape");
      await key.up("Space");
      await expect(header).toBeFocused({ timeout: 1500 });
      await expect(header).not.toBeChecked();
      await expect(rows).toHaveValue("5");
      await key.press("Alt+d");
      await expect(repeat).toBeEnabled();
      await key.press("Alt+w");
      await key.type("2");
      await key.press("Alt+p");
      await expect(repeat).toBeDisabled();
      await key.press("Alt+p");
      await expect(repeat).toHaveValue("2");
      await key.press("Alt+s");
      await expect(dialog.getByLabel(/split table/)).toBeChecked();
      await expect(dialog.getByLabel(/split table/)).toBeInViewport();
      expect(
        await dialog
          .locator("fieldset")
          .evaluateAll(
            /** Detects clipped labels or inputs. @param fields - Dialog groups. @returns Overflow flag. */ (
              fields,
            ) =>
              fields.some(
                /** Measures one group. @param el - Fieldset. @returns Overflow. */ (el) =>
                  el.scrollWidth > el.clientWidth + 1,
              ),
          ),
      ).toBe(false);
      await key.press("Alt+n");
      await expect(name).toBeFocused();
      await key.press("Enter");
      const table = page.getByRole("table", { name: "Expenses" });
      await expect(table.locator("tr")).toHaveCount(5);
      await expect(table.locator("tr").first().locator("th")).toHaveCount(3);
    }
    await expect(body).toBeFocused();
    if (action === "insert") {
      await key.type("Item");
      await expect(page.getByLabel("Row 1 column 1 paragraph 1", { exact: true })).toHaveText(
        "Item",
      );
    }
  });

test("Insert Table keeps the repeat limit and disarms held responses", /** Checks live spin limits, duplicate mnemonics and keyboard response handling. @param fixtures - Browser fixtures. @param fixtures.page - Writer view. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.getByRole("button", { name: "Insert Table", exact: true }).click();
  await page
    .getByLabel("Table size", { exact: true })
    .locator("..")
    .getByRole("button", { name: "More Options", exact: true })
    .click();
  const dialog = page.getByRole("dialog", { name: "Insert Table" });
  const columns = dialog.getByLabel("Columns", { exact: true });
  const rows = dialog.getByLabel("Rows", { exact: true });
  const repeat = dialog.getByLabel("Header rows", { exact: true });
  const cancel = dialog.getByRole("button", { name: "Cancel", exact: true });
  const insert = dialog.getByRole("button", { name: "Insert", exact: true });
  const key = page.keyboard;
  await key.press("Alt+c");
  await expect(columns).toBeFocused();
  await key.press("Alt+c");
  await expect(cancel).toBeFocused({ timeout: 1500 });
  await expect(cancel).toHaveClass(/office-dialog-primary/);
  await key.press("Alt+c");
  await expect(columns).toBeFocused();
  await key.down("Alt");
  await expect(dialog.locator("fieldset u")).toHaveText(["N", "C", "R", "d", "p", "w", "s"], {
    timeout: 1500,
  });
  await key.up("Alt");
  await key.press("PageUp");
  await expect(columns).toHaveValue("2000000");
  await expect(columns).toHaveAccessibleDescription(/Large tables/);
  await key.press("PageDown");
  await expect(columns).toHaveValue("1");
  await expect(dialog.getByRole("status")).toHaveCount(0);
  await rows.fill("7");
  await key.press("Alt+d");
  await key.press("Alt+w");
  await key.press("PageUp");
  await expect(repeat).toHaveValue("6");
  await rows.fill("");
  await expect(repeat).toHaveValue("1");
  await rows.fill("4");
  await expect(repeat).toHaveValue("3");
  await rows.fill("7");
  await expect(repeat).toHaveValue("6");
  await page.setViewportSize({ width: 320, height: 260 });
  await key.press("Alt+w");
  await expect(repeat).toBeInViewport({ ratio: 1, timeout: 1500 });
  await key.press("PageDown");
  await expect(repeat).toHaveValue("1");
  await key.down("Enter");
  await expect(insert).toHaveAttribute("data-held", "true", { timeout: 1500 });
  await key.press("Escape");
  await key.up("Enter");
  await expect(repeat).toBeFocused();
  await expect(page.getByRole("table")).toHaveCount(0);
  await key.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page.getByRole("table")).toHaveCount(0);
});
