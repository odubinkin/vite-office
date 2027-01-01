/** @fileoverview Real horizontal toolbox navigation in both document windows. */
import { expectCommandImages } from "./command-images";
import { expect, test, type Locator } from "@playwright/test";

/** Checks the image slot of every clipped placement. @param menu - Open overflow list. @returns Completion. */
async function expectOverflowImages(menu: Locator): Promise<void> {
  await expect(menu).toBeVisible();
  const entries = menu.locator("button[data-menu-label]");
  await expect(entries.first()).toBeVisible();
  const missing = await entries.evaluateAll(
    /** Finds missing, empty or broken command images. @param buttons - Clipped commands. @returns Failed accessible names. */
    async (buttons) => {
      const failures = [];
      for (const button of buttons) {
        const image = button.querySelector("img");
        if (image) await image.decode();
        if (
          !image ||
          button.querySelectorAll("img").length !== 1 ||
          !image.naturalWidth ||
          image.width !== 16 ||
          image.height !== 16 ||
          image.alt !== ""
        )
          failures.push(button.textContent);
      }
      return failures;
    },
  );
  expect(missing).toEqual([]);
}

for (const suite of ["Writer", "Calc"]) {
  test(
    suite + " modified toolbar keys distinguish dropdowns from ordinary commands",
    /** Checks VCL endpoint, Space and arrow behavior on actual docked tools. @param fixtures - Browser fixtures. @param fixtures.page - Editor page. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/" + suite.toLowerCase());
      const bar = page.getByRole("toolbar", { name: suite + " formatting toolbar" });
      const bold = bar.getByRole("button", { name: "Bold", exact: true });
      await expect(bold).toHaveAttribute("aria-pressed", "false");
      await bold.press("Shift+Space");
      await expect(bold).toHaveAttribute("aria-pressed", "false", { timeout: 1200 });
      await expect(bold).toBeFocused();
      const color = bar.getByRole("button", { name: "Font Color", exact: true });
      const palette = bar.locator("[data-office-palette]");
      await color.press("Shift+ArrowDown");
      await expect(palette).toHaveCount(0);
      await color.press("Shift+Space");
      await expect(palette).toBeVisible({ timeout: 1800 });
      await page.keyboard.press("Escape");
      await expect(color).toBeFocused();
      await color.press("Shift+Escape");
      const editor =
        suite === "Writer"
          ? page.locator("[data-writer-editing-host]").first()
          : page.getByRole("grid");
      await expect(editor).toBeFocused({ timeout: 1500 });
      await page.setViewportSize({ width: 390, height: 820 });
      const standard = page.getByRole("toolbar", { name: suite + " standard toolbar" });
      const more = standard.getByRole("button", { name: "More Commands", exact: true });
      const first = standard.locator("button:enabled").first();
      await first.press("Shift+End");
      await expect(more).toBeFocused({ timeout: 1500 });
      await more.press("Control+Home");
      await expect(first).toBeFocused({ timeout: 1500 });
      await first.press("Control+End");
      await expect(more).toBeFocused({ timeout: 1500 });
      await more.press("Shift+Escape");
      await expect(editor).toBeFocused({ timeout: 1500 });
    },
  );

  test(
    suite + " toolbar cycles, skips disabled commands and returns to the document",
    /** Tests actual clipped toolbars and embedded controls. @param fixtures - Browser fixture. @param fixtures.page - Document client. @returns Completion. */ async ({
      page,
    }) => {
      await page.setViewportSize({ width: 390, height: 820 });
      await page.goto("/" + suite.toLowerCase());
      const standard = page.getByRole("toolbar", { name: suite + " standard toolbar" });
      await expectCommandImages(standard.getByRole("button"));
      const formatting = page.getByRole("toolbar", { name: suite + " formatting toolbar" });
      await expectCommandImages(
        formatting.locator("[data-toolbar-strip] button:not([data-office-combobox-toggle])"),
      );
      const commands = standard.locator("button:enabled");
      const first = commands.first(),
        last = commands.last();
      await first.press("ArrowLeft");
      await expect(last).toBeFocused({ timeout: 2000 });
      await expect(last).toBeInViewport({ ratio: 0.99 });
      await page.keyboard.press("ArrowRight");
      await expect(first).toBeFocused();
      await expect(first).toBeInViewport({ ratio: 0.99 });
      await page.keyboard.press("End");
      await expect(last).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(formatting.getByRole("combobox").first()).toBeFocused();
      await page.keyboard.press("Shift+Tab");
      await expect(last).toBeFocused();
      await page.keyboard.press("Home");
      await expect(first).toBeFocused();
      const label = suite === "Writer" ? "Field" : "Conditional";
      const dropdown = (suite === "Writer" ? standard : formatting).getByRole("button", {
        name: label,
        exact: true,
      });
      await dropdown.press("ArrowUp");
      const menu = page.getByRole("menu", { name: label, exact: true });
      await expect(menu).toBeFocused();
      await page.keyboard.press("ArrowDown");
      await expect(menu).toHaveAttribute("aria-activedescendant", /-item-0$/);
      await expect(menu.locator('[role^="menuitem"]').first()).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(dropdown).toBeFocused();
      const bold = formatting.getByRole("button", { name: "Bold", exact: true });
      const size = formatting.getByRole("combobox", { name: /^Font size$/i });
      await bold.press("ArrowLeft");
      await expect(size).toBeFocused();
      await size.press("Home");
      await expect(size).toBeFocused();
      await size.press("Tab");
      await expect(bold).toBeFocused();
      await page.keyboard.press("Space");
      await expect(bold).toHaveAttribute("aria-pressed", "false");
      await page.keyboard.press("Enter");
      await expect(bold).toHaveAttribute("aria-pressed", "true");
      await bold.press("ArrowRight");
      await expect(formatting.getByRole("button", { name: "Italic", exact: true })).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(
        suite === "Writer"
          ? page.locator("[data-writer-editing-host]").first()
          : page.getByRole("grid"),
      ).toBeFocused();
    },
  );
}
test("Calc keyboard navigation treats split actions as a single item and opens Symbol inside the viewport", /** Exercises dropdown focus and command traversal. @param fixtures - Browser fixture. @param fixtures.page - Sheet client. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 850 });
  await page.goto("/calc");
  const formatting = page.getByRole("toolbar", { name: "Calc formatting toolbar" });
  const currency = formatting.getByRole("button", { name: "Currency", exact: true });
  await currency.press("ArrowRight");
  await expect(formatting.getByRole("button", { name: "Percent", exact: true })).toBeFocused({
    timeout: 2000,
  });
  await page.keyboard.press("ArrowLeft");
  await expect(currency).toBeFocused();
  await page.keyboard.press("Space");
  await expect(formatting.getByRole("listbox")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(currency).toBeFocused();
  const symbol = page
    .getByRole("toolbar", { name: "Calc standard toolbar" })
    .getByRole("button", { name: "Symbol", exact: true });
  await symbol.press("ArrowDown");
  const popup = page.getByRole("dialog", { name: "Symbol", exact: true });
  await expect(popup).toBeInViewport({ ratio: 0.99 });
  await page.keyboard.press("Escape");
  await expect(symbol).toBeFocused();
  const input = page.getByRole("textbox", { name: "Input line", exact: true });
  await input.fill("Draft");
  await formatting.getByRole("button", { name: "Bold", exact: true }).press("Escape");
  await expect(input).toBeFocused();
  await page.keyboard.type("!");
  await expect(input).toHaveValue("Draft!");
});

test("Escape on a Calc toolbar cancels the persistent paintbrush and restores grid focus", /** Exercises the native double-click and SID_CANCEL route. @param fixtures - Browser fixture. @param fixtures.page - Sheet workspace. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const brush = page
    .getByRole("toolbar", { name: "Calc standard toolbar" })
    .getByRole("button", { name: "Clone Formatting" });
  await brush.dblclick();
  await expect(brush).toHaveAttribute("aria-pressed", "true");
  await brush.press("Escape");
  await expect(brush).toHaveAttribute("aria-pressed", "false", { timeout: 2000 });
  await expect(page.getByRole("grid")).toBeFocused();
});

for (const suite of ["Writer", "Calc"]) {
  test(
    suite + " routes clipped commands through the docked toolbar menu",
    /** Checks disabled commands, focus, icons and original popup anchors. @param fixtures - Browser. @param fixtures.page - Mounted document. @returns Completion. */ async ({
      page,
    }) => {
      await page.setViewportSize({ width: suite === "Writer" ? 320 : 390, height: 620 });
      await page.goto("/" + suite.toLowerCase());
      const bar = page.getByRole("toolbar", { name: suite + " standard toolbar" });
      const more = bar.getByRole("button", { name: "More Commands" });
      await bar.getByRole("button", { name: "Open", exact: true }).press("End");
      await expect(more).toBeFocused();
      await more.press("Space");
      const menu = bar.getByRole("menu", { name: "More Commands" });
      await expect(menu).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(menu).toHaveCount(0);
      await expect(more).toBeFocused();
      await more.press("Space");
      await expect(menu).toBeFocused();
      await expect(menu.getByText("Open", { exact: true })).toHaveCount(0);
      const partial = await bar.locator("[data-toolbar-strip]").evaluate(
        /** Rejects half-painted button faces at the overflow boundary. @param strip - Actual scroll port. @returns Count. */
        (strip) => {
          const bounds = strip.getBoundingClientRect();
          return [...strip.querySelectorAll("button")].filter((button) => {
            const rect = button.getBoundingClientRect();
            return rect.left < bounds.right && rect.right > bounds.right;
          }).length;
        },
      );
      expect(partial).toBe(0);
      const hidden = await bar.locator("[data-toolbar-strip]").evaluate(
        /** Captures the actual clipped suffix before dispatch. @param strip - Toolbar viewport. @returns Resource order. */
        (strip) =>
          [...strip.querySelectorAll("button")]
            .filter(
              (button) =>
                button.getBoundingClientRect().right > strip.getBoundingClientRect().right,
            )
            .map((button) => button.getAttribute("aria-label")),
      );
      await expect(menu.locator("[role^=menuitem]")).toHaveText(hidden as string[]);
      if (suite === "Writer") await expect(menu.getByText("Redo", { exact: true })).toBeDisabled();
      else
        await expect(
          menu.getByRole("menuitemcheckbox", { name: "Freeze Panes" }),
        ).not.toBeChecked();
      await page.keyboard.press("End");
      await expect(menu.locator("[role^=menuitem]").last()).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(more).toBeFocused();
      await more.click();
      const label = suite === "Writer" ? "Field" : "Symbol";
      const entry = menu.getByText(label, { exact: true });
      await expect(entry.locator("img")).toBeVisible();
      await entry.click();
      await expect(menu).toHaveCount(0);
      await expect(
        page.getByRole(suite === "Writer" ? "menu" : "dialog", { name: label, exact: true }),
      ).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(bar.getByRole("button", { name: label, exact: true })).toBeFocused();
      await more.click();
      await expect(menu).toBeVisible();
      await page.setViewportSize({ width: 1280, height: 720 });
      await expect(menu).toHaveCount(0);
      await expect(more).toHaveCount(0);
    },
  );
}
test("Writer keeps the insertion point when invoking a clipped Page Break", /** Exercises the live dispatcher and editor focus. @param fixtures - Browser. @param fixtures.page - Writer. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 790 });
  await page.goto("/writer");
  const editor = page.getByRole("textbox", { name: "Writer document text" });
  await editor.fill("FirstSecond");
  await editor.press("Home");
  for (let i = 0; i < 5; i++) await editor.press("ArrowRight");
  const bar = page.getByRole("toolbar", { name: "Writer standard toolbar" });
  await bar.getByRole("button", { name: "More Commands" }).click();
  await bar.getByRole("menu").getByText("Page Break", { exact: true }).click();
  await expect(page.locator("[data-writer-editing-host]").first()).toBeFocused();
  await page.keyboard.type("!");
  await expect(page.locator("[data-writer-paragraph-id]")).toHaveText(["First", "!Second"]);
});
for (const suite of ["Writer", "Calc"]) {
  test(
    suite + " keeps a single formatting row and reveals the selected font size",
    /** Exercises real list placement after toolbar travel. @param fixtures - Browser. @param fixtures.page - Office. @returns Completion. */ async ({
      page,
    }) => {
      await page.setViewportSize({ width: 320, height: 600 });
      await page.goto("/" + suite.toLowerCase());
      const bar = page.getByRole("toolbar", { name: suite + " formatting toolbar" });
      const more = bar.getByRole("button", { name: "More Commands" });
      await more.click();
      expect((await bar.boundingBox())?.height).toBeLessThan(46);
      const menu = bar.getByRole("menu", { name: "More Commands" });
      await expect(menu.getByText("Bold", { exact: true })).toBeVisible();
      if (suite === "Writer") await menu.getByText("Show Font size", { exact: true }).click();
      else {
        await expect(menu.getByText("Merge Cells", { exact: true })).toBeDisabled();
        await page.keyboard.press("Escape");
        await bar.getByRole("button", { name: "Show Font Size", exact: true }).click();
      }
      const list = bar.getByRole("listbox", { name: /font size/i });
      await expect(list).toBeInViewport({ ratio: 0.99 });
      for (let i = 0; i < 14; i++) await page.keyboard.press("ArrowDown");
      const option = list.getByRole("option", { selected: true });
      await expect(option).toBeInViewport({ ratio: 0.99 });
      await page.keyboard.press("Escape");
      await expect(list).toBeHidden();
    },
  );
}

