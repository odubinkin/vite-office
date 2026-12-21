/** @fileoverview Calc sheet navigation in a constrained viewport. */
import { expect, test } from "@playwright/test";
test("reveals switched sheets and scrolls the strip without changing the active page", /** Uses the built Calc tab strip. @param root0 - Fixtures. @param root0.page - Browser page. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 540, height: 640 });
  await page.goto("/calc");
  const insert = page.getByRole("button", { name: "Insert Sheet", exact: true });
  const strip = page.getByRole("tablist", { name: "Sheets" });
  const tabs = strip.getByRole("tab");
  const first = page.getByRole("button", { name: "First sheet", exact: true });
  const prev = page.getByRole("button", { name: "Previous sheet", exact: true });
  const next = page.getByRole("button", { name: "Next sheet", exact: true });
  const last = page.getByRole("button", { name: "Last sheet", exact: true });
  await expect(next).toBeDisabled();
  for (let index = 0; index < 10; index++) await insert.click();
  await expect(page.getByRole("grid")).toBeFocused();
  await expect(tabs.last()).toHaveAttribute("aria-current", "page");
  await expect(tabs.last()).toBeInViewport({ ratio: 0.99 });
  await expect(next).toBeDisabled();
  /** Compares the strip origin with the closest sheet boundary. @returns Distance in pixels. */
  async function alignment(): Promise<number> {
    return strip.evaluate(
      /** Measures logical tab edges. @param list - Sheet strip. @returns Nearest edge. */ (
        list,
      ) => {
        const edge = getComputedStyle(list).direction === "rtl" ? "right" : "left";
        let gap = Infinity;
        for (const tab of list.children)
          gap = Math.min(
            gap,
            Math.abs(tab.getBoundingClientRect()[edge] - list.getBoundingClientRect()[edge]),
          );
        return gap;
      },
    );
  }
  await first.click();
  await strip.hover();
  await page.mouse.wheel(0, 240);
  await expect(tabs.first()).not.toBeInViewport({ ratio: 0.1 });
  await expect(tabs.nth(1)).toBeInViewport({ ratio: 0.99 });
  await expect(tabs.last()).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("grid")).toBeFocused();
  await next.hover();
  await page.mouse.wheel(0, -120);
  await expect(prev).toBeDisabled();
  await next.click();
  await expect(tabs.first()).not.toBeInViewport({ ratio: 0.1 });
  await expect(tabs.nth(1)).toBeInViewport({ ratio: 0.99 });
  await expect(page.getByRole("grid")).toBeFocused();
  await expect(tabs.last()).toHaveAttribute("aria-current", "page");
  await prev.click();
  await expect(first).toBeDisabled();
  await next.click({ modifiers: ["ControlOrMeta"] });
  await expect(last).toBeDisabled();
  await expect.poll(alignment).toBeLessThanOrEqual(0.5);
  await prev.hover();
  await page.mouse.down();
  try {
    await expect(first).toBeDisabled();
  } finally {
    await page.mouse.up();
  }
  await expect(page.getByRole("grid")).toBeFocused();
  await page.keyboard.press("Control+PageUp");
  await expect(tabs.nth(9)).toHaveAttribute("aria-current", "page");
  await expect(tabs.nth(9)).toBeInViewport({ ratio: 0.99 });
  await tabs.nth(9).click({ button: "right" });
  await page.getByRole("menuitemcheckbox", { name: "Sheet Right-To-Left" }).click();
  await expect(page.getByRole("group", { name: "Sheet controls" })).toHaveAttribute("dir", "rtl");
  await expect(tabs.nth(9)).toBeInViewport({ ratio: 0.99 });
  await last.click();
  await expect.poll(alignment).toBeLessThanOrEqual(0.5);
  await first.click();
  await strip.hover();
  await page.mouse.wheel(0, 120);
  await expect(tabs.first()).not.toBeInViewport({ ratio: 0.1 });
  await expect(tabs.nth(1)).toBeInViewport({ ratio: 0.99 });
});

test("selects on press and clears grouped tabs on unmodified blank clicks", /** Uses the real mouse sequence. @param root0 - Fixtures. @param root0.page - Browser page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const strip = page.getByRole("tablist", { name: "Sheets" });
  const tabs = strip.getByRole("tab");
  await page.getByRole("button", { name: "Insert Sheet", exact: true }).click();
  await tabs.first().hover();
  await page.mouse.down();
  try {
    await expect(tabs.first()).toHaveAttribute("aria-current", "page");
    await page.mouse.move(10, 10);
  } finally {
    await page.mouse.up();
  }
  await tabs.last().click({ modifiers: ["Shift"] });
  await expect(tabs.last()).toHaveAttribute("aria-selected", "true");
  await strip.click({ modifiers: ["Shift"] });
  await expect(tabs.last()).toHaveAttribute("aria-selected", "true");
  await strip.click();
  await expect(tabs.last()).toHaveAttribute("aria-selected", "false");
  await expect(page.getByRole("grid")).toBeFocused();
});
