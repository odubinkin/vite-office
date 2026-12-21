/** @fileoverview Checks that provisional pagination cannot clamp a scrolled Writer canvas. */
import { expect, test } from "@playwright/test";

test("adding a comment to a long paragraph retains the body viewport", /** Exercises a real reflow while focus changes. @param root0 - Fixture. @param root0.page - Browser. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const canvas = page.getByRole("region", { name: "Writer document canvas" });
  const body = page.getByLabel("Writer document body", { exact: true });
  await body.click({ position: { x: 220, y: 130 } });
  await page.keyboard.insertText("Long paragraph\n".repeat(105));
  await expect(body.locator("[data-writer-page]").nth(2)).toBeVisible();
  await body.locator("[data-writer-paragraph-id]").last().click();
  const scroll = /** Reads the browser viewport offset. @returns Current scroll position. */ () =>
    canvas.evaluate(
      /** Reads actual layout. @param element - Writer canvas. @returns Offset. */ (element) =>
        element.scrollTop,
    );
  const before = await scroll();
  expect(before).toBeGreaterThan(1000);
  await page.getByRole("button", { name: "Comment", exact: true }).click();
  await expect(page.locator('[data-writer-editing-host="annotation"]')).toBeFocused();
  await page.keyboard.type("Review");
  await page.keyboard.press("Escape");
  await expect(body).toBeFocused();
  expect(await scroll()).toBe(before);
});
