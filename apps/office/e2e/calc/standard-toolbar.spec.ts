/** @fileoverview Connected Calc standard toolbar commands, compact icon geometry and real bindings. */
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
const labels = [
  "Open",
  "Cut",
  "Copy",
  "Paste",
  "Clone Formatting",
  "Clear",
  "Undo",
  "Redo",
  "Sort",
  "Sort Ascending",
  "Sort Descending",
  "AutoFilter",
  "Symbol",
  "Hyperlink",
  "Comment",
  "Headers and Footers",
  "Print Area",
  "Freeze Panes",
  "Split Window",
];
for (const viewport of [
  { width: 1280, height: 800 },
  { width: 390, height: 600 },
]) {
  test(`connected standard toolbar at ${viewport.width}x${viewport.height}`, /** Exercises real production controls and full axe rules. @param root0 - Fixture. @param root0.page - Browser page. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    const errors: string[] = [];
    page.on(
      "pageerror",
      /** Records actual application failures. @param error - Browser error. @returns Nothing. */ (
        error,
      ) => {
        errors.push(error.message);
      },
    );
    await page.goto("/calc");
    const toolbar = page.getByRole("toolbar", { name: "Calc standard toolbar" });
    const strip = toolbar.locator("[data-toolbar-strip]");
    const buttons = strip.getByRole("button");
    await expect(toolbar.getByRole("button", { name: "More Commands" })).toHaveCount(
      viewport.width === 390 ? 1 : 0,
    );
    await expect(buttons).toHaveCount(labels.length);
    expect(
      await buttons.evaluateAll(
        /** Reads actual visible resources and geometry. @param nodes - Toolbar controls. @returns Labels. */ (
          nodes,
        ) =>
          nodes.map(
            /** Reads source label. @param node - Button. @returns Label. */ (node) =>
              node.getAttribute("aria-label"),
          ),
      ),
    ).toEqual(labels);
    for (let index = 0; index < labels.length; index++) {
      const button = buttons.nth(index);
      await expect(button).toHaveText("");
      await expect(button.locator("svg")).toHaveCount(labels[index] === "Symbol" ? 2 : 1);
      if (labels[index] === "Undo" || labels[index] === "Redo") await expect(button).toBeDisabled();
      else await expect(button).toBeEnabled();
    }
    const geometry = await strip.evaluate(
      /** Reads actual layout without overriding browser measurements. @param node - Toolbar. @returns Width evidence. */ (
        node,
      ) => ({
        width: node.clientWidth,
        content: node.scrollWidth,
        body: document.documentElement.scrollWidth,
        buttons: [...node.querySelectorAll("button")].map(
          /** Measures fixed shared button width. @param button - Control. @returns Width. */ (
            button,
          ) => button.getBoundingClientRect().width,
        ),
      }),
    );
    expect(geometry.width).toBeLessThanOrEqual(viewport.width);
    expect(geometry.body).toBeLessThanOrEqual(viewport.width);
    for (const [index, width] of geometry.buttons.entries()) {
      if (labels[index] === "Symbol") expect(width).toBeGreaterThan(28);
      else expect(width).toBe(28);
    }
    if (viewport.width === 390) {
      expect(geometry.content).toBeGreaterThan(geometry.width);
      const lastButton = buttons.last();
      await lastButton.scrollIntoViewIfNeeded();
      await expect(lastButton).toBeInViewport({ ratio: 1 });
    } else expect(geometry.content).toBe(geometry.width);
    await toolbar.getByRole("button", { name: "Headers and Footers" }).click();
    const editor = page.getByRole("dialog", { name: /^Headers\/Footers/ });
    const images = new Set<string>();
    for (const name of [
      "Bold",
      "Italic",
      "Underline",
      "Text Attributes",
      "Title / File Name",
      "Sheet Name",
      "Page Number",
      "Number of Pages",
      "Date",
      "Time",
    ]) {
      const tool = editor.getByRole("button", { name, exact: true });
      await expect(tool).toHaveText("", { timeout: 2000 });
      const image = tool.locator("svg.office-colibre");
      await expect(image).toBeVisible();
      const size = ["Bold", "Italic", "Underline"].includes(name) ? 24 : 16;
      await expect(image).toHaveCSS("width", size + "px");
      images.add(
        await image.evaluate(
          /** Decodes the deployed resource without depending on its generated filename. @param element - Command SVG. @returns Loaded image URL. */ async (
            element,
          ) => {
            const resource = new Image();
            resource.src = element.querySelector("image")?.getAttribute("href") ?? "";
            await resource.decode();
            return resource.src;
          },
        ),
      );
    }
    expect(images.size).toBe(10);
    const files = editor.getByRole("button", { name: "Title / File Name" });
    await files.click();
    await expect(editor.getByRole("button", { name: "Path/File Name", exact: true })).toBeVisible();
    await files.press("Escape");
    await expect(files).toHaveAttribute("aria-expanded", "false");
    const left = editor.getByRole("textbox", { name: "Left area" });
    await left.pressSequentially("Page ");
    await editor.getByRole("button", { name: "Page Number", exact: true }).click();
    await expect(left).toHaveText("Page 1");
    await left.press("ControlOrMeta+a");
    await editor.getByRole("button", { name: "Bold", exact: true }).click();
    await expect(left.locator("span").first()).toHaveCSS("font-weight", "700");
    await editor.getByRole("button", { name: "Text Attributes", exact: true }).click();
    const attributes = page.getByRole("dialog", { name: "Text Attributes" });
    await attributes.getByRole("tab", { name: "Position" }).click();
    await attributes.getByRole("combobox", { name: "Position", exact: true }).selectOption("1");
    await attributes.getByRole("button", { name: "OK", exact: true }).click();
    await expect(left.locator("span").first()).toHaveCSS("vertical-align", "super");
    await editor.getByRole("button", { name: "Cancel", exact: true }).click();
    const menu = page.getByRole("menubar", { name: "Calc menu" });
    await expect(menu.getByRole("menuitem", { name: "Help", exact: true })).toHaveCount(0);
    await menu.getByRole("menuitem", { name: "File", exact: true }).click();
    const file = page.getByRole("menu", { name: "File menu", exact: true });
    await expect(file.getByRole("menuitem", { name: "Export…", exact: true })).toBeEnabled();
    await expect(file.getByRole("menuitem", { name: "Print…", exact: true })).toHaveCount(0);
    await file.press("Escape");
    await page.getByRole("textbox", { name: "Input line", exact: true }).fill("7");
    await page.getByRole("button", { name: "Accept input", exact: true }).click();
    await expect(page.getByRole("gridcell", { name: /^A1(?:\s|$)/ })).toHaveText("7");
    await toolbar.getByRole("button", { name: "Undo", exact: true }).click();
    await expect(page.getByRole("gridcell", { name: /^A1(?:\s|$)/ })).toHaveText("");
    await toolbar.getByRole("button", { name: "Redo", exact: true }).click();
    await expect(page.getByRole("gridcell", { name: /^A1(?:\s|$)/ })).toHaveText("7");
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("Calc Symbol popup uses native icon view navigation and focus", /** Checks the six-column history views and an actual insertion. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const toolbar = page.getByRole("toolbar", { name: "Calc standard toolbar" });
  const trigger = toolbar.getByRole("button", { name: "Symbol", exact: true });
  const dialog = page.getByRole("dialog", { name: "Symbol", exact: true });
  await trigger.click();
  const favorites = dialog.getByRole("group").first();
  const glyphs = favorites.getByRole("button");
  await expect(glyphs.first()).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(glyphs.nth(6)).toBeFocused({ timeout: 1500 });
  const first = await glyphs.first().boundingBox();
  const seventh = await glyphs.nth(6).boundingBox();
  expect(seventh?.x).toBe(first?.x);
  expect(seventh?.y).toBeGreaterThan(first?.y ?? 0);
  await page.keyboard.press("ArrowLeft");
  await expect(glyphs.nth(5)).toBeFocused();
  await page.keyboard.press("End");
  await expect(glyphs.last()).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(glyphs.last()).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(glyphs.nth(5)).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("button", { name: "More Characters…" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(glyphs.nth(5)).toBeFocused();
  await page.keyboard.press("Home");
  await expect(glyphs.first()).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(glyphs.nth(1)).toBeFocused();
  await expect(glyphs.nth(1)).toHaveAttribute("title", "¥ YEN SIGN U+A5");
  await expect(dialog.getByLabel("Character Information")).toHaveText("¥ YEN SIGN U+A5");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await trigger.press("ArrowDown");
  await expect(glyphs.first()).toBeFocused({ timeout: 1800 });
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  await expect(dialog).toBeHidden();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("gridcell", { name: "A1 ¥", exact: true })).toHaveText("¥");
});

test("Calc Symbol history clamps partial rows and retains separate group cursors", /** Exercises a short recent row and the full character dialog without using a system clipboard. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.addInitScript(
    /** Seeds a two-row native recent history in this isolated browser profile. @returns Nothing. */ () => {
      const recent = Array.from("ABCDEFG😀");
      localStorage.setItem(
        "org.openoffice.Office.Common/RecentCharacters",
        JSON.stringify({
          RecentCharacterList: recent,
          RecentCharacterFontList: recent.map(() => "Liberation Serif"),
        }),
      );
    },
  );
  await page.goto("/calc");
  const trigger = page
    .getByRole("toolbar", { name: "Calc standard toolbar" })
    .getByRole("button", { name: "Symbol", exact: true });
  await trigger.press("ArrowUp");
  const panel = page.getByRole("dialog", { name: "Symbol", exact: true });
  const favorites = panel.getByRole("group", { name: "Favorites" }).getByRole("button");
  const recent = panel.getByRole("group", { name: "Recent Characters" }).getByRole("button");
  await expect(favorites.first()).toBeFocused();
  await page.keyboard.press("PageDown");
  await expect(favorites.nth(6)).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(recent.first()).toBeFocused();
  for (let i = 0; i < 4; i++) await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowDown");
  await expect(recent.last()).toBeFocused();
  await expect(panel.getByLabel("Character Information")).toHaveText(/😀 .*U\+1F600/);
  await page.keyboard.press("ArrowDown");
  await expect(recent.last()).toBeFocused();
  await page.keyboard.press("PageUp");
  await expect(recent.nth(1)).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(favorites.nth(6)).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(recent.nth(1)).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  const picker = page.getByRole("dialog", { name: "Special Characters", exact: true });
  const group = picker.getByRole("group", { name: "Favorite Characters" }).getByRole("button");
  expect(
    await group
      .first()
      .locator("..")
      .evaluate((grid) => grid.scrollWidth - grid.clientWidth),
  ).toBe(0);
  await group.first().focus();
  await page.keyboard.press("End");
  await expect(group.last()).toBeFocused();
  expect((await group.first().boundingBox())?.y).toBe((await group.last().boundingBox())?.y);
  await page.keyboard.press("Escape");
  await expect(picker).toBeHidden();
});

