/** @fileoverview Checks formatting requests across mixed Writer paragraphs and table cursor rings. */
import { expect, test } from "@playwright/test";
import { pickComboBoxEntry } from "./shared/combo-box";
import { hoverBrowserMenuItem, openBrowserMenu } from "../test-support/menu-pointer-e2e";

for (const table of [false, true]) {
  test(`Writer applies one bold state across mixed ${table ? "cells" : "paragraphs"}`, /** Checks the toolbar, real keyboard command and grouped history. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    const body = page.getByLabel("Writer document body", { exact: true });
    const bold = page
      .getByRole("toolbar", { name: "Writer formatting toolbar" })
      .getByRole("button", { name: "Bold", exact: true });
    await body.click({ position: { x: 220, y: 130 } });
    if (table) {
      await page.getByRole("button", { name: "Insert Table", exact: true }).click();
      await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
      await page.getByLabel("Row 2 column 1 paragraph 1", { exact: true }).click();
      await page.keyboard.insertText("Alpha");
      await page.keyboard.press("Tab");
      await page.keyboard.insertText("Bravo");
    } else {
      await page.keyboard.insertText("Alpha");
      await page.keyboard.press("Enter");
      await page.keyboard.insertText("Bravo");
    }
    const first = body.locator("[data-writer-paragraph-id]").filter({ hasText: "Alpha" });
    const last = body.locator("[data-writer-paragraph-id]").filter({ hasText: "Bravo" });
    await page.keyboard.press("Shift+Home");
    await page.keyboard.press("Control+b");
    await expect(last.locator("strong")).toHaveText("Bravo");
    if (table) {
      await page.evaluate(
        /** Selects the two original table owners. @returns Nothing. */ () => {
          const [a, b] = Array.from(
            document.querySelectorAll('[data-writer-table-row="1"] [data-writer-node-index]'),
          );
          if (!a || !b) throw new Error("Missing cells");
          const start = document.createTreeWalker(a, NodeFilter.SHOW_TEXT).nextNode();
          const end = document.createTreeWalker(b, NodeFilter.SHOW_TEXT).nextNode();
          if (!start || !end) throw new Error("Missing cell content");
          getSelection()?.setBaseAndExtent(start, 1, end, 2);
          document.dispatchEvent(new Event("selectionchange"));
        },
      );
      await expect(page.locator('[data-writer-editor-selected="true"]')).toHaveCount(2);
    } else await page.keyboard.press("Control+a");
    await expect(bold).toHaveAttribute("aria-pressed", "mixed", { timeout: 2500 });
    if (table) await page.keyboard.press("Control+b");
    else await bold.click();
    await expect(first.locator("strong")).toHaveText("Alpha");
    await expect(last.locator("strong")).toHaveText("Bravo", { timeout: 2000 });
    await expect(bold).toHaveAttribute("aria-pressed", "true");
    await page.keyboard.press("Control+z");
    await expect(first.locator("strong")).toHaveCount(0);
    await expect(last.locator("strong")).toHaveText("Bravo");
    await page.keyboard.press("Control+y");
    await expect(first.locator("strong")).toHaveText("Alpha");
    await expect(last.locator("strong")).toHaveText("Bravo");
  });
}