for (const suite of ["Writer", "Calc"]) {
  test(
    suite + " font size travel stays tentative until Tab and respects a typed replacement",
    /** Exercises the active formatting toolbar on actual text or cells. @param fixtures - Browser fixtures. @param fixtures.page - Office page. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/" + suite.toLowerCase());
      const bar = page.getByRole("toolbar", { name: suite + " formatting toolbar" });
      const size = bar.getByRole("combobox", { name: /^Font size$/i });
      if (suite === "Writer") {
        const body = page.getByLabel("Writer document body", { exact: true });
        await body.click({ position: { x: 200, y: 130 } });
        await page.keyboard.insertText("Selected");
        await page.keyboard.press("Shift+Home");
      } else {
        await page.getByRole("gridcell", { name: "B2", exact: true }).click();
        await page.keyboard.press("Shift+ArrowRight");
      }
      await size.fill("12");
      await size.press("ArrowDown");
      await expect(size).toHaveValue("13 pt", { timeout: 1500 });
      await expect(size).toHaveAttribute("aria-expanded", "false");
      await size.press("Tab");
      await expect(bar.getByRole("button", { name: "Bold", exact: true })).toBeFocused();
      await expect(size).toHaveValue(/^13( pt)?$/);
      await size.press("Alt+ArrowDown");
      const list = bar.getByRole("listbox", { name: /^Font size$/i });
      await expect(list.getByRole("option", { selected: true })).toHaveText("13 pt", {
        timeout: 1500,
      });
      await size.press("PageDown");
      const row = list.getByRole("option", { selected: true });
      await expect(row).toBeInViewport({ ratio: 0.99 });
      expect(await row.innerText()).not.toBe("96 pt");
      await size.press("Alt+ArrowUp");
      await expect(list).toBeHidden();
      await size.press("Escape");
      await expect(size).toHaveValue(/^13( pt)?$/);
      await bar.getByRole("button", { name: /^Show Font size$/i }).click();
      await size.fill("17");
      await size.press("Enter");
      await expect(size).toHaveValue(/^17( pt)?$/, { timeout: 2000 });
      if (suite === "Writer") {
        expect(
          await page.evaluate(
            /** Reads retained text. @returns Selected content. */ () => getSelection()?.toString(),
          ),
        ).toBe("Selected");
      } else {
        await expect(page.getByRole("textbox", { name: "Name Box" })).toHaveValue("B2:C2");
      }
      await page.keyboard.press("Control+z");
      await expect(size).toHaveValue(/^13( pt)?$/, { timeout: 2000 });
    },
  );
  test(
    suite + " font family popup travels one visible page and closes on Alt+Up",
    /** Preserves the tentative font and original focus. @param fixtures - Browser fixtures. @param fixtures.page - Office page. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/" + suite.toLowerCase());
      const bar = page.getByRole("toolbar", { name: suite + " formatting toolbar" });
      const font = bar.getByRole("combobox", { name: /^Font name$/i });
      const initial = await font.inputValue();
      await font.press("Alt+ArrowDown");
      const list = page.locator("id=" + (await font.getAttribute("aria-controls")));
      await expect(list).toBeVisible({ timeout: 1800 });
      await font.press("PageDown");
      await expect(list.getByRole("option", { selected: true })).toBeInViewport({ ratio: 0.99 });
      await expect(list.getByRole("option").last()).not.toHaveAttribute("aria-selected", "true");
      await font.press("Alt+ArrowUp");
      await expect(list).toBeHidden();
      await expect(font).toBeFocused();
      await font.press("Escape");
      await expect(font).toHaveValue(initial);
    },
  );
}

for (const suite of ["Writer", "Calc"]) {
  test(
    suite + " history labels follow the active undo and redo actions",
    /** Checks action changes after typing and replay. @param fixtures - Browser fixture. @param fixtures.page - Document frame. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/" + suite.toLowerCase());
      const standard = page.getByRole("toolbar", { name: suite + " standard toolbar" });
      const undo = standard.getByRole("button", { name: "Undo", exact: true });
      const redo = standard.getByRole("button", { name: "Redo", exact: true });
      await expect(undo).toHaveAttribute("data-office-tooltip", "Undo (Ctrl+Z)");
      if (suite === "Writer") {
        await page.getByRole("textbox", { name: "Writer document text" }).click();
        await page.keyboard.type("alpha");
      } else {
        await page.getByRole("gridcell", { name: "A1", exact: true }).click();
        await page.keyboard.type("5");
        await page.keyboard.press("Enter");
      }
      const action = suite === "Writer" ? "Typing: “alpha”" : "Input";
      await expect(undo).toHaveAttribute("data-office-tooltip", "Undo: " + action);
      await undo.hover();
      await expect(page.getByRole("tooltip")).toHaveText("Undo: " + action);
      await page.getByRole("menubar").getByRole("menuitem", { name: "Edit", exact: true }).click();
      await expect(page.getByRole("menuitem", { name: "Undo", exact: true })).toContainText(
        "Undo: " + action,
      );
      await page.keyboard.press("Escape");
      await undo.click();
      await expect(redo).toHaveAttribute("data-office-tooltip", "Redo: " + action);
      await expect(undo).toHaveAttribute("data-office-tooltip", "Undo (Ctrl+Z)");
      await redo.click();
      await expect(redo).toHaveAttribute("data-office-tooltip", "Redo (Ctrl+Shift+Z)");
      await expect(undo).toHaveAttribute("data-office-tooltip", "Undo: " + action);
    },
  );
}

for (const suite of ["Writer", "Calc"]) {
  test(
    suite + " toolbar overflow drag executes only the command under the release",
    /** Exercises both a held trigger and a press inside the menu. @param fixtures - Browser. @param fixtures.page - Document frame. @returns Completion. */ async ({
      page,
    }) => {
      await page.setViewportSize({ width: 270, height: 820 });
      await page.goto("/" + suite.toLowerCase());
      const bar = page.getByRole("toolbar", { name: suite + " formatting toolbar" });
      const more = bar.getByRole("button", { name: "More Commands" });
      const menu = bar.getByRole("menu", { name: "More Commands" });
      const bold = bar.getByRole("button", { name: "Bold", exact: true });
      const italic = bar.getByRole("button", { name: "Italic", exact: true });
      await more.hover();
      await page.mouse.down();
      await expect(menu).toBeVisible({ timeout: 1800 });
      await menu.getByRole("menuitemcheckbox", { name: "Bold", exact: true }).hover();
      await page.mouse.up();
      await expect(menu).toHaveCount(0);
      await expect(bold).toHaveAttribute("aria-pressed", "true");
      await more.click();
      await menu.getByRole("menuitemcheckbox", { name: "Bold", exact: true }).hover();
      await page.mouse.down();
      await menu.getByText("Italic", { exact: true }).hover();
      await page.mouse.up();
      await expect(menu).toHaveCount(0);
      await expect(bold).toHaveAttribute("aria-pressed", "true");
      await expect(italic).toHaveAttribute("aria-pressed", "true");
      await more.click();
      const checked = menu.getByRole("menuitemcheckbox", { name: "Italic", exact: true });
      await checked.hover();
      await expect(checked).toBeFocused();
      await more.hover();
      await expect(menu).toBeFocused();
      await checked.click({ button: "right" });
      await expect(menu).toHaveCount(0);
      await expect(italic).toHaveAttribute("aria-pressed", "false");
    },
  );
}

