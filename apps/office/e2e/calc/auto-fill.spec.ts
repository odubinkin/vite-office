/** @fileoverview Exercises native Calc fill tracking through the mounted worksheet. */
import { expect, test, type Page } from "@playwright/test";

/** Moves the fill handle from B2 to the trailing half of a visible destination. @param page - Calc window. @param target - Destination. @returns Active grid and handle feedback. */
async function dragSeed(page: Page, target: string) {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const seed = grid.getByRole("gridcell", { name: "B2", exact: true });
  await seed.click();
  await page.keyboard.press("2");
  await page.keyboard.press("Enter");
  await grid.getByRole("gridcell", { name: "B2 2", exact: true }).click();
  const rect = await grid.getByRole("gridcell", { name: target, exact: true }).boundingBox();
  if (!rect) throw Error("Missing destination");
  await page.locator("[data-calc-auto-fill-handle]").hover();
  await page.mouse.down();
  await page.mouse.move(rect.x + rect.width * 0.75, rect.y + rect.height * 0.75);
  const tip = page.getByRole("tooltip");
  const preview = page.locator("[data-calc-fill-preview]");
  await expect(preview).toBeVisible({ timeout: 2500 });
  await expect(tip).toHaveText("5", { timeout: 2500 });
  return { grid, tip, preview };
}

test("Calc changes a stationary fill preview when the copy modifier changes", /** Checks key transitions and final pointer release. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  const { grid, tip, preview } = await dragSeed(page, "B5");
  await page.keyboard.down("ControlOrMeta");
  await expect(tip).toHaveText("2", { timeout: 2000 });
  await page.keyboard.up("ControlOrMeta");
  await expect(tip).toHaveText("5", { timeout: 2000 });
  await page.keyboard.down("ControlOrMeta");
  await page.mouse.up();
  await page.keyboard.up("ControlOrMeta");
  await expect(preview).toHaveCount(0);
  await expect(grid.getByRole("gridcell", { name: "B5 2", exact: true })).toBeVisible({
    timeout: 2500,
  });
});

test("Calc accepts a fill with Enter and ignores the later pointer release", /** Checks a single undoable horizontal series. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  const { grid, preview } = await dragSeed(page, "E2");
  await page.keyboard.press("Enter");
  await expect(preview).toHaveCount(0);
  await expect(grid.getByRole("gridcell", { name: "E2 5", exact: true })).toBeVisible({
    timeout: 2500,
  });
  await page.mouse.up();
  await page.keyboard.press("Control+z");
  await expect(grid.getByRole("gridcell", { name: "E2", exact: true })).toBeVisible({
    timeout: 2500,
  });
  await expect(grid.getByRole("gridcell", { name: "B2 2", exact: true })).toBeVisible();
});

test("Calc discards a fill on Escape", /** Checks native drag cancellation before release. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  const { grid, preview } = await dragSeed(page, "B5");
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await expect(preview).toHaveCount(0);
  await expect(grid.getByRole("gridcell", { name: "B5", exact: true })).toBeVisible({
    timeout: 2500,
  });
  await expect(grid.getByRole("gridcell", { name: "B2 2", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
    { timeout: 2500 },
  );
});

test("Calc keeps the series hint on screen at the right edge", /** Fits a drag endpoint in a narrow browser. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 482, height: 650 });
  const { tip } = await dragSeed(page, "E2");
  await expect(tip).toBeInViewport({ ratio: 1, timeout: 2000 });
  const rect = await tip.boundingBox();
  if (!rect) throw Error("Missing fill tip");
  const x = rect.x + 5,
    y = rect.y + 5;
  await page.mouse.move(x, y);
  await expect
    .poll(
      /** Checks the clamped popover avoids the pointer. @returns Whether the pointer is outside the hint. */ async () => {
        const hint = await tip.boundingBox();
        return (
          !!hint &&
          (hint.x + hint.width <= x || hint.y + hint.height <= y || hint.x > x || hint.y > y)
        );
      },
      { timeout: 2000 },
    )
    .toBe(true);
  await expect(tip).toHaveText("5");
  await page.keyboard.press("Escape");
  await page.mouse.up();
});

