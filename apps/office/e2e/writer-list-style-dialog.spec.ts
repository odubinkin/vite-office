/** @fileoverview Exercises Writer's nested list style dialog through the ordinary Paragraph command. */
import { expect, test } from "@playwright/test";
import { openBrowserMenu } from "../test-support/menu-pointer-e2e";
import { createWriterDocument } from "../src/sw/source/core/doc/doc";
import { applyWriterParagraphList } from "../src/sw/source/core/doc/list";
import { GetNumRuleFromPool } from "../src/sw/source/core/doc/poolfmt-num";
import { writeOdtDocument } from "../src/sw/source/filter/xml/wrtxml";

test("Writer edits a shared named list style without committing the paragraph draft", /** Checks nested focus, cancel, shared updates and history. @param fixtures - Browser fixtures. @param fixtures.page - Chrome page. @returns Completion. */ async ({
  page,
}) => {
  const document = createWriterDocument();
  const first = document.paragraphs[0];
  if (!first) throw new Error("Body is missing.");
  const second = document.nodes.MakeTextNode();
  GetNumRuleFromPool(document, "Numbering 123");
  for (const [node, id] of [
    [first, "First"],
    [second, "Second"],
  ] as const) {
    node.SetText(id);
    applyWriterParagraphList(node, {
      kind: "numbered",
      styleId: "Numbering 123",
      listId: id,
      level: 0,
    });
  }
  const bytes = await writeOdtDocument(document, { title: "List styles" });
  document.Dispose();
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer", exact: true }).click();
  await page.getByLabel("Browse").setInputFiles({
    name: "list-styles.odt",
    mimeType: "application/vnd.oasis.opendocument.text",
    buffer: Buffer.from(bytes),
  });
  const markers = page.locator("[data-writer-list-marker]");
  await expect(markers).toHaveText(["1.", "1."]);
  await page
    .locator("[data-writer-paragraph-id]")
    .filter({ hasText: /^First$/u })
    .click();
  await openBrowserMenu(page, "Format");
  await page.getByRole("menuitem", { name: "Paragraph…", exact: true }).click();
  const paragraph = page.getByRole("dialog", { name: "Paragraph", exact: true });
  await paragraph.getByRole("tab", { name: "Outline & List", exact: true }).click();
  const edit = paragraph.getByRole("button", { name: "Edit Style", exact: true });
  const child = page.getByRole("dialog", { name: "List Style: Numbering 123", exact: true });
  await edit.click();
  await expect(child.getByRole("tab", { name: "General" })).toBeFocused();
  await child.getByRole("tab", { name: "Customize" }).click();
  await child.getByRole("spinbutton", { name: "Start at" }).fill("9");
  await page.setViewportSize({ width: 390, height: 480 });
  await expect(child.getByRole("button", { name: "OK", exact: true })).toBeInViewport({
    ratio: 1,
    timeout: 2000,
  });
  const panel = child.getByRole("tabpanel");
  await panel.evaluate(
    /** Scrolls the custom settings. @param el - Active page. @returns Offset. */ (el) =>
      (el.scrollTop = 60),
  );
  await expect(panel).toHaveJSProperty("scrollTop", 60);
  await page.keyboard.press("Control+PageDown");
  await expect(child.getByRole("tab", { name: "General" })).toBeFocused();
  await expect(panel).toHaveJSProperty("scrollTop", 0);
  await page.keyboard.press("End");
  await expect(panel).toHaveJSProperty("scrollTop", 60);
  await expect(child.getByRole("spinbutton", { name: "Start at" })).toHaveValue("9");
  for (const size of [
    { width: 390, height: 480 },
    { width: 640, height: 360 },
  ]) {
    await page.setViewportSize(size);
    for (const tab of await child.getByRole("tablist").first().getByRole("tab").all()) {
      await tab.click();
      await expect(child.getByRole("button", { name: "OK", exact: true })).toBeInViewport({
        ratio: 1,
      });
      await expect(panel).toBeInViewport({ ratio: 1 });
      expect(
        await panel.evaluate(
          /** Measures clipped content. @param el - Scroll region. @returns Excess width. */ (el) =>
            el.scrollWidth - el.clientWidth,
        ),
        await tab.innerText(),
      ).toBe(0);
    }
  }
  await page.setViewportSize({ width: 1280, height: 900 });
  await child.press("Escape");
  await expect(edit).toBeFocused();
  await expect(markers).toHaveText(["1.", "1."]);

  await edit.click();
  await child.getByRole("tab", { name: "Ordered", exact: true }).click();
  await child.getByRole("button", { name: "I.", exact: true }).click();
  await child.getByRole("tab", { name: "Customize" }).click();
  await child.getByRole("spinbutton", { name: "Start at" }).fill("8");
  await child.getByRole("button", { name: "Apply", exact: true }).click();
  await expect(child).toBeVisible();
  await expect(markers).toHaveText(["VIII.", "VIII."]);
  await child.getByRole("button", { name: "OK", exact: true }).click();
  await expect(edit).toBeFocused();
  await paragraph.getByRole("button", { name: "Cancel", exact: true }).click();
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(markers).toHaveText(["1.", "1."]);
  await page.getByRole("button", { name: "Redo", exact: true }).click();
  await expect(markers).toHaveText(["VIII.", "VIII."]);

  await openBrowserMenu(page, "Format");
  await page.getByRole("menuitem", { name: "Paragraph…", exact: true }).click();
  await paragraph.getByRole("tab", { name: "Outline & List", exact: true }).click();
  await edit.click();
  await child.getByRole("tab", { name: "Image", exact: true }).click();
  await expect(child.getByRole("button", { name: "Add and Resize" })).toBeVisible();
  await child.locator('input[type="file"]').setInputFiles({
    name: "test-bullet.png",
    mimeType: "image/png",
    buffer: Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAACgAAAAUCAYAAAD/Rn+7AAAAM0lEQVR4nO3OMQ0AAAjAMCQhGj1YAhVkHDv6N7pyPgs6YNAgHTBokA4YNEgHDBqkAwavLZKHN5nQxmcYAAAAAElFTkSuQmCC",
      "base64",
    ),
  });
  const customImage = child
    .getByRole("button", { name: "test-bullet", exact: true })
    .locator("img");
  await expect(customImage).toHaveJSProperty("naturalWidth", 30);
  await expect(customImage).toHaveJSProperty("naturalHeight", 15);
  await child.getByRole("button", { name: "circle-green", exact: true }).dblclick();
  await expect(edit).toBeFocused();
  const images = markers.locator("img");
  await expect(images).toHaveCount(2);
  await expect(images.first()).toHaveCSS("width", "16px");
  await paragraph.getByRole("button", { name: "Cancel", exact: true }).click();
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(markers).toHaveText(["VIII.", "VIII."]);
  await page.getByRole("button", { name: "Redo", exact: true }).click();
  await expect(images).toHaveCount(2);

  await openBrowserMenu(page, "Format");
  await page.getByRole("menuitem", { name: "Paragraph…", exact: true }).click();
  await paragraph.getByRole("tab", { name: "Outline & List", exact: true }).click();
  await edit.click();
  await child.getByRole("tab", { name: "Customize", exact: true }).click();
  await child.getByRole("checkbox", { name: "Keep ratio", exact: true }).check();
  const width = child.getByRole("spinbutton", { name: "Width", exact: true });
  await width.fill("0.5 in");
  await width.blur();
  await child
    .getByRole("combobox", { name: "Alignment", exact: true })
    .selectOption({ label: "Bottom of line" });
  await child.getByRole("button", { name: "OK", exact: true }).click();
  await expect(images.first()).toHaveCSS("width", "48px");
  await expect(images.first()).toHaveCSS("height", "48px");
  await expect(images.first()).toHaveCSS("vertical-align", "bottom");
  await paragraph.getByRole("button", { name: "Cancel", exact: true }).click();
});

