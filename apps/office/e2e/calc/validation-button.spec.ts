/** @fileoverview Checks the selection list attached to a Calc cell. */
import { expect, test } from "@playwright/test";

test("Calc anchors the validity dropdown to the row bottom and opens on press", /** Exercises list geometry and input through the real sheet. @param fixtures - Browser fixtures. @param fixtures.page - Calc workspace. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const cell = grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
  await cell.click();
  for (const name of ["Format", "Rows", "Row Height…"])
    await page.getByRole("menuitem", { name, exact: true }).click();
  await page.getByRole("spinbutton", { name: "Height", exact: true }).fill("1in");
  await page.getByRole("button", { name: "OK", exact: true }).click();
  await expect(cell).toHaveCSS("height", "96px");
  await page.getByRole("menuitem", { name: "Data", exact: true }).click();
  await page.getByRole("menuitem", { name: /^Validity/ }).click();
  const panel = page.getByRole("dialog", { name: "Validity", exact: true });
  await panel.getByRole("combobox", { name: "Allow", exact: true }).selectOption("literal-list");
  await panel.getByRole("textbox", { name: "Entries", exact: true }).fill("Alpha\nBeta");
  await panel.getByRole("button", { name: "OK", exact: true }).click();
  const button = page.getByRole("button", { name: "Selection list", exact: true });
  await expect(button).toBeVisible();
  const box = await button.boundingBox(),
    bounds = await cell.boundingBox();
  if (!box || !bounds) throw Error("Missing validation geometry");
  expect(box.y + box.height).toBeCloseTo(bounds.y + bounds.height, 0);
  expect(box.x).toBeCloseTo(bounds.x + bounds.width, 0);
  await expect(button.locator("svg")).toBeVisible();
  const list = page.getByRole("listbox", { name: "Selection list values" });
  await button.hover();
  await page.mouse.down();
  try {
    await expect(list).toBeFocused({ timeout: 2000 });
  } finally {
    await page.mouse.up();
  }
  await expect(list).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(grid).toBeFocused();
  await button.press("Enter");
  await expect(list).toBeFocused();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expect(cell).toContainText("Beta");
  await expect(grid).toBeFocused();
});

for (const bottom of [false, true]) {
  test(`Calc keeps a long validity dropdown inside the grid at the ${bottom ? "bottom" : "top"} edge`, /** Checks native row limits, page travel and the sheet scroll position. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width: 900, height: 720 });
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    await expect(grid.getByRole("gridcell", { name: "A1", exact: true })).toBeVisible();
    const anchor = await grid.evaluate(
      /** Finds the last fully visible column on the requested row. @param element - Worksheet. @param lower - Choose the last row. @returns Anchor id. */ (
        element,
        lower,
      ) => {
        const frame = element.getBoundingClientRect();
        const cells = [...element.querySelectorAll<HTMLElement>('[role="gridcell"]')].filter(
          /** Excludes virtual rows and partly clipped columns. @param node - Candidate. @returns Fully visible. */ (
            node,
          ) => {
            const rect = node.getBoundingClientRect();
            return (
              rect.bottom <= frame.bottom - 16 &&
              rect.right <= frame.right - 16 &&
              rect.top >= frame.top
            );
          },
        );
        return (lower ? cells.at(-1) : cells[0])?.id;
      },
      bottom,
    );
    if (!anchor) throw Error("Missing visible cell");
    const cell = page.locator("#" + anchor);
    await cell.click();
    await page.getByRole("menuitem", { name: "Data", exact: true }).click();
    await page.getByRole("menuitem", { name: /^Validity/ }).click();
    const panel = page.getByRole("dialog", { name: "Validity", exact: true });
    await panel.getByRole("combobox", { name: "Allow", exact: true }).selectOption("literal-list");
    const entries = Array.from(
      { length: 30 },
      /** Supplies unique long choices. @param _ - Unused. @param index - Row. @returns Label. */ (
        _,
        index,
      ) => "Value " + String(index + 1).padStart(2, "0") + " with an extended label",
    );
    await panel.getByRole("textbox", { name: "Entries", exact: true }).fill(entries.join("\n"));
    await panel.getByRole("button", { name: "OK", exact: true }).click();
    const bounds = await cell.boundingBox(),
      frame = await grid.boundingBox();
    if (!bounds || !frame) throw Error("Missing sheet bounds");
    await page.keyboard.press("Alt+ArrowDown");
    const list = page.getByRole("listbox", { name: "Selection list values" });
    await expect(list).toBeFocused({ timeout: 2500 });
    const rows = list.getByRole("option");
    await expect(rows).toHaveCount(30);
    const box = await list.boundingBox(),
      row = await rows.first().boundingBox();
    if (!box || !row) throw Error("Missing list geometry");
    expect(box.x).toBeGreaterThanOrEqual(frame.x);
    expect(box.x + box.width).toBeLessThanOrEqual(frame.x + frame.width);
    if (bottom) expect(box.y + box.height).toBeLessThanOrEqual(bounds.y);
    else expect(box.y).toBeGreaterThanOrEqual(bounds.y + bounds.height);
    expect(box.height).toBe(12 * row.height + 4);
    await page.keyboard.press("PageDown");
    await expect(rows.nth(10)).toHaveAttribute("aria-selected", "true", { timeout: 1500 });
    const offset =
      /** Reads the list independently of the worksheet. @returns Vertical position. */ () =>
        list.evaluate(
          /** Reads list offset. @param node - List. @returns Pixels. */ (node) => node.scrollTop,
        );
    if (bottom) {
      await page.keyboard.press("PageDown");
      await expect(rows.nth(20)).toHaveAttribute("aria-selected", "true");
      expect(await offset()).toBe(10 * row.height);
      await page.keyboard.press("PageUp");
      await expect(rows.nth(10)).toHaveAttribute("aria-selected", "true");
      expect(await offset()).toBe(10 * row.height);
    } else {
      await list.evaluate(
        /** Scrolls away without moving the cursor. @param node - List. */ (node) => {
          node.scrollTop = node.scrollHeight;
        },
      );
      await page.keyboard.press("ArrowDown");
      await expect(rows.nth(11)).toHaveAttribute("aria-selected", "true");
      expect(await offset()).toBe(10 * row.height);
      await page.keyboard.press("ArrowUp");
    }
    await page.keyboard.press("PageUp");
    await expect(rows.first()).toHaveAttribute("aria-selected", "true");
    expect(await offset()).toBe(0);
    await list.evaluate(
      /** Hides the first choice without changing selection. @param node - List. */ (node) => {
        node.scrollTop = node.scrollHeight;
      },
    );
    await page.keyboard.press("ArrowUp");
    expect(await offset()).toBe(0);
    await expect(rows.first()).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("End");
    await expect(rows.last()).toBeInViewport({ ratio: 1 });
    await page.keyboard.press("PageUp");
    await page.keyboard.press("PageUp");
    await expect(rows.nth(9)).toHaveAttribute("aria-selected", "true");
    expect(await offset()).toBe(8 * row.height);
    await page.keyboard.press("End");
    await list.evaluate(
      /** Hides the last choice using the scrollbar. @param node - List. */ (node) => {
        node.scrollTop = 0;
      },
    );
    await page.keyboard.press("Control+ArrowDown");
    await expect(rows.last()).toBeInViewport({ ratio: 1, timeout: 1500 });
    await expect(rows.last()).toHaveAttribute("aria-selected", "true");
    await expect(cell).toBeInViewport();
    expect(await cell.boundingBox()).toEqual(bounds);
    if (!bottom) {
      await page.setViewportSize({ width: 390, height: 420 });
      await expect(list).toBeInViewport({ ratio: 1 });
      await expect(rows.last()).toBeInViewport({ ratio: 1 });
      await expect(rows.last()).toHaveAttribute("aria-selected", "true");
      await page.keyboard.press("Tab");
      await expect(list).toBeFocused();
      await page.keyboard.press("PageUp");
      await expect(rows.last()).toHaveAttribute("aria-selected", "false");
      await page.keyboard.press("End");
    }
    await page.keyboard.press("Enter");
    await expect(cell).toContainText("Value 30 with an extended label");
    await expect(grid).toBeFocused();
  });
}

