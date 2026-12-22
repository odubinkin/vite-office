/** @fileoverview Exercises ToolBox dropdown tracking before the opening mouse button is released. */
import { expect, test } from "@playwright/test";
for (const [route, label, menuName] of [
  ["writer", "Field", "Field"],
  ["calc", "Conditional", "Conditional"],
  ["calc", "Symbol", "Symbol"],
  ["calc", "Select AutoSum function", "AutoSum"],
] as const)
  test(
    label + " opens on press and retains the editor on dismissal",
    /** Checks activation, dismissal and drag choice. @param fixtures - Browser fixtures. @param fixtures.page - Office frame. @returns Completion. */ async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1800, height: 900 });
      await page.goto("/" + route);
      const editor =
        route === "writer"
          ? page.getByLabel("Writer document body", { exact: true })
          : page.getByRole("grid");
      const button = page.getByRole("button", { name: label, exact: true });
      const menu = page.getByRole(label === "Symbol" ? "dialog" : "menu", {
        name: menuName,
        exact: true,
      });
      await editor.focus();
      await expect(button.locator('svg[viewBox="0 0 7 4"]')).toBeVisible();
      await expect(button).toHaveCSS(
        "width",
        label === "Select AutoSum function" ? "11px" : "39px",
      );
      await button.hover();
      await page.mouse.down();
      await expect(menu).toBeVisible({ timeout: 2000 });
      await page.mouse.up();
      await expect(menu).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(editor).toBeFocused({ timeout: 2000 });
      await button.click();
      await expect(menu).toBeVisible();
      await button.click();
      await expect(menu).toHaveCount(0, { timeout: 2000 });
      await expect(editor).toBeFocused({ timeout: 2000 });
      if (label === "Conditional" || label === "Symbol") return;
      await button.hover();
      await page.mouse.down();
      await menu
        .getByRole("menuitem", { name: route === "writer" ? "Page Count" : "Average", exact: true })
        .hover({ timeout: 2500 });
      await page.mouse.up();
      await expect(menu).toHaveCount(0, { timeout: 2000 });
      if (route === "writer")
        await expect(editor.locator("[data-writer-field-expansion]")).toHaveText("1", {
          timeout: 2500,
        });
      else
        await expect(page.getByRole("textbox", { name: "Input line" })).toHaveValue(/^=AVERAGE\(/, {
          timeout: 2500,
        });
    },
  );

test("Calc holds Sum for 250 ms without executing its primary action", /** Checks the split button timer, release and cancellation. @param fixtures - Browser fixtures. @param fixtures.page - Calc frame. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.focus();
  const sum = page.getByRole("button", { name: "Sum", exact: true });
  const menu = page.getByRole("menu", { name: "AutoSum" });
  const line = page.getByRole("textbox", { name: "Input line" });
  await sum.hover();
  await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
  await page.clock.pauseAt(new Date("2026-01-01T00:00:02Z"));
  await page.mouse.down();
  await page.clock.runFor(249);
  await expect(menu).toHaveCount(0);
  await page.clock.runFor(1);
  await expect(menu).toBeVisible({ timeout: 2000 });
  await page.mouse.up();
  await expect(menu).toBeVisible();
  await expect(line).toHaveValue("");
  await page.keyboard.press("Escape");
  await expect(grid).toBeFocused();
  await page.mouse.down();
  await page.clock.runFor(100);
  await page.mouse.move(350, 350);
  await page.mouse.up();
  await page.clock.runFor(300);
  await expect(menu).toHaveCount(0);
  await expect(line).toHaveValue("");
  await sum.hover();
  await page.mouse.down();
  await page.clock.runFor(249);
  await page.mouse.up();
  await page.clock.runFor(300);
  await expect(menu).toHaveCount(0);
  await expect(line).toHaveValue(/^=SUM\(/, { timeout: 2000 });
});