for (const suite of ["Writer", "Calc"]) {
  test(
    suite + " retains combo command images in the formatting overflow menu",
    /** Checks both ends of the strip and the stock overflow indicator. @param fixtures - Browser fixtures. @param fixtures.page - Office. @returns Completion. */ async ({
      page,
    }) => {
      await page.setViewportSize({ width: 320, height: 660 });
      await page.goto("/" + suite.toLowerCase());
      const bar = page.getByRole("toolbar", { name: suite + " formatting toolbar" });
      const strip = bar.locator("[data-toolbar-strip]");
      const more = bar.getByRole("button", { name: "More Commands" });
      await expectCommandImages(more);
      const viewBox = await more.locator("svg image").evaluate(
        /** Reads the decoded stock chevron view box. @param image - Mounted menu glyph. @returns Source dimensions. */
        async (image) => {
          const resource = await fetch((image as SVGImageElement).href.baseVal);
          return new DOMParser()
            .parseFromString(await resource.text(), "image/svg+xml")
            .documentElement.getAttribute("viewBox");
        },
      );
      expect.soft(viewBox).toBe("0 0 14 16");
      for (const toolbar of [
        page.getByRole("toolbar", { name: suite + " standard toolbar" }),
        bar,
      ]) {
        await toolbar.getByRole("button", { name: "More Commands" }).click();
        const overflow = toolbar.getByRole("menu", { name: "More Commands" });
        await expectOverflowImages(overflow);
        await page.keyboard.press("Escape");
        await expect(overflow).toHaveCount(0);
      }
      await strip.evaluate(
        /** Clips the style and font selectors as a group. @param row - Scroll port. @returns Nothing. */
        (row) => {
          row.scrollLeft = row.scrollWidth;
        },
      );
      await expect
        .poll(() =>
          strip.evaluate(
            /** Waits for the leading controls to leave the scroll port. @param row - Scroll port. @returns Horizontal offset. */
            (row) => row.scrollLeft,
          ),
        )
        .toBeGreaterThan(200);
      await more.click();
      const menu = bar.getByRole("menu", { name: "More Commands" });
      const combos = menu.getByRole("menuitem", { name: /^Show / });
      await expect(combos).toHaveCount(suite === "Writer" ? 3 : 2);
      await expectOverflowImages(menu);
    },
  );
}

