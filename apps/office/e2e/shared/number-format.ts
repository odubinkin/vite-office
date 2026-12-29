/** @fileoverview Compact layout checks shared by the Writer and Calc Numbers page. */
import { expect, type Locator } from "@playwright/test";
import { expectCommandImages } from "./command-images";

/** Checks that the format editor and its controls fit at enlarged text size. @param dialog - Active number format host. @returns Completion. */
export async function checkNumberFormatWidth(dialog: Locator): Promise<void> {
  const code = dialog.getByRole("textbox", { name: "Format Code", exact: true });
  const style = await dialog.page().addStyleTag({ content: ":root{font-size:20px}" });
  await code.scrollIntoViewIfNeeded();
  await expect(code).toBeInViewport({ ratio: 1, timeout: 2500 });
  expect(
    await code.evaluate(
      /** Checks for clipped horizontal content at increased text size. @param input - Format editor. @returns Excess page width. */
      (input) => {
        const body = input.closest(".office-dialog-content, [role=tabpanel]");
        return body ? body.scrollWidth - body.clientWidth : Infinity;
      },
    ),
  ).toBe(0);
  const actions = dialog.getByRole("button", { name: /^(Add|Edit Comment|Remove)$/u });
  await expect(actions).toHaveCount(3);
  await actions.first().scrollIntoViewIfNeeded();
  await expectCommandImages(actions);
  const top = (await actions.first().boundingBox())?.y;
  for (const [index, label] of ["Add", "Edit Comment", "Remove"].entries()) {
    const action = actions.nth(index);
    await expect(action).toHaveAccessibleName(label);
    await expect(action).toHaveAttribute("title", label);
    await expect(action).toBeInViewport({ ratio: 1, timeout: 2500 });
    expect((await action.boundingBox())?.y).toBe(top);
  }
  await style.evaluate(
    /** Restores the app text size. @param sheet - Test style. @returns Nothing. */ (sheet) => {
      sheet.parentNode?.removeChild(sheet);
    },
  );
}
