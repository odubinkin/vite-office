/** @fileoverview Verifies the native scroll menu boundary policy using real keyboard focus and clipped popup geometry. */
import { expect, test, type Locator, type Page } from "@playwright/test";

/** Traverses a scrollable popup, checking the active entry after every step. @param page - Office page. @param menu - Mounted popup. @returns Completion. */
async function travel(page: Page, menu: Locator) {
  await expect(menu).toBeFocused();
  const items = menu.locator('[role^="menuitem"]');
  const count = await items.count();
  expect(
    await menu.evaluate(
      /** Tests the physical scroll extent. @param el - Popup. @returns Whether clipped. */ (el) =>
        el.scrollHeight > el.clientHeight,
    ),
  ).toBe(true);
  const check =
    /** Checks native highlight and full visibility. @param index - Expected resource position. @returns Completion. */ async (
      index: number,
    ) => {
      const item = items.nth(index);
      await expect(item).toHaveAttribute("data-popup-highlighted", "true", { timeout: 1200 });
      await expect(item).toBeInViewport({ ratio: 0.99, timeout: 1200 });
      if (await item.isDisabled()) await expect(menu).toBeFocused();
      else await expect(item).toBeFocused();
    };
  await page.keyboard.press("ArrowUp");
  await check(count - 1);
  await page.keyboard.press("ArrowDown");
  await check(count - 1);
  await page.keyboard.press("Home");
  await check(0);
  await page.keyboard.press("ArrowUp");
  await check(0);
  for (let index = 1; index < count; ++index) {
    await page.keyboard.press("ArrowDown");
    await check(index);
  }
  await page.keyboard.press("Home");
  await check(0);
  await page.keyboard.press("End");
  await check(count - 1);
  for (let index = count - 2; index >= 0; --index) {
    await page.keyboard.press("ArrowUp");
    await check(index);
  }
  await page.keyboard.press("Escape");
  await expect(menu).toHaveCount(0);
}

