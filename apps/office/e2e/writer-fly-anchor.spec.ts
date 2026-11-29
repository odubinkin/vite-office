/** @fileoverview Exercises the production Writer Anchor controllers for selected native flies. */
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";
import { openBrowserMenu } from "../test-support/menu-pointer-e2e";

test("Writer reanchors the selected floating picture as a text character and back", /** Exercises actual Anchor menu radio state, marker paint and native Undo/Redo. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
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
  expect(name).toBeTruthy();
  const floating = page.locator("[data-writer-graphic-fly]").filter({
    has: page.getByRole("img", { name: name ?? "", exact: true }),
  });
  const inline = page.locator("[data-writer-inline-graphic]").filter({
    has: page.getByRole("img", { name: name ?? "", exact: true }),
  });
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  await navigator.getByRole("treeitem", { name: name ?? "", exact: true }).dblclick();
  await expect(picture).toHaveAttribute("data-writer-object-selected", "");

  /** Opens the original popup controller through its document context entry. @returns Completion. */
  async function openAnchor(): Promise<void> {
    await page.keyboard.press("Shift+F10");
    const menu = page.getByRole("menu", { name: "Writer context menu" });
    const anchor = menu.getByRole("menuitem", { name: "Anchor", exact: true });
    await anchor.focus();
    await anchor.press("ArrowRight");
  }
  await openAnchor();
  const submenu = page.getByRole("menu", { name: "Anchor menu", exact: true });
  await expect(
    submenu.getByRole("menuitemradio", { name: "To Frame", exact: true }),
  ).toBeDisabled();
  await submenu.getByRole("menuitemradio", { name: "As Character", exact: true }).click();
  await expect(inline).toHaveAttribute("data-writer-object-selected", "");
  await expect(inline.getByRole("img")).toBeVisible();
  await openAnchor();
  await expect(
    submenu.getByRole("menuitemradio", { name: "As Character", exact: true }),
  ).toHaveAttribute("aria-checked", "true");
  await submenu.getByRole("menuitemradio", { name: "To Character", exact: true }).click();
  await expect(inline).toHaveCount(0);
  await expect(floating).toHaveAttribute("data-writer-object-selected", "");

  const toolbar = page.getByRole("toolbar", { name: "Writer standard toolbar" });
  await toolbar.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(inline).toHaveAttribute("data-writer-object-selected", "");
  await toolbar.getByRole("button", { name: "Redo", exact: true }).click();
  await expect(inline).toHaveCount(0);
  await expect(floating).toHaveAttribute("data-writer-object-selected", "");
});