for (const mode of ["Stop", "Warning", "Information"]) {
  test(
    "Calc cell validation alert preserves " +
      mode +
      " defaults, keyboard cancellation and long messages",
    /** Checks actual sheet commits and default responses. @param fixtures - Browser fixtures. @param fixtures.page - Calc worksheet. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/calc");
      page.setDefaultTimeout(4500);
      const grid = page.getByRole("grid");
      const cell = grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
      await cell.click();
      await page.keyboard.type("Alpha");
      await page.keyboard.press("Enter");
      await cell.click();
      await page.getByRole("menuitem", { name: "Data", exact: true }).click();
      await page.getByRole("menuitem", { name: /^Validity/ }).click();
      const panel = page.getByRole("dialog", { name: "Validity", exact: true });
      await panel
        .getByRole("combobox", { name: "Allow", exact: true })
        .selectOption("literal-list");
      await panel.getByRole("textbox", { name: "Entries", exact: true }).fill("Alpha\nBeta");
      await panel.getByRole("tab", { name: "Error Alert" }).click();
      await panel
        .getByRole("combobox", { name: "Action", exact: true })
        .selectOption({ label: mode });
      const title =
        mode === "Stop" ? "Vite Office Calc" : "InventoryValidationForTheNorthernSalesRegion";
      const message = "Select an allowed product.\n" + "Inventory_Product_Code_".repeat(6) + "End";
      if (mode !== "Stop")
        await panel.getByRole("textbox", { name: "Title", exact: true }).fill(title);
      await panel.getByRole("textbox", { name: "Error message", exact: true }).fill(message);
      await panel.getByRole("button", { name: "OK", exact: true }).click();
      const alert = page.getByRole("alertdialog", { name: title });
      const primary = alert.getByRole("button", {
        name: mode === "Information" ? "OK" : "Cancel",
        exact: true,
      });
      /** Enters a value absent from the literal list. @returns Completion. */
      async function invalidEdit() {
        await cell.click();
        await page.keyboard.type("Other");
        await page.keyboard.press("Enter");
        await expect(primary).toBeFocused({ timeout: 2500 });
      }
      await invalidEdit();
      await page.keyboard.down("Enter");
      await page.keyboard.down("Enter");
      await expect(primary).toBeFocused({ timeout: 1100 });
      await page.keyboard.press("Escape");
      await page.keyboard.up("Enter");
      await expect(primary).toBeFocused({ timeout: 1100 });
      await page.setViewportSize({ width: 320, height: 320 });
      await expect(primary).toBeInViewport({ ratio: 1, timeout: 1100 });
      await expect(alert.locator("p")).toHaveText(message);
      for (const node of [alert, alert.locator("p"), alert.locator("h2")]) {
        expect(
          await node.evaluate(
            /** Checks each text container for unreachable characters. @param el - Rendered element. @returns Overflow. */
            (el) => el.scrollWidth - el.clientWidth,
          ),
        ).toBeLessThanOrEqual(1);
      }
      await page.keyboard.press("Tab");
      await expect(alert.locator(":focus")).toHaveCount(1);
      await page.keyboard.press("Escape");
      await expect(grid).toBeFocused({ timeout: 1800 });
      const address = page.getByRole("textbox", { name: "Name Box", exact: true });
      await expect(address).toHaveValue("A2");
      await page.setViewportSize({ width: 1280, height: 720 });
      await page.keyboard.press("ArrowUp");
      await expect(address).toHaveValue("A1");
      await expect(cell).toHaveText("Alpha");
      await invalidEdit();
      await page.keyboard.press("Enter");
      await expect(grid).toBeFocused({ timeout: 1800 });
      await expect(cell).toHaveText(mode === "Information" ? "Other" : "Alpha");
      if (mode === "Warning") {
        await invalidEdit();
        await page.keyboard.press("ArrowLeft");
        await expect(alert.getByRole("button", { name: "OK" })).toBeFocused({ timeout: 1200 });
        await page.keyboard.press("Space");
        await expect(cell).toHaveText("Other");
      }
      if (mode !== "Stop") {
        await page.keyboard.press("Control+z");
        await expect(cell).toHaveText("Alpha");
      }
    },
  );
}

