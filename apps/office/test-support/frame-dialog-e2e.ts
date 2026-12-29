/** @fileoverview Checks the connected Writer frame and image notebooks. */
import { expect, type Locator } from "@playwright/test";

/** Exercises all pages before restoring the original selection and viewport. @param dialog - Open properties dialog. @returns Completion. */
export async function checkFramePages(dialog: Locator): Promise<void> {
  const page = dialog.page(),
    viewport = page.viewportSize();
  const strip = dialog.getByRole("tablist").first(),
    body = dialog.getByRole("tabpanel").first();
  const initial = await strip.getByRole("tab", { selected: true }).innerText();
  for (const size of [
    { width: 390, height: 480 },
    { width: 640, height: 360 },
  ]) {
    await page.setViewportSize(size);
    for (const tab of await strip.getByRole("tab").all()) {
      await tab.click();
      await expect(dialog.getByRole("button", { name: "OK", exact: true })).toBeInViewport({
        ratio: 1,
      });
      await expect(body).toBeInViewport({ ratio: 1 });
      expect
        .soft(
          await body.evaluate(
            /** Measures excess width. @param el - Active panel. @returns Overflow. */ (el) =>
              el.scrollWidth - el.clientWidth,
          ),
          await tab.innerText(),
        )
        .toBe(0);
      if ((await tab.innerText()) === "Wrap") {
        const left = dialog.getByRole("spinbutton", { name: "Left", exact: true });
        await expect(left).toBeVisible();
        expect
          .soft(
            await left.evaluate(
              /** Checks the spacing field stays inside its group. @param el - Input. @returns Whether contained. */ (
                el,
              ) =>
                el.getBoundingClientRect().right <=
                (el.closest("fieldset")?.getBoundingClientRect().right ?? 0),
            ),
          )
          .toBe(true);
      }
    }
  }
  if ((await strip.getByRole("tab").count()) === 1) {
    if (viewport) await page.setViewportSize(viewport);
    return;
  }
  await strip.getByRole("tab", { name: "Position and Size" }).click();
  const width = dialog.getByRole("spinbutton", { name: "Width", exact: true });
  await width.focus();
  await body.evaluate(
    /** Moves through position controls. @param el - Panel. @returns Scroll offset. */ (el) =>
      (el.scrollTop = 70),
  );
  await expect(body).toHaveJSProperty("scrollTop", 70);
  await page.keyboard.press("Control+PageDown");
  await expect(strip.getByRole("tab", { name: "Options" })).toBeFocused({ timeout: 2000 });
  await expect(body).toHaveJSProperty("scrollTop", 0);
  await page.keyboard.press("Control+PageUp");
  await expect(body).toHaveJSProperty("scrollTop", 70);
  if (viewport) await page.setViewportSize(viewport);
  await strip.getByRole("tab", { name: initial, exact: true }).click();
}
