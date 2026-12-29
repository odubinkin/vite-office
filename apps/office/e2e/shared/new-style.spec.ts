/** @fileoverview Checks shared Sfx name validation and overwrite responses in both editors. */
import { expect, test } from "@playwright/test";
import { openBrowserMenu } from "../../test-support/menu-pointer-e2e";

for (const app of ["calc", "writer"] as const) {
  test(
    app + " New Style warnings isolate the default response and restore the entry",
    /** Checks the live style pool and nested modal layout. @param fixtures - Browser fixtures. @param fixtures.page - Editor tab. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/" + app);
      /** Opens the existing naming command. @returns Completion. */
      async function open() {
        if (app === "calc") {
          await openBrowserMenu(page, "Styles");
          await page
            .getByRole("menuitem", { name: "New Style from Selection", exact: true })
            .click();
        } else {
          await page
            .getByRole("toolbar", { name: "Writer formatting toolbar" })
            .getByRole("button", { name: "New Style from Selection", exact: true })
            .click();
        }
      }
      const dialog = page.getByRole("dialog", { name: "New Style from Selection" });
      const entry = dialog.getByRole("textbox", { name: "Style name" });
      const warning = page.getByRole("alertdialog");
      await open();
      await entry.fill("Draft style");
      await entry.press("Enter");
      await expect(dialog).toBeHidden();
      await open();
      await entry.fill("Draft style");
      await entry.press("Enter");
      const no = warning.getByRole("button", { name: "No", exact: true });
      await expect(no).toBeFocused({ timeout: 3000 });
      await page.keyboard.press("Enter");
      await expect(warning).toBeHidden();
      await expect(entry).toBeFocused();
      await expect(entry).toHaveValue("Draft style");
      await page.setViewportSize({ width: 320, height: 390 });
      await page.addStyleTag({ content: ":root{font-size:20px}" });
      await entry.fill(app === "calc" ? "Default" : "Heading 1");
      await expect(entry).toBeInViewport({ ratio: 1, timeout: 2500 });
      await expect(dialog.getByRole("button", { name: "OK", exact: true })).toBeInViewport({
        ratio: 1,
        timeout: 2500,
      });
      await entry.press("Enter");
      await expect(warning).toHaveCSS("background-color", "rgb(255, 255, 255)");
      const ok = warning.getByRole("button", { name: "OK", exact: true });
      await expect(ok).toBeFocused();
      await expect(ok).toBeInViewport({ ratio: 1 });
      await page.keyboard.press("Tab");
      await expect(ok).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(entry).toBeFocused();
      const option = dialog.getByRole("option", { name: "Draft style" });
      await option.press("Enter");
      await expect(no).toBeFocused();
      await expect(warning).toHaveCSS("background-color", "rgb(255, 255, 255)");
      const yes = warning.getByRole("button", { name: "Yes", exact: true });
      await expect(yes).toBeInViewport({ ratio: 1 });
      await page.keyboard.press("ArrowRight");
      await expect(yes).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(dialog).toBeHidden();
    },
  );
}
