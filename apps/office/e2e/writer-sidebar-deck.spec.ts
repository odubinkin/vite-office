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
  const noList = lists.getByRole("option", { name: "No List", exact: true });
  await noList.dblclick();
  await expect(lists.getByRole("option", { name: "Numbering ABC", exact: true })).toHaveAttribute(
    "aria-selected",
    "false",
  );
  // Removing a direct list rule exposes Heading 1's inherited outline rule.
  await expect(noList).toHaveAttribute("aria-selected", "false");
  await noList.dblclick();
  await expect(noList).toHaveAttribute("aria-selected", "true");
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
  const images = sidebar
    .getByRole("toolbar", { name: "Style families" })
    .locator("svg.office-colibre image");
  await expect(images).toHaveCount(5);
  await images.evaluateAll(
    /** Decodes every resolved family image in the production build. @param nodes - Mounted SVG images. @returns Completed loads. */ async (
      nodes,
    ) => {
      for (const node of nodes) {
        const image = new Image();
        image.src = node.getAttribute("href") ?? "";
        await image.decode();
      }
    },
  );
  await expect(paragraph).toBeFocused();
  await paragraph.press("End");
  await expect(listFamily).toBeFocused();
  await listFamily.press("Home");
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
  await expect(parent).toBeFocused({ timeout: 2000 });
  await parent.press("-");
  await expect(child).toHaveCount(0);
  await parent.press("+");
  await expect(child).toBeVisible();
  await parent.press("ArrowDown");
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