test("Writer renames a custom list style and preserves the open Paragraph draft", /** Verifies model updates and the General page error and focus lifecycle. @param fixtures - Browser fixtures. @param fixtures.page - Chrome page. @returns Completion. */ async ({
  page,
}) => {
  const document = createWriterDocument();
  const node = document.paragraphs[0];
  if (!node) throw new Error("Body is missing.");
  node.SetText("Custom list paragraph");
  applyWriterParagraphList(node, {
    kind: "numbered",
    styleId: "Custom list",
    listId: "custom",
    level: 0,
  });
  const bytes = await writeOdtDocument(document, { title: "Custom list styles" });
  document.Dispose();
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer", exact: true }).click();
  await page.getByLabel("Browse").setInputFiles({
    name: "custom-list.odt",
    mimeType: "application/vnd.oasis.opendocument.text",
    buffer: Buffer.from(bytes),
  });
  await page
    .locator("[data-writer-paragraph-id]")
    .filter({ hasText: /^Custom list paragraph$/u })
    .click();
  await openBrowserMenu(page, "Format");
  await page.getByRole("menuitem", { name: "Paragraph…", exact: true }).click();
  const parent = page.getByRole("dialog", { name: "Paragraph", exact: true });
  await parent.getByRole("tab", { name: "Outline & List", exact: true }).click();
  await parent.getByRole("combobox", { name: "Outline level", exact: true }).selectOption("2");
  const edit = parent.getByRole("button", { name: "Edit Style", exact: true });
  await edit.click();
  const child = page.getByRole("dialog", { name: "List Style: Custom list", exact: true });
  const name = child.getByRole("textbox", { name: "Name", exact: true });
  await expect(name).toBeFocused();
  await name.fill("Numbering 123");
  await name.press("Control+PageDown");
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await expect(name).toBeFocused();
  await name.fill("  Renamed list");
  await child.getByRole("button", { name: "OK", exact: true }).click();
  await expect(edit).toBeFocused();
  await expect(parent.getByRole("combobox", { name: "List style", exact: true })).toHaveValue(
    "Renamed list",
  );
  await expect(parent.getByRole("combobox", { name: "Outline level", exact: true })).toHaveValue(
    "2",
  );
  await parent.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(page.locator("[data-writer-list-marker]")).toHaveText("1.");
  const editor = page.getByLabel("Writer document body", { exact: true });
  await editor.press("F11");
  const sidebar = page.getByRole("complementary", { name: "Writer styles sidebar" });
  await sidebar.getByRole("button", { name: "List Styles", exact: true }).click();
  const list = sidebar.getByRole("listbox", { name: "List Styles" });
  await list.getByRole("option", { name: "No List", exact: true }).dblclick();
  await expect(page.locator("[data-writer-list-marker]")).toHaveCount(0);
  await list.getByRole("option", { name: "Renamed list", exact: true }).click();
  await list.press("Shift+F10");
  await page
    .getByRole("menu", { name: "Style context menu" })
    .getByRole("menuitem", { name: "Edit Style..." })
    .click();
  const standalone = page.getByRole("dialog", { name: "List Style: Renamed list", exact: true });
  await standalone.getByRole("textbox", { name: "Name", exact: true }).fill("Sidebar name");
  await standalone.getByRole("button", { name: "OK", exact: true }).click();
  await expect(list).toBeFocused();
  await expect(list.getByRole("option", { name: "Sidebar name", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page.locator("[data-writer-list-marker]")).toHaveCount(0);
});
