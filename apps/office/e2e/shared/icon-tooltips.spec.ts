/** @fileoverview Checks VCL quick help in both workspaces. */
import { expect, test } from "@playwright/test";

for (const suite of ["Writer", "Calc"]) {
  test(
    suite + " shows timed quick help with shortcuts and transfers it across icons",
    /** Checks delay, warm transitions and timer expiry. @param fixtures - Browser fixtures. @param fixtures.page - Office window. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/" + suite.toLowerCase());
      const toolbar = page.getByRole("toolbar", { name: suite + " standard toolbar" });
      const open = toolbar.getByRole("button", { name: "Open", exact: true });
      const undo = toolbar.getByRole("button", { name: "Undo", exact: true });
      const tip = page.getByRole("tooltip");
      await expect(open).toBeEnabled();
      await expect(open).toHaveCSS("width", "28px");
      await expect(open.locator("svg")).toHaveCSS("width", "16px");
      await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
      await page.clock.pauseAt(new Date("2026-01-01T00:00:02Z"));
      if (suite === "Writer") {
        await expect(toolbar.getByRole("button", { name: "Field", exact: true })).toHaveAttribute(
          "data-office-tooltip",
          "Insert Field",
        );
        await expect(
          toolbar.getByRole("button", { name: "Insert Table", exact: true }),
        ).toHaveAttribute("data-office-tooltip", "Table (Ctrl+F12)");
      } else {
        await expect(toolbar.getByRole("button", { name: "Symbol", exact: true })).toHaveAttribute(
          "data-office-tooltip",
          "Insert Special Characters",
        );
        await expect(
          page
            .getByRole("toolbar", { name: "Calc formatting toolbar" })
            .getByRole("button", { name: "Currency", exact: true }),
        ).toHaveAttribute("data-office-tooltip", "Format as Currency (Ctrl+Shift+4)");
        await expect(toolbar.getByRole("button", { name: "Clone Formatting" })).toHaveAttribute(
          "data-office-tooltip",
          "Clone Formatting (double click for multi-selection)",
        );
      }
      await open.hover();
      await page.clock.runFor(499);
      await expect(tip).toHaveCount(0, { timeout: 500 });
      await page.clock.runFor(1);
      await expect(tip).toHaveText("Open (Ctrl+O)", { timeout: 1200 });
      await expect(tip).toBeInViewport();
      const box = await open.boundingBox();
      if (!box) throw Error("Missing Open icon");
      const anchor = await tip.boundingBox();
      expect(anchor?.x).toBeCloseTo(box.x + box.width / 2 - 4, 0);
      expect(anchor?.y).toBeCloseTo(box.y + box.height / 2 + 21, 0);
      await undo.hover();
      await expect(tip).toHaveText("Undo (Ctrl+Z)", { timeout: 800 });
      await page.clock.runFor(3999);
      await expect(tip).toBeVisible();
      await page.clock.runFor(1);
      await expect(tip).toHaveCount(0, { timeout: 800 });
      await page.mouse.move(0, 0);
      await page.clock.runFor(500);
      await open.hover();
      await page.clock.runFor(200);
      await page.mouse.move(0, 0);
      await page.clock.runFor(500);
      await expect(tip).toHaveCount(0);
      const formatting = page.getByRole("toolbar", { name: suite + " formatting toolbar" });
      await formatting.getByRole("button", { name: "Bold", exact: true }).hover();
      await page.clock.runFor(250);
      await formatting.getByRole("button", { name: "Italic", exact: true }).hover();
      await page.clock.runFor(249);
      await expect(tip).toHaveCount(0, { timeout: 500 });
      await page.clock.runFor(1);
      await expect(tip).toHaveText("Italic (Ctrl+I)", { timeout: 1200 });
      await page.keyboard.press("ArrowRight");
      await expect(tip).toHaveCount(0, { timeout: 800 });
      await page.mouse.move(0, 0);
      await page.keyboard.press("Tab");
      await open.focus();
      await expect(tip).toHaveText("Open (Ctrl+O)");
      await page.keyboard.press("Escape");
      await expect(tip).toHaveCount(0);
      await expect(
        suite === "Writer"
          ? page.locator("[data-writer-editing-host]").first()
          : page.getByRole("grid"),
      ).toBeFocused();
    },
  );
}