test("edits a named paragraph template and applies the following style on Enter", /** Exercises the paragraph template's General, Font and inheritance actions on document text. @param fixtures - Browser fixture. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByLabel("Writer document body", { exact: true });
  const documentText = page.getByRole("textbox", { name: "Writer document text" });
  await documentText.fill("Paragraph template");
  await editor.press("F11");
  const sidebar = page.getByRole("complementary", { name: "Writer styles sidebar" });
  const headingStyle = sidebar.getByRole("option", { name: "Heading 1", exact: true });
  await headingStyle.dblclick();
  const heading = editor.locator('[data-style="heading-1"]');
  await expect(heading).toHaveText("Paragraph template");
  await headingStyle.click({ button: "right" });
  await page.getByRole("menuitem", { name: "Edit Style..." }).click();
  const dialog = page.getByRole("dialog", { name: "Paragraph Style: Heading 1", exact: true });
  await expect(dialog.getByRole("tab", { name: "General", exact: true })).toBeFocused();
  await dialog.getByRole("combobox", { name: "Next style", exact: true }).selectOption("Heading 2");
  await dialog.getByRole("tab", { name: "Font", exact: true }).click();
  const size = dialog.getByRole("spinbutton", { name: "Size", exact: true });
  await size.fill("26");
  await dialog.getByRole("button", { name: "Apply", exact: true }).click();
  await expect(size).toHaveValue("26");
  await expect(heading).toHaveCSS("font-size", "34.6667px");
  await dialog.getByRole("button", { name: "Reset to Parent", exact: true }).click();
  await expect(size).not.toHaveValue("26");
  await expect(heading).toHaveCSS("font-size", "34.6667px");
  await dialog.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(dialog).toHaveCount(0);
  await expect(heading).toHaveCSS("font-size", "34.6667px");
  await editor.press("End");
  await editor.press("Enter");
  await expect(editor.locator('[data-style="heading-2"]')).toHaveCount(1);
});

test("resets a paragraph style's snap-to-grid inheritance (tdf154543)", /** Ports the native style Alignment reset regression to Writer's real browser dialog. @param fixtures - Browser fixture. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByLabel("Writer document body", { exact: true });
  await editor.press("F11");
  const sidebar = page.getByRole("complementary", { name: "Writer styles sidebar" });
  const style = sidebar.getByRole("option", { name: "Default Paragraph Style", exact: true });
  const dialog = page.getByRole("dialog", {
    name: "Paragraph Style: Default Paragraph Style",
    exact: true,
  });
  const alignment = dialog.getByRole("tab", { name: "Alignment", exact: true });
  const snap = dialog.getByRole("checkbox", { name: "Snap to text grid (if active)", exact: true });
  for (const reset of [false, true]) {
    await style.click({ button: "right" });
    await page.getByRole("menuitem", { name: "Edit Style..." }).click();
    await alignment.click();
    if (reset) {
      await expect(snap).not.toBeChecked();
      await dialog.getByRole("button", { name: "Reset to Parent", exact: true }).click();
      await expect(snap).toBeChecked();
    } else {
      await expect(snap).toBeChecked();
      await snap.uncheck();
    }
    await dialog.getByRole("button", { name: "OK", exact: true }).click();
    await expect(dialog).toHaveCount(0);
  }
});

test("resets a paragraph template's Outline and List page to its parent (tdf115871)", /** Ports the native outline, list and line numbering inheritance regression. @param fixtures - Browser fixture. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByLabel("Writer document body", { exact: true });
  await editor.press("F11");
  const sidebar = page.getByRole("complementary", { name: "Writer styles sidebar" });
  await sidebar.getByRole("button", { name: "New Style from Selection", exact: true }).click();
  const create = page.getByRole("dialog", { name: "New Style from Selection", exact: true });
  await create.getByRole("textbox", { name: "Style name", exact: true }).fill("Custom Heading 1");
  await create.getByRole("button", { name: "OK", exact: true }).click();
  const row = sidebar.getByRole("option", { name: "Custom Heading 1", exact: true });
  const dialog = page.getByRole("dialog", {
    name: "Paragraph Style: Custom Heading 1",
    exact: true,
  });
  const level = dialog.getByRole("combobox", { name: "Outline level", exact: true });
  const list = dialog.getByRole("combobox", { name: "List style", exact: true });
  const restart = dialog.getByRole("checkbox", { name: "Restart at this paragraph", exact: true });
  const start = dialog.getByRole("spinbutton", { name: "Start with", exact: true });
  for (const reset of [false, true]) {
    await row.click({ button: "right" });
    await page.getByRole("menuitem", { name: "Edit Style..." }).click();
    if (!reset)
      await dialog
        .getByRole("combobox", { name: "Inherit from", exact: true })
        .selectOption("Heading 1");
    await dialog.getByRole("tab", { name: "Outline & List", exact: true }).click();
    if (reset) {
      await expect(level).toHaveValue("5");
      await expect(list).toHaveValue("Numbering 123");
      await expect(restart).toBeChecked();
      await expect(start).toHaveValue("2");
      await dialog.getByRole("button", { name: "Reset to Parent", exact: true }).click();
      await expect(level).toHaveValue("1");
      await expect(list).toHaveValue("Outline");
      await expect(restart).not.toBeChecked();
      await expect(start).toHaveValue("1");
    } else {
      await level.selectOption("5");
      await list.selectOption("Numbering 123");
      await dialog
        .getByRole("checkbox", { name: "Include this paragraph in line numbering", exact: true })
        .check();
      await restart.check();
      await start.fill("2");
    }
    await dialog.getByRole("button", { name: "OK", exact: true }).click();
    await expect(dialog).toHaveCount(0);
  }
});

test("pages through Styles by visible rows even when a branch is expanded", /** Checks VCL page size in both style views. @param fixtures - Browser fixture. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.getByLabel("Writer document body", { exact: true }).press("F11");
  const sidebar = page.getByRole("complementary", { name: "Writer styles sidebar" });
  for (const hierarchical of [true, false]) {
    await sidebar
      .getByRole("checkbox", { name: "Hierarchical", exact: true })
      .setChecked(hierarchical);
    const list = sidebar.getByRole(hierarchical ? "tree" : "listbox", { name: "Paragraph Styles" });
    const rows = list.getByRole(hierarchical ? "treeitem" : "option");
    if (hierarchical) {
      await rows.first().press("Control++");
      await expect(list.getByRole("treeitem", { name: "Heading 1", exact: true })).toBeVisible();
    }
    const first = rows.first();
    await first.locator(":scope > div").click();
    const step = await list.evaluate(
      /** Computes the native scrollbar page step. @param element - Style list. @returns Row count. */ (
        element,
      ) =>
        Math.floor(
          element.clientHeight / (element.querySelector("li > div") as HTMLElement).offsetHeight,
        ) - 2,
    );
    expect(step).toBeGreaterThan(1);
    await page.keyboard.press("PageDown");
    await expect(rows.nth(step)).toHaveAttribute("aria-selected", "true", { timeout: 2000 });
    await page.keyboard.press("Control+PageDown");
    await expect(rows.nth(step)).toHaveAttribute("aria-selected", "true", { timeout: 2000 });
    const rowHeight = await first
      .locator(":scope > div")
      .evaluate(
        /** Measures the entry without descendants. @param element - Style row. @returns Row height. */ (
          element,
        ) => element.clientHeight,
      );
    const scrollTop =
      /** Reads the native style list scroll offset. @returns Viewport origin. */ () =>
        list.evaluate(
          /** Reads CSS pixels. @param element - List. @returns Scroll position. */ (element) =>
            element.scrollTop,
        );
    const before = await scrollTop();
    await page.keyboard.press("PageDown");
    await expect(rows.nth(step * 2)).toHaveAttribute("aria-selected", "true");
    expect(await scrollTop()).toBe(before + step * rowHeight);
    await page.keyboard.press("PageUp");
    await expect(rows.nth(step)).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("PageUp");
    await expect(first).toHaveAttribute("aria-selected", "true", { timeout: 2000 });
  }
});