test("Writer exposes the selected text frame Anchor controller in Format", /** Checks selection admission and real text-frame anchor history. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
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

  await openBrowserMenu(page, "Format");
  const anchor = page.getByRole("menuitem", { name: "Anchor", exact: true });
  await expect(anchor).toBeDisabled();
  await page.keyboard.press("Escape");

  const name = await frame.getAttribute("data-writer-fly-frame");
  await page.keyboard.press("F5");
  await page
    .getByRole("dialog", { name: "Navigator", exact: true })
    .getByRole("treeitem", { name: name ?? "", exact: true })
    .dblclick();
  await expect(frame).toHaveAttribute("data-writer-object-selected", "");

  await openBrowserMenu(page, "Format");
  await anchor.focus();
  await anchor.press("ArrowRight");
  const submenu = page.getByRole("menu", { name: "Anchor menu", exact: true });
  await expect(
    submenu.getByRole("menuitemradio", { name: "To Paragraph", exact: true }),
  ).toHaveAttribute("aria-checked", "true");
  await expect(
    submenu.getByRole("menuitemradio", { name: "As Character", exact: true }),
  ).toBeEnabled();
  await submenu.getByRole("menuitemradio", { name: "To Character", exact: true }).click();
  await expect(frame).toHaveAttribute("data-writer-object-selected", "");
  await openBrowserMenu(page, "Format");
  await anchor.focus();
  await anchor.press("ArrowRight");
  await expect(
    submenu.getByRole("menuitemradio", { name: "To Character", exact: true }),
  ).toHaveAttribute("aria-checked", "true");
  await submenu.getByRole("menuitemradio", { name: "As Character", exact: true }).click();
  await expect(frame).toHaveAttribute("data-writer-inline-text-frame", "");
  await expect(frame).toHaveAttribute("data-writer-object-selected", "");
  const toolbar = page.getByRole("toolbar", { name: "Writer standard toolbar" });
  await toolbar.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(frame).not.toHaveAttribute("data-writer-inline-text-frame");
  await toolbar.getByRole("button", { name: "Redo", exact: true }).click();
  await expect(frame).toHaveAttribute("data-writer-inline-text-frame", "");
});

test("Writer displays and edits the original as-character text frame from ODT", /** Checks visible in-line frame content and editing the original text section. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  const fixture = fileURLToPath(
    new URL(
      "../../../vendor/libreoffice-reference/sw/qa/extras/ooxmlexport/data/textframes.odt",
      import.meta.url,
    ),
  );
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles(fixture);
  const frame = page.locator('[data-writer-inline-text-frame][data-writer-fly-frame="Frame3"]');
  const paragraph = frame.getByRole("textbox").first();
  await expect(paragraph).toContainText("Frame bound", { timeout: 20000 });
  await expect(frame).toHaveCSS("display", "inline-block");
  const logicalPosition = await frame.evaluate(
    /** Reads the native outer marker and its independent editable text section. @param element - Actual inline device. @returns Device structure and reservation. */
    (element) => ({
      markerLength: element.querySelector("[data-writer-inline-fly-marker]")?.textContent?.length,
      parentHeight: element.closest("[data-writer-paragraph-id]")?.getBoundingClientRect().height,
      height: element.getBoundingClientRect().height,
    }),
  );
  expect(logicalPosition.markerLength).toBe(1);
  expect(logicalPosition.parentHeight ?? 0).toBeGreaterThanOrEqual(logicalPosition.height);
  await paragraph.click();
  await page.keyboard.press("End");
  await page.keyboard.insertText(" EDIT");
  await expect(paragraph).toContainText("EDIT");
  await page
    .getByRole("toolbar", { name: "Writer standard toolbar" })
    .getByRole("button", { name: "Undo", exact: true })
    .click();
  await expect(paragraph).not.toContainText("EDIT");
  await expect(frame).toBeVisible();
});

test("Writer switches a nested text fly between frame and text anchors", /** Checks the pinned nested frame, native radio state, and selection history in Chromium. @param fixtures - Browser fixtures. @param fixtures.page - Writer page. @returns Completion. */ async ({
  page,
}) => {
  const fixture = fileURLToPath(
    new URL(
      "../../../vendor/libreoffice-reference/sw/qa/extras/uiwriter/data/tdf169651.odt",
      import.meta.url,
    ),
  );
  await page.goto("/writer");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles(fixture);

  const parent = page.locator('[data-writer-fly-frame="Frame1"]');
  const child = parent.locator('[data-writer-fly-frame="Frame2"]');
  await expect(child).toBeVisible({ timeout: 20000 });
  await expect(child).toHaveCSS("position", "absolute");
  await page.keyboard.press("F5");
  const navigator = page.getByRole("dialog", { name: "Navigator", exact: true });
  await navigator.getByRole("treeitem", { name: "Frame2", exact: true }).dblclick();
  await expect(child).toHaveAttribute("data-writer-object-selected", "");

  /** Opens the selected fly's native Anchor menu. @returns Completion. */
  async function openAnchor(): Promise<void> {
    await openBrowserMenu(page, "Format");
    const anchor = page.getByRole("menuitem", { name: "Anchor", exact: true });
    await anchor.focus();
    await anchor.press("ArrowRight");
  }
  await openAnchor();
  const submenu = page.getByRole("menu", { name: "Anchor menu", exact: true });
  const toFrame = submenu.getByRole("menuitemradio", { name: "To Frame", exact: true });
  await expect(toFrame).toHaveAttribute("aria-checked", "true");
  await submenu.getByRole("menuitemradio", { name: "To Character", exact: true }).click();
  await expect(child).toHaveCSS("position", "relative");

  await openAnchor();
  await expect(toFrame).toBeEnabled();
  await toFrame.click();
  await expect(child).toHaveCSS("position", "absolute");
  const toolbar = page.getByRole("toolbar", { name: "Writer standard toolbar" });
  await toolbar.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(child).toHaveCSS("position", "relative");
  await toolbar.getByRole("button", { name: "Redo", exact: true }).click();
  await expect(child).toHaveCSS("position", "absolute");
  await expect(child).toHaveAttribute("data-writer-object-selected", "");
});
