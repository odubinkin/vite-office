/** @fileoverview Shared appearance checks for dialog panels above editable documents. */
import { expect, type Locator } from "@playwright/test";

/** Checks the panel itself independently of the translucent backdrop. @param panel - Visible dialog surface. @returns Completion. */
export async function expectDialogPanel(panel: Locator): Promise<void> {
  await expect(panel).toBeVisible();
  await expect(panel).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(panel).toHaveCSS("opacity", "1");
  await expect(panel).toHaveCSS("display", "flex");
  await expect(panel).toHaveCSS("flex-direction", "column");
}
