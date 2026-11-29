/** @fileoverview Checks Properties deck collapse/reopen separately from Sidebar visibility. */
import { expect, test } from "@playwright/test";

for (const viewport of [
  { width: 1280, height: 800 },
  { width: 390, height: 844 },
]) {
  test(`Properties deck closes and reopens with document focus at width ${viewport.width}`, /** Checks deck lifecycle in the actual browser app. @param fixtures - Browser fixtures. @returns Nothing. */ async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/writer");
    const sidebar = page.getByRole("complementary", { name: "Writer properties sidebar" });
    const paragraph = sidebar.getByRole("heading", { name: "Paragraph" });
    const editor = page.getByLabel("Writer document body", { exact: true });
    const activation = sidebar.getByRole("button", { name: "Properties", exact: true });
    await expect(paragraph).toBeVisible();
    await sidebar.getByRole("button", { name: "Close Sidebar Deck" }).click();
    await expect(paragraph).not.toBeVisible();
    await expect(activation).toBeVisible();
    await expect(activation).toHaveAttribute("aria-pressed", "false");
    await page.getByRole("menuitem", { name: "View", exact: true }).click();
    await expect(page.getByRole("menuitemcheckbox", { name: "Sidebar" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    await page.keyboard.press("Escape");
    await activation.click();
    await expect(editor).toBeFocused();
    await expect(paragraph).toBeVisible();
    await page.keyboard.insertText("SidebarDeckProof");
    await expect(editor).toContainText("SidebarDeckProof");
    await activation.click();
    await expect(paragraph).not.toBeVisible();
    await activation.focus();
    await activation.press("Escape");
    await expect(editor).toBeFocused();
    await expect(paragraph).not.toBeVisible();
    await activation.click();
    const close = sidebar.getByRole("button", { name: "Close Sidebar Deck" });
    await close.focus();
    await close.press("Escape");
    await expect(editor).toBeFocused();
    await expect(paragraph).toBeVisible();
    expect(
      await page.evaluate(
        /** Reads document containment. @returns Width equality. */ () =>
          document.documentElement.scrollWidth === innerWidth,
      ),
    ).toBe(true);
  });
}

test("opens the Styles deck from both original menus and applies paragraph and list styles", /** Exercises pinned menu entry points and native family activation. @param fixtures - Browser fixtures. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByRole("textbox", { name: "Writer document text" });
  await editor.fill("Styled paragraph");
  const menubar = page.getByRole("menubar");
  await menubar.getByRole("menuitem", { name: "View", exact: true }).click();
  await page.getByRole("menu").getByRole("menuitem", { name: "Styles", exact: true }).click();
  const sidebar = page.getByRole("complementary", { name: "Writer styles sidebar" });
  await expect(sidebar.getByRole("button", { name: "Paragraph Styles" })).toBeFocused();
  const paragraphs = sidebar.getByRole("listbox", { name: "Paragraph Styles" });
  await paragraphs.getByRole("option", { name: "Heading 1", exact: true }).dblclick();
  await expect(paragraphs.getByRole("option", { name: "Heading 1", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await sidebar.getByRole("button", { name: "List Styles", exact: true }).click();
  const lists = sidebar.getByRole("listbox", { name: "List Styles" });
  await lists.getByRole("option", { name: "Numbering ABC", exact: true }).dblclick();
  await expect(lists.getByRole("option", { name: "Numbering ABC", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await sidebar.getByRole("button", { name: "Close Sidebar Deck" }).click();
  await expect(lists).not.toBeVisible();
  await menubar.getByRole("menuitem", { name: "Styles", exact: true }).click();
  await page
    .getByRole("menu")
    .getByRole("menuitem", { name: "Manage Styles", exact: true })
    .click();
  await expect(lists.getByRole("option", { name: "Numbering ABC", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(sidebar.getByRole("button", { name: "List Styles" })).toBeFocused();
  await lists.getByRole("option", { name: "No List", exact: true }).dblclick();
  await expect(lists.getByRole("option", { name: "No List", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await sidebar.getByRole("button", { name: "Paragraph Styles", exact: true }).click();
  await sidebar.getByRole("button", { name: "New Style from Selection", exact: true }).click();
  const styleDialog = page.getByRole("dialog", { name: "New Style from Selection", exact: true });
  await expect(styleDialog).toBeVisible();
  await styleDialog.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(styleDialog).not.toBeVisible();
});

test("opens and traverses the Styles panel by keyboard and returns to the Writer document", /** Checks the F11, Enter, Escape and sidebar rail focus route. @param fixtures - Browser fixtures. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByLabel("Writer document body", { exact: true });
  await page.getByRole("textbox", { name: "Writer document text" }).fill("Focus proof");
  await page.getByRole("menuitem", { name: "View", exact: true }).click();
  await page.getByRole("menuitemcheckbox", { name: "Sidebar", exact: true }).click();
  await expect(page.getByRole("complementary", { name: "Writer properties sidebar" })).toHaveCount(
    0,
  );
  await editor.press("F11");
  const sidebar = page.getByRole("complementary", { name: "Writer styles sidebar" });
  const paragraph = sidebar.getByRole("button", { name: "Paragraph Styles", exact: true });
  const character = sidebar.getByRole("button", { name: "Character Styles", exact: true });
  const frame = sidebar.getByRole("button", { name: "Frame Styles", exact: true });
  const pageFamily = sidebar.getByRole("button", { name: "Page Styles", exact: true });
  const listFamily = sidebar.getByRole("button", { name: "List Styles", exact: true });
  const rail = sidebar.getByRole("button", { name: "Styles", exact: true });
  const styles = sidebar.getByRole("listbox", { name: "Paragraph Styles" });
  await expect(paragraph).toBeFocused();
  await paragraph.press("ArrowRight");
  await expect(character).toBeFocused();
  await character.press("ArrowRight");
  await expect(frame).toBeFocused();
  await expect(paragraph).toHaveAttribute("aria-pressed", "true");
  await frame.press("ArrowRight");
  await expect(pageFamily).toBeFocused();
  await pageFamily.press("ArrowRight");
  await expect(listFamily).toBeFocused();
  await listFamily.press("ArrowRight");
  await expect(paragraph).toBeFocused();
  await paragraph.press("Enter");
  await expect(styles).toBeFocused();
  await styles.press("Escape");
  await expect(rail).toBeFocused();
  await rail.press("Tab");
  await expect(paragraph).toBeFocused();
  await paragraph.press("Enter");
  await styles.press("Escape");
  await rail.press("Escape");
  await expect(editor).toBeFocused();
  await page.keyboard.press("F11");
  await expect(paragraph).toBeFocused();
  await paragraph.press("Enter");
  await styles.getByRole("option", { name: "Heading 1", exact: true }).click();
  await styles.press("Enter");
  await expect(styles.getByRole("option", { name: "Heading 1", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(editor).toBeFocused();
  await page.keyboard.insertText("Writer");
  await expect(editor).toContainText("Writer");
});

test("Ctrl applying a Styles row clears partial direct character formatting with one Undo", /** Checks the actual pointer modifier and native history. @param fixtures - Browser fixtures. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByLabel("Writer document body", { exact: true });
  const text = page.getByRole("textbox", { name: "Writer document text" });
  await text.fill("Style modifier proof");
  await text.evaluate(
    /** Selects a partial native range to distinguish whole-node reset from ordinary style application. @param element - Writer editing host. @returns Nothing. */
    (element) => {
      const node = element.ownerDocument.createTreeWalker(element, NodeFilter.SHOW_TEXT).nextNode();
      if (!node) throw new Error("Missing Writer text run.");
      element.ownerDocument.getSelection()?.setBaseAndExtent(node, 2, node, 7);
      element.ownerDocument.dispatchEvent(new Event("selectionchange"));
    },
  );
  await page
    .getByRole("toolbar", { name: "Writer formatting toolbar" })
    .getByRole("button", { name: "Italic", exact: true })
    .click();
  await expect(text.locator("em")).toHaveText("yle m");
  await editor.press("F11");
  const styles = page
    .getByRole("complementary", { name: "Writer styles sidebar" })
    .getByRole("listbox", { name: "Paragraph Styles" });
  await styles.getByRole("option", { name: "Body Text", exact: true }).dblclick();
  await expect(text.locator("em")).toHaveText("yle m");
  await expect(editor).toBeFocused();
  await styles
    .getByRole("option", { name: "Default Paragraph Style", exact: true })
    .dblclick({ modifiers: ["ControlOrMeta"] });
  await expect(page.getByRole("combobox", { name: "Paragraph style", exact: true })).toHaveValue(
    "Default Paragraph Style",
  );
  await expect(
    styles.getByRole("option", { name: "Default Paragraph Style", exact: true }),
  ).toHaveAttribute("aria-selected", "true");
  await expect(text.locator("em")).toHaveCount(0);
  await expect(editor).toBeFocused();
  await page
    .getByRole("toolbar", { name: "Writer standard toolbar" })
    .getByRole("button", { name: "Undo", exact: true })
    .click();
  await expect(styles.getByRole("option", { name: "Body Text", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(text.locator("em")).toHaveText("yle m");

  await editor.press("F11");
  await styles.press("Home");
  await styles.press("Enter");
  await expect(text.locator("em")).toHaveCount(0);
  await expect(editor).toBeFocused();
});

test("applies and clears a named character style through the Styles deck", /** Checks the original family, active selection, rendered formatting and undo. @param fixtures - Browser fixtures. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByLabel("Writer document body", { exact: true });
  const text = page.getByRole("textbox", { name: "Writer document text" });
  await text.fill("Alpha Bravo");
  await text.evaluate(
    /** Places the caret within the first word. @param element - Writer editing host. @returns Nothing. */
    (element) => {
      const node = element.ownerDocument.createTreeWalker(element, NodeFilter.SHOW_TEXT).nextNode();
      if (!node) throw new Error("Missing Writer text run.");
      element.ownerDocument.getSelection()?.collapse(node, 2);
      element.ownerDocument.dispatchEvent(new Event("selectionchange"));
    },
  );
  await editor.press("F11");
  const sidebar = page.getByRole("complementary", { name: "Writer styles sidebar" });
  await sidebar.getByRole("button", { name: "Character Styles", exact: true }).click();
  const styles = sidebar.getByRole("listbox", { name: "Character Styles" });
  await expect(
    styles.getByRole("option", { name: "No Character Style", exact: true }),
  ).toHaveAttribute("aria-selected", "true");
  await styles.getByRole("option", { name: "Emphasis", exact: true }).dblclick();
  await expect(styles.getByRole("option", { name: "Emphasis", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(text.locator("em")).toHaveText("Alpha");
  await expect(editor).toBeFocused();
  await styles.getByRole("option", { name: "No Character Style", exact: true }).click();
  await styles.press("Enter");
  await expect(
    styles.getByRole("option", { name: "No Character Style", exact: true }),
  ).toHaveAttribute("aria-selected", "true");
  await expect(text.locator("em")).toHaveCount(0);
  await page
    .getByRole("toolbar", { name: "Writer standard toolbar" })
    .getByRole("button", { name: "Undo", exact: true })
    .click();
  await expect(styles.getByRole("option", { name: "Emphasis", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(text.locator("em")).toHaveText("Alpha");
});

test("applies the Landscape page style and edits its physical page", /** Exercises native page selection, geometry, dialog target and Undo in Chromium. @param fixtures - Browser fixtures. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByLabel("Writer document body", { exact: true });
  const text = page.getByRole("textbox", { name: "Writer document text" });
  await text.fill("Page styles");
  await editor.press("F11");
  const sidebar = page.getByRole("complementary", { name: "Writer styles sidebar" });
  await sidebar.getByRole("button", { name: "Page Styles", exact: true }).click();
  const styles = sidebar.getByRole("listbox", { name: "Page Styles" });
  await expect(
    styles.getByRole("option", { name: "Default Page Style", exact: true }),
  ).toHaveAttribute("aria-selected", "true");
  await styles.getByRole("option", { name: "Landscape", exact: true }).dblclick();
  const physicalPage = page.locator('[data-writer-page="1"]');
  await expect
    .poll(
      /** Reads the canvas orientation. @returns Whether landscape. */ async () => {
        const box = await physicalPage.boundingBox();
        return box !== null && box.width > box.height;
      },
    )
    .toBe(true);
  await expect(styles.getByRole("option", { name: "Landscape", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(editor).toBeFocused();
  const format = page.getByRole("menubar").getByRole("menuitem", { name: "Format", exact: true });
  await format.click();
  await page.getByRole("menuitem", { name: "Page Style…", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Page Style", exact: true });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("tab", { name: "Page", exact: true }).click();
  await expect(dialog.getByRole("radio", { name: "Landscape", exact: true })).toBeChecked();
  await dialog.getByRole("button", { name: "Cancel", exact: true }).click();
  await page
    .getByRole("toolbar", { name: "Writer standard toolbar" })
    .getByRole("button", { name: "Undo", exact: true })
    .click();
  await expect(
    styles.getByRole("option", { name: "Default Page Style", exact: true }),
  ).toHaveAttribute("aria-selected", "true");
  await expect
    .poll(
      /** Reads portrait geometry after native history. @returns Whether portrait. */ async () => {
        const box = await physicalPage.boundingBox();
        return box !== null && box.height > box.width;
      },
    )
    .toBe(true);
});

test("edits named Page Styles with the row context menu and preserves the document style", /** Checks pointer selection and the native General exchange. @param fixtures - Browser fixtures. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByLabel("Writer document body", { exact: true });
  await page.getByRole("textbox", { name: "Writer document text" }).fill("Page style template");
  await editor.press("F11");
  const sidebar = page.getByRole("complementary", { name: "Writer styles sidebar" });
  await sidebar.getByRole("button", { name: "Page Styles", exact: true }).click();
  const list = sidebar.getByRole("listbox", { name: "Page Styles" });
  const popup = page.getByRole("menu", { name: "Style context menu" });
  await list.getByRole("option", { name: "Landscape", exact: true }).click({ button: "right" });
  await popup.getByRole("menuitem", { name: "Edit Style..." }).click();
  const dialog = page.getByRole("dialog", { name: "Page Style: Landscape", exact: true });
  const follow = dialog.getByRole("combobox", { name: "Next style" });
  await expect(follow).toHaveValue("Landscape");
  await follow.selectOption("First Page");
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(list).toBeFocused();
  const physicalPage = page.locator('[data-writer-page="1"]');
  const bounds = await physicalPage.boundingBox();
  expect(bounds?.height).toBeGreaterThan(bounds?.width ?? 0);
  await list.press("Shift+F10");
  await popup.getByRole("menuitem", { name: "Edit Style..." }).click();
  await expect(follow).toHaveValue("First Page");
  await dialog.getByRole("button", { name: "Cancel", exact: true }).click();
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await list.getByRole("option", { name: "Landscape", exact: true }).click();
  await list.press("Shift+F10");
  await popup.getByRole("menuitem", { name: "Edit Style..." }).click();
  await expect(follow).toHaveValue("Landscape");
  await dialog.press("Escape");
});

test("edits a list template from Styles and restores focus to the list", /** Checks keyboard context and the original standalone list template exchange. @param fixtures - Browser fixtures. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByLabel("Writer document body", { exact: true });
  await page.getByRole("textbox", { name: "Writer document text" }).fill("Styled list");
  await editor.press("F11");
  const sidebar = page.getByRole("complementary", { name: "Writer styles sidebar" });
  await sidebar.getByRole("button", { name: "List Styles", exact: true }).click();
  const list = sidebar.getByRole("listbox", { name: "List Styles" });
  await list.getByRole("option", { name: "Numbering 123", exact: true }).dblclick();
  const marker = page.locator("[data-writer-list-marker]");
  await expect(marker).toHaveText("1.");
  await list.press("Shift+F10");
  await page
    .getByRole("menu", { name: "Style context menu" })
    .getByRole("menuitem", { name: "Edit Style..." })
    .click();
  const dialog = page.getByRole("dialog", { name: "List Style: Numbering 123", exact: true });
  await expect(dialog.getByRole("tab", { name: "General" })).toBeFocused();
  await dialog.getByRole("tab", { name: "Customize" }).click();
  await dialog.getByRole("spinbutton", { name: "Start at" }).fill("5");
  await dialog.getByRole("button", { name: "Apply", exact: true }).click();
  await expect(marker).toHaveText("5.");
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(list).toBeFocused();
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(marker).toHaveText("1.");
});

test("filters Styles by family and shows hidden styles using the native row commands", /** Exercises the original visibility commands and multi-choice filter popup in Chromium. @param fixtures - Browser fixtures. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByLabel("Writer document body", { exact: true });
  await page.getByRole("textbox", { name: "Writer document text" }).fill("Styles");
  await editor.press("F11");
  const sidebar = page.getByRole("complementary", { name: "Writer styles sidebar" });
  const list = sidebar.getByRole("listbox", { name: "Paragraph Styles" });
  const heading = list.getByRole("option", { name: "Heading 1", exact: true });
  const defaultStyle = list.getByRole("option", { name: "Default Paragraph Style", exact: true });
  const menu = page.getByRole("menu", { name: "Style context menu" });
  const filterButton = sidebar.getByRole("button", { name: "Style Filters" });
  const all = sidebar.getByRole("checkbox", { name: "All Styles" });
  const hidden = sidebar.getByRole("checkbox", { name: "Hidden Styles" });
  const applied = sidebar.getByRole("checkbox", { name: "Applied Styles" });
  const commit = sidebar.getByRole("button", { name: "OK", exact: true });

  await defaultStyle.click({ button: "right" });
  await expect(menu.getByRole("menuitem", { name: "Hide" })).toBeDisabled();
  await page.keyboard.press("Escape");
  await heading.click({ button: "right" });
  await menu.getByRole("menuitem", { name: "Hide" }).click();
  await expect(heading).toHaveCount(0);

  await filterButton.press("Enter");
  await expect(all).toBeChecked();
  await expect(hidden).not.toBeChecked();
  await hidden.check();
  await all.uncheck();
  await expect(heading).toHaveCount(0);
  await commit.click();
  await expect(heading).toHaveCount(1);
  await expect(defaultStyle).toHaveCount(0);

  await sidebar.getByRole("button", { name: "Properties", exact: true }).click();
  await page.getByRole("button", { name: "Styles", exact: true }).click();
  await expect(heading).toHaveCount(1);

  await sidebar.getByRole("button", { name: "Character Styles", exact: true }).click();
  await filterButton.click();
  await expect(all).toBeChecked();
  await expect(hidden).not.toBeChecked();
  await filterButton.press("Escape");
  await expect(all).toBeHidden();
  await expect(filterButton).toBeFocused();
  await sidebar.getByRole("button", { name: "Paragraph Styles", exact: true }).click();
  await expect(heading).toHaveCount(1);
  await heading.dblclick();
  await expect(list.getByRole("option", { name: "Heading 1", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );

  await filterButton.click();
  await expect(hidden).toBeChecked();
  await applied.check();
  await commit.click();
  await expect(heading).toHaveCount(1);
  await list.press("Shift+F10");
  await menu.getByRole("menuitem", { name: "Show" }).click();
  await expect(heading).toHaveCount(1);
  await list.press("Shift+F10");
  await expect(menu.getByRole("menuitem", { name: "Hide" })).toBeDisabled();
});

test("uses category filters and activates inherited styles with the Hierarchical switch", /** Exercises flat and tree views of the same style owner with keyboard and pointer. @param fixtures - Chromium fixtures. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByLabel("Writer document body", { exact: true });
  await page.getByRole("textbox", { name: "Writer document text" }).fill("Hierarchy proof");
  await editor.press("F11");
  const sidebar = page.getByRole("complementary", { name: "Writer styles sidebar" });
  const flat = sidebar.getByRole("listbox", { name: "Paragraph Styles" });
  const heading = flat.getByRole("option", { name: "Heading", exact: true });
  const menu = page.getByRole("menu", { name: "Style context menu" });
  await heading.click({ button: "right" });
  await menu.getByRole("menuitem", { name: "Hide" }).click();
  await expect(heading).toHaveCount(0);

  await sidebar.getByRole("button", { name: "Style Filters" }).click();
  await sidebar.getByRole("checkbox", { name: "All Styles" }).uncheck();
  await sidebar.getByRole("checkbox", { name: "Document Structure" }).check();
  await sidebar.getByRole("button", { name: "OK", exact: true }).click();
  await expect(flat.getByRole("option", { name: "Heading 2", exact: true })).toHaveCount(1);
  await expect(flat.getByRole("option", { name: "Body Text", exact: true })).toHaveCount(0);

  const hierarchy = sidebar.getByRole("checkbox", { name: "Hierarchical", exact: true });
  await hierarchy.check();
  const tree = sidebar.getByRole("tree", { name: "Paragraph Styles" });
  const parent = tree.getByRole("treeitem", { name: "Heading", exact: true });
  const child = parent.getByRole("treeitem", { name: "Heading 1", exact: true });
  await expect(parent).toHaveAttribute("aria-expanded", "true");
  await expect(child).toBeVisible();
  await parent.getByRole("button", { name: "Collapse Heading", exact: true }).click();
  await expect(child).toHaveCount(0);
  await sidebar.getByRole("button", { name: "Character Styles", exact: true }).click();
  await sidebar.getByRole("button", { name: "Paragraph Styles", exact: true }).click();
  await expect(parent).toHaveAttribute("aria-expanded", "false");
  await parent.press("ArrowRight");
  await expect(child).toBeVisible();
  await parent.press("ArrowRight");
  const firstChild = parent.getByRole("treeitem", { name: "Appendix", exact: true });
  await expect(firstChild).toBeFocused();
  await firstChild.press("ArrowDown");
  await expect(child).toBeFocused();
  await child.press("Enter");
  await expect(editor.locator('[data-style="heading-1"]')).toHaveText("Hierarchy proof");
  await expect(editor).toBeFocused();
  await parent.press("Shift+F10");
  await menu.getByRole("menuitem", { name: "Show" }).click();
  await hierarchy.uncheck();
  await expect(heading).toHaveCount(1);
});

test("previews Writer style names in flat and hierarchical mode and remembers the preference", /** Verifies native preview rendering, keyboard selection and browser preference round trip. @param fixtures - Chromium fixtures. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByLabel("Writer document body", { exact: true });
  await editor.press("F11");
  const sidebar = page.getByRole("complementary", { name: "Writer styles sidebar" });
  const preview = sidebar.getByRole("checkbox", { name: "Preview", exact: true });
  const list = sidebar.getByRole("listbox", { name: "Paragraph Styles" });
  const heading = list.getByRole("option", { name: "Heading 1", exact: true });
  await expect(preview).toBeChecked();
  await heading.scrollIntoViewIfNeeded();
  await list.press("h");
  await list.press("e");
  await expect(list.getByRole("option", { name: "Heading", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await list.press("ArrowDown");
  await expect(heading).toHaveAttribute("aria-selected", "true");
  const previewCanvas = heading.locator("[data-office-style-preview]");
  await expect(previewCanvas).toHaveAttribute("data-preview-ready", "true");
  await expect(previewCanvas.locator("svg text")).toHaveText("Heading 1");
  await expect(previewCanvas.locator("svg text")).toHaveCSS("font-size", "24px");

  await preview.uncheck();
  await expect(heading).toHaveText("Heading 1");
  await expect(previewCanvas).toHaveCount(0);
  await page.reload();
  await editor.press("F11");
  await expect(preview).not.toBeChecked();
  await preview.check();
  await sidebar.getByRole("checkbox", { name: "Hierarchical", exact: true }).check();
  const tree = sidebar.getByRole("tree", { name: "Paragraph Styles" });
  const parent = tree.getByRole("treeitem", { name: "Heading", exact: true });
  await parent.getByRole("button", { name: "Expand Heading", exact: true }).click();
  const row = parent.getByRole("treeitem", { name: "Heading 1", exact: true });
  await row.scrollIntoViewIfNeeded();
  await expect(row.locator("[data-office-style-preview]")).toHaveAttribute(
    "data-preview-ready",
    "true",
  );
  await row.press("Enter");
  await expect(editor.locator('[data-style="heading-1"]')).toHaveCount(1);
  await expect(editor).toBeFocused();
});

test("edits a named character template with Apply and Reset to Parent", /** Exercises the original Char style family editor and rendered client updates. @param fixtures - Chromium fixtures. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByLabel("Writer document body", { exact: true });
  const text = page.getByRole("textbox", { name: "Writer document text" });
  await text.fill("Emphasis proof");
  await text.evaluate(
    /** Places the cursor inside the first word. @param element - Writer text surface. @returns Nothing. */ (
      element,
    ) => {
      const node = element.ownerDocument.createTreeWalker(element, NodeFilter.SHOW_TEXT).nextNode();
      if (!node) throw new Error("Missing Writer text run.");
      element.ownerDocument.getSelection()?.collapse(node, 2);
      element.ownerDocument.dispatchEvent(new Event("selectionchange"));
    },
  );
  await editor.press("F11");
  const sidebar = page.getByRole("complementary", { name: "Writer styles sidebar" });
  await sidebar.getByRole("button", { name: "Character Styles", exact: true }).click();
  const emphasis = sidebar.getByRole("option", { name: "Emphasis", exact: true });
  await emphasis.dblclick();
  await expect(text.locator("em")).toHaveText("Emphasis");
  await emphasis.click({ button: "right" });
  await page.getByRole("menuitem", { name: "Edit Style..." }).click();
  const styleDialog = page.getByRole("dialog", { name: "Character Style: Emphasis", exact: true });
  await expect(styleDialog.getByRole("tab", { name: "General", exact: true })).toBeFocused();
  await expect(styleDialog.getByRole("textbox", { name: "Name", exact: true })).toHaveValue(
    "Emphasis",
  );
  await styleDialog.getByRole("tab", { name: "Font", exact: true }).click();
  const size = styleDialog.getByRole("spinbutton", { name: "Size", exact: true });
  await size.fill("26");
  await styleDialog.getByRole("button", { name: "Apply", exact: true }).click();
  await expect(size).toHaveValue("26");
  await expect(text.locator("em span")).toHaveCSS("font-size", "34.6667px");
  await styleDialog.getByRole("tab", { name: "General", exact: true }).click();
  const parent = styleDialog.getByRole("combobox", { name: "Inherit from", exact: true });
  await parent.selectOption({ label: "Strong Emphasis" });
  await expect(parent).toHaveValue("Strong Emphasis");
  await styleDialog.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(styleDialog).toHaveCount(0);
  await expect(text.locator("em span")).toHaveCSS("font-size", "34.6667px");
  await emphasis.click({ button: "right" });
  await page.getByRole("menuitem", { name: "Edit Style..." }).click();
  await expect(parent).toHaveValue("");
  await styleDialog.getByRole("tab", { name: "Font", exact: true }).click();
  await styleDialog.getByRole("button", { name: "Reset to Parent", exact: true }).click();
  await expect(size).not.toHaveValue("26");
  await expect(text.locator("em span")).toHaveCSS("font-size", "34.6667px");
  await styleDialog.getByRole("button", { name: "OK", exact: true }).click();
  await expect(styleDialog).toHaveCount(0);
  await expect(text.locator("em")).toHaveCount(0);
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(text.locator("em span")).toHaveCSS("font-size", "34.6667px");
});
