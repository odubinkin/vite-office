/** @fileoverview Verifies command images in the built browser resource graph. */
import { expect, type Locator } from "@playwright/test";

/** Checks that every expected icon decodes and occupies its small toolbar viewport. @param buttons - Command buttons, excluding combobox toggles. @param size - Expected CSS image size. @returns Completion. */
export async function expectCommandImages(buttons: Locator, size = 16): Promise<void> {
  const images = buttons.locator('svg[aria-hidden="true"] > image');
  const count = await buttons.count();
  expect(count).toBeGreaterThan(0);
  await expect(images).toHaveCount(count);
  const broken = await buttons.evaluateAll(
    /** Decodes the actual URLs, including inlined SVG data. @param controls - Mounted buttons. @param pixels - Expected image extent. @returns Labels with missing or invalid glyphs. */ async (
      controls,
      pixels,
    ) => {
      const failures: string[] = [];
      for (const control of controls) {
        const image = control.querySelector("svg image");
        const label = control.getAttribute("aria-label") ?? "unlabelled";
        const bounds = image?.getBoundingClientRect();
        if (
          !(image instanceof SVGImageElement) ||
          bounds?.width !== pixels ||
          bounds.height !== pixels ||
          control.textContent?.trim()
        ) {
          failures.push(label);
          continue;
        }
        const bitmap = new Image();
        bitmap.src = image.href.baseVal;
        try {
          await bitmap.decode();
        } catch {
          failures.push(label);
        }
      }
      return failures;
    },
    size,
  );
  expect(broken).toEqual([]);
}
