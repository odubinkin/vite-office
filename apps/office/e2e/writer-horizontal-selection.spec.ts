/** @fileoverview Exercises the native left print-area limit during cursor and drag travel. */
import { expect, test } from "@playwright/test";

for (const gesture of ["Home", "left drag", "right drag"] as const) {
  test(`Writer follows a horizontally clipped line during ${gesture}`, /** Checks device position and selection in a narrow scroll port. @param fixtures - Browser fixture. @param fixtures.page - Writer. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width: 490, height: 720 });
    await page.goto("/writer");
    const editor = page.getByRole("textbox", { name: "Writer document text" }).first();
    const canvas = page.getByRole("region", { name: "Writer document canvas" });
    await editor.click();
    await page.keyboard.insertText(("Window ".repeat(11) + "\n").repeat(34));
    await page.keyboard.press("Control+Home");
    await expect(editor).toContainText("Window");
    const initial = await canvas.evaluate(
      /** Positions text beneath both projected pointer targets. @param el - Scroll port. @returns Layout coordinates. */ (
        el,
      ) => {
        const frame = el.querySelector<HTMLElement>("[data-writer-page]");
        if (!frame) throw Error("Missing page");
        const rect = el.getBoundingClientRect();
        const bounds = frame.getBoundingClientRect();
        const scale = bounds.width / parseFloat(frame.style.width);
        const print =
          bounds.left -
          rect.left -
          el.clientLeft +
          el.scrollLeft +
          scale * parseFloat(frame.style.paddingLeft);
        el.scrollTop = 255;
        el.scrollLeft = print + 55;
        return {
          print,
          scale,
          x: rect.left + el.clientLeft,
          y: rect.top + el.clientTop,
          width: el.clientWidth,
          height: el.clientHeight,
          left: el.scrollLeft,
          top: el.scrollTop,
        };
      },
    );
    const read = () =>
      canvas.evaluate(
        /** Reads the active caret relative to the viewport. @param el - Scroll port. @returns Current device positions. */ (
          el,
        ) => {
          const selection = document.getSelection();
          if (!selection?.focusNode) throw Error("Missing focus");
          const range = document.createRange();
          range.setStart(selection.focusNode, selection.focusOffset);
          range.collapse(true);
          return {
            left: el.scrollLeft,
            top: el.scrollTop,
            caret:
              range.getBoundingClientRect().left - el.getBoundingClientRect().left - el.clientLeft,
            length: selection.toString().length,
          };
        },
      );
    const center = initial.y + initial.height / 2;
    await page.mouse.move(initial.x + 100, center);
    await page.mouse.down();
    if (gesture === "Home") {
      await page.mouse.up();
      await page.keyboard.press("Home");
    } else {
      await page.mouse.move(
        initial.x + (gesture === "left drag" ? -18 : initial.width + 18),
        center,
      );
    }
    await expect.poll(async () => (await read()).left, { timeout: 2800 }).not.toBe(initial.left);
    const current = await read();
    if (gesture === "right drag") {
      expect(current.left).toBeGreaterThan(initial.left);
      expect(Math.abs(current.caret - initial.width * 0.7)).toBeLessThan(3);
    } else {
      expect(Math.abs(current.left - (initial.print - (370 * initial.scale) / 15))).toBeLessThan(3);
      expect(current.caret).toBeGreaterThan(0);
    }
    if (gesture !== "Home") {
      expect(current.length).toBeGreaterThan(0);
      expect(current.top).toBeLessThan(initial.top);
      if (gesture === "right drag") {
        await page.mouse.move(initial.x - 18, center);
        await expect
          .poll(async () => (await read()).left, { timeout: 2800 })
          .toBeLessThan(current.left);
        await page.mouse.move(initial.x + 130, center);
        const inside = await read();
        await page.waitForTimeout(900);
        expect(await read()).toEqual(inside);
      }
      await page.mouse.up();
      const released = await read();
      await page.waitForTimeout(900);
      expect(await read()).toEqual(released);
    }
  });
}
