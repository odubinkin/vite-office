/** @fileoverview Checks Calc's native clipboard source border and keyboard priority in Chromium. */
import { expect, test } from "@playwright/test";

test("Calc shows the copied source until Escape and respects reduced motion", /** Checks the fresh profile, pane geometry and both stripe phases without touching the system clipboard. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const cell = grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ });
  await cell.click();
  await page.keyboard.press("Shift+ArrowRight");
  const other = grid.getByRole("gridcell", { name: /^C2(?:\s|$)/ });
  await grid.evaluate(
    /** Requests the native clipboard payload. @param el - Grid. @returns Nothing. */ (el) => {
      el.dispatchEvent(
        new ClipboardEvent("copy", {
          clipboardData: new DataTransfer(),
          bubbles: true,
          cancelable: true,
        }),
      );
    },
  );
  const source = page.locator("[data-calc-copy-source]");
  await expect(source).toHaveCount(1, { timeout: 2000 });
  const first = await cell.boundingBox(),
    last = await other.boundingBox();
  if (!first || !last) throw new Error("Missing visible selection");
  const bounds = await source.boundingBox();
  expect(bounds?.x).toBeCloseTo(first.x - 1, 0);
  expect(bounds?.y).toBeCloseTo(first.y - 1, 0);
  expect(bounds?.width).toBeCloseTo(last.x + last.width - first.x + 1, 0);
  expect(bounds?.height).toBeCloseTo(first.height + 1, 0);
  const stripes = source.locator("[stroke-dasharray]");
  await expect(stripes).toHaveAttribute("stroke-dasharray", "4 4");
  await expect(stripes).toHaveCSS("animation-duration", "1s");
  await page.keyboard.press("ArrowDown");
  await expect(source).toHaveCount(1);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(stripes).toHaveCSS("animation-name", "none");
  await page.keyboard.press("Escape");
  await expect(source).toHaveCount(0);
  await expect(grid).toBeFocused();
});

test("Calc Enter pastes at the new cursor and ends copy mode on a fresh profile", /** Uses an isolated browser clipboard to check the Enter paste workflow. @param fixtures - Browser fixtures. @param fixtures.page - Calc sheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await page.getByRole("textbox", { name: "Input line", exact: true }).fill("Source text");
  await page.getByRole("button", { name: "Accept input", exact: true }).click();
  await grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ }).click();
  await grid.evaluate(
    /** Supplies the grid transfer to the Async Clipboard API within this page only. @param el - Worksheet. @returns Nothing. */ (
      el,
    ) => {
      const clipboardData = new DataTransfer();
      el.dispatchEvent(
        new ClipboardEvent("copy", { clipboardData, bubbles: true, cancelable: true }),
      );
      let text = clipboardData.getData("text/plain");
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: {
          /** Reads this page's portable clipboard. @returns Copied text. */ readText: () =>
            Promise.resolve(text),
          /** Replaces the local clipboard. @param next - New text. @returns Completion. */ writeText:
            (next: string) => {
              text = next;
              return Promise.resolve();
            },
        },
      });
    },
  );
  const target = grid.getByRole("gridcell", { name: /^C3(?:\s|$)/ });
  await target.click();
  await page.keyboard.press("Enter");
  await expect(target).toHaveText("Source text", { timeout: 3000 });
  await expect(page.locator("[data-calc-copy-source]")).toHaveCount(0);
  await expect(page.getByRole("textbox", { name: "Name Box" })).toHaveValue("C3");
  expect(
    await page.evaluate(
      /** Reads the isolated clipboard after Enter. @returns Local text. */ () =>
        navigator.clipboard.readText(),
    ),
  ).toBe("");
  // MoveCursorEnter stays inside the marked paste destination, even for a single cell.
  await expect(grid).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("textbox", { name: "Name Box" })).toHaveValue("C3");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("textbox", { name: "Name Box" })).toHaveValue("D4");
});

test("Escape cancels a pending Enter clipboard read", /** Delays the page-local clipboard reply until after Escape. @param fixtures - Browser fixtures. @param fixtures.page - Sheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ }).click();
  await grid.evaluate(
    /** Installs a controllable page clipboard. @param el - Worksheet. @returns Nothing. */ (
      el,
    ) => {
      el.dispatchEvent(
        new ClipboardEvent("copy", {
          clipboardData: new DataTransfer(),
          bubbles: true,
          cancelable: true,
        }),
      );
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: {
          /** Defers the first read. @returns Portable text. */ readText: () => {
            if (el.hasAttribute("data-reading")) return Promise.resolve("94");
            el.setAttribute("data-reading", "");
            return new Promise<string>(
              /** Waits for the release event. @param resolve - Reply. @returns Nothing. */ (
                resolve,
              ) => {
                el.addEventListener(
                  "release",
                  /** Returns clipboard text. @returns Nothing. */ () => resolve("94"),
                  { once: true },
                );
              },
            );
          },
          /** Records a write. @returns Completion. */ writeText: () => {
            el.setAttribute("data-cleared", "");
            return Promise.resolve();
          },
        },
      });
    },
  );
  const target = grid.getByRole("gridcell", { name: /^C3(?:\s|$)/ });
  await target.click();
  await page.keyboard.press("Enter");
  await expect(grid).toHaveAttribute("data-reading", "");
  await page.keyboard.press("Escape");
  await expect(page.locator("[data-calc-copy-source]")).toHaveCount(0);
  await grid.dispatchEvent("release");
  expect(await grid.getAttribute("data-cleared")).toBeNull();
  await expect(target).toHaveText("");
});