for (const method of ["cursor", "pointer", "prefix"]) {
  test(
    "Calc dropdown travel by " + method + " stays tentative until activation",
    /** Checks native tree travel and selection against an unchanged sheet. @param fixtures - Browser fixtures. @param fixtures.page - Calc workspace. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/calc");
      const grid = page.getByRole("grid");
      const cell = grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
      await cell.click();
      await page.getByRole("menuitem", { name: "Data", exact: true }).click();
      await page.getByRole("menuitem", { name: /^Validity/ }).click();
      const panel = page.getByRole("dialog", { name: "Validity", exact: true });
      await panel
        .getByRole("combobox", { name: "Allow", exact: true })
        .selectOption("literal-list");
      await panel
        .getByRole("textbox", { name: "Entries", exact: true })
        .fill("Alpha\nBeta\nBravo\nBeta\nＢｉｓｏｎ\nCharlie");
      await panel.getByRole("button", { name: "OK", exact: true }).click();
      const list = page.getByRole("listbox", { name: "Selection list values" });
      const rows = list.getByRole("option");
      const selected = list.getByRole("option", { selected: true });
      await page.keyboard.press("Alt+ArrowDown");
      await expect(rows).toHaveCount(6, { timeout: 1800 });
      await expect(selected).toHaveCount(0);
      if (method === "cursor") {
        for (const key of ["Home", "PageUp", "Alt+ArrowDown", "Alt+End", "Alt+Enter"]) {
          await page.keyboard.press(key);
          await expect(list).toBeFocused({ timeout: 1200 });
          await expect(list).toHaveAttribute("aria-activedescendant", /-0$/);
          await expect(selected).toHaveCount(0, { timeout: 1200 });
        }
        await page.keyboard.press("End");
        await page.keyboard.press("Control+ArrowUp");
        await page.keyboard.press("Control+ArrowDown");
        await page.keyboard.press("End");
        await page.keyboard.press("PageDown");
        await expect(list).toHaveAttribute("aria-activedescendant", /-5$/);
        await expect(selected).toHaveCount(0, { timeout: 1200 });
        await page.keyboard.press("Home");
        await page.keyboard.press("Control+ArrowDown");
        await expect(list).toHaveAttribute("aria-activedescendant", /-1$/);
        await expect(selected).toHaveCount(0, { timeout: 1200 });
        await page.keyboard.press("Space");
        await expect(selected).toHaveText("Beta", { timeout: 1200 });
        await page.keyboard.press("ArrowDown");
      } else if (method === "pointer") {
        await rows.nth(1).hover();
        await expect(selected).toHaveText("Beta", { timeout: 1200 });
        await page.keyboard.press("ArrowDown");
      } else {
        await page.keyboard.press("b");
        await expect(rows.nth(1)).toHaveAttribute("aria-selected", "true", { timeout: 1200 });
        await page.keyboard.press("b");
      }
      await expect(selected).toHaveText("Bravo", { timeout: 1200 });
      await expect(cell).toHaveText("");
      await page.keyboard.press("Escape");
      await expect(grid).toBeFocused();
      await expect(cell).toHaveText("");
      await page.keyboard.press("Alt+ArrowDown");
      await expect(selected).toHaveCount(0);
      await page.keyboard.press("b");
      await page.keyboard.press("i");
      await expect(selected).toHaveText("Ｂｉｓｏｎ", { timeout: 1200 });
      if (method === "prefix") {
        await page.keyboard.press("Enter");
        await expect(cell).toHaveText("Ｂｉｓｏｎ");
        await page.keyboard.press("Control+z");
        await expect(cell).toHaveText("");
        await page.keyboard.press("Alt+ArrowDown");
        await page.keyboard.press("b");
        await page.keyboard.press("i");
        await expect(selected).toHaveText("Ｂｉｓｏｎ");
      }
      await page.keyboard.press("ArrowUp");
      await expect(rows.nth(3)).toHaveAttribute("aria-selected", "true");
      await page.keyboard.press("Enter");
      await expect(cell).toHaveText("Beta");
      await page.keyboard.press("Alt+ArrowDown");
      await expect(rows.nth(1)).toHaveAttribute("aria-selected", "true", { timeout: 1200 });
      await page.keyboard.press("Escape");
      await expect(grid).toBeFocused();
    },
  );
}

for (const direction of ["vertical", "horizontal"]) {
  test(
    "Calc merged validation stays anchored across " + direction + " clipping",
    /** Checks real merged cell geometry and selection after restoring the pane. @param fixtures - Browser fixtures. @param fixtures.page - Calc worksheet. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/calc");
      const grid = page.getByRole("grid");
      const name = page.getByRole("textbox", { name: "Name Box", exact: true });
      await name.fill("A1:E8");
      await name.press("Enter");
      await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
      const cell = grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
      await expect(cell).toHaveAttribute("aria-rowspan", "8");
      await cell.click();
      await page.getByRole("menuitem", { name: "Data", exact: true }).click();
      await page.getByRole("menuitem", { name: /^Validity/ }).click();
      const panel = page.getByRole("dialog", { name: "Validity", exact: true });
      await panel
        .getByRole("combobox", { name: "Allow", exact: true })
        .selectOption("literal-list");
      await panel.getByRole("textbox", { name: "Entries", exact: true }).fill("Alpha\nBeta");
      await panel.getByRole("button", { name: "OK", exact: true }).click();
      const button = page.getByRole("button", { name: "Selection list", exact: true });
      const next = grid.getByRole("gridcell", { name: /^F1(?:\s|$)/ });
      const neighbor = await next.boundingBox();
      const anchor = await button.boundingBox();
      if (!neighbor || !anchor) throw Error("Missing validation button or adjacent cell");
      expect(anchor.x).toBeCloseTo(neighbor.x, 0);
      expect(anchor.y + anchor.height).toBeCloseTo(neighbor.y + neighbor.height, 0);
      if (direction === "vertical") {
        await grid.evaluate(
          /** Scrolls the first rows behind the header. @param node - Grid. @returns Nothing. */
          (node) => {
            node.scrollTop = 2;
          },
        );
        await expect(next).not.toBeInViewport({ timeout: 1600 });
      } else {
        await page.setViewportSize({ width: 320, height: 650 });
        await expect(next).not.toBeInViewport({ timeout: 1600 });
      }
      await expect(cell).toBeInViewport();
      await expect(button).not.toBeInViewport({ timeout: 1600 });
      const list = page.getByRole("listbox", { name: "Selection list values" });
      await page.keyboard.press("Alt+ArrowDown");
      await expect(list).toBeFocused({ timeout: 1800 });
      await expect(list).toBeInViewport({ ratio: 1 });
      await page.keyboard.press("Escape");
      await expect(grid).toBeFocused();
      await page.setViewportSize({ width: 1280, height: 720 });
      await grid.evaluate(
        /** Reveals the entire merge. @param node - Grid. @returns Nothing. */
        (node) => {
          node.scrollTop = 0;
          node.scrollLeft = 0;
        },
      );
      await expect(button).toBeInViewport({ ratio: 1, timeout: 1800 });
      await button.click();
      await expect(list).toBeFocused();
      const popup = await list.boundingBox(),
        merged = await cell.boundingBox();
      if (!popup || !merged) throw Error("Missing selection list or merge");
      expect(popup.y).toBeGreaterThanOrEqual(merged.y + merged.height);
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("Enter");
      await expect(grid).toBeFocused();
      await expect(cell).toHaveText("Beta");
    },
  );
}