test("Calc reverses the series above the original cell before release", /** Checks the upper half of the first row and the unchanged former destination. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  const { grid, tip } = await dragSeed(page, "B5");
  const above = grid.getByRole("gridcell", { name: "B1", exact: true });
  const box = await above.boundingBox();
  if (!box) throw Error("Missing first row");
  await page.mouse.move(box.x + box.width * 0.75, box.y + box.height * 0.25);
  await expect(tip).toHaveText("1", { timeout: 2500 });
  await page.mouse.up();
  await expect(grid.getByRole("gridcell", { name: "B1 1", exact: true })).toBeVisible({
    timeout: 2500,
  });
  await expect(grid.getByRole("gridcell", { name: "B5", exact: true })).toBeVisible();
});

test("Calc shortens the filled range through its handle and undoes deletion", /** Checks shrink preview and the final content boundaries. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  const { grid, tip } = await dragSeed(page, "B5");
  await page.mouse.up();
  const last = grid.getByRole("gridcell", { name: "B5 5", exact: true });
  await expect(last).toBeVisible({ timeout: 2500 });
  const retained = grid.getByRole("gridcell", { name: "B3 3", exact: true });
  const box = await retained.boundingBox();
  if (!box) throw Error("Missing retained cell");
  await page.locator("[data-calc-auto-fill-handle]").hover();
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.75, box.y + box.height * 0.75);
  await expect(tip).toHaveText("Delete contents", { timeout: 2500 });
  await expect(page.locator("[data-calc-fill-shrink]")).toBeVisible();
  await expect(last).toBeVisible();
  await page.keyboard.press("Enter");
  await page.mouse.up();
  await expect(grid.getByRole("gridcell", { name: "B4", exact: true })).toBeVisible({
    timeout: 2500,
  });
  await expect(grid.getByRole("gridcell", { name: "B5", exact: true })).toBeVisible({
    timeout: 2500,
  });
  await expect(retained).toBeVisible();
  await page.keyboard.press("Control+z");
  await expect(last).toBeVisible({ timeout: 2500 });
});

test("Calc chooses the longer physical axis of a diagonal fill", /** Checks that one wide column wins over three default-height rows. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  const { grid, tip } = await dragSeed(page, "B5");
  const box = await grid.getByRole("gridcell", { name: "C5", exact: true }).boundingBox();
  if (!box) throw Error("Missing diagonal destination");
  await page.mouse.move(box.x + box.width * 0.75, box.y + box.height * 0.75);
  await expect(tip).toHaveText("3", { timeout: 2500 });
  await page.mouse.up();
  await expect(grid.getByRole("gridcell", { name: "C2 3", exact: true })).toBeVisible({
    timeout: 2500,
  });
  await expect(grid.getByRole("gridcell", { name: "C5", exact: true })).toBeVisible();
});

test("Calc commits the displayed fill endpoint between scroll ticks", /** Checks captured motion, copy mode and early release. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
  const { grid, tip } = await dragSeed(page, "B5");
  const rect = await grid.boundingBox();
  if (!rect) throw Error("Missing Calc grid");
  const x = rect.x + 155,
    y = rect.y + rect.height + 4;
  const scroll = /** Reads the vertical offset. @returns Pixels. */ () =>
    grid.evaluate(
      /** Measures the worksheet. @param element - Grid. @returns Pixels. */ (element) =>
        element.scrollTop,
    );
  await page.clock.pauseAt(new Date("2026-01-01T00:01:00Z"));
  await page.mouse.move(x, rect.y + 90);
  await page.clock.runFor(51);
  await page.mouse.move(x, y);
  const first = await scroll();
  expect(first).toBeGreaterThan(0);
  await page.mouse.move(x + 2, y + 1);
  await page.keyboard.down("ControlOrMeta");
  expect(await scroll()).toBe(first);
  await page.clock.runFor(300);
  expect(await scroll()).toBeGreaterThan(first);
  await expect(tip).toHaveText("2");
  await page.keyboard.up("ControlOrMeta");
  await page.clock.runFor(300);
  const endpoint = Number(await tip.textContent());
  expect(endpoint).toBeGreaterThan(5);
  await page.keyboard.down("ControlOrMeta");
  await page.mouse.up();
  await page.keyboard.up("ControlOrMeta");
  await page.clock.resume();
  await expect(
    grid.getByRole("gridcell", { name: "B" + endpoint + " 2", exact: true }),
  ).toHaveAttribute("aria-selected", "true");
  await expect(grid.getByRole("gridcell", { name: "B" + (endpoint + 1), exact: true })).toHaveCount(
    1,
  );
});

for (const rtl of [false, true])
  test(`Calc switches horizontal AutoFill just past the middle pixel rtl=${rtl}`, /** Compares two adjacent pixels and releases on the middle one. @param fixtures - Browser fixture. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    if (rtl) {
      await page
        .getByRole("tablist", { name: "Sheets" })
        .getByRole("tab")
        .first()
        .click({ button: "right" });
      await page.getByRole("menuitemcheckbox", { name: "Sheet Right-To-Left" }).click();
      await expect(grid).toHaveAttribute("dir", "rtl");
    }
    await grid.getByRole("gridcell", { name: "B2", exact: true }).click();
    await page.keyboard.type("2");
    await page.keyboard.press("Enter");
    await grid.getByRole("gridcell", { name: "B2 2", exact: true }).click();
    const cell = await grid.getByRole("gridcell", { name: "E2", exact: true }).boundingBox();
    if (!cell) throw Error("Missing AutoFill target");
    const middle = Math.trunc(cell.width / 2);
    const x = cell.x + (rtl ? cell.width - 1 - middle : middle);
    const y = cell.y + Math.trunc(cell.height * 0.75);
    await page.locator("[data-calc-auto-fill-handle]").hover();
    await page.mouse.down();
    await page.mouse.move(x + (rtl ? -1 : 1), y);
    await expect(page.getByRole("tooltip")).toHaveText("5", { timeout: 1800 });
    await page.mouse.move(x, y);
    await expect(page.getByRole("tooltip")).toHaveText("4", { timeout: 1800 });
    await page.mouse.up();
    await expect(grid.getByRole("gridcell", { name: "D2 4", exact: true })).toBeVisible();
    await expect(grid.getByRole("gridcell", { name: "E2", exact: true })).toBeVisible();
  });