for (const suite of ["Writer", "Calc"]) {
  test(
    suite + " overflow keeps the highlighted toggle unchanged until Enter",
    /** Checks VCL popup keys without changing the toolbar trigger keys. @param fixtures - Browser. @param fixtures.page - Document frame. @returns Completion. */ async ({
      page,
    }) => {
      await page.setViewportSize({ width: 270, height: 820 });
      await page.goto("/" + suite.toLowerCase());
      const bar = page.getByRole("toolbar", { name: suite + " formatting toolbar" });
      const more = bar.getByRole("button", { name: "More Commands" });
      const menu = bar.getByRole("menu", { name: "More Commands" });
      const bold = menu.getByRole("menuitemcheckbox", { name: "Bold", exact: true });
      await more.click();
      await bold.focus();
      await page.keyboard.press("Space");
      await expect(bold).toBeFocused();
      await expect(bold).not.toBeChecked();
      const slot = bold.locator("span:has(> img)");
      const unchecked = await slot.evaluate((element) => getComputedStyle(element).backgroundColor);
      await page.keyboard.press("Enter");
      await expect(menu).toHaveCount(0);
      const client =
        suite === "Writer"
          ? page.locator("[data-writer-editing-host]").first()
          : page.getByRole("grid");
      await expect(client).toBeFocused();
      await more.click();
      await expect(bold).toBeChecked();
      await expect(bold).toHaveText("Bold", { timeout: 1500 });
      await expect(slot).not.toHaveCSS("background-color", unchecked);
      await bold.hover();
      await expect(bold).toBeFocused();
      await expect(slot).not.toHaveCSS("background-color", unchecked);
      await expect(slot).not.toHaveCSS("box-shadow", "none");
      await page.keyboard.press("Control+F6");
      await expect(menu).toHaveCount(0);
      await expect(client).toBeFocused({ timeout: 1500 });
      await expect(bar.getByRole("button", { name: "Bold", exact: true })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    },
  );
}

for (const suite of ["Writer", "Calc"]) {
  test(
    suite + " toolbar overflow resize retains keyboard ownership",
    /** Checks a disappearing popup, trigger and focused command during toolbar reflow. @param fixtures - Browser fixtures. @param fixtures.page - Office workspace. @returns Completion. */ async ({
      page,
    }) => {
      await page.setViewportSize({ width: 320, height: 680 });
      await page.goto("/" + suite.toLowerCase());
      const bar = page.getByRole("toolbar", { name: suite + " formatting toolbar" });
      const more = bar.getByRole("button", { name: "More Commands" });
      const menu = bar.getByRole("menu", { name: "More Commands" });
      const bold = bar.getByRole("button", { name: "Bold", exact: true });
      await more.press("ArrowDown");
      await expect(menu).toBeFocused();
      await page.keyboard.press("ArrowDown");
      await page.setViewportSize({ width: 390, height: 680 });
      await expect(menu).toBeHidden();
      await expect(more).toBeFocused({ timeout: 1200 });
      await more.press("ArrowDown");
      await expect(menu).toBeFocused();
      await bar.locator("[data-toolbar-strip]").evaluate(
        /** Changing the scroll offset invalidates the list of hidden items. @param strip - Toolbar scroll port. @returns Nothing. */
        (strip) => {
          strip.scrollLeft = strip.scrollWidth;
        },
      );
      await expect(menu).toBeHidden();
      await expect(more).toBeFocused();
      await more.press("ArrowDown");
      await expect(menu).toBeFocused();
      await page.setViewportSize({ width: 2400, height: 680 });
      await expect(more).toBeHidden();
      const focused = bar.locator("[data-toolbar-strip] :focus");
      await expect(focused).toBeInViewport({ ratio: 1, timeout: 1200 });
      const lastLabel = await focused.getAttribute("aria-label");
      await page.keyboard.press("End");
      await expect(focused).toHaveAttribute("aria-label", lastLabel ?? "");
      await bold.focus();
      await page.setViewportSize({ width: 320, height: 680 });
      await expect(more).toBeVisible();
      await expect(more).toBeFocused({ timeout: 1200 });

      await page.setViewportSize({ width: 2400, height: 680 });
      await expect(more).toBeHidden();
      await expect(focused).toBeInViewport({ ratio: 1, timeout: 1200 });
      await page.keyboard.press("Escape");
      const editor =
        suite === "Writer"
          ? page.locator("[data-writer-editing-host]").first()
          : page.getByRole("grid");
      await expect(editor).toBeFocused();
      await page.setViewportSize({ width: 320, height: 680 });
      await expect(more).toBeVisible();
      await expect(editor).toBeFocused();
    },
  );
}

for (const suite of ["Writer", "Calc"]) {
  test(
    suite + " active combo draft survives toolbar resize until Enter or Escape",
    /** Checks partial text and a backwards selection without refocusing the control. @param fixtures - Browser fixtures. @param fixtures.page - Office workspace. @returns Completion. */ async ({
      page,
    }) => {
      await page.setViewportSize({ width: 2400, height: 720 });
      await page.goto("/" + suite.toLowerCase());
      const bar = page.getByRole("toolbar", { name: suite + " formatting toolbar" });
      const size = bar.getByRole("combobox", { name: /^Font size$/i });
      const more = bar.getByRole("button", { name: "More Commands" });
      await size.fill("17");
      await size.press("Shift+ArrowLeft");
      await expect(size).toHaveJSProperty("selectionStart", 1);
      await page.setViewportSize({ width: 320, height: 720 });
      await expect(more).toBeVisible();
      await expect(size).toBeInViewport({ ratio: 1, timeout: 1800 });
      await expect(bar.getByRole("button", { name: /^Show Font size$/i })).toBeInViewport({
        ratio: 1,
      });
      await expect(size).toHaveJSProperty("selectionDirection", "backward");
      await expect(size).toBeFocused();
      await expect(size).toHaveValue("17");
      await expect(size).toHaveJSProperty("selectionStart", 1);
      await expect(size).toHaveJSProperty("selectionEnd", 2);
      await page.keyboard.type("8");
      await page.keyboard.press("Enter");
      await expect(size).toHaveValue(/^18( pt)?$/, { timeout: 1800 });
      await page.setViewportSize({ width: 1280, height: 720 });
      await size.fill("23");
      await page.setViewportSize({ width: 320, height: 720 });
      await expect(size).toBeInViewport({ ratio: 1, timeout: 1800 });
      await expect(size).toHaveValue("23");
      await page.keyboard.press("Escape");
      await expect(size).toHaveValue(/^18( pt)?$/, { timeout: 1800 });
    },
  );
  test(
    suite + " active combo popup stays anchored through toolbar resize",
    /** Keeps font travel active until the user cancels it. @param fixtures - Browser fixtures. @param fixtures.page - Office workspace. @returns Completion. */ async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1280, height: 720 });
      await page.goto("/" + suite.toLowerCase());
      const bar = page.getByRole("toolbar", { name: suite + " formatting toolbar" });
      const font = bar.getByRole("combobox", { name: /^Font name$/i });
      const initial = await font.inputValue();
      await font.press("Alt+ArrowDown");
      const list = page.locator("id=" + (await font.getAttribute("aria-controls")));
      await expect(list).toBeVisible();
      await page.keyboard.press("PageDown");
      const choice = list.getByRole("option", { selected: true });
      const name = await choice.innerText();
      await page.setViewportSize({ width: 320, height: 720 });
      await expect(font).toBeInViewport({ ratio: 1, timeout: 1800 });
      await expect(bar.getByRole("button", { name: /^Show Font name$/i })).toBeInViewport({
        ratio: 1,
      });
      await expect(font).toBeFocused();
      await expect(list).toBeInViewport({ ratio: 0.99, timeout: 1800 });
      await expect(choice).toHaveText(name);
      await expect(choice).toBeInViewport({ ratio: 0.99 });
      await page.keyboard.press("Alt+ArrowUp");
      await page.keyboard.press("Escape");
      await expect(font).toHaveValue(initial);
    },
  );
}

for (const suite of ["Writer", "Calc"]) {
  test(
    suite + " completes font names only at the end and keeps the suggestion tentative",
    /** Checks real insertion, replacement and cancellation. @param fixtures - Browser fixtures. @param fixtures.page - Office workspace. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/" + suite.toLowerCase());
      const font = page
        .getByRole("toolbar", { name: suite + " formatting toolbar" })
        .getByRole("combobox", { name: /^Font name$/i });
      const saved = await font.inputValue();
      await font.press("Alt+ArrowDown");
      const list = page.locator("id=" + (await font.getAttribute("aria-controls")));
      const names = await list.getByRole("option").allInnerTexts();
      const name = names.find(
        /** Picks a family that is the first match for its prefix. @param text - Font name. @returns Whether usable. */
        (text) =>
          text !== saved &&
          /^[A-Z][a-zA-Z]{4,}$/.test(text) &&
          names.find(
            /** Resolves the first displayed match. @param candidate - Listed name. @returns Whether matching. */
            (candidate) => candidate.toLowerCase().startsWith(text.slice(0, -1).toLowerCase()),
          ) === text,
      );
      if (!name) throw new Error("Expected a font family suitable for prefix completion");
      await font.press("Alt+ArrowUp");
      const prefix = name.slice(0, -1).toLowerCase();
      await page.keyboard.insertText(prefix);
      await expect(font).toHaveValue(name, { timeout: 1800 });
      await expect(font).toHaveJSProperty("selectionStart", prefix.length);
      await expect(font).toHaveJSProperty("selectionEnd", name.length);
      await page.keyboard.press("Backspace");
      await expect(font).toHaveValue(name.slice(0, -1));
      await page.keyboard.insertText("~");
      await expect(font).toHaveValue(name.slice(0, -1) + "~");
      await page.keyboard.press("Escape");
      await expect(font).toHaveValue(saved);
      await font.focus();
      await font.selectText();
      await font.pressSequentially(prefix);
      await expect(font).toHaveValue(name);
      await expect(font).toHaveJSProperty("selectionStart", prefix.length);
      await page.keyboard.press("Enter");
      await expect(font).toHaveValue(name);
    },
  );
}