test("Calc character grid navigates the font and search results across page boundaries", /** Checks the main character grid, selection readouts, compact layout and key activation. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page
    .getByRole("toolbar", { name: "Calc standard toolbar" })
    .getByRole("button", { name: "Symbol", exact: true })
    .click();
  await page.getByRole("button", { name: "More Characters…" }).click();
  const dialog = page.getByRole("dialog", { name: "Special Characters", exact: true });
  const hex = dialog.getByRole("textbox", { name: "Hexadecimal" });
  const glyphs = dialog.getByRole("button", { name: /^U\+/ });
  const insert = dialog.getByRole("button", { name: "Insert", exact: true });
  await hex.fill("41");
  const a = dialog.getByRole("button", { name: "U+0041" });
  await a.click();
  await page.keyboard.press("ArrowDown");
  await expect(hex).toHaveValue("51", { timeout: 1800 });
  await expect(glyphs).toHaveCount(128);
  await expect(dialog.getByRole("button", { name: "U+0051" })).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(a).toBeFocused();
  await page.keyboard.press("PageDown");
  await expect(glyphs.nth(113)).toBeFocused();
  await page.keyboard.press("PageUp");
  await expect(a).toBeFocused();
  await page.keyboard.press("Home");
  await expect(glyphs.first()).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(glyphs.first()).toBeFocused();
  await page.keyboard.press("End");
  await expect(glyphs.last()).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(glyphs.last()).toBeFocused();
  await page.keyboard.press("a");
  await expect(hex).toHaveValue("61");
  const search = dialog.getByRole("textbox", { name: "Search", exact: true });
  await search.fill("latin capital letter");
  await expect(glyphs.first()).toHaveAttribute("aria-label", "U+0041");
  await search.press("Tab");
  await expect(glyphs.first()).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(hex).toHaveValue("42");
  await page.keyboard.press("z");
  await expect(hex).toHaveValue("42");
  for (const [width, height] of [
    [640, 360],
    [320, 600],
  ] as const) {
    await page.setViewportSize({ width, height });
    await expect(insert).toBeInViewport({ ratio: 1, timeout: 1500 });
    await page.keyboard.press("ArrowDown");
    await expect(glyphs.nth(17)).toBeFocused();
    await expect(glyphs.nth(17)).toBeInViewport({ ratio: 1 });
    await page.keyboard.press("ArrowUp");
    await expect(glyphs.nth(1)).toBeFocused();
    await expect(insert).toBeInViewport({ ratio: 1 });
    expect(await dialog.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
  }
  await page.keyboard.press("Enter");
  await expect(dialog).toBeHidden();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("gridcell", { name: "A1 B", exact: true })).toHaveText("B");
});

test("Calc character grid inserts repeatedly before Enter closes the picker", /** Checks insertion into one live edit. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page
    .getByRole("toolbar", { name: "Calc standard toolbar" })
    .getByRole("button", { name: "Symbol", exact: true })
    .click();
  await page.getByRole("button", { name: "More Characters…" }).click();
  const dialog = page.getByRole("dialog", { name: "Special Characters", exact: true });
  const hex = dialog.getByRole("textbox", { name: "Hexadecimal" });
  await hex.fill("41");
  await dialog.getByRole("button", { name: "U+0041" }).click();
  await page.keyboard.press("Space");
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "U+0042" }).dblclick();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(hex).toHaveValue("43");
  await page.keyboard.press("Enter");
  await expect(dialog).toBeHidden();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("gridcell", { name: "A1 ABC", exact: true })).toHaveText("ABC");
});

test("Calc history previews on focus and activates only on Enter, Space or double click", /** Checks dialog selection and repeated frame dispatch. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page
    .getByRole("toolbar", { name: "Calc standard toolbar" })
    .getByRole("button", { name: "Symbol", exact: true })
    .click();
  await page.getByRole("button", { name: "More Characters…" }).click();
  const dialog = page.getByRole("dialog", { name: "Special Characters", exact: true });
  const favorites = dialog.getByRole("group", { name: "Favorite Characters" }).getByRole("button");
  const recent = dialog.getByRole("group", { name: "Recent Characters" }).getByRole("button");
  const hex = dialog.getByRole("textbox", { name: "Hexadecimal" });
  await hex.fill("41");
  await dialog.getByRole("button", { name: "U+0041" }).click();
  await page.keyboard.press("Space");
  await expect(recent).toHaveCount(1);
  await favorites.first().click();
  await expect(hex).toHaveValue("20AC");
  await page.keyboard.press("ArrowRight");
  await expect(favorites.nth(1)).toBeFocused();
  await expect(hex).toHaveValue("A5", { timeout: 1800 });
  await expect(dialog.getByRole("textbox", { name: "Decimal", exact: true })).toHaveValue("165");
  await favorites.nth(1).click({ button: "right" });
  await expect(dialog.getByRole("menuitem", { name: "Remove" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(favorites.nth(1)).toBeFocused();
  await favorites.nth(3).hover();
  await expect(hex).toHaveValue("A5");
  await page.keyboard.press("Enter");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Space");
  await favorites.nth(3).dblclick();
  await recent.first().dblclick();
  await expect(recent).toHaveCount(1);
  await dialog.getByRole("button", { name: "Cancel" }).click();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("gridcell", { name: "A1 A¥£©A", exact: true })).toHaveText("A¥£©A");
});

for (const keyboard of [false, true])
  test(`Calc Symbol context menu anchors without moving the popup keyboard=${keyboard}`, /** Exercises history actions and their keyboard lifecycle. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 500 });
    await page.goto("/calc");
    const trigger = page
      .getByRole("toolbar", { name: "Calc standard toolbar" })
      .getByRole("button", { name: "Symbol", exact: true });
    await trigger.click();
    const popup = page.getByRole("dialog", { name: "Symbol", exact: true });
    const glyphs = popup.getByRole("group", { name: "Favorites" }).getByRole("button");
    const glyph = glyphs.nth(1);
    await glyph.focus();
    await expect(glyph).toBeFocused();
    const origin = await glyph.boundingBox();
    if (!origin) throw Error("Missing symbol bounds");
    const height = await popup.evaluate(
      /** Measures the popup content. @param el - Popup. @returns Height. */ (el) =>
        el.scrollHeight,
    );
    if (keyboard) await page.keyboard.press("Shift+F10");
    else await glyph.click({ button: "right", position: { x: 4, y: 5 } });
    const menu = popup.getByRole("menu", { name: "Favorites" });
    const remove = menu.getByRole("menuitem", { name: "Remove" });
    const clear = menu.getByRole("menuitem", { name: "Clear All" });
    await expect(remove).toBeFocused({ timeout: 1600 });
    expect(
      await popup.evaluate(
        /** Measures the popup content. @param el - Popup. @returns Height. */ (el) =>
          el.scrollHeight,
      ),
    ).toBe(height);
    const bounds = await menu.boundingBox();
    if (!bounds) throw Error("Missing menu bounds");
    expect(Math.abs(bounds.x - origin.x - (keyboard ? origin.width / 2 : 4))).toBeLessThan(3);
    expect(Math.abs(bounds.y - origin.y - (keyboard ? origin.height / 2 : 5))).toBeLessThan(3);
    await expect(menu).toBeInViewport({ ratio: 1 });
    await page.keyboard.press("End");
    await expect(clear).toBeFocused({ timeout: 1600 });
    await page.keyboard.press("Home");
    await expect(remove).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(glyph).toBeFocused();
    await expect(menu).toHaveCount(0);
    const count = await glyphs.count();
    await glyph.press("Shift+F10");
    await expect(remove).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(glyphs).toHaveCount(count - 1);
    await expect(popup.getByRole("button", { name: "More Characters…" })).toBeFocused();
    await glyphs.nth(5).press("Shift+F10");
    await expect(remove).toBeFocused();
    await page.setViewportSize({ width: 320, height: 280 });
    await expect(menu).toBeInViewport({ ratio: 1, timeout: 1600 });
    await page.keyboard.press("ArrowUp");
    await expect(clear).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(glyphs).toHaveCount(0);
    await expect(popup.getByRole("button", { name: "More Characters…" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(popup).toHaveCount(0);
  });

for (const kind of ["search", "compact", "missing"])
  test(`Calc character picker ${kind} synchronizes code and selection`, /** Checks character fields against the current grid. @param fixtures - Browser fixture. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    await page
      .getByRole("toolbar", { name: "Calc standard toolbar" })
      .getByRole("button", { name: "Symbol", exact: true })
      .click();
    await page.getByRole("button", { name: "More Characters…" }).click();
    const dialog = page.getByRole("dialog", { name: "Special Characters", exact: true });
    const hex = dialog.getByRole("textbox", { name: "Hexadecimal" });
    const decimal = dialog.getByRole("textbox", { name: "Decimal", exact: true });
    const search = dialog.getByRole("textbox", { name: "Search", exact: true });
    const insert = dialog.getByRole("button", { name: "Insert", exact: true });
    await expect(search).toBeEnabled();
    await hex.fill("41");
    await expect(insert).toBeEnabled();
    if (kind === "search") {
      await search.focus();
      await expect(insert).toBeDisabled({ timeout: 1600 });
      await search.press("Enter");
      await expect(dialog).toBeVisible();
      await search.fill("latin capital letter");
      await search.press("Tab");
      await expect(insert).toBeEnabled();
      await expect(hex).toHaveValue("41");
      await page.keyboard.press("Shift+Tab");
      await expect(search).toBeFocused();
      await expect(insert).toBeDisabled();
      await search.press("Tab");
      await expect(insert).toBeEnabled();
    } else if (kind === "missing") {
      await hex.fill("10FFFF");
      await expect(dialog.getByLabel("Character Name")).toHaveText("Missing character", {
        timeout: 1500,
      });
      await expect(insert).toBeDisabled();
      await decimal.fill("65");
      await expect(hex).toHaveValue("41");
      await expect(insert).toBeEnabled();
    } else {
      await page.setViewportSize({ width: 320, height: 420 });
      await page.addStyleTag({ content: "html {font-size:22px!important}" });
      await hex.fill("4F");
      await expect(hex).toBeFocused();
      const glyph = dialog.getByRole("button", { name: "U+004F" });
      await expect(glyph).toHaveAttribute("aria-pressed", "true");
      expect(
        await glyph.evaluate(
          /** Reports clipping by the horizontal scroller. @param el - Glyph button. @returns Visible state. */ (
            el,
          ) => {
            const box = el.getBoundingClientRect(),
              grid = el.parentElement?.getBoundingClientRect();
            return grid && box.left >= grid.left - 1 && box.right <= grid.right + 1;
          },
        ),
      ).toBe(true);
      await expect(insert).toBeInViewport({ ratio: 1, timeout: 1500 });
      const body = dialog.locator(".office-dialog-body");
      expect(
        await body.evaluate(
          /** Checks outer overflow. @param el - Dialog body. @returns Overflow. */ (el) =>
            el.scrollWidth - el.clientWidth,
        ),
      ).toBe(0);
    }
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });
