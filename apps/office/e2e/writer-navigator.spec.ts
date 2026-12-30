/** @fileoverview Verifies the modeless Writer Navigator menu, shortcut and native cursor activation. */
import { checkFramePages } from "../test-support/frame-dialog-e2e";
import { expectCommandImages } from "./shared/command-images";
import { fileURLToPath } from "node:url";
import { expect, test, type Page } from "@playwright/test";
import { openBrowserMenu } from "../test-support/menu-pointer-e2e";

test("Writer Navigator tracks one heading while the cursor moves in the heading root", /** Ports the pinned tdf114724 heading tracking workflow. @param fixtures - Browser test inputs. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer", { waitUntil: "domcontentloaded" });
  const paragraphs = page.locator("[data-writer-paragraph-id]");
  await paragraphs.first().click();
  for (let index = 1; index <= 4; index++) {
    if (index > 1) await page.keyboard.press("Enter");
    await page.keyboard.insertText(`HEADING ${index}`);
  }
  const formatting = page.getByRole("toolbar", { name: "Writer formatting toolbar" });
  const style = formatting.getByRole("combobox", { name: "Paragraph style", exact: true });
  for (let index = 0; index < 4; index++) {
    await paragraphs.nth(index).click();
    await formatting.getByRole("button", { name: "Show Paragraph style", exact: true }).click();
    await page
      .locator(`id=${await style.getAttribute("aria-controls")}`)
      .getByRole("option", { name: "Heading 1", exact: true })
      .click();
  }
  await paragraphs.first().click();
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  await navigator.getByRole("button", { name: "Content Navigation View" }).click();
  const selected = navigator.getByRole("treeitem", { selected: true });
  await paragraphs.first().click();
  await expect(selected).toHaveText("HEADING 1");
  for (let index = 0; index < 3; index++) await page.keyboard.press("ArrowDown");
  await expect(selected).toHaveText("HEADING 4");
  for (let index = 0; index < 3; index++) await page.keyboard.press("ArrowUp");
  await expect(selected).toHaveText("HEADING 1");
  await navigator.getByRole("button", { name: "Content Navigation View" }).click();
  await expect(navigator.getByRole("tree")).not.toHaveAttribute("aria-multiselectable");
  await paragraphs.first().click();
  await page.keyboard.press("Home");
  const heading = navigator.getByRole("treeitem", { name: "HEADING 3", exact: true });
  await heading.click();
  await expectCommandImages(
    navigator.getByRole("toolbar", { name: "Heading Tools" }).getByRole("button"),
  );
  await expectCommandImages(
    navigator.getByRole("toolbar", { name: "Navigation", exact: true }).getByRole("button"),
  );
  await expect(
    navigator.locator('[role="treeitem"][aria-level="1"] svg.office-colibre image'),
  ).toHaveCount(10);
  await page.keyboard.press("Control+Enter");
  await expect(navigator.getByRole("tree")).toHaveAttribute("aria-multiselectable", "true");
  await page.keyboard.press("Control+ArrowDown");
  await expect(paragraphs).toHaveText(["HEADING 1", "HEADING 2", "HEADING 4", "HEADING 3"]);
  await page.keyboard.press("Control+ArrowUp");
  await expect(paragraphs).toHaveText(["HEADING 1", "HEADING 2", "HEADING 3", "HEADING 4"]);
  await page.keyboard.press("Control+Enter");
  await paragraphs.first().click();
  await page.keyboard.press("Home");
  await heading.click();
  await page.keyboard.press("Space");
  await expect(heading).toBeFocused();
  await page.keyboard.press("Shift+Enter");
  await expect(page.getByLabel("Writer document body", { exact: true })).toBeFocused();
  await expect
    .poll(
      /** Reads the real multi-paragraph selection. @returns Text. */ () =>
        page.evaluate(
          /** Reads the native selection. @returns Text. */ () => getSelection()?.toString().trim(),
        ),
    )
    .toMatch(/^HEADING 1\s*HEADING 2$/);
  const canvas = page.locator('[data-layout-mode="paged"]');
  for (const action of ["enter", "double-click"]) {
    await canvas.evaluate(
      /** Makes the target visible away from the top edge. @param view - Writer viewport. @returns Nothing. */
      (view) => {
        view.scrollTop = 0;
      },
    );
    if (action === "enter") await heading.press("Enter");
    else await heading.dblclick();
    await expect(page.locator("[data-writer-editing-host]")).toBeFocused();
    await expect
      .poll(
        /** Measures the activated heading against the document viewport. @returns Vertical distance in pixels. */
        () =>
          canvas.evaluate(
            /** Compares the caret and scrollport in client coordinates. @param view - Writer viewport. @returns Visible offset or infinity. */
            (view) => {
              const selection = getSelection();
              const range = selection?.rangeCount ? selection.getRangeAt(0) : undefined;
              if (
                !range?.collapsed ||
                !view
                  .querySelectorAll("[data-writer-paragraph-id]")[2]
                  ?.contains(range.startContainer)
              )
                return Infinity;
              const offset =
                range.getBoundingClientRect().top -
                view.getBoundingClientRect().top -
                view.clientTop;
              return offset < 0 ? Infinity : offset;
            },
          ),
      )
      .toBeLessThan(2);
  }
});

test("Writer Navigator opens the selected bookmark and deletes all marks in one undo step", /** Verifies real bookmark slot dispatch and grouped deletion in Chromium. @param fixtures - Browser test inputs. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByRole("textbox", { name: "Writer document text" });
  await editor.fill("Bookmark positions");
  const bookmark = page.getByRole("dialog", { name: "Bookmark", exact: true });
  for (const [key, name] of [
    ["Home", "Earlier"],
    ["End", "Later"],
  ] as const) {
    await editor.press(key);
    await openBrowserMenu(page, "Insert");
    await page.getByRole("menuitem", { name: /^Bookmark/u }).click();
    await bookmark.getByLabel("Name", { exact: true }).fill(name);
    await bookmark.getByRole("button", { name: "Insert", exact: true }).click();
    await expect(bookmark).toBeHidden();
  }
  const standard = page.getByRole("toolbar", { name: "Writer standard toolbar" });
  const undo = standard.getByRole("button", { name: "Undo", exact: true });
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  const earlier = navigator.getByRole("treeitem", { name: "Earlier", exact: true });
  const later = navigator.getByRole("treeitem", { name: "Later", exact: true });
  await earlier.dblclick();
  await navigator.getByRole("button", { name: "Edit Bookmark", exact: true }).click();
  await expect(bookmark.getByRole("listbox").locator("option:checked")).toHaveText("Earlier");
  await bookmark.getByRole("button", { name: "Rename", exact: true }).click();
  const rename = page.getByRole("dialog", { name: "Rename object: Earlier", exact: true });
  await rename.getByLabel("New name").fill("Renamed");
  await rename.getByRole("button", { name: "OK", exact: true }).click();
  await bookmark.getByRole("button", { name: "Close", exact: true }).last().click();
  await expect(navigator.getByRole("treeitem", { name: "Renamed", exact: true })).toBeVisible();
  await undo.click();
  await expect(earlier).toBeVisible();
  await navigator.getByRole("treeitem", { name: "Bookmarks", exact: true }).click();
  await navigator.getByRole("button", { name: "Delete All Bookmarks", exact: true }).click();
  await expect(
    navigator.getByRole("button", { name: "Delete All Bookmarks", exact: true }),
  ).toBeHidden();
  await undo.click();
  await expect(navigator.getByRole("treeitem", { name: "Bookmarks", exact: true })).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await expect(earlier).toBeVisible();
  await expect(later).toBeVisible();
  await expect(editor).toHaveText("Bookmark positions");
});

test("Writer Navigator moves selected chapters together in the heading root", /** Verifies native tree modifiers, one history action, and retained selection. @param fixtures - Browser test inputs. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer", { waitUntil: "domcontentloaded" });
  const paragraphs = page.locator("[data-writer-paragraph-id]");
  await paragraphs.first().click();
  await page.keyboard.insertText("First");
  await page.keyboard.press("Enter");
  await page.keyboard.insertText("Second");
  await page.keyboard.press("Enter");
  await page.keyboard.insertText("Third");
  const formatting = page.getByRole("toolbar", { name: "Writer formatting toolbar" });
  const style = formatting.getByRole("combobox", { name: "Paragraph style", exact: true });
  for (let index = 0; index < 3; index++) {
    await paragraphs.nth(index).click();
    await formatting.getByRole("button", { name: "Show Paragraph style", exact: true }).click();
    await page
      .locator(`id=${await style.getAttribute("aria-controls")}`)
      .getByRole("option", { name: "Heading 1", exact: true })
      .click();
  }
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  const tree = navigator.getByRole("tree");
  const first = tree.getByRole("treeitem", { name: "First", exact: true });
  const second = tree.getByRole("treeitem", { name: "Second", exact: true });
  await first.click();
  await navigator.getByRole("button", { name: "Content Navigation View" }).click();
  await expect(tree).toHaveAttribute("aria-multiselectable", "true");
  await second.click({ modifiers: ["ControlOrMeta"] });
  await expect(first).toHaveAttribute("aria-selected", "true");
  await expect(second).toHaveAttribute("aria-selected", "true");
  const down = navigator.getByRole("button", { name: "Move Heading Down" });
  await down.click();
  await expect(down).toBeFocused();
  await expect(paragraphs).toHaveText(["Third", "First", "Second"]);
  await expect(first).toHaveAttribute("aria-selected", "true");
  await expect(second).toHaveAttribute("aria-selected", "true");
  await page
    .getByRole("toolbar", { name: "Writer standard toolbar" })
    .getByRole("button", { name: "Undo", exact: true })
    .click();
  await expect(paragraphs).toHaveText(["First", "Second", "Third"]);
});

test("Writer Navigator opens from View and returns the cursor to a native heading", /** Exercises the upstream-shaped Navigator title, controls and outline tree. @param fixtures - Browser test inputs. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer", { waitUntil: "domcontentloaded" });
  const first = page.locator("[data-writer-paragraph-id]").first();
  await first.click();
  await page.keyboard.insertText("Document chapter");
  const style = page
    .getByRole("toolbar", { name: "Writer formatting toolbar" })
    .getByRole("combobox", { name: "Paragraph style", exact: true });
  await style
    .locator("..")
    .getByRole("button", { name: "Show Paragraph style", exact: true })
    .click();
  const stylePopup = page.locator(`id=${await style.getAttribute("aria-controls")}`);
  await stylePopup.getByRole("option", { name: "Heading 1", exact: true }).click();
  await first.click();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await page.keyboard.insertText("Other text");

  await openBrowserMenu(page, "View");
  const command = page.getByRole("menuitemcheckbox", { name: "Navigator", exact: true });
  await expect(command).toHaveAttribute("aria-checked", "false");
  await command.click();
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  const heading = navigator.getByRole("treeitem", { name: "Document chapter", exact: true });
  await expect(navigator.getByRole("spinbutton", { name: "Go to page", exact: true })).toHaveValue(
    "1",
  );
  await expect(heading).toBeVisible();
  await heading.dblclick();
  await expect
    .poll(
      /** Reads the live browser caret after the native navigation. @returns Current text. */
      () =>
        page.evaluate(
          /** Reads the painted paragraph containing the browser caret. @returns Text or absence. */
          () =>
            globalThis
              .getSelection()
              ?.focusNode?.parentElement?.closest("[data-writer-paragraph-id]")?.textContent,
        ),
    )
    .toBe("Document chapter");
  await navigator.getByRole("button", { name: "Close Navigator", exact: true }).click();
  await expect(navigator).toBeHidden();
  await page.keyboard.press("F5");
  await expect(navigator).toBeVisible();
  await expect(heading).toBeVisible();
});

/** Creates a heading with a nested child followed by a peer. @param page - Writer workspace. @returns Mounted document paragraphs. */
async function openHeadingBranch(page: Page) {
  await page.goto("/writer", { waitUntil: "domcontentloaded" });
  const paragraphs = page.locator("[data-writer-paragraph-id]");
  await paragraphs.first().click();
  await page.keyboard.insertText("First");
  await page.keyboard.press("Enter");
  await page.keyboard.insertText("Child");
  await page.keyboard.press("Enter");
  await page.keyboard.insertText("Second");
  const style = page
    .getByRole("toolbar", { name: "Writer formatting toolbar" })
    .getByRole("combobox", { name: "Paragraph style", exact: true });
  for (const [index, heading] of ["Heading 1", "Heading 2", "Heading 1"].entries()) {
    await paragraphs.nth(index).click();
    await style
      .locator("..")
      .getByRole("button", { name: "Show Paragraph style", exact: true })
      .click();
    await page
      .locator(`id=${await style.getAttribute("aria-controls")}`)
      .getByRole("option", { name: heading, exact: true })
      .click();
  }
  await page.keyboard.press("F5");
  return paragraphs;
}

for (const keypad of [false, true])
  test(`Writer Navigator branch collapse discards hidden selections keypad=${keypad}`, /** Checks active-row expansion and selection after restoring a branch. @param fixtures - Browser test inputs. @param fixtures.page - Writer window. @returns Completion. */ async ({
    page,
  }) => {
    const paragraphs = await openHeadingBranch(page);
    const panel = page.getByRole("dialog", { name: "Navigator", exact: true });
    const tree = panel.getByRole("tree");
    const first = tree.getByRole("treeitem", { name: "First", exact: true });
    const child = tree.getByRole("treeitem", { name: "Child", exact: true });
    await first.click();
    await first.press("Control+Enter");
    await expect(tree).toHaveAttribute("aria-multiselectable", "true");
    await child.click();
    await first.click({ modifiers: ["ControlOrMeta"] });
    await expect(tree.getByRole("treeitem", { selected: true })).toHaveCount(2);
    await page.keyboard.press(keypad ? "NumpadSubtract" : "ArrowLeft");
    await expect(child).toHaveCount(0, { timeout: 1500 });
    await expect(first).toBeFocused();
    await page.keyboard.press(keypad ? "NumpadAdd" : "ArrowRight");
    await expect(child).toBeVisible();
    await expect(child).toHaveAttribute("aria-selected", "false", { timeout: 1500 });
    await expect(first).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("ArrowRight");
    await expect(first).toBeFocused({ timeout: 1500 });
    await page.keyboard.press("ArrowDown");
    await expect(child).toBeFocused();
    await page.keyboard.press("ArrowLeft");
    await expect(first).toBeFocused();
    await expect(tree.getByRole("treeitem", { selected: true })).toHaveCount(1);
    await expect(paragraphs).toHaveText(["First", "Child", "Second"]);
  });

test("Writer Navigator heading tools move and relevel the selected chapter", /** Uses the real editing surface and heading tools, including movement without sublevels. @param fixtures - Browser test inputs. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  const paragraphs = await openHeadingBranch(page);
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  const tools = navigator.getByRole("toolbar", { name: "Heading Tools" });
  await expect(tools).toBeHidden();
  const first = navigator.getByRole("treeitem", { name: "First", exact: true });
  const child = navigator.getByRole("treeitem", { name: "Child", exact: true });
  await first.click();
  await expect(tools.getByRole("button")).toHaveCount(4);
  await tools.getByRole("button", { name: "Move Heading Down" }).click();
  await expect(paragraphs).toHaveText(["Second", "First", "Child"]);
  await expect(first).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ControlOrMeta+z");
  await expect(paragraphs).toHaveText(["First", "Child", "Second"]);
  await tools
    .getByRole("button", { name: "Move Heading Down" })
    .click({ modifiers: ["ControlOrMeta"] });
  await expect(paragraphs).toHaveText(["Child", "Second", "First"]);
  await page.keyboard.press("ControlOrMeta+z");
  await expect(paragraphs).toHaveText(["First", "Child", "Second"]);
  await tools.getByRole("button", { name: "Demote Outline Level" }).click();
  const outlineLevel = navigator.getByRole("button", { name: "Show Up to Outline Level" });
  await expect(outlineLevel).toBeVisible({ timeout: 2000 });
  await expectCommandImages(outlineLevel);
  await expect(outlineLevel).toHaveText("");
  const levels = page.getByRole("menu", { name: "Show Up to Outline Level" });
  await outlineLevel.press("ArrowDown");
  await expect(levels.getByRole("menuitemradio")).toHaveCount(10);
  await expect(levels.getByRole("menuitemradio", { name: "10" })).toHaveAttribute(
    "aria-checked",
    "true",
  );
  await page.keyboard.press("Escape");
  await expect(levels).toHaveCount(0);
  await expect(outlineLevel).toBeFocused();
  await outlineLevel.click();
  await levels.getByRole("menuitemradio", { name: "2", exact: true }).click();
  await expect(child).toBeHidden();
  await tools.getByRole("button", { name: "Promote Outline Level" }).click();
  await expect(child).toBeVisible();
});

test("Writer Navigator context menus change tracking and keep native preferences after reload", /** Exercises row-specific checkboxes, a keyboard submenu and browser persistence. @param fixtures - Browser test inputs. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer", { waitUntil: "domcontentloaded" });
  const editor = page.getByRole("textbox", { name: "Writer document text" });
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  const context = page.getByRole("menu", { name: "Navigator context menu" });
  const headings = navigator.getByRole("treeitem", { name: "Headings", exact: true });
  const tableTracking = context.getByRole("menuitemcheckbox", { name: "Table Tracking" });
  const bookmarkTracking = context.getByRole("menuitemcheckbox", { name: "Bookmark Tracking" });
  const outlineTracking = context.getByRole("menuitem", { name: "Outline Tracking" });
  const outlineMenu = context.getByRole("menu", { name: "Outline Tracking menu" });
  await editor.click();
  await page.keyboard.press("F5");
  await headings.press("Shift+F10");
  await expect(context).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(outlineTracking).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(outlineMenu.getByRole("menuitemradio", { name: "Default" })).toHaveAttribute(
    "aria-checked",
    "true",
  );
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expect(headings).toBeFocused();
  await expect(context).toBeHidden();
  for (const [category, toggle] of [
    ["Tables", tableTracking],
    ["Bookmarks", bookmarkTracking],
  ] as const) {
    const row = navigator.getByRole("treeitem", { name: category, exact: true });
    await row.click({ button: "right" });
    await expect(outlineTracking).toHaveCount(0);
    await expect(toggle).toHaveAttribute("aria-checked", "true");
    await toggle.click();
    await expect(row).toBeFocused();
  }
  await page.reload({ waitUntil: "domcontentloaded" });
  await editor.click();
  await page.keyboard.press("F5");
  for (const [category, toggle] of [
    ["Tables", tableTracking],
    ["Bookmarks", bookmarkTracking],
  ] as const) {
    await navigator
      .getByRole("treeitem", { name: category, exact: true })
      .click({ button: "right" });
    await expect(toggle).toHaveAttribute("aria-checked", "false");
    await page.keyboard.press("Escape");
    await expect(context).toBeHidden();
    await expect(navigator).toBeVisible();
  }
  await headings.click({ button: "right" });
  await outlineTracking.click();
  await expect(outlineMenu.getByRole("menuitemradio", { name: "Off" })).toHaveAttribute(
    "aria-checked",
    "true",
  );
});

test("Writer Navigator context commands share heading undo and the persistent outline level", /** Uses the native edit surface, two heading branches and the contextual outline control. @param fixtures - Browser test inputs. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer", { waitUntil: "domcontentloaded" });
  const paragraphs = page.locator("[data-writer-paragraph-id]");
  const editor = page.getByRole("textbox", { name: "Writer document text" });
  await paragraphs.first().click();
  for (const [index, text] of ["Chapter A", "Section A", "Chapter B"].entries()) {
    if (index > 0) await page.keyboard.press("Enter");
    await page.keyboard.insertText(text);
  }
  const toolbar = page.getByRole("toolbar", { name: "Writer formatting toolbar" });
  const style = toolbar.getByRole("combobox", { name: "Paragraph style", exact: true });
  for (const [index, heading] of ["Heading 1", "Heading 2", "Heading 1"].entries()) {
    await paragraphs.nth(index).click();
    await toolbar.getByRole("button", { name: "Show Paragraph style", exact: true }).click();
    await page
      .locator(`id=${await style.getAttribute("aria-controls")}`)
      .getByRole("option", { name: heading, exact: true })
      .click();
  }
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  const chapter = navigator.getByRole("treeitem", { name: "Chapter A", exact: true });
  const section = navigator.getByRole("treeitem", { name: "Section A", exact: true });
  const context = page.getByRole("menu", { name: "Navigator context menu" });
  await chapter.click({ button: "right" });
  await context.getByRole("menuitem", { name: "Move Heading Down" }).click();
  await expect(paragraphs).toHaveText(["Chapter B", "Chapter A", "Section A"]);
  await page
    .getByRole("toolbar", { name: "Writer standard toolbar" })
    .getByRole("button", { name: "Undo", exact: true })
    .click();
  await expect(paragraphs).toHaveText(["Chapter A", "Section A", "Chapter B"]);
  await chapter.click({ button: "right" });
  const levelMenu = context.getByRole("menuitem", { name: "Show Up to Outline Level" });
  await levelMenu.click();
  await context.getByRole("menuitemradio", { name: "1", exact: true }).click();
  const level = navigator.getByRole("button", { name: "Show Up to Outline Level" });
  await expect(level).toBeVisible({ timeout: 2000 });
  await level.click();
  await expect(page.getByRole("menuitemradio", { name: "1", exact: true })).toHaveAttribute(
    "aria-checked",
    "true",
  );
  await page.keyboard.press("Escape");
  await expect(section).toBeHidden();
  await page.reload({ waitUntil: "domcontentloaded" });
  await editor.click();
  await page.keyboard.press("F5");
  await expect(level).toBeVisible({ timeout: 2000 });
  await level.click();
  await expect(page.getByRole("menuitemradio", { name: "1", exact: true })).toHaveAttribute(
    "aria-checked",
    "true",
  );
  await page.keyboard.press("Escape");
  const headings = navigator.getByRole("treeitem", { name: "Headings", exact: true });
  await headings.click({ button: "right" });
  await levelMenu.click();
  await expect(context.getByRole("menuitemradio", { name: "1", exact: true })).toHaveAttribute(
    "aria-checked",
    "true",
  );
});

test("Writer Navigator edits an anchored hyperlink and opens and removes a live comment", /** Exercises the native contextual field commands through Chromium. @param fixtures - Browser test inputs. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer", { waitUntil: "domcontentloaded" });
  const editor = page.getByRole("textbox", { name: "Writer document text" });
  await editor.fill("Linked text");
  await editor.press("Home");
  await editor.press("Shift+End");
  const hyperlinkDialog = page.getByRole("dialog", { name: "Hyperlink", exact: true });
  await page.getByRole("button", { name: "Hyperlink", exact: true }).click();
  await hyperlinkDialog.getByLabel("URL").fill("https://example.test/first");
  await hyperlinkDialog.getByRole("button", { name: "Apply" }).click();
  await expect(editor.getByRole("link", { name: "Linked text" })).toHaveAttribute(
    "href",
    "https://example.test/first",
  );
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  const popup = page.getByRole("menu", { name: "Navigator context menu" });
  await navigator
    .getByRole("treeitem", { name: "Linked text", exact: true })
    .click({ button: "right" });
  await expect(popup.getByRole("menuitemcheckbox", { name: "Hyperlink Tracking" })).toBeChecked();
  await popup.getByRole("menuitem", { name: "Edit…", exact: true }).click();
  await expect(hyperlinkDialog.getByLabel("URL")).toHaveValue("https://example.test/first");
  await hyperlinkDialog.getByLabel("URL").fill("https://example.test/updated");
  await hyperlinkDialog.getByRole("button", { name: "Apply" }).click();
  await expect(editor.getByRole("link", { name: "Linked text" })).toHaveAttribute(
    "href",
    "https://example.test/updated",
  );
  await editor.press("End");
  await page.getByRole("button", { name: "Comment", exact: true }).click();
  const comment = page.getByRole("textbox", { name: "Comment — Unknown Author" });
  await expect(comment).toBeFocused();
  await page.keyboard.insertText("Navigator note");
  const noteRow = navigator.getByRole("treeitem", { name: "Navigator note", exact: true });
  await expect(noteRow).toBeVisible();
  await noteRow.click({ button: "right" });
  await expect(popup.getByRole("menuitemcheckbox", { name: "Comment Tracking" })).toBeChecked();
  await popup.getByRole("menuitem", { name: "Edit…", exact: true }).click();
  await expect(comment).toBeFocused();
  await noteRow.click({ button: "right" });
  await popup.getByRole("menuitem", { name: "Delete Comment", exact: true }).click();
  await expect(noteRow).toHaveCount(0);
  await expect(comment).toHaveCount(0);
});

test("Writer Navigator remembers the selected category and its natural display order", /** Verifies the native root and sort controls across a browser reload. @param fixtures - Browser test inputs. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer", { waitUntil: "domcontentloaded" });
  const editor = page.getByRole("textbox", { name: "Writer document text" });
  const paragraphs = page.locator("[data-writer-paragraph-id]");
  const formatting = page.getByRole("toolbar", { name: "Writer formatting toolbar" });
  const style = formatting.getByRole("combobox", { name: "Paragraph style", exact: true });
  await editor.click();
  for (const [index, title] of ["Heading 10", "Heading 2"].entries()) {
    if (index > 0) await page.keyboard.press("Enter");
    await page.keyboard.insertText(title);
    await formatting.getByRole("button", { name: "Show Paragraph style", exact: true }).click();
    await page
      .locator(`id=${await style.getAttribute("aria-controls")}`)
      .getByRole("option", { name: "Heading 1", exact: true })
      .click();
  }
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  const headings = navigator.getByRole("treeitem", { name: "Headings", exact: true });
  const root = navigator.getByRole("button", { name: "Content Navigation View" });
  const sort = page.getByRole("menuitemcheckbox", { name: "Display Alphabetically" });
  await headings.click({ button: "right" });
  await expect(sort).not.toBeChecked();
  await sort.click();
  await expect(navigator.getByRole("treeitem", { name: /^Heading [0-9]/u })).toHaveText([
    "Heading 2",
    "Heading 10",
  ]);
  await expect(paragraphs).toHaveText(["Heading 10", "Heading 2"]);
  await root.click();
  await expect(root).toHaveAttribute("aria-pressed", "true");
  await expect(navigator.getByRole("treeitem", { name: "Tables", exact: true })).toHaveCount(0);
  await page.reload({ waitUntil: "domcontentloaded" });
  await editor.click();
  await page.keyboard.press("F5");
  await expect(root).toHaveAttribute("aria-pressed", "true");
  await expect(navigator.getByRole("treeitem", { name: "Tables", exact: true })).toHaveCount(0);
  await headings.click({ button: "right" });
  await expect(sort).toBeChecked();
  await sort.press("Escape");
  await root.click();
  await expect(navigator.getByRole("treeitem", { name: "Tables", exact: true })).toBeVisible();
});

test("Writer Navigator moves to the next heading through Navigate By", /** Selects the native heading mode and verifies cursor movement, wrapping, and focus. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer", { waitUntil: "domcontentloaded" });
  const paragraphs = page.locator("[data-writer-paragraph-id]");
  await paragraphs.first().click();
  await page.keyboard.insertText("Starting heading");
  await page.keyboard.press("Enter");
  await page.keyboard.insertText("Following heading");
  const formatting = page.getByRole("toolbar", { name: "Writer formatting toolbar" });
  const style = formatting.getByRole("combobox", { name: "Paragraph style", exact: true });
  for (const index of [0, 1]) {
    await paragraphs.nth(index).click();
    await formatting.getByRole("button", { name: "Show Paragraph style", exact: true }).click();
    await page
      .locator(`id=${await style.getAttribute("aria-controls")}`)
      .getByRole("option", { name: "Heading 1", exact: true })
      .click();
  }
  await paragraphs.first().click();
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  const chooser = navigator.getByRole("combobox", { name: "Navigate By", exact: true });
  expect(await chooser.locator("option:checked").textContent()).toBe("Page");
  await chooser.selectOption({ label: "Heading" });
  await expect(navigator.getByRole("spinbutton", { name: "Go to page" })).toHaveCount(0);
  const next = navigator.getByRole("button", { name: "Next heading", exact: true });
  await next.click();
  await expect(page.locator("[data-writer-editing-host]")).toBeFocused();
  await expect(navigator.getByRole("treeitem", { name: "Following heading" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await next.click();
  await expect(navigator.getByRole("treeitem", { name: "Starting heading" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await navigator.getByRole("button", { name: "Previous heading", exact: true }).click();
  await expect(navigator.getByRole("treeitem", { name: "Following heading" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
});

test("Writer Navigator wraps physical page scrolling without moving the caret", /** Exercises the real viewport and verifies the separate document cursor. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 750 });
  await page.goto("/writer", { waitUntil: "domcontentloaded" });
  const editor = page.getByRole("textbox", { name: "Writer document text" });
  await editor.fill("First page");
  await editor.press("End");
  await page.getByRole("button", { name: "Page Break", exact: true }).click();
  await page.keyboard.insertText("Second page");
  const paragraphs = page.locator("[data-writer-paragraph-id]");
  await paragraphs.first().click();
  await editor.press("Home");
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  const pageNumber = navigator.getByRole("spinbutton", { name: "Go to page" });
  const next = navigator.getByRole("button", { name: "Next page", exact: true });
  await expect(pageNumber).toHaveValue("1");
  await next.click();
  await expect(pageNumber).toHaveValue("2");
  await expect
    .poll(
      /** Reads the current browser caret's model paragraph after viewport-only navigation. @returns Caret text. */
      () =>
        page.evaluate(
          /** Reads the current paragraph from the browser Selection. @returns Caret text or absence. */
          () =>
            getSelection()?.focusNode?.parentElement?.closest("[data-writer-paragraph-id]")
              ?.textContent,
        ),
    )
    .toBe("First page");
  await next.click();
  await expect(pageNumber).toHaveValue("1");
});

test("Writer Navigator selects, edits, renames and deletes a table", /** Uses the native table context commands and restores the original table with Undo. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer", { waitUntil: "domcontentloaded" });
  await page.getByRole("textbox", { name: "Writer document text" }).fill("Body text");
  await page.getByRole("button", { name: "Insert Table", exact: true }).click();
  await page
    .getByLabel("Table size")
    .locator("..")
    .getByRole("button", { name: "More Options" })
    .click();
  await page
    .getByRole("dialog", { name: "Insert Table" })
    .getByRole("button", { name: "Insert", exact: true })
    .click();
  const cell = page.getByLabel("Row 1 column 1 paragraph 1", { exact: true });
  await cell.click();
  await page.keyboard.insertText("Retained cell");
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  const context = page.getByRole("menu", { name: "Navigator context menu" });
  const row = navigator.getByRole("treeitem", { name: "Table1", exact: true });
  await row.click({ button: "right" });
  await context.getByRole("menuitem", { name: "Select", exact: true }).click();
  const table = page.getByRole("table", { name: "Table1", exact: true });
  await expect(table.locator('[data-writer-editor-selected="true"]').first()).toBeVisible();
  await row.click({ button: "right" });
  await context.getByRole("menuitem", { name: "Edit…", exact: true }).click();
  const properties = page.getByRole("dialog", { name: "Table Properties", exact: true });
  await expect(properties).toBeVisible();
  await properties.getByRole("button", { name: "Cancel", exact: true }).click();
  await row.click({ button: "right" });
  await context.getByRole("menuitem", { name: "Rename", exact: true }).click();
  const name = navigator.getByRole("textbox", { name: "Table name", exact: true });
  await name.fill("Totals");
  await name.press("Enter");
  const renamed = navigator.getByRole("treeitem", { name: "Totals", exact: true });
  await expect(renamed).toBeVisible();
  await renamed.click({ button: "right" });
  await context.getByRole("menuitem", { name: "Delete Table", exact: true }).click();
  await expect(renamed).toHaveCount(0);
  await expect(page.getByRole("table", { name: "Totals", exact: true })).toHaveCount(0);
  await page
    .getByRole("toolbar", { name: "Writer standard toolbar" })
    .getByRole("button", { name: "Undo", exact: true })
    .click();
  await expect(renamed).toBeVisible();
  await expect(cell).toHaveText("Retained cell");
  await renamed.click();
  await page.keyboard.press("Shift+Delete");
  await expect(renamed).toBeVisible();
  await page.keyboard.press("Delete");
  await expect(renamed).toHaveCount(0, { timeout: 2500 });
  await page
    .getByRole("toolbar", { name: "Writer standard toolbar" })
    .getByRole("button", { name: "Undo", exact: true })
    .click();
  await expect(renamed).toBeVisible();
  await expect(cell).toHaveText("Retained cell");
});

test("Writer Navigator selects and traverses actual inline images, then renames and deletes them", /** Drives the native image rows and directional controls through Chromium. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  const fixture = fileURLToPath(
    new URL(
      "../../../vendor/libreoffice-reference/sw/qa/extras/ooxmlexport/data/n783638.docx",
      import.meta.url,
    ),
  );
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open" }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles(fixture);
  const images = page.locator("[data-writer-inline-graphic]");
  await expect(images).toHaveCount(2, { timeout: 20000 });
  const name = await images.first().getAttribute("data-writer-inline-graphic");
  expect(name).toBeTruthy();
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  await expect(navigator.getByRole("treeitem", { name: "Images", exact: true })).toBeVisible();
  await navigator.getByRole("treeitem", { name: name ?? "", exact: true }).dblclick();
  await expect(images.first()).toHaveAttribute("data-writer-object-selected", "");
  await navigator
    .getByRole("combobox", { name: "Navigate By", exact: true })
    .selectOption({ label: "Images" });
  await navigator.getByRole("button", { name: "Next graphic", exact: true }).click();
  await expect(images.last()).toHaveAttribute("data-writer-object-selected", "");
  await expect(images.first()).not.toHaveAttribute("data-writer-object-selected", "");
  await navigator.getByRole("button", { name: "Previous graphic", exact: true }).click();
  await expect(images.first()).toHaveAttribute("data-writer-object-selected", "");
  const alignmentBefore = await images.first().evaluate(
    /** Reads the loaded image's baseline geometry. @param element - Native inline portion. @returns Computed alignment. */
    (element) => getComputedStyle(element).verticalAlign,
  );
  await page.keyboard.press("Shift+F10");
  const align = page.getByRole("menuitem", { name: "Align Objects", exact: true });
  await align.focus();
  await align.press("ArrowRight");
  const alignment = page.getByRole("menu", { name: "Align Objects menu" });
  await expect(
    alignment.getByRole("menuitemcheckbox", { name: "Left", exact: true }),
  ).toBeDisabled();
  await alignment.getByRole("menuitem", { name: "Base line at bottom", exact: true }).click();
  await expect(images.first()).not.toHaveCSS("vertical-align", alignmentBefore);
  await page
    .getByRole("toolbar", { name: "Writer standard toolbar" })
    .getByRole("button", { name: "Undo", exact: true })
    .click();
  await expect(images.first()).toHaveCSS("vertical-align", alignmentBefore);
  await navigator.getByRole("treeitem", { name: name ?? "", exact: true }).dblclick();
  await page.keyboard.press("Escape");
  await expect(images.first()).not.toHaveAttribute("data-writer-object-selected", "");
  const imageRow = navigator.getByRole("treeitem", { name: name ?? "", exact: true });
  const menu = page.getByRole("menu", { name: "Navigator context menu" });
  await imageRow.click({ button: "right" });
  await menu.getByRole("menuitem", { name: "Rename", exact: true }).click();
  const field = navigator.getByRole("textbox", { name: "Image name", exact: true });
  await field.fill("Renamed image");
  await field.press("Enter");
  const renamed = navigator.getByRole("treeitem", { name: "Renamed image", exact: true });
  await expect(renamed).toBeVisible();
  await expect(page.locator('[data-writer-inline-graphic="Renamed image"]')).toHaveCount(1);
  await renamed.click({ button: "right" });
  await menu.getByRole("menuitem", { name: "Delete Image", exact: true }).click();
  await expect(images).toHaveCount(1);
  const undo = page
    .getByRole("toolbar", { name: "Writer standard toolbar" })
    .getByRole("button", { name: "Undo", exact: true });
  await undo.click();
  await expect(renamed).toBeVisible();
  await expect(images).toHaveCount(2);
  await expect(page.locator('[data-writer-inline-graphic="Renamed image"]')).toHaveAttribute(
    "data-writer-object-selected",
    "",
  );
  const category = navigator.getByRole("treeitem", { name: "Images", exact: true });
  await category.click({ button: "right" });
  await menu.getByRole("menuitem", { name: "Delete All Images", exact: true }).click();
  await expect(images).toHaveCount(0);
  await undo.click();
  await expect(images).toHaveCount(2);
});

test("Writer uses the selected image Wrap menu and native undo", /** Exercises the original graphic popup and its undoable wrap mode. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  const fixture = fileURLToPath(
    new URL(
      "../../../vendor/libreoffice-reference/sw/qa/extras/ooxmlexport/data/tdf134114_allowOverlap.docx",
      import.meta.url,
    ),
  );
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles(fixture);
  const picture = page.locator("[data-writer-graphic-fly]").first();
  await expect(picture.getByRole("img")).toBeVisible({ timeout: 20000 });
  const name = await picture.getAttribute("data-writer-graphic-fly");
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  const imageEntry = navigator.getByRole("treeitem", { name: name ?? "", exact: true });
  await imageEntry.dblclick();
  await expect(picture).toHaveAttribute("data-writer-object-selected", "");
  const menu = page.getByRole("menu", { name: "Writer context menu" });
  const wrap = menu.getByRole("menuitem", { name: "Wrap", exact: true });
  const none = page.getByRole("menuitemcheckbox", { name: "None", exact: true });
  /** Opens the selected object's original Wrap submenu. @returns Completion. */
  async function openImageWrap(): Promise<void> {
    await page.keyboard.press("Shift+F10");
    await wrap.focus();
    await wrap.press("ArrowRight");
  }
  await openImageWrap();
  await expect(none).toHaveAttribute("aria-checked", "false");
  await none.click();
  await openImageWrap();
  await expect(none).toHaveAttribute("aria-checked", "true");
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");
  await page
    .getByRole("toolbar", { name: "Writer standard toolbar" })
    .getByRole("button", { name: "Undo", exact: true })
    .click();
  await imageEntry.dblclick();
  await openImageWrap();
  await expect(none).toHaveAttribute("aria-checked", "false");
});

test("Writer aligns a selected floating image and undoes its native position", /** Exercises the original object alignment popup and position paint. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  const fixture = fileURLToPath(
    new URL(
      "../../../vendor/libreoffice-reference/sw/qa/extras/ooxmlexport/data/tdf134114_allowOverlap.docx",
      import.meta.url,
    ),
  );
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles(fixture);
  const picture = page.locator("[data-writer-graphic-fly]").first();
  const image = picture.getByRole("img");
  await expect(image).toBeVisible({ timeout: 20000 });
  const before = await image.evaluate(
    /** Reads the resolved original device position. @param element - Actual mounted image. @returns Its paint origin. */
    (element) => [element.style.left, element.style.top],
  );
  const name = await picture.getAttribute("data-writer-graphic-fly");
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  await navigator.getByRole("treeitem", { name: name ?? "", exact: true }).dblclick();
  await expect(picture).toHaveAttribute("data-writer-object-selected", "");

  /** Opens the original alignment submenu with the keyboard. @returns Completion. */
  async function openAlignment(): Promise<void> {
    await page.keyboard.press("Shift+F10");
    const align = page.getByRole("menuitem", { name: "Align Objects", exact: true });
    await align.focus();
    await align.press("ArrowRight");
  }
  await openAlignment();
  const submenu = page.getByRole("menu", { name: "Align Objects menu" });
  const horizontal = submenu.getByRole("menuitemcheckbox", { name: "Right", exact: true });
  await horizontal.click();
  await expect(image).not.toHaveCSS("left", before[0] as string);
  await openAlignment();
  await expect(horizontal).toHaveAttribute("aria-checked", "true");
  await submenu.getByRole("menuitem", { name: "Align Bottom to Anchor", exact: true }).click();
  await expect(image).not.toHaveCSS("top", before[1] as string);

  const undo = page
    .getByRole("toolbar", { name: "Writer standard toolbar" })
    .getByRole("button", { name: "Undo", exact: true });
  await undo.click();
  await expect(image).toHaveCSS("top", before[1] as string);
  await undo.click();
  await expect(image).toHaveCSS("left", before[0] as string);
  await expect(picture).toHaveAttribute("data-writer-object-selected", "");
});

test("Writer aligns a selected text frame through the native frame popup", /** Checks native text-frame geometry after an alignment edit and Undo. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  const fixture = fileURLToPath(
    new URL(
      "../../../vendor/libreoffice-reference/sw/qa/extras/ooxmlexport/data/tdf76022_textboxWrap.odt",
      import.meta.url,
    ),
  );
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles(fixture);
  const frame = page.locator("[data-writer-fly-frame]").first();
  await expect(frame).toBeVisible({ timeout: 20000 });
  const top = await frame.evaluate(
    /** Reads the current visual offset. @param element - Mounted text frame. @returns CSS top. */
    (element) => getComputedStyle(element).top,
  );
  const name = await frame.getAttribute("data-writer-fly-frame");
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  await navigator.getByRole("treeitem", { name: name ?? "", exact: true }).dblclick();
  await expect(frame).toHaveAttribute("data-writer-object-selected", "");
  await page.keyboard.press("Shift+F10");
  const align = page.getByRole("menuitem", { name: "Align Objects", exact: true });
  await align.focus();
  await align.press("ArrowRight");
  await page.getByRole("menuitem", { name: "Align Middle to Anchor", exact: true }).click();
  await expect(frame).not.toHaveCSS("top", top);
  await page
    .getByRole("toolbar", { name: "Writer standard toolbar" })
    .getByRole("button", { name: "Undo", exact: true })
    .click();
  await expect(frame).toHaveCSS("top", top);
});