for (const suite of ["Writer", "Calc"]) {
  test(
    suite + " overflow dispatches mnemonic commands back to the document",
    /** Checks the real clipped labels, images and keyboard owner. @param fixtures - Browser fixtures. @param fixtures.page - Document window. @returns Completion. */ async ({
      page,
    }) => {
      await page.setViewportSize({ width: 270, height: 640 });
      await page.goto("/" + suite.toLowerCase());
      const editor =
        suite === "Writer"
          ? page.locator("[data-writer-editing-host]").first()
          : page.getByRole("grid");
      for (const name of ["standard", "formatting"]) {
        const bar = page.getByRole("toolbar", { name: suite + " " + name + " toolbar" });
        const more = bar.getByRole("button", { name: "More Commands" });
        await more.press("Space");
        const menu = bar.getByRole("menu", { name: "More Commands" });
        await expect(menu).toBeFocused();
        const missing = await menu.locator('[role^="menuitem"]').evaluateAll(
          /** Checks every command image including disabled commands. @param items - Overflow rows. @returns Labels lacking decoded images. */ async (
            items,
          ) => {
            const failed = [];
            for (const item of items) {
              const image = item.querySelector("img");
              if (image) await image.decode();
              if (!image?.naturalWidth || image.width !== 16 || image.height !== 16)
                failed.push(item.textContent);
            }
            return failed;
          },
        );
        expect(missing).toEqual([]);
        if (name === "standard") {
          if (suite === "Writer") {
            await page.keyboard.press("u");
            await expect(menu).toBeFocused();
          }
          await page.keyboard.press("Escape");
          continue;
        }
        const bold = bar.getByRole("button", { name: "Bold", exact: true });
        await page.keyboard.press("b");
        await expect(menu).toBeHidden({ timeout: 2000 });
        await expect(bold).toHaveAttribute("aria-pressed", "true");
        await expect(editor).toBeFocused({ timeout: 2000 });
        await more.click();
        await menu.getByRole("menuitemcheckbox", { name: "Bold", exact: true }).click();
        await expect(bold).toHaveAttribute("aria-pressed", "false");
        await expect(editor).toBeFocused();
      }
    },
  );
}

