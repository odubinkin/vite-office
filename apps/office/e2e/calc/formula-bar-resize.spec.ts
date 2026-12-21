/** @fileoverview Calc input window line count, drag thresholds and toolbar focus. */
import { expect, test } from "@playwright/test";

test("Formula bar resizes one line per threshold crossing without losing the draft", /** Exercises live capture and direction reversal. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const line = page.getByRole("textbox", { name: "Input line" });
  const grip = page.getByRole("separator", { name: "Resize formula bar" });
  await line.fill("first\nsecond\nthird");
  const rect = await grip.boundingBox();
  if (!rect) throw Error("Missing input window resize strip");
  const x = rect.x + rect.width / 2,
    edge = rect.y + rect.height;
  await page.mouse.move(x, edge - 2);
  await page.mouse.down();
  await page.mouse.move(x, edge + 15);
  await expect(line).toHaveAttribute("rows", "1", { timeout: 1500 });
  await page.mouse.move(x, edge + 16);
  await expect(line).toHaveAttribute("rows", "2");
  await expect(line).toHaveCSS("overflow-y", "hidden");
  await page.mouse.move(x, edge + 110);
  await expect(line).toHaveAttribute("rows", "3");
  await expect(line).toHaveCSS("overflow-y", "scroll");
  await page.mouse.move(x, edge + 95);
  await expect(line).toHaveAttribute("rows", "3");
  await page.mouse.move(x, edge + 94);
  await expect(line).toHaveAttribute("rows", "2");
  await page.mouse.up();
  await expect(line).toBeFocused();
  await expect(line).toHaveValue("first\nsecond\nthird");
  await page.getByRole("button", { name: "Collapse formula bar" }).click();
  await expect(line).toHaveAttribute("rows", "1");
  await page.getByRole("button", { name: "Expand formula bar" }).click();
  await expect(line).toHaveAttribute("rows", "2");
});

test("Keyboard expansion returns the backward selection to the active input line", /** Uses actual input selection and keyboard activation. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const line = page.getByRole("textbox", { name: "Input line" });
  const expand = page.getByRole("button", { name: "Expand formula bar" });
  await line.fill("alpha beta");
  await line.press("End");
  for (let index = 0; index < 4; index++) await page.keyboard.press("Shift+ArrowLeft");
  await expand.press("Space");
  await expect(line).toHaveAttribute("rows", "6");
  await expect(line).toBeFocused({ timeout: 1500 });
  await expect(line).toHaveCSS("overflow-x", "hidden");
  expect(
    await line.evaluate(
      /** Reads DOM endpoints. @param element - Input. @returns Direction and offsets. */ (
        element: HTMLTextAreaElement,
      ) => [element.selectionStart, element.selectionEnd, element.selectionDirection],
    ),
  ).toEqual([6, 10, "backward"]);
  await page.keyboard.type("new");
  await expect(line).toHaveValue("alpha new");
});

test("The top editor wraps long input at the bar width even in the one-line view", /** Checks the edit engine paper width through real DOM scrolling. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 780, height: 620 });
  await page.goto("/calc");
  const line = page.getByRole("textbox", { name: "Input line" });
  const draft = "=" + "A1+".repeat(42) + "B2";
  await line.fill(draft);
  await line.press("Control+End");
  const size = await line.evaluate(
    /** Reads the scroll dimensions. @param element - Input. @returns Pixel overflow. */ (
      element,
    ) => ({
      x: element.scrollWidth - element.clientWidth,
      y: element.scrollHeight - element.clientHeight,
    }),
  );
  expect(size.x).toBeLessThanOrEqual(1);
  expect(size.y).toBeGreaterThan(20);
  await page.getByRole("button", { name: "Expand formula bar" }).click();
  await expect(line).toBeFocused();
  await expect(line).toHaveValue(draft);
  await page.keyboard.type("+1");
  await expect(line).toHaveValue(draft + "+1");
});

test("Dragging past the worksheet limit leaves the grid available", /** Confirms the grid cap and release outside the bar. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 860, height: 500 });
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const grip = page.getByRole("separator", { name: "Resize formula bar" });
  const rect = await grip.boundingBox();
  const cells = await grid.boundingBox();
  if (!rect || !cells) throw Error("Missing sheet bounds");
  const x = rect.x + 40,
    edge = rect.y + rect.height;
  await page.mouse.move(x, edge - 2);
  await page.mouse.down();
  await page.mouse.move(x, cells.y + cells.height);
  await expect(grip).toHaveAttribute("aria-valuenow", "1");
  await page.mouse.up();
  await page.mouse.move(x, edge + 40);
  await expect(grip).toHaveAttribute("aria-valuenow", "1");
  await grid.focus();
  await page.getByRole("button", { name: "Expand formula bar" }).click();
  await expect(grid).toBeFocused();
  await expect(grip).toHaveAttribute("aria-valuenow", "6");
});