test("Writer opens the native Wrap page from Format for a floating image", /** Exercises the original menu slot, cancellation, persisted wrap settings and Undo. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  const fixture = fileURLToPath(
    new URL(
      "../../../vendor/libreoffice-reference/sw/qa/extras/ooxmlexport/data/tdf134114_allowOverlap.docx",
      import.meta.url,
    ),
  );
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles(fixture);
  const picture = page.locator("[data-writer-graphic-fly]").first();
  await expect(picture.getByRole("img")).toBeVisible({ timeout: 20000 });
  const name = await picture.getAttribute("data-writer-graphic-fly");
  await page.keyboard.press("F5");
  await page
    .getByRole("dialog", { name: "Navigator", exact: true })
    .getByRole("treeitem", { name: name ?? "", exact: true })
    .dblclick();
  await expect(picture).toHaveAttribute("data-writer-object-selected", "");

  const dialog = page.getByRole("dialog", { name: "Image", exact: true });
  await openWrapPage(page);
  await expect(dialog.getByRole("tab", { name: "Wrap", exact: true })).toBeFocused();
  await checkFramePages(dialog);
  await page.keyboard.press("Escape");
  await page.keyboard.press("Shift+F10");
  await page
    .getByRole("menu", { name: "Writer context menu" })
    .getByRole("menuitem", { name: "Image Properties…", exact: true })
    .click();
  await expect(dialog.getByRole("tab", { name: "Crop" })).toBeVisible();
  await checkFramePages(dialog);
  await dialog.getByRole("tab", { name: "Crop", exact: true }).click();
  const edge = dialog.getByRole("spinbutton", { name: "Left", exact: true });
  const previous = await edge.getAttribute("aria-valuenow");
  await edge.press("ArrowDown");
  await expect(edge).not.toHaveAttribute("aria-valuenow", previous ?? "");
  const changed = await edge.getAttribute("aria-valuenow");
  await edge.press("Control+PageDown");
  await expect(dialog.getByRole("tab", { name: "Borders" })).toBeFocused();
  await page.keyboard.press("Control+PageUp");
  await expect(edge).toHaveAttribute("aria-valuenow", changed ?? "");
  await page.keyboard.press("Escape");
  await openWrapPage(page);
  const left = dialog.getByRole("spinbutton", { name: "Left", exact: true });
  const leftBefore = await left.getAttribute("aria-valuetext");
  const bottom = dialog.getByRole("spinbutton", { name: "Bottom", exact: true });
  const bottomBefore = await bottom.getAttribute("aria-valuetext");
  const wrapOff = dialog.getByRole("radio", { name: "Wrap Off", exact: true });
  await expect(wrapOff).not.toBeChecked();
  await left.press("ArrowUp");
  await expect(left).not.toHaveAttribute("aria-valuetext", leftBefore ?? "");
  await dialog.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(left).toHaveAttribute("aria-valuetext", leftBefore ?? "");
  await dialog.getByRole("radio", { name: "Through", exact: true }).check();
  await expect(dialog.getByRole("checkbox", { name: "Contour", exact: true })).toBeDisabled();
  await expect(dialog.getByRole("checkbox", { name: "In background", exact: true })).toBeEnabled();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();

  await openWrapPage(page);
  await expect(wrapOff).not.toBeChecked();
  await expect(bottom).toHaveAttribute("aria-valuetext", bottomBefore ?? "");
  await wrapOff.check();
  await bottom.press("ArrowUp");
  await expect(bottom).not.toHaveAttribute("aria-valuetext", bottomBefore ?? "");
  const bottomAfter = await bottom.getAttribute("aria-valuetext");
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await openWrapPage(page);
  await expect(wrapOff).toBeChecked();
  await expect(bottom).toHaveAttribute("aria-valuetext", bottomAfter ?? "");
  await page.keyboard.press("Escape");
  await page
    .getByRole("toolbar", { name: "Writer standard toolbar" })
    .getByRole("button", { name: "Undo", exact: true })
    .click();
  await openWrapPage(page);
  await expect(wrapOff).not.toBeChecked();
  await expect(bottom).toHaveAttribute("aria-valuetext", bottomBefore ?? "");
});

/** Opens the original Format > Wrap menu command. @param page - Active browser page. @returns Completion. */
async function openWrapPage(page: Page): Promise<void> {
  await openBrowserMenu(page, "Format");
  const wrap = page.getByRole("menuitem", { name: "Wrap", exact: true });
  await wrap.focus();
  await wrap.press("ArrowRight");
  const submenu = page.getByRole("menu", { name: "Wrap menu" });
  await submenu.getByRole("menuitem", { name: "Text Wrap…", exact: true }).click();
}

test("Writer opens the native Wrap page for a text frame", /** Checks the frame dialog family and its edited spacing. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  const fixture = fileURLToPath(
    new URL(
      "../../../vendor/libreoffice-reference/sw/qa/extras/ooxmlexport/data/tdf76022_textboxWrap.odt",
      import.meta.url,
    ),
  );
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles(fixture);
  const frame = page.locator("[data-writer-fly-frame]").first();
  await expect(frame).toBeVisible({ timeout: 20000 });
  const name = await frame.getAttribute("data-writer-fly-frame");
  await page.keyboard.press("F5");
  await page
    .getByRole("dialog", { name: "Navigator", exact: true })
    .getByRole("treeitem", { name: name ?? "", exact: true })
    .dblclick();
  await expect(frame).toHaveAttribute("data-writer-object-selected", "");

  await openWrapPage(page);
  const dialog = page.getByRole("dialog", { name: "Frame", exact: true });
  await expect(dialog.getByRole("tab", { name: "Wrap", exact: true })).toBeFocused();
  await expect(dialog.getByRole("checkbox", { name: "Contour", exact: true })).toHaveCount(0);
  const bottom = dialog.getByRole("spinbutton", { name: "Bottom", exact: true });
  const before = await bottom.getAttribute("aria-valuetext");
  await bottom.press("ArrowUp");
  await expect(bottom).not.toHaveAttribute("aria-valuetext", before ?? "");
  const after = await bottom.getAttribute("aria-valuetext");
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  await openWrapPage(page);
  await expect(bottom).toHaveAttribute("aria-valuetext", after ?? "");
});

test("Writer Navigator keeps the focused category visible at compact sizes", /** Checks modeless tree travel independently of document scrolling. @param fixtures - Browser fixtures. @param fixtures.page - Writer workspace. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  await page.locator("[data-writer-paragraph-id]").first().click();
  await page.keyboard.press("F5");
  const panel = page.getByRole("dialog", { name: "Navigator", exact: true });
  const tree = panel.getByRole("tree");
  const rows = tree.getByRole("treeitem");
  await expect(panel).toHaveCSS("background-color", "rgb(255, 255, 255)");
  for (const [width, height] of [
    [640, 360],
    [320, 600],
    [480, 320],
    [1280, 800],
  ] as const) {
    await page.setViewportSize({ width, height });
    await expect(panel).toBeInViewport({ ratio: 1, timeout: 1800 });
    await expect
      .poll(async () => (await tree.boundingBox())?.height, { timeout: 1600 })
      .toBeGreaterThanOrEqual(72);
    await page.keyboard.press("End");
    await expect(rows.last()).toBeFocused({ timeout: 1800 });
    await expect(rows.last()).toBeInViewport({ ratio: 1, timeout: 1800 });
    await page.keyboard.press("Home");
    await expect(rows.first()).toBeFocused();
    await expect(rows.first()).toBeInViewport({ ratio: 1, timeout: 1800 });
    await page.keyboard.press("ArrowDown");
    await expect(rows.nth(1)).toBeFocused({ timeout: 1800 });
    await expect(rows.nth(1)).toBeInViewport({ ratio: 1, timeout: 1800 });
    await panel
      .getByRole("combobox", { name: "Navigate By" })
      .click({ trial: true, timeout: 1800 });
    expect(await panel.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
  }
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(page.getByLabel("Writer document body", { exact: true })).toBeFocused();
});

for (const mode of ["step", "blur"] as const)
  test(`Writer Navigator page field updates the physical page on ${mode}`, /** Verifies value changes while the input has focus and after it loses focus. @param fixtures - Browser fixtures. @param fixtures.page - Writer view. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/writer");
    const body = page.getByLabel("Writer document body", { exact: true });
    await body.click({ position: { x: 220, y: 130 } });
    await page.keyboard.insertText("First page");
    for (const label of ["Second page", "Third page"]) {
      await page.getByRole("button", { name: "Page Break", exact: true }).click();
      await page.keyboard.insertText(label);
    }
    const sheets = body.locator("[data-writer-page]");
    await expect(sheets).toHaveCount(3);
    await page.keyboard.press("Control+Home");
    await expect(sheets.first()).toBeInViewport();
    await page.keyboard.press("F5");
    const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
    const input = navigator.getByRole("spinbutton", { name: "Go to page" });
    const next = navigator.getByRole("button", { name: "Next page", exact: true });
    await expect(input).toHaveValue("1");
    if (mode === "step") {
      const bounds = await input.boundingBox();
      if (!bounds) throw Error("Missing Navigator spin field");
      await input.click({ position: { x: bounds.width - 10, y: bounds.height * 0.32 } });
      await expect(sheets.nth(1)).toBeInViewport({ timeout: 2000 });
      await input.press("ArrowDown");
      await expect(sheets.first()).toBeInViewport({ timeout: 2000 });
      await input.press("ArrowUp");
      await expect(sheets.nth(1)).toBeInViewport({ timeout: 2000 });
      await expect(input).toBeFocused();
      await expect(input).toHaveValue("2");
      await input.press("PageUp");
      await expect(sheets.last()).toBeInViewport({ timeout: 2000 });
      await expect(input).toHaveValue("3");
      await input.press("ArrowDown");
      await expect(sheets.nth(1)).toBeInViewport({ timeout: 2000 });
      await input.press("PageDown");
      await expect(sheets.first()).toBeInViewport({ timeout: 2000 });
      await expect(input).toHaveValue("1");
    } else {
      await input.fill("99");
      await input.press("Tab");
      await expect(next).toBeFocused({ timeout: 2000 });
      await expect(sheets.last()).toBeInViewport({ timeout: 2000 });
      await expect(input).toHaveValue("3");
      await input.fill("");
      await input.press("Tab");
      await expect(input).toHaveValue("3", { timeout: 2000 });
      await next.click();
      await expect(input).toHaveValue("1", { timeout: 2000 });
      await expect(sheets.first()).toBeInViewport();
      await input.fill("2");
      await input.press("Enter");
      await expect(sheets.nth(1)).toBeInViewport();
      await expect(input).toHaveValue("2");
    }
  });

test("Writer Navigator pages through headings without moving the document", /** Exercises page selection, resize, and independent tree scrolling. @param fixtures - Browser test inputs. @param fixtures.page - Writer workspace. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const body = page.getByLabel("Writer document body", { exact: true });
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  await body.click({ position: { x: 200, y: 130 } });
  for (let i = 1; i <= 40; i++) {
    if (i > 1) await page.keyboard.press("Enter");
    await page.keyboard.insertText("Chapter " + i);
  }
  await page.keyboard.press("ControlOrMeta+a");
  const formatting = page.getByRole("toolbar", { name: "Writer formatting toolbar" });
  const style = formatting.getByRole("combobox", { name: "Paragraph style", exact: true });
  await formatting.getByRole("button", { name: "Show Paragraph style", exact: true }).click();
  await page
    .locator(`id=${await style.getAttribute("aria-controls")}`)
    .getByRole("option", { name: "Heading 1", exact: true })
    .click();
  await page.keyboard.press("Control+End");
  await page.keyboard.press("F5");
  const panel = page.getByRole("dialog", { name: "Navigator", exact: true });
  const tree = panel.getByRole("tree");
  const rows = tree.getByRole("treeitem");
  await tree.getByRole("treeitem", { name: "Chapter 40", exact: true }).click({ timeout: 3000 });
  await panel.getByRole("button", { name: "Content Navigation View" }).click();
  await expect(tree).toHaveAttribute("aria-multiselectable", "true");
  await rows.last().focus();
  for (const height of [650, 440]) {
    await page.setViewportSize({ width: 900, height });
    await page.keyboard.press("End");
    await expect(rows.last()).toBeFocused();
    const before = await canvas.evaluate((el) => el.scrollTop);
    expect(before).toBeGreaterThan(0);
    const step = await tree.evaluate((el) => {
      const style = getComputedStyle(el);
      const height =
        el.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
      const row = el.firstElementChild;
      if (!row) throw new Error("Missing Navigator heading");
      return Math.floor(height / row.getBoundingClientRect().height) - 2;
    });
    expect(step).toBeGreaterThan(0);
    const end = (await rows.count()) - 1;
    await page.keyboard.press("Shift+PageUp");
    await expect(rows.nth(end - step)).toBeFocused({ timeout: 1500 });
    await expect(tree.getByRole("treeitem", { selected: true })).toHaveCount(step + 1);
    await page.keyboard.press("Shift+PageUp");
    await expect(rows.nth(end - 2 * step)).toBeFocused();
    await expect(rows.nth(end - 2 * step)).toBeInViewport({ ratio: 1 });
    await page.keyboard.press("Shift+PageDown");
    await expect(tree.getByRole("treeitem", { selected: true })).toHaveCount(step + 1);
    await page.keyboard.press("PageDown");
    await expect(rows.last()).toBeFocused();
    await expect(rows.last()).toBeInViewport({ ratio: 1 });
    await expect(tree.getByRole("treeitem", { selected: true })).toHaveCount(1);
    await expect(canvas).toHaveJSProperty("scrollTop", before);
  }
});

test("Writer Navigator selection can be cleared without activating the focused heading", /** Exercises keyboard selection from a nested outline. @param fixtures - Browser inputs. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  const paragraphs = await openHeadingBranch(page);
  const tree = page.getByRole("dialog", { name: "Navigator", exact: true }).getByRole("tree");
  const first = tree.getByRole("treeitem", { name: "First", exact: true });
  const selected = tree.getByRole("treeitem", { selected: true });
  await first.click();
  await first.press("Control+Enter");
  await page.keyboard.press("Control+Space");
  await expect(selected).toHaveCount(0);
  for (const key of [
    "Control+NumpadMultiply",
    "Enter",
    "Shift+Enter",
    "Control+Enter",
    "Shift+Space",
    "Control+Shift+Space",
  ]) {
    await page.keyboard.press(key);
    await expect(first).toBeFocused({ timeout: 1500 });
    await expect(first).toHaveAttribute("aria-expanded", "true", { timeout: 1500 });
    await expect(tree).toHaveAttribute("aria-multiselectable", "true");
    await expect(selected).toHaveCount(0, { timeout: 1500 });
  }
  await page.keyboard.press("Control+NumpadDivide");
  await expect(selected).toHaveCount(4, { timeout: 1500 });
  await page.keyboard.press("Control+,");
  await expect(selected).toHaveCount(0);
  await expect(paragraphs).toHaveText(["First", "Child", "Second"]);
});

test("Writer Navigator selection determines which branch collapses", /** Keeps a peer focused until its parent closes. @param fixtures - Browser inputs. @param fixtures.page - Writer window. @returns Completion. */ async ({
  page,
}) => {
  await openHeadingBranch(page);
  const tree = page.getByRole("dialog", { name: "Navigator", exact: true }).getByRole("tree");
  const first = tree.getByRole("treeitem", { name: "First", exact: true });
  const second = tree.getByRole("treeitem", { name: "Second", exact: true });
  await first.click();
  await first.press("Control+Enter");
  await second.click({ modifiers: ["ControlOrMeta"] });
  await expect(tree.getByRole("treeitem", { selected: true })).toHaveCount(2);
  await page.keyboard.press("Control+NumpadMultiply");
  await expect(first).toHaveAttribute("aria-expanded", "false", { timeout: 1500 });
  await expect(second).toBeFocused();
  await expect(second).toHaveAttribute("aria-selected", "true");
  await expect(first).toHaveAttribute("aria-selected", "false");
  await page.keyboard.press("Control+a");
  await page.keyboard.press("Enter");
  await expect(tree.getByRole("treeitem")).toHaveCount(1, { timeout: 1500 });
  await expect(tree.getByRole("treeitem")).toBeFocused();
});