for (const suite of ["writer", "calc"]) {
  test(
    suite + " retains the selected paint color in the toolbar and More Commands",
    /** Checks the live Colibre image after resizing. @param fixtures - Browser fixtures. @param fixtures.page - Document. @returns Completion. */ async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1920, height: 800 });
      await page.goto("/" + suite);
      const bar = page.getByRole("toolbar", { name: /formatting toolbar$/i });
      if (suite === "writer") {
        await page
          .getByLabel("Writer document body", { exact: true })
          .click({ position: { x: 220, y: 130 } });
        await page.keyboard.insertText("abc");
        await page.keyboard.press("Shift+ArrowLeft");
      } else await page.getByRole("gridcell", { name: "B2", exact: true }).click();
      await bar.locator('summary[aria-label="Font Color palette"]').click();
      await bar.getByRole("button", { name: "Font Color #ff0000", exact: true }).click();
      const font = bar.getByRole("button", { name: "Font Color", exact: true });
      /** Checks the lower quarter of a square tool image. @param item - Button or overflow command. @returns Completion. */
      async function expectPaint(item: Locator) {
        const rect = await item.locator("svg image, img").first().boundingBox();
        if (!rect) throw new Error("Missing font color glyph");
        const stripe = item.locator('span[style*="background-color"]');
        await expect(stripe).toHaveCSS("background-color", "rgb(255, 0, 0)", { timeout: 1800 });
        expect.soft(await stripe.boundingBox()).toEqual({
          x: rect.x,
          y: rect.y + 12,
          width: 16,
          height: 4,
        });
      }
      await expectPaint(font);
      await page.setViewportSize({ width: 320, height: 660 });
      await bar.getByRole("button", { name: "More Commands" }).click();
      const menu = bar.getByRole("menu", { name: "More Commands" });
      await expectPaint(menu.locator('[data-menu-label="Font Color"]'));
      await expectOverflowImages(menu);
    },
  );
}