for (const rtl of [false, true]) {
  test(
    "Calc horizontal list arrows preserve the cell and choice rtl=" + rtl,
    /** Checks flat tree control keys on an overflowing option. @param fixtures - Browser. @returns Completion. */ async ({
      page,
    }) => {
      await page.goto("/calc");
      const grid = page.getByRole("grid");
      if (rtl) {
        await page
          .getByRole("tablist", { name: "Sheets" })
          .getByRole("tab")
          .first()
          .click({ button: "right" });
        await page.getByRole("menuitemcheckbox", { name: "Sheet Right-To-Left" }).click();
        await expect(grid).toHaveAttribute("dir", "rtl");
      }
      await grid.getByRole("gridcell", { name: "A1", exact: true }).click();
      await page.keyboard.type("W");
      await page.keyboard.insertText("Wide".repeat(85));
      await page.keyboard.press("Enter");
      const cell = grid.getByRole("gridcell", { name: "A2", exact: true });
      await expect(cell).toBeVisible();
      await page.keyboard.press("Alt+ArrowDown");
      const list = page.getByRole("listbox", { name: "Selection list values" });
      await expect(list).toBeFocused({ timeout: 2500 });
      await page.keyboard.press("ArrowDown");
      const choice = list.getByRole("option", { selected: true });
      await expect(choice).toHaveText(/^WWide/, { timeout: 1500 });
      const initial = await list.evaluate(
        /** Starts inside a wide value. @param box - Popup. @param mirrored - Sheet direction. @returns Logical offset. */
        (box, mirrored) => {
          box.scrollLeft = mirrored ? -40 : 40;
          return Math.abs(box.scrollLeft);
        },
        rtl,
      );
      expect(initial).toBe(40);
      const offset = /** Reads horizontal list position. @returns Distance from the start. */ () =>
        list.evaluate(
          /** Reads normalized scroll position. @param box - Popup. @returns Pixels. */ (box) =>
            Math.abs(box.scrollLeft),
        );
      await page.keyboard.press(rtl ? "ArrowRight" : "ArrowLeft");
      expect(await offset()).toBe(32);
      await page.keyboard.press(rtl ? "ArrowLeft" : "ArrowRight");
      expect(await offset()).toBe(32);
      await expect(choice).toHaveText(/^WWide/);
      await expect(list).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(grid).toBeFocused();
      await expect(cell).toHaveAttribute("aria-selected", "true", { timeout: 1500 });
    },
  );
}
