/** @fileoverview Checks stock images and activation through the mounted sidebars. */
import { expect, test, type Locator } from "@playwright/test";
import { expectCommandImages } from "./command-images";

/** Checks stock image decoding and natural viewport dimensions. @param owner - Owning control. @param size - Native image size. @returns Completion. */
async function checkImage(owner: Locator, size: number): Promise<void> {
  const image = owner.locator("img");
  await expect(image).toBeVisible({ timeout: 2500 });
  await expect(image).toHaveCSS("width", size + "px");
  await expect(image).toHaveCSS("height", size + "px");
  await image.evaluate(
    /** Decodes the bundled resource. @param node - Stock image. @returns Completion. */ (
      node: HTMLImageElement,
    ) => node.decode(),
  );
}

for (const suite of ["writer", "calc"] as const) {
  test(`${suite} shows native Properties and secondary deck icons`, /** Exercises both tab buttons. @param fixtures - Fixtures. @param fixtures.page - Workspace page. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/" + suite);
    const rail = page.getByRole("toolbar", { name: "Sidebar deck selection" });
    const primary = rail.getByRole("button", { name: "Properties" });
    const secondary = rail.getByRole("button", {
      name: suite === "writer" ? "Styles" : "Functions",
    });
    await checkImage(primary, 24);
    await checkImage(secondary, 24);
    await secondary.click();
    await expect(secondary).toHaveAttribute("aria-pressed", "true");
    await checkImage(page.getByRole("button", { name: "Close Sidebar Deck" }), 8);
    await primary.click();
    await expect(primary).toHaveAttribute("aria-pressed", "true");
  });
}

test("Calc Navigator uses a Scenarios image and keeps collapsed categories across toggles", /** Exercises the Navigator through existing commands. @param fixtures - Fixtures. @param fixtures.page - Sheet page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("button", { name: "Sheet 1 of 1" }).click();
  const panel = page.getByRole("complementary", { name: "Calc Navigator" });
  const toggle = panel
    .getByRole("toolbar", { name: "Navigator tools" })
    .getByRole("button", { name: "Scenarios" });
  await expect(toggle).toHaveText("", { timeout: 1800 });
  await expectCommandImages(toggle);
  const roots = panel.getByRole("treeitem", { level: 1 });
  await expect(roots).toHaveText(["Sheets", "Range names", "Linked areas", "Comments"]);
  for (const root of await roots.all()) await checkImage(root, 16);
  await roots.first().press("Enter");
  await roots.first().press("Enter");
  const sheet = panel.getByRole("treeitem", { name: "Sheet1" });
  await expect(sheet).toBeHidden();
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(panel.getByRole("listbox", { name: "Available scenarios" })).toBeVisible();
  await toggle.press("Space");
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect(sheet).toBeHidden();
  await roots.first().press("Enter");
  await expect(sheet).toBeVisible();
  await panel.getByRole("button", { name: "Close Navigator" }).click();
  await expect(page.getByRole("grid")).toBeFocused();
});
