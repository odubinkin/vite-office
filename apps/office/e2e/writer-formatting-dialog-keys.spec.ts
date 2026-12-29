/** @fileoverview Verifies native formatting dialog keyboard,draft and actual frame focus paths in production Chromium. */
import { expect, test } from "@playwright/test";
import { openBrowserMenu, hoverBrowserMenuItem } from "../test-support/menu-pointer-e2e";
import { readFile } from "node:fs/promises";
import { DocumentArchive } from "../src/package/source/zippackage/document-archive";
for (const width of [1280, 390])
  test(`Writer formatting dialog keys width=${width}`, /** Uses actual menus,requests,document and ODT owners. @param fixtures - Fixtures. @param fixtures.page - Actual page. @returns Completion. */ async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on(
      "pageerror",
      /** Records page errors. @param e - Actual error. @returns Nothing. */ (e) => {
        errors.push(e.message);
      },
    );
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/writer");
    const editor = page.getByRole("textbox", { name: "Writer document text", exact: true });
    await editor.fill("Keyboard");
    /** Opens a real Format command. @param name - Native command label. @returns Completion. */ async function format(
      name: RegExp,
    ) {
      await openBrowserMenu(page, "Format");
      await page.getByRole("menuitem", { name }).click();
    }
    await format(/^Paragraph/);
    let dialog = page.getByRole("dialog", { name: "Paragraph", exact: true });
    const spacing = dialog.getByRole("tab", { name: "Indents & Spacing", exact: true }),
      alignment = dialog.getByRole("tab", { name: "Alignment", exact: true }),
      flow = dialog.getByRole("tab", { name: "Text Flow", exact: true }),
      asian = dialog.getByRole("tab", { name: "Asian Typography", exact: true }),
      outline = dialog.getByRole("tab", { name: "Outline & List", exact: true }),
      tabs = dialog.getByRole("tab", { name: "Tabs", exact: true }),
      borders = dialog.getByRole("tab", { name: "Borders", exact: true }),
      area = dialog.getByRole("tab", { name: "Area", exact: true }),
      transparency = dialog.getByRole("tab", { name: "Transparency", exact: true });
    await expect(spacing).toBeFocused();
    if (width === 390) {
      await page.setViewportSize({ width, height: 480 });
      const panel = dialog.getByRole("tabpanel", { name: "Indents & Spacing" });
      await panel.evaluate(
        /** Scrolls the narrow page. @param el - Page panel. @returns Offset. */ (el) =>
          (el.scrollTop = 60),
      );
      await expect(panel).toHaveJSProperty("scrollTop", 60);
      await spacing.press("End");
      await expect(transparency).toBeFocused();
      await expect(dialog.getByRole("tabpanel", { name: "Transparency" })).toHaveJSProperty(
        "scrollTop",
        0,
      );
      await transparency.press("Home");
      await expect(panel).toHaveJSProperty("scrollTop", 60);
      await page.setViewportSize({ width, height: 900 });
    }
    const oldAbove = await dialog
      .getByRole("spinbutton", { name: "Above paragraph (cm)", exact: true })
      .inputValue();
    await dialog
      .getByRole("spinbutton", { name: "Above paragraph (cm)", exact: true })
      .press("Control+PageDown");
    await expect(alignment).toBeFocused();
    await alignment.press("ArrowRight");
    await expect(flow).toBeFocused();
    await flow.press("ArrowRight");
    await expect(asian).toBeFocused();
    await asian.press("ArrowRight");
    await expect(outline).toBeFocused();
    await outline.press("ArrowRight");
    await expect(tabs).toBeFocused();
    await dialog.getByRole("combobox", { name: "Position", exact: true }).fill("1 cm");
    await dialog.getByRole("button", { name: "New", exact: true }).click();
    await dialog.getByRole("combobox", { name: "Position", exact: true }).press("Control+PageDown");
    await expect(borders).toBeFocused();
    await borders.press("ArrowRight");
    await expect(area).toBeFocused();
    await area.press("ArrowRight");
    await expect(transparency).toBeFocused();
    await transparency.press("Control+PageDown");
    await expect(spacing).toBeFocused();
    await expect(
      dialog.getByRole("spinbutton", { name: "Above paragraph (cm)", exact: true }),
    ).toHaveValue(oldAbove);
    await spacing.press("Control+PageUp");
    await expect(transparency).toBeFocused();
    await transparency.press("Control+PageUp");
    await expect(area).toBeFocused();
    await area.press("Control+PageUp");
    await expect(borders).toBeFocused();
    await borders.press("Control+PageUp");
    await expect(tabs).toBeFocused();
    await expect(
      dialog.getByRole("listbox", { name: "Tab stops", exact: true }).locator("option"),
    ).toHaveCount(1);
    await page.screenshot({
      path: `output/playwright/writer-full-checkpoint/VBNV75-tabs-${width}.png`,
    });
    await spacing.click();
    await dialog
      .getByRole("spinbutton", { name: "Above paragraph (cm)", exact: true })
      .fill("1 cm");
    await dialog
      .getByRole("spinbutton", { name: "Above paragraph (cm)", exact: true })
      .press("Enter");
    await expect(dialog).toBeHidden();
    await page.keyboard.type("!");
    await expect(editor).toHaveText("Keyboard!");
    await format(/^Paragraph/);
    dialog = page.getByRole("dialog", { name: "Paragraph", exact: true });
    await dialog
      .getByRole("spinbutton", { name: "Above paragraph (cm)", exact: true })
      .fill("2 cm");
    await dialog.locator("..").click({ position: { x: 2, y: 2 } });
    await expect(dialog).toBeVisible();
    await dialog.press("Escape");
    await expect(dialog).toBeHidden();
    await page.keyboard.type("?");
    await expect(editor).toHaveText("Keyboard!?");
    await format(/^Page Style/);
    dialog = page.getByRole("dialog", { name: "Page Style", exact: true });
    await expect(dialog.getByLabel("Paper format")).toBeFocused();
    await page.setViewportSize({ width, height: 480 });
    const paper = dialog.getByLabel("Paper format");
    const body = dialog.locator(".writer-dialog-content");
    await body.evaluate(
      /** Scrolls the page settings. @param el - Scroll container. @returns Offset. */ (el) =>
        (el.scrollTop = 80),
    );
    await expect(body).toHaveJSProperty("scrollTop", 80);
    await page.keyboard.press("Control+PageDown");
    const areaTab = dialog.getByRole("tab", { name: "Area", exact: true });
    await expect(areaTab).toBeFocused({ timeout: 2000 });
    await expect(body).toHaveJSProperty("scrollTop", 0);
    await areaTab.press("Control+PageUp");
    await expect(body).toHaveJSProperty("scrollTop", 80);
    await expect(dialog.getByRole("tab", { name: "Page", exact: true })).toBeInViewport({
      ratio: 1,
    });
    if (width === 1280) await page.setViewportSize({ width: 640, height: 360 });
    for (const tab of await dialog.getByRole("tablist").first().getByRole("tab").all()) {
      await tab.click();
      await expect(dialog.getByRole("button", { name: "OK", exact: true })).toBeInViewport({
        ratio: 1,
      });
      await expect(body).toBeInViewport({ ratio: 1 });
      expect(
        await body.evaluate(
          /** Measures clipped content. @param el - Scroll region. @returns Excess width. */ (el) =>
            el.scrollWidth - el.clientWidth,
        ),
        await tab.innerText(),
      ).toBe(0);
    }
    await dialog.getByRole("tab", { name: "Page", exact: true }).click();
    await page.setViewportSize({ width, height: 900 });
    await expect(paper).toBeVisible();
    const oldLeft = await dialog
      .getByRole("spinbutton", { name: "Left (cm)", exact: true })
      .inputValue();
    await dialog.getByRole("spinbutton", { name: "Left (cm)", exact: true }).fill("3 cm");
    await dialog.click({ position: { x: 2, y: 2 } });
    await dialog.press("Escape");
    await expect(dialog).toBeHidden();
    await page.keyboard.type("P");
    await expect(editor).toHaveText("Keyboard!?P");
    await format(/^Page Style/);
    dialog = page.getByRole("dialog", { name: "Page Style", exact: true });
    await expect(dialog.getByRole("spinbutton", { name: "Left (cm)", exact: true })).toHaveValue(
      oldLeft,
    );
    await dialog.getByRole("spinbutton", { name: "Left (cm)", exact: true }).fill("3 cm");
    await dialog.getByRole("spinbutton", { name: "Left (cm)", exact: true }).press("Enter");
    await expect(dialog).toBeHidden();
    await page.keyboard.type("S");
    await expect(editor).toHaveText("Keyboard!?PS");
    /** Opens the actual More Breaks submenu. @returns Completion. */ async function breakDialog() {
      await openBrowserMenu(page, "Insert");
      await hoverBrowserMenuItem(
        page,
        page.getByRole("menuitem", { name: "More Breaks", exact: true }),
      );
      await page.getByRole("menuitem", { name: /Manual Break/ }).click();
    }
    await breakDialog();
    dialog = page.getByRole("dialog", { name: "Insert Break", exact: true });
    await expect(dialog.getByRole("radio", { name: "Page break", exact: true })).toBeFocused();
    await dialog.click({ position: { x: 2, y: 2 } });
    await expect(dialog.getByRole("radio", { name: "Page break", exact: true })).toBeFocused();
    await dialog.press("Escape");
    await expect(dialog).toBeHidden();
    await page.keyboard.type("B");
    await expect(editor).toHaveText("Keyboard!?PSB");
    await breakDialog();
    dialog = page.getByRole("dialog", { name: "Insert Break", exact: true });
    await dialog.getByRole("radio", { name: "Page break", exact: true }).press("Enter");
    await expect(dialog).toBeHidden();
    await page.keyboard.type("After");
    await expect(page.getByRole("textbox", { name: "Writer paragraph 2", exact: true })).toHaveText(
      "After",
    );
    const pending = page.waitForEvent("download");
    await openBrowserMenu(page, "File");
    await page.getByRole("menuitem", { name: "Export…", exact: true }).click();
    await page.getByRole("button", { name: "Download ODT", exact: true }).click();
    const file = await (await pending).path();
    if (file === null) throw Error("Missing ODT");
    const zip = await DocumentArchive.open(new Uint8Array(await readFile(file))),
      xml = await zip.readTextEntry("content.xml");
    expect(xml).toContain('fo:margin-top="');
    expect(xml).toContain("style:tab-stop");
    expect(xml).toContain('fo:break-before="page"');
    expect(errors).toEqual([]);
  });
