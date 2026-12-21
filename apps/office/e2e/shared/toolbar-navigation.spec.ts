/** @fileoverview Real horizontal toolbox navigation in both document windows. */
import { expectCommandImages } from "./command-images";
import { expect, test } from "@playwright/test";
for (const suite of ["Writer", "Calc"]) {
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
