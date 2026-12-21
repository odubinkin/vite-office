/** @fileoverview Checks native stock images and slider hit testing through mounted Calc controls. */
import { expect, test } from "@playwright/test";
for (const width of [1280, 390]) {
  test(`Calc status zoom images and pointer positions at ${width}px`, /** Checks keyboard and pointer zoom along the real status bar. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/calc");
    const slider = page.getByRole("slider", { name: "Zoom slider" });
    const plus = page.getByRole("button", { name: "Zoom in", exact: true });
    const minus = page.getByRole("button", { name: "Zoom out", exact: true });
    for (const control of [plus, minus, slider.locator("..")]) {
      const image = control.locator("img");
      await expect(image).toBeInViewport();
      await expect(image).toHaveCSS("width", "10px");
      await expect(image).toHaveJSProperty("complete", true);
      expect(
        await image.evaluate(
          /** Checks SVG decode. @param element - Image. @returns Intrinsic width. */ (element) =>
            element instanceof HTMLImageElement ? element.naturalWidth : 0,
        ),
      ).toBeGreaterThan(0);
      await expect(control).toHaveText("");
    }
    await plus.click();
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
    await minus.click();
    await expect(slider).toHaveAttribute("aria-valuetext", "100%");
    const thumb = await slider.locator("..").locator("img").boundingBox();
    if (!thumb) throw Error("No zoom thumb");
    const snap = thumb.x + thumb.width / 2;
    await slider.press("ArrowLeft");
    await expect(slider).toHaveAttribute("aria-valuetext", "99%");
    const track = await slider.boundingBox();
    if (!track) throw Error("No zoom track");
    expect(track.width).toBe(90);
    // Zoom2Offset truncates 45,000 / 80 before multiplying by the 80 percent range.
    expect(snap - track.x).toBe(44);
    const x = track.x + track.width / 2,
      y = track.y + track.height / 2;
    await page.mouse.move(x - 15, y);
    await page.mouse.down();
    await expect(slider).toHaveAttribute("aria-valuetext", "73%", { timeout: 2000 });
    await page.mouse.move(snap + 4, y);
    await expect(slider).toHaveAttribute("aria-valuetext", "100%", { timeout: 2000 });
    expect(await slider.boundingBox()).toEqual(track);
    await page.mouse.move(snap + 5, y);
    await expect(slider).toHaveAttribute("aria-valuetext", "126%", { timeout: 2000 });
    await page.mouse.move(x + 15, y);
    await expect(slider).toHaveAttribute("aria-valuetext", "199%", { timeout: 2000 });
    await page.mouse.up();
    await slider.press("Home");
    await expect(minus).toBeDisabled();
    await slider.press("End");
    await expect(plus).toBeDisabled();
  });
}
