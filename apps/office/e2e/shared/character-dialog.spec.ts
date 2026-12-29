/** @fileoverview Checks both native Character notebook hosts in the deployed editors. */
import { expect, test } from "@playwright/test";
import { openBrowserMenu } from "../../test-support/menu-pointer-e2e";

for (const app of ["calc", "writer"] as const) {
  test(
    app + " Character keeps tabs and actions reachable while changing pages",
    /** Exercises the active editor and its character formatting command. @param fixtures - Browser fixtures. @param fixtures.page - Actual view. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/" + app);
      if (app === "calc") {
        await page.getByRole("gridcell", { name: "A1", exact: true }).click();
        await page.keyboard.press("F2");
        await page.getByRole("textbox", { name: "Edit cell A1" }).click({ button: "right" });
        await page.getByRole("menuitem", { name: /^Character/ }).click();
      } else {
        await page.locator("[data-writer-paragraph-id]").first().click();
        await openBrowserMenu(page, "Format");
        await page.getByRole("menuitem", { name: "Character…", exact: true }).click();
      }
      const dialog = page.getByRole("dialog", { name: "Character", exact: true });
      const tabs = dialog.getByRole("tablist").first().getByRole("tab");
      const ok = dialog.getByRole("button", { name: "OK", exact: true });
      await expect(tabs.first()).toBeFocused();
      const count = await tabs.count();
      expect(count).toBeGreaterThanOrEqual(3);
      await expect(dialog).toHaveCSS("background-color", "rgb(255, 255, 255)");
      for (const [width, height] of [
        [320, 600],
        [640, 360],
        [1280, 800],
      ] as const) {
        await page.setViewportSize({ width, height });
        let previousScroll = 0;
        for (let i = 0; i < count; ++i) {
          const tab = tabs.nth(i);
          await expect(tab).toBeFocused();
          await expect(tab).toBeInViewport({ ratio: 1, timeout: 1500 });
          await expect(ok).toBeInViewport({ ratio: 1, timeout: 1500 });
          const content = dialog.locator(".office-dialog-content").first();
          if (width === 320)
            expect(
              await content.evaluate((el) => el.scrollTop),
              (await tab.textContent()) ?? "page",
            ).toBe(0);
          const last = content
            .locator("input:visible,select:visible,button:visible,textarea:visible")
            .last();
          await last.scrollIntoViewIfNeeded({ timeout: 2000 });
          await expect(last).toBeInViewport({ ratio: 1, timeout: 1500 });
          await expect(tab).toBeInViewport({ ratio: 1, timeout: 1500 });
          await expect(ok).toBeInViewport({ ratio: 1, timeout: 1500 });
          expect(
            await content.evaluate((el) => el.scrollWidth - el.clientWidth),
            app + " " + width + " " + (await tab.textContent()),
          ).toBe(0);
          const overflow = await dialog.evaluate(
            /** Checks each page including nested fieldsets. @param el - Panel. @returns Unreachable controls. */ (
              el,
            ) => {
              const bounds = el.getBoundingClientRect();
              return Array.from(el.querySelectorAll("input,select,button,textarea"))
                .filter((control) => {
                  const rect = control.getBoundingClientRect();
                  return (
                    rect.width > 0 && (rect.left < bounds.left - 1 || rect.right > bounds.right + 1)
                  );
                })
                .map((control) => control.outerHTML.slice(0, 100));
            },
          );
          expect(overflow, app + " " + width + " " + (await tab.textContent())).toEqual([]);
          if (i === 1) previousScroll = await content.evaluate((el) => el.scrollTop);
          await page.keyboard.press("ArrowRight");
        }
        if (width === 320) {
          expect(previousScroll).toBeGreaterThan(0);
          await page.keyboard.press("ArrowRight");
          expect(
            await dialog
              .locator(".office-dialog-content")
              .first()
              .evaluate((el) => el.scrollTop),
          ).toBe(previousScroll);
          await page.keyboard.press("ArrowLeft");
        }
      }
      const field = dialog.getByRole("tabpanel").first().locator("input:visible").first();
      await field.focus();
      await page.keyboard.press("ArrowLeft");
      await expect(field).toBeFocused();
      await page.keyboard.press("Control+PageDown");
      await expect(tabs.nth(1)).toBeFocused({ timeout: 1800 });
      await page.keyboard.press("Control+PageUp");
      await expect(tabs.first()).toBeFocused();
      await page.keyboard.press("Control+PageUp");
      await expect(tabs.last()).toBeFocused();
      await page.keyboard.press("ArrowRight");
      await tabs.first().dispatchEvent("keydown", { key: "Tab", ctrlKey: true, shiftKey: true });
      await expect(tabs.last()).toBeFocused();
      await tabs.last().dispatchEvent("keydown", { key: "Tab", ctrlKey: true });
      await expect(tabs.first()).toBeFocused();
      if (app === "calc") {
        const asian = dialog.getByRole("tab", { name: "Asian", exact: true });
        await asian.press("ArrowRight");
        await expect(dialog.getByRole("tab", { name: "Complex", exact: true })).toBeFocused();
        await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
      }
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
    },
  );
}