for (const suite of ["writer", "calc"]) {
  test(
    suite + " cancels mouse overflow back to the previous editing position",
    /** Exercises keyboard and pointer dismissal while preserving cursor state. @param fixtures - Browser fixtures. @param fixtures.page - Office document. @returns Completion. */ async ({
      page,
    }) => {
      await page.setViewportSize({ width: 390, height: 720 });
      await page.goto("/" + suite);
      const bar = page.getByRole("toolbar", { name: /formatting toolbar$/i });
      const more = bar.getByRole("button", { name: "More Commands" });
      const menu = bar.getByRole("menu", { name: "More Commands" });
      const writer = suite === "writer";
      const editor = writer
        ? page.locator("[data-writer-editing-host]").first()
        : page.getByRole("grid");
      if (writer) {
        await page
          .getByLabel("Writer document body", { exact: true })
          .click({ position: { x: 190, y: 130 } });
        await page.keyboard.insertText("abc");
        await page.keyboard.press("Shift+ArrowLeft");
      } else await editor.getByRole("gridcell", { name: "B2", exact: true }).click();
      await expect(editor).toBeFocused();
      for (const gesture of ["Escape", "toggle", "drag"]) {
        await more.click();
        await expect(menu).toBeFocused();
        await page.keyboard.press("ArrowDown");
        if (gesture === "toggle") await more.click();
        else if (gesture === "drag") {
          await menu.locator("button:focus").hover();
          await page.mouse.down();
          await more.hover();
          await page.mouse.up();
        } else await page.keyboard.press("Escape");
        await expect(menu).toBeHidden({ timeout: 1500 });
        await expect(editor).toBeFocused({ timeout: 1500 });
      }
      if (writer) {
        await page.keyboard.insertText("Z");
        await expect(editor).toHaveText("abZ");
      } else {
        await page.keyboard.press("ArrowRight");
        await expect(page.getByRole("textbox", { name: "Name Box" })).toHaveValue("C2");
      }
      await more.press("ArrowDown");
      await expect(menu).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(more).toBeFocused();
      const standard = page.getByRole("toolbar", { name: /standard toolbar$/i });
      const other = standard.getByRole("button", { name: "More Commands" });
      await more.press("ArrowDown");
      await expect(menu).toBeFocused();
      await other.focus();
      await expect(menu).toBeHidden();
      await expect(other).toBeFocused();
      await more.click();
      await expect(menu).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(other).toBeFocused();
    },
  );
}
