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

/** Compares the open menu with the clipped toolbar faces in placement order. @param menu - Mounted More Commands popup. @returns Completion. */
export async function expectOverflowImages(menu: Locator): Promise<void> {
  await expect(menu).toBeVisible();
  const failures = await menu.evaluate(
    /** Verifies the copied labels, icons and state against the live toolbar. @param popup - Open popup. @returns Mismatched placements. */
    async (popup) => {
      const strip = popup.closest('[role="toolbar"]')?.querySelector("[data-toolbar-strip]");
      if (!strip) throw Error("Missing toolbar strip");
      const bounds = strip.getBoundingClientRect();
      const hidden = Array.from(
        strip.querySelectorAll<HTMLElement>(
          "button[aria-label],summary[aria-label]:not([data-office-split-arrow])",
        ),
      ).filter(
        /** Reads actual clipping independently of the toolbar layout helper. @param item - Command face. @returns Whether outside the visible strip. */
        (item) => {
          const box = item.getBoundingClientRect();
          return box.width > 0 && (box.right <= bounds.left || box.left >= bounds.right);
        },
      );
      const rows = popup.querySelectorAll("button[data-menu-label]");
      const errors: string[] = [];
      if (!rows.length || rows.length !== hidden.length)
        errors.push(`Expected ${hidden.length} clipped commands, got ${rows.length}`);
      for (const [index, source] of hidden.entries()) {
        const row = rows[index];
        const label = source.getAttribute("aria-label");
        const image = row?.querySelector("img");
        if (image) await image.decode();
        const href =
          source.dataset.officeCommandImage ??
          source.querySelector("svg image")?.getAttribute("href");
        const pressed = source.getAttribute("aria-pressed");
        if (
          !row ||
          row.textContent !== label ||
          row.matches('[aria-disabled="true"]') !==
            source.matches(':disabled,[aria-disabled="true"]') ||
          row.getAttribute("aria-checked") !==
            (pressed === null ? null : String(pressed === "true")) ||
          !image ||
          row.querySelectorAll("img").length !== 1 ||
          !image.naturalWidth ||
          image.width !== 16 ||
          image.height !== 16 ||
          image.alt !== "" ||
          image.getAttribute("src") !== href ||
          row.querySelector("[data-office-color]")?.getAttribute("data-office-color") !==
            source.querySelector("[data-office-color]")?.getAttribute("data-office-color")
        )
          errors.push(`${index}: ${label} / ${row?.textContent}`);
      }
      return errors;
    },
  );
  expect(failures).toEqual([]);
}
