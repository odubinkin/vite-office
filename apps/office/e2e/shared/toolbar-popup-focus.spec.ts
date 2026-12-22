/** @fileoverview Checks popup focus return to the previous VCL client after pointer activation. */
import { expect, test } from "@playwright/test";

for (const suite of ["writer", "calc"] as const) {
  test(`${suite} mouse palette restores document selection for the next keystroke`, /** Exercises a mouse choice, cancellation and a new outside focus owner. @param fixtures - Browser fixtures. @param fixtures.page - Document page. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/" + suite);
    const writer = suite === "writer";
    const editor = writer
      ? page.getByLabel("Writer document body", { exact: true })
      : page.getByRole("grid");
    const bar = page.getByRole("toolbar", { name: /formatting toolbar$/i });
    const arrow = bar.locator('summary[aria-label="Font Color palette"]');
    if (writer) {
      await editor.click({ position: { x: 220, y: 130 } });
      await page.keyboard.insertText("abc");
      await page.keyboard.press("Shift+ArrowLeft");
    } else await editor.getByRole("gridcell", { name: /^B2(?:\s|$)/ }).click();
    await expect(editor).toBeFocused();
    await arrow.click();
    await bar.getByRole("button", { name: "Font Color #ff0000", exact: true }).click();
    await expect(editor).toBeFocused({ timeout: 1800 });
    await arrow.click();
    await page.keyboard.press("Escape");
    await expect(editor).toBeFocused({ timeout: 1800 });
    if (writer) {
      await page.keyboard.type("Z");
      await expect(editor).toHaveText("abZ", { timeout: 1800 });
    } else {
      await page.keyboard.press("ArrowRight");
      await expect(page.getByRole("textbox", { name: "Name Box" })).toHaveValue("C2", {
        timeout: 1800,
      });
    }
    await arrow.click();
    const size = bar.getByRole("combobox", { name: /^Font Size$/i });
    await size.click();
    await expect(bar.locator("[data-office-palette]")).toHaveCount(0);
    await expect(size).toBeFocused();
  });
}

test("Calc restores the grid after pointer currency and border popups", /** Exercises list acceptance and border popup dismissal. @param fixtures - Browser fixtures. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1800, height: 850 });
  await page.goto("/calc");
  const grid = page.getByRole("grid"),
    bar = page.getByRole("toolbar", { name: "Calc formatting toolbar" });
  await grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ }).click();
  await bar.locator('summary[aria-label="Currency formats"]').click();
  const list = bar.getByRole("listbox", { name: "Currency formats" });
  await expect(list).toBeFocused();
  await list.press("ArrowDown");
  await list.press("Enter");
  await expect(grid).toBeFocused({ timeout: 1800 });
  await bar.locator('summary[aria-label="Borders (Shift to overwrite) presets"]').click();
  await bar.getByRole("button", { name: "Outer Border", exact: true }).click();
  await expect(grid).toBeFocused({ timeout: 1800 });
  await bar.locator('summary[aria-label="Border Style options"]').click();
  await bar.getByRole("button", { name: "Dashed", exact: true }).click();
  await expect(grid).toBeFocused({ timeout: 1800 });
});

for (const name of ["Edit cell A1", "Input line"]) {
  test(`Calc keeps the ${name} selection when a palette takes focus`, /** Restores a live selection through popup cancellation and acceptance. @param fixtures - Browser fixtures. @param fixtures.page - Calc page. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const input = page.getByRole("textbox", { name, exact: true });
    if (name === "Input line") await input.click();
    else await page.getByRole("grid").press("F2");
    await page.keyboard.type("abc");
    await page.keyboard.press("Shift+ArrowLeft");
    const arrow = page.locator('summary[aria-label="Font Color palette"]');
    await arrow.click();
    await page.keyboard.press("Escape");
    await expect(input).toBeFocused({ timeout: 1800 });
    await arrow.click();
    await page.getByRole("button", { name: "Font Color #ff0000", exact: true }).click();
    await expect(input).toBeFocused({ timeout: 1800 });
    await page.keyboard.type("Z");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("gridcell", { name: /^A1(?:\s|$)/ })).toHaveText("abZ", {
      timeout: 1800,
    });
  });
}

for (const suite of ["writer", "calc"] as const) {
  test(`${suite} palette travel preserves the current column until the short final row`, /** Exercises VCL IconView paging and activation. @param fixtures - Browser fixtures. @param fixtures.page - Document page. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/" + suite);
    const bar = page.getByRole("toolbar", { name: /formatting toolbar$/i });
    const font = bar.getByRole("button", { name: "Font Color", exact: true });
    await font.press("ArrowDown");
    const palette = bar.locator("[data-office-palette]");
    await palette.locator("select").selectOption({ label: "LibreOffice" });
    const colors = palette.getByRole("button", { name: /^Font Color #/ });
    await expect(colors).toHaveCount(32);
    await colors.first().press("ArrowRight");
    await page.keyboard.press("PageDown");
    await expect(colors.nth(25)).toBeFocused({ timeout: 1500 });
    await page.keyboard.press("Shift+PageUp");
    await expect(colors.nth(1)).toBeFocused();
    await page.keyboard.press("End");
    await page.keyboard.press("ArrowUp");
    await expect(colors.nth(19)).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowDown");
    await expect(colors.last()).toBeFocused();
    await page.keyboard.press("PageUp");
    await expect(colors.nth(7)).toBeFocused();
    await expect(palette.locator('div.grid button[tabindex="0"]')).toHaveCount(1);
    await page.keyboard.press("Enter");
    await expect(palette).toHaveCount(0);
    await expect(font).toBeFocused();
  });
}

for (const suite of ["writer", "calc"] as const)
  test(
    suite + " opens split palettes on press and holds the main tool for 250 ms",
    /** Checks projection, timing, cancellation and focus on real toolbars. @param fixtures - Browser fixtures. @param fixtures.page - Workspace. @returns Completion. */ async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1900, height: 860 });
      await page.goto("/" + suite);
      const bar = page.getByRole("toolbar", { name: /formatting toolbar$/i });
      const editor =
        suite === "writer"
          ? page.getByLabel("Writer document body", { exact: true })
          : page.getByRole("grid");
      await editor.focus();
      await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
      await page.clock.pauseAt(new Date("2026-01-01T00:00:02Z"));
      const tools: [string, string][] = [["Font Color", "Font Color palette"]];
      if (suite === "calc")
        tools.push(
          ["Background Color", "Background Color palette"],
          ["Currency", "Currency formats"],
          ["Borders (Shift to overwrite)", "Borders (Shift to overwrite) presets"],
          ["Border Style", "Border Style options"],
          ["Border Color", "Border Color palette"],
        );
      for (const [name, caption] of tools) {
        const main = bar.getByRole("button", { name, exact: true });
        if (name === "Border Style") {
          await expect(main).toBeDisabled();
          await bar.locator('summary[aria-label="Borders (Shift to overwrite) presets"]').click();
          await bar.getByRole("button", { name: "Outer Border", exact: true }).click();
          await expect(main).toBeEnabled();
          await main.press("Enter");
          await expect(bar.getByRole("button", { name: "Dashed", exact: true })).toBeVisible({
            timeout: 2000,
          });
          await page.keyboard.press("Escape");
          await expect(main).toBeFocused({ timeout: 2000 });
          await editor.focus();
        }
        const arrow = bar.locator(`summary[aria-label="${caption}"]`);
        const panel = arrow.locator("..").locator(":scope > :last-child:not(summary)");
        await arrow.hover({ timeout: 2500 });
        await page.mouse.down();
        await expect(panel).toBeVisible({ timeout: 1500 });
        await page.mouse.up();
        await expect(panel).toBeVisible();
        await expect(arrow).toHaveCSS("width", "11px");
        expect((await panel.boundingBox())?.x).toBeCloseTo(
          (await main.boundingBox())?.x ?? -100,
          0,
        );
        await page.keyboard.press("Escape");
        await expect(editor).toBeFocused({ timeout: 1500 });
        await main.hover();
        await page.mouse.down();
        await page.clock.runFor(100);
        await page.mouse.move(300, 320);
        await page.mouse.up();
        await page.clock.runFor(200);
        await expect(panel).toHaveCount(0);
        await main.hover();
        await page.mouse.down();
        await page.clock.runFor(249);
        await expect(panel).toHaveCount(0);
        await page.clock.runFor(1);
        await expect(panel).toBeVisible({ timeout: 1500 });
        await page.mouse.up();
        await expect(panel).toBeVisible();
        await page.keyboard.press("Escape");
        await expect(editor).toBeFocused({ timeout: 1500 });
      }
    },
  );
