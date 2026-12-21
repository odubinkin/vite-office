/** @fileoverview Actual Calc shared menu and native grid accelerator selection over canonical row/column marks. */
import { expect, test } from "@playwright/test";
for (const width of [1280, 390]) {
  test(`Calc row and column selection at ${width}px`, /** Checks visible range expansion,cursor retention,shared menu routing and real platform keys. @param fixtures - Browser fixtures. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    const errors: string[] = [];
    page.on(
      "pageerror",
      /** Records actual page failures. @param error - Browser exception. @returns Nothing. */ (
        error,
      ) => {
        errors.push(error.message);
      },
    );
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    await grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ }).click();
    await grid.getByRole("gridcell", { name: /^C4(?:\s|$)/ }).click({ modifiers: ["Shift"] });
    await page.getByRole("menubar").getByRole("menuitem", { name: "Edit", exact: true }).click();
    await page.getByRole("menuitem", { name: "Select", exact: true }).click();
    await page.getByRole("menuitem", { name: "Select Row", exact: true }).click();
    await expect(grid.getByRole("gridcell", { name: /^A2(?:\s|$)/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(grid.getByRole("gridcell", { name: /^A4(?:\s|$)/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ })).toHaveAttribute(
      "aria-selected",
      "false",
    );
    await expect(grid).toHaveAttribute("aria-activedescendant", /-0-1-1$/);
    await expect(grid).toBeFocused();
    await grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ }).click();
    await page.getByRole("menubar").getByRole("menuitem", { name: "Edit", exact: true }).click();
    await page.getByRole("menuitem", { name: "Select", exact: true }).click();
    await page.getByRole("menuitem", { name: "Select Column", exact: true }).click();
    await expect(grid.getByRole("gridcell", { name: /^B1(?:\s|$)/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ })).toHaveAttribute(
      "aria-selected",
      "false",
    );
    await expect(grid).toHaveAttribute("aria-activedescendant", /-0-1-1$/);
    await grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ }).click();
    await page.keyboard.press("Shift+Space");
    await expect(grid.getByRole("gridcell", { name: /^A2(?:\s|$)/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ }).click();
    const mac = await page.evaluate(
      /** Reads the real browser platform for the original accelerator variant. @returns Whether Mac. */ () =>
        /Mac/.test(navigator.platform),
    );
    await page.keyboard.press(mac ? "Alt+Space" : "Control+Space");
    await expect(grid.getByRole("gridcell", { name: /^B1(?:\s|$)/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(grid.getByRole("gridcell", { name: /^C1(?:\s|$)/ })).toHaveAttribute(
      "aria-selected",
      "false",
    );
    await page.screenshot({ path: `output/playwright/task33-cell-selection-${width}.png` });
    expect(errors).toEqual([]);
  });
}
test("Calc keeps the moving Shift endpoint visible and reveals the anchor again on normal movement", /** Checks actual viewport positions at data and sheet edges. @param fixtures - Browser fixture. @param fixtures.page - Sheet view. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 960, height: 620 });
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await name.fill("B80");
  await name.press("Enter");
  const input = page.getByRole("textbox", { name: "Input line", exact: true });
  await input.fill("Target");
  await page.getByRole("button", { name: "Accept input", exact: true }).click();
  await name.fill("B2");
  await name.press("Enter");
  const anchor = grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ });
  await anchor.click();
  await page.keyboard.press("Control+Shift+ArrowDown");
  const end = grid.getByRole("gridcell", { name: /^B80(?:\s|$)/ });
  await expect(end).toHaveAttribute("aria-selected", "true");
  await expect(end).toBeInViewport({ ratio: 1 });
  const body = await grid.boundingBox(),
    edge = await end.boundingBox();
  if (!body || !edge) throw Error("Missing visible Calc rows");
  expect(Math.abs(edge.y + edge.height / 2 - body.y - body.height / 2)).toBeLessThan(
    edge.height * 2,
  );
  await page.keyboard.press("Shift+ArrowDown");
  const next = grid.getByRole("gridcell", { name: /^B81(?:\s|$)/ });
  await expect(next).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Control+Shift+ArrowDown");
  const last = grid.getByRole("gridcell", { name: /^B1048576(?:\s|$)/ });
  await expect(last).toHaveAttribute("aria-selected", "true");
  await expect(last).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("ArrowRight");
  const current = grid.getByRole("gridcell", { name: /^C2(?:\s|$)/ });
  await expect(current).toBeInViewport({ ratio: 1 });
  await expect(name).toHaveValue("C2");
  await expect(anchor).toHaveAttribute("aria-selected", "false");
});