for (const suite of ["writer", "calc"]) {
  test(`${suite} keeps keyboard travel within scroll menu boundaries`, /** Checks native menus at reduced height. @param fixtures - Browser fixture. @param fixtures.page - Office window. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 340 });
    await page.goto("/" + suite);
    const editor =
      suite === "writer"
        ? page.getByLabel("Writer document body", { exact: true })
        : page.getByRole("grid");
    await editor.focus();
    await page.getByRole("menubar").getByRole("menuitem", { name: "Edit", exact: true }).click();
    await travel(page, page.getByRole("menu", { name: "Edit menu", exact: true }));
    await expect(editor).toBeFocused();
  });
}

test("Calc sheet context menu scrolls disabled items into view", /** Checks a standalone popup. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 340 });
  await page.goto("/calc");
  const tab = page.getByRole("tab", { name: "Sheet1" });
  await tab.click({ button: "right" });
  await travel(page, page.getByRole("menu", { name: "Calc sheet context menu" }));
});

for (const suite of ["writer", "calc"] as const)
  test(`${suite} keeps an unselected popup on Space and closes it on Return`, /** Checks keyboard input before any pointer or cursor highlight. @param fixtures - Browser fixtures. @param fixtures.page - Editor frame. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto(`/${suite}`);
    await page.getByRole("menubar").getByRole("menuitem", { name: "Edit", exact: true }).click();
    const menu = page.getByRole("menu", { name: "Edit menu", exact: true });
    await expect(menu).toBeFocused();
    await expect(menu.locator('[data-popup-highlighted="true"]')).toHaveCount(0);
    await page.keyboard.press("Space");
    await expect(menu).toBeFocused({ timeout: 1500 });
    await expect(menu.locator('[data-popup-highlighted="true"]')).toHaveCount(0);
    await page.keyboard.press("Enter");
    await expect(menu).toHaveCount(0);
  });

for (const suite of ["writer", "calc"]) {
  test(`${suite} keeps the menu trigger and selected command unchanged on Space`, /** Exercises real keyup and browser button activation. @param fixtures - Browser fixture. @param fixtures.page - Office window. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/" + suite);
    const trigger = page.getByRole("menubar").getByRole("menuitem", { name: "Edit", exact: true });
    const menu = page.getByRole("menu", { name: "Edit menu", exact: true });
    await trigger.press("Space");
    await expect(trigger).toBeFocused();
    await expect(menu).toHaveCount(0);
    await page.keyboard.press("Enter");
    const command = menu.locator('[role^="menuitem"]:enabled').first();
    await expect(command).toBeVisible();
    const entries = menu.locator('[role^="menuitem"]');
    for (let index = 0; index < (await entries.count()); index++) {
      if (await entries.nth(index).isEnabled()) break;
      await page.keyboard.press("ArrowDown");
    }
    await expect(command).toBeFocused();
    await page.keyboard.press("Space");
    await expect(command).toBeFocused();
    await expect(command).toHaveAttribute("data-popup-highlighted", "true");
    await page.keyboard.press("Escape");
    await expect(menu).toHaveCount(0);
  });
}

for (const suite of ["writer", "calc"]) {
  test(`${suite} follows pinned menu mnemonics beyond the first letter`, /** Checks F10 travel and Edit > Select All with real resources. @param fixtures - Browser fixture. @param fixtures.page - Office window. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/" + suite);
    const bar = page.getByRole("menubar");
    await expect(bar).toBeVisible();
    await page.keyboard.press("F10");
    await page.keyboard.press("o");
    await expect(page.getByRole("menu", { name: "Format menu", exact: true })).toBeVisible();
    await page.keyboard.press("Escape");
    await page.keyboard.press("F10");
    await page.keyboard.press("e");
    const edit = page.getByRole("menu", { name: "Edit menu", exact: true });
    await expect(edit).toBeVisible();
    await page.keyboard.press("a");
    await expect(edit).toHaveCount(0);
  });
}

for (const suite of ["writer", "calc"]) {
  test(`${suite} opens Format directly with Alt and restores the editing host`, /** Checks access from outside the menu bar. @param fixtures - Browser fixtures. @param fixtures.page - Office page. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/" + suite);
    const editor =
      suite === "writer"
        ? page.getByLabel("Writer document body", { exact: true })
        : page.getByRole("grid");
    await editor.focus();
    await page.keyboard.press("Alt+o");
    const menu = page.getByRole("menu", { name: "Format menu", exact: true });
    await expect(menu).toBeVisible({ timeout: 3000 });
    await expect(menu.locator('[data-popup-highlighted="true"]')).toHaveCount(1);
    await page.keyboard.press("Escape");
    await expect(menu).toHaveCount(0);
    await expect(editor).toBeFocused();
  });
}

test("Writer context access keys open Character and dispatch only its child", /** Checks the same access key on two different menu levels. @param fixtures - Browser fixtures. @param fixtures.page - Writer frame. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/writer");
  const editor = page.getByRole("textbox", { name: "Writer document text" });
  await editor.fill("Sample");
  await editor.press("Shift+F10");
  const root = page.getByRole("menu", { name: "Writer context menu" });
  await expect(root).toBeFocused();
  await page.keyboard.press("h");
  const child = root.getByRole("menu", { name: "Character menu" });
  await expect(child.getByRole("menuitem")).toBeFocused({ timeout: 3000 });
  await page.keyboard.press("h");
  await expect(root).toHaveCount(0);
  const dialog = page.getByRole("dialog", { name: "Character", exact: true });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(editor).toHaveText("Sample");
});

test("Calc context access keys use sheet popup labels and preserve the sheet on cancellation", /** Verifies command routing from the real sheet tab. @param fixtures - Browser fixtures. @param fixtures.page - Calc frame. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("button", { name: "Insert Sheet" }).click();
  await page.getByRole("gridcell", { name: /^A1(?:\s|$)/u }).click();
  await page.keyboard.type("Keep");
  await page.keyboard.press("Enter");
  const cell = page.getByRole("gridcell", { name: "A1 Keep", exact: true });
  await expect(cell).toHaveText("Keep");
  const tab = page.getByRole("tab", { name: "Sheet2", exact: true });
  await tab.click({ button: "right" });
  const menu = page.getByRole("menu", { name: "Calc sheet context menu" });
  await expect(menu).toBeFocused();
  await page.keyboard.press("d");
  const question = page.getByRole("alertdialog", { name: "Delete Sheet" });
  await expect(question).toBeVisible({ timeout: 3000 });
  await expect(menu).toHaveCount(0);
  await question.getByRole("button", { name: "No", exact: true }).click();
  await expect(tab).toBeVisible();
  await expect(cell).toHaveText("Keep");
});
