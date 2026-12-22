/** @fileoverview Verifies the Calc Functions deck's native command image and control order. */
import { expect, test } from "@playwright/test";

test("Calc Functions places the fx action before Category and restores the last used list", /** Checks the real Colibre image, device geometry, tooltip and insertion. @param fixtures - Browser fixture. @param fixtures.page - Calc. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("button", { name: "Functions", exact: true }).click();
  const panel = page.getByRole("complementary", { name: "Calc Functions sidebar" });
  const insert = panel.getByRole("button", { name: "Insert Function into calculation sheet" });
  const fx = insert.locator("svg image");
  const wizard = page
    .getByRole("button", { name: "Function Wizard", exact: true })
    .locator("svg image");
  await expect(fx).toHaveCount(1, { timeout: 2000 });
  const href = await wizard.getAttribute("href");
  expect(href).toBeTruthy();
  expect(await fx.getAttribute("href")).toBe(href);
  await expect(insert.locator("svg")).toHaveCSS("width", "16px");
  const search = panel.getByRole("textbox", { name: "Search all functions" });
  const similar = panel.getByRole("checkbox", { name: "Similar" });
  const category = panel.getByRole("combobox", { name: "Category" });
  await expect(search).toHaveAttribute("placeholder", "Search all functions");
  const a = await search.boundingBox(),
    b = await similar.boundingBox(),
    c = await insert.boundingBox(),
    d = await category.boundingBox();
  if (!a || !b || !c || !d) throw Error("Missing function controls");
  expect(a.x + a.width).toBeLessThanOrEqual(b.x);
  expect(a.y + a.height).toBeLessThanOrEqual(c.y);
  expect(c.x + c.width).toBeLessThanOrEqual(d.x);
  expect(Math.abs(c.y + c.height / 2 - d.y - d.height / 2)).toBeLessThan(2);
  await insert.hover();
  await expect(page.getByRole("tooltip")).toHaveText("Insert Function into calculation sheet", {
    timeout: 1000,
  });
  await search.fill("SQRT");
  await expect(category).toHaveValue("2");
  await category.selectOption("0");
  await expect(search).toHaveValue("");
  await insert.click();
  await expect(page.getByRole("textbox", { name: "Edit cell A1" })).toHaveValue("=SUM(Number)");
});