test("Writer includes an empty cell in a mixed bold row", /** Checks the typing state of the previously empty cell after a whole-row format. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.getByRole("button", { name: "Insert Table", exact: true }).click();
  await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
  const first = page.getByLabel("Row 2 column 1 paragraph 1", { exact: true });
  const second = page.getByLabel("Row 2 column 2 paragraph 1", { exact: true });
  await first.click();
  await page.keyboard.insertText("Alpha");
  await page.keyboard.press("Shift+Home");
  await page.keyboard.press("Control+b");
  await expect(first.locator("strong")).toHaveText("Alpha");
  await openBrowserMenu(page, "Table");
  await hoverBrowserMenuItem(page, page.getByRole("menuitem", { name: "Select", exact: true }));
  await page.getByRole("menuitem", { name: "Select Row", exact: true }).click();
  await expect(page.locator('[data-writer-editor-selected="true"]')).toHaveCount(2);
  const bold = page
    .getByRole("toolbar", { name: "Writer formatting toolbar" })
    .getByRole("button", { name: "Bold", exact: true });
  await expect(bold).toHaveAttribute("aria-pressed", "mixed", { timeout: 2500 });
  await bold.click();
  await expect(bold).toHaveAttribute("aria-pressed", "true", { timeout: 2500 });
  await second.click();
  await page.keyboard.type("X");
  await expect(second.locator("strong")).toHaveText("X", { timeout: 2500 });
  await expect(first.locator("strong")).toHaveText("Alpha");
});

for (const property of ["family", "size", "color", "highlight"] as const) {
  test(`Writer applies row ${property} to the first character of an empty cell`, /** Checks the real toolbar and typing after replay. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    await page.getByRole("button", { name: "Insert Table", exact: true }).click();
    await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
    const first = page.getByLabel("Row 2 column 1 paragraph 1", { exact: true });
    const second = page.getByLabel("Row 2 column 2 paragraph 1", { exact: true });
    await first.click();
    await page.keyboard.insertText("Alpha");
    await openBrowserMenu(page, "Table");
    await hoverBrowserMenuItem(page, page.getByRole("menuitem", { name: "Select", exact: true }));
    await page.getByRole("menuitem", { name: "Select Row", exact: true }).click();
    await expect(page.locator('[data-writer-editor-selected="true"]')).toHaveCount(2);
    const toolbar = page.getByRole("toolbar", { name: "Writer formatting toolbar" });
    if (property === "family")
      await pickComboBoxEntry(
        toolbar.getByRole("combobox", { name: "Font name", exact: true }),
        "Liberation Mono",
      );
    else if (property === "size") {
      const size = toolbar.getByRole("combobox", { name: "Font size", exact: true });
      await size.fill("18");
      await size.press("Enter");
    } else {
      const label = property === "color" ? "Font Color" : "Character Highlighting Color";
      await toolbar.getByLabel(label + " palette", { exact: true }).click();
      await toolbar.getByRole("button", { name: label + " #ff0000", exact: true }).click();
    }
    /** Checks the painted character including inherited paragraph properties. @param cell - Selected paragraph. @returns Whether the requested property is visible. */
    async function formatted(cell: typeof first) {
      return cell.evaluate(
        /** Measures the text run inside the paragraph. @param el - Paragraph. @param kind - Property under test. @returns True for the requested value. */ (
          el,
          kind,
        ) => {
          const run = document.createTreeWalker(el, NodeFilter.SHOW_TEXT).nextNode()?.parentElement;
          if (!run) return false;
          const style = getComputedStyle(run);
          if (kind === "family") return style.fontFamily.includes("Liberation Mono");
          if (kind === "size") return style.fontSize === "24px";
          if (kind === "color") return style.color === "rgb(255, 0, 0)";
          for (
            let parent: HTMLElement | null = run;
            parent && el.contains(parent);
            parent = parent.parentElement
          )
            if (getComputedStyle(parent).backgroundColor === "rgb(255, 0, 0)") return true;
          return false;
        },
        property,
      );
    }
    await expect.poll(() => formatted(first), { timeout: 2400 }).toBe(true);
    await page.keyboard.press("Control+z");
    await expect.poll(() => formatted(first), { timeout: 2400 }).toBe(false);
    await page.keyboard.press("Control+y");
    await expect.poll(() => formatted(first), { timeout: 2400 }).toBe(true);
    await second.click();
    await page.keyboard.type("X");
    await expect(second).toHaveText("X");
    await expect.poll(() => formatted(second), { timeout: 2400 }).toBe(true);
    await expect(first).toHaveText("Alpha");
  });
}