test("selects multiple Styles for the existing Hide and Show commands", /** Checks the cursor, anchor and selected rows independently. @param fixtures - Browser fixture. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.getByLabel("Writer document body", { exact: true }).press("F11");
  const sidebar = page.getByRole("complementary", { name: "Writer styles sidebar" });
  const list = sidebar.getByRole("listbox", { name: "Paragraph Styles" });
  const selected = list.getByRole("option", { selected: true });
  const first = list.getByRole("option", { name: "Heading 1", exact: true });
  const second = list.getByRole("option", { name: "Heading 2", exact: true });
  const third = list.getByRole("option", { name: "Heading 3", exact: true });
  await first.click();
  await list.press("Control+a");
  await expect(selected).toHaveCount(await list.getByRole("option").count());
  await list.press("Control+,");
  await expect(selected).toHaveCount(0);
  await list.press("Space");
  await expect(first).toHaveAttribute("aria-selected", "true");
  await list.press("Shift+ArrowDown");
  await expect(selected).toHaveCount(2, { timeout: 2000 });
  await list.press("Shift+ArrowUp");
  await expect(selected).toHaveCount(1);
  await third.click({ modifiers: ["Shift"] });
  await expect(selected).toHaveCount(3);
  await second.click({ modifiers: ["ControlOrMeta"] });
  await expect(second).toHaveAttribute("aria-selected", "false");
  await list.press("Control+ArrowDown");
  await expect(selected).toHaveCount(2);
  await list.press("Control+Space");
  await expect(selected).toHaveCount(1);
  await list.press("Control+Space");
  await expect(selected).toHaveCount(2);
  const menu = page.getByRole("menu", { name: "Style context menu" });
  await third.click({ button: "right" });
  await menu.getByRole("menuitem", { name: "Hide" }).click();
  await expect(first).toHaveCount(0);
  await expect(third).toHaveCount(0);
  await expect(second).toHaveCount(1);
  await sidebar.getByRole("button", { name: "Style Filters" }).click();
  await sidebar.getByRole("checkbox", { name: "All Styles" }).uncheck();
  await sidebar.getByRole("checkbox", { name: "Hidden Styles" }).check();
  await sidebar.getByRole("button", { name: "OK", exact: true }).click();
  await first.click();
  await third.click({ modifiers: ["ControlOrMeta"] });
  await list.press("Shift+F10");
  await menu.getByRole("menuitem", { name: "Show" }).click();
  await expect(first).toHaveCount(0);
  await expect(third).toHaveCount(0);
});