for (const table of [false, true])
  for (const name of ["Font name", "Font size"] as const)
    test(`Writer clears only the mixed font field for ${name} in ${table ? "cells" : "text"}`, /** Exercises the actual toolbar and sidebar through a mixed selection, acceptance and history. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/writer");
      const toolbar = page.getByRole("toolbar", { name: "Writer formatting toolbar" });
      const sidebar = page.getByRole("complementary", { name: "Writer properties sidebar" });
      const field = toolbar.getByRole("combobox", { name, exact: true });
      const peer = sidebar.getByRole("combobox", { name, exact: true });
      const other = toolbar.getByRole("combobox", {
        name: name === "Font name" ? "Font size" : "Font name",
        exact: true,
      });
      if (table) {
        await page.getByRole("button", { name: "Insert Table", exact: true }).click();
        await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
        await page.getByLabel("Row 2 column 1 paragraph 1", { exact: true }).click();
        await page.keyboard.insertText("Alpha");
        await page.keyboard.press("Shift+Home");
      } else {
        await page
          .getByLabel("Writer document body", { exact: true })
          .click({ position: { x: 220, y: 130 } });
        await page.keyboard.insertText("Alpha Bravo");
        await page.keyboard.press("Control+Shift+ArrowLeft");
      }
      const retained = await other.inputValue();
      expect(retained).not.toBe("");
      const formatted = name === "Font name" ? "Liberation Mono" : "18 pt";
      /** Sets the requested property through the current selector. @returns Completion. */
      async function apply() {
        if (name === "Font name") await pickComboBoxEntry(field, "Liberation Mono");
        else {
          await field.fill("18");
          await field.press("Enter");
        }
      }
      await apply();
      await expect(field).toHaveValue(formatted, { timeout: 2500 });
      if (table) {
        await openBrowserMenu(page, "Table");
        await hoverBrowserMenuItem(
          page,
          page.getByRole("menuitem", { name: "Select", exact: true }),
        );
        await page.getByRole("menuitem", { name: "Select Row", exact: true }).click();
        await expect(page.locator('[data-writer-editor-selected="true"]')).toHaveCount(2);
      } else await page.keyboard.press("Control+a");
      await expect(field).toHaveValue("", { timeout: 2000 });
      await expect(peer).toHaveValue("", { timeout: 2000 });
      await expect(other).toHaveValue(retained);
      await apply();
      await expect(field).toHaveValue(formatted, { timeout: 2500 });
      await expect(peer).toHaveValue(formatted, { timeout: 2500 });
      await page.keyboard.press("Control+z");
      await expect(field).toHaveValue("", { timeout: 2000 });
      await expect(peer).toHaveValue("", { timeout: 2000 });
      await page.keyboard.press("Control+y");
      await expect(field).toHaveValue(formatted, { timeout: 2500 });
      await expect(peer).toHaveValue(formatted, { timeout: 2500 });
    });

for (const table of [false, true]) {
  test(`Writer applies alignment across ${table ? "a row with a blank cell" : "paragraphs"}`, /** Checks the alignment toolbar and both ends of a grouped history change. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    const body = page.getByLabel("Writer document body", { exact: true });
    const center = page
      .getByRole("toolbar", { name: "Writer formatting toolbar" })
      .getByRole("button", { name: "Center", exact: true });
    await body.click({ position: { x: 220, y: 130 } });
    if (table) {
      await page.getByRole("button", { name: "Insert Table", exact: true }).click();
      await page.getByRole("button", { name: "2 columns, 3 rows", exact: true }).click();
      await page.getByLabel("Row 2 column 1 paragraph 1", { exact: true }).click();
    }
    await page.keyboard.insertText("Alpha");
    await page.keyboard.press(table ? "Tab" : "Enter");
    if (!table) await page.keyboard.insertText("Bravo");
    const first = body.locator("[data-writer-paragraph-id]").filter({ hasText: "Alpha" });
    const last = table
      ? page.getByLabel("Row 2 column 2 paragraph 1", { exact: true })
      : body.locator("[data-writer-paragraph-id]").filter({ hasText: "Bravo" });
    await center.click();
    await expect(last).toHaveCSS("text-align", "center", { timeout: 2500 });
    if (table) {
      await openBrowserMenu(page, "Table");
      await hoverBrowserMenuItem(page, page.getByRole("menuitem", { name: "Select", exact: true }));
      await page.getByRole("menuitem", { name: "Select Row", exact: true }).click();
      await expect(page.locator('[data-writer-editor-selected="true"]')).toHaveCount(2);
    } else await page.keyboard.press("Control+a");
    await expect(center).toHaveAttribute("aria-pressed", "mixed", { timeout: 2500 });
    await center.click();
    await expect(first).toHaveCSS("text-align", "center", { timeout: 2500 });
    await expect(last).toHaveCSS("text-align", "center");
    await expect(center).toHaveAttribute("aria-pressed", "true");
    const toolbar = page.getByRole("toolbar", { name: "Writer formatting toolbar" });
    for (const name of ["End", "Start"]) {
      const button = toolbar.getByRole("button", { name, exact: true });
      await button.click();
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(first).toHaveCSS("text-align", name.toLowerCase(), { timeout: 2500 });
      await expect(last).toHaveCSS("text-align", name.toLowerCase(), { timeout: 2500 });
    }
    await page.keyboard.press("Control+z");
    await expect(first).toHaveCSS("text-align", "end");
    await expect(last).toHaveCSS("text-align", "end");
    await page.keyboard.press("Control+z");
    await expect(first).toHaveCSS("text-align", "center");
    await expect(last).toHaveCSS("text-align", "center");
    await page.keyboard.press("Control+z");
    await expect(first).not.toHaveCSS("text-align", "center", { timeout: 2500 });
    await expect(last).toHaveCSS("text-align", "center");
    await page.keyboard.press("Control+y");
    await expect(first).toHaveCSS("text-align", "center", { timeout: 2500 });
    if (table)
      await expect(page.getByLabel("Row 3 column 1 paragraph 1", { exact: true })).not.toHaveCSS(
        "text-align",
        "center",
      );
  });
}

for (const label of ["Font Color", "Character Highlighting Color"]) {
  test(`Writer keeps the ${label} palette choice across cells and shares it with the sidebar`, /** Distinguishes the active selection from the next applied color. @param fixtures - Browser fixtures. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    const toolbar = page.getByRole("toolbar", { name: "Writer formatting toolbar" });
    const sidebar = page.getByRole("complementary", { name: "Writer properties sidebar" });
    const main = toolbar.getByRole("button", { name: label, exact: true });
    const peer = sidebar.getByRole("button", { name: label, exact: true });
    await page.getByRole("button", { name: "Insert Table", exact: true }).click();
    await page.getByRole("button", { name: "2 columns, 2 rows", exact: true }).click();
    const first = page.getByLabel("Row 2 column 1 paragraph 1", { exact: true });
    const second = page.getByLabel("Row 2 column 2 paragraph 1", { exact: true });
    await first.click();
    await page.keyboard.insertText("Alpha");
    await page.keyboard.press("Shift+Home");
    await toolbar.getByLabel(label + " palette", { exact: true }).click();
    await toolbar.getByRole("button", { name: label + " #ff0000", exact: true }).click();
    await second.click();
    await page.keyboard.insertText("Bravo");
    await page.keyboard.press("Shift+Home");
    for (const button of [main, peer])
      await expect(button.locator("span").last()).toHaveCSS("background-color", "rgb(255, 0, 0)", {
        timeout: 2000,
      });
    await peer.click();
    const property = label === "Font Color" ? "color" : "background-color";
    const text = second.getByText("Bravo", { exact: true }).last();
    await expect(text).toHaveCSS(property, "rgb(255, 0, 0)", { timeout: 2500 });
    await page.keyboard.press("Control+z");
    await expect(text).not.toHaveCSS(property, "rgb(255, 0, 0)", { timeout: 2500 });
    await main.click();
    await expect(text).toHaveCSS(property, "rgb(255, 0, 0)", { timeout: 2500 });
    await sidebar.getByLabel(label + " palette", { exact: true }).click();
    await expect(
      sidebar.getByRole("button", { name: label + " recent #ff0000", exact: true }),
    ).toBeVisible();
    await sidebar
      .getByRole("button", { name: label === "Font Color" ? "Automatic" : "None", exact: true })
      .click();
    await expect(main.locator("span").last()).toHaveCSS("background-color", "rgba(0, 0, 0, 0)", {
      timeout: 2000,
    });
    await first.click();
    await page.keyboard.press("End");
    await page.keyboard.press("Shift+Home");
    await main.click();
    await expect(first.getByText("Alpha", { exact: true }).last()).not.toHaveCSS(
      property,
      "rgb(255, 0, 0)",
      { timeout: 2500 },
    );
  });
}
