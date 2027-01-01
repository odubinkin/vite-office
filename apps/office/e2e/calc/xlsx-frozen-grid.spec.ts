/** @fileoverview Browser regression for frozen pane rendering and file view state. */
import { checkPaneDraft } from "./live-pane-edit";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { expect, test, type Page } from "@playwright/test";
import { DocumentArchive } from "../../src/package/source/zippackage/document-archive";

test.use({ viewport: { width: 1440, height: 900 } });

/** Loads the pinned two-axis freeze fixture. @param page - Calc browser window. @returns Grid and frozen corner. */
async function openFrozenGrid(page: Page) {
  const source = fileURLToPath(
    new URL(
      "../../../../vendor/libreoffice-reference/sc/qa/unit/data/xlsx/freezePaneStartCell.xlsx",
      import.meta.url,
    ),
  );
  await page.goto("/calc");
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles(source);
  await expect(page.getByRole("dialog")).toHaveCount(0);

  const grid = page.getByRole("grid", { name: "Spreadsheet" });
  const corner = grid.locator('[data-calc-column="0"][data-calc-row="0"]');
  return { grid, corner };
}

test("Calc selects fixed headers from the frozen corner after scrolling", /** Checks the orthogonal origin independently of moving cells. @param fixtures - Browser fixture. @param fixtures.page - Calc page. @returns Completion. */ async ({
  page,
}) => {
  const { grid, corner } = await openFrozenGrid(page);
  await grid.evaluate(
    /** Moves both axes. @param el - Sheet portal. @returns Nothing. */ (el) => {
      el.scrollLeft += 550;
      el.scrollTop += 140;
    },
  );
  await expect(grid.locator('[data-calc-column="5"][data-calc-row="10"]')).toHaveCount(0);
  await corner.click();
  for (const name of ["Row 1", "Column A"]) {
    await grid.getByRole("button", { name, exact: true }).click();
    await expect(grid).toHaveAttribute(
      "aria-activedescendant",
      await corner.evaluate(
        /** Reads the frozen address. @param cell - Corner. @returns Cell id. */ (cell) => cell.id,
      ),
      { timeout: 2500 },
    );
    await expect(corner).toHaveAttribute("aria-selected", "true");
  }
});

test("Calc keeps the frozen XLSX rows and columns stationary while scrolling", /** Runs the pinned freeze-pane fixture through the actual grid and XLSX download. @param fixtures - Chromium fixtures. @param fixtures.page - Browser page. @returns Completion. */ async ({
  page,
}) => {
  const { grid, corner } = await openFrozenGrid(page);
  const fixedColumn = grid.locator('[data-calc-column="0"][data-calc-row="10"]');
  const fixedRow = grid.locator('[data-calc-column="5"][data-calc-row="0"]');
  await expect(corner).toBeInViewport();
  await expect(fixedColumn).toBeInViewport();
  await expect(fixedRow).toBeInViewport();
  const initial = await corner.boundingBox();
  const delta = await grid.evaluate(
    /** Measures native scrolling before Calc can repaint in its scroll handler. @param element - Spreadsheet viewport. @returns Cell displacement on each axis. */
    (element) => {
      const before = [
        '[data-calc-column="0"][data-calc-row="0"]',
        '[data-calc-column="0"][data-calc-row="10"]',
        '[data-calc-column="5"][data-calc-row="0"]',
      ].map(
        /** Finds and measures a cell in each frozen region. @param selector - Cell selector. @returns Cell and its original screen position. */
        (selector) => {
          const cell = element.querySelector(selector);
          if (!cell) throw new Error(`Missing frozen pane cell ${selector}`);
          const { x, y } = cell.getBoundingClientRect();
          return { cell, x, y };
        },
      );
      const { scrollLeft, scrollTop } = element;
      element.scrollLeft += 7;
      element.scrollTop += 5;
      const movement = before.map(
        /** Compares the screen position in the same browser task. @param position - Cell and original screen position. @returns Horizontal and vertical movement in pixels. */
        ({ cell, x, y }) => {
          const after = cell.getBoundingClientRect();
          return [after.x - x, after.y - y];
        },
      );
      element.scrollLeft = scrollLeft;
      element.scrollTop = scrollTop;
      return movement;
    },
  );
  expect(delta).toEqual([
    [0, 0],
    [0, -5],
    [-7, 0],
  ]);
  const name = page.getByRole("textbox", { name: "Name Box" });
  await expect(name).toHaveValue("F11");
  await grid.evaluate(
    /** Scrolls both actual DOM axes. @param element - Spreadsheet viewport. @returns Nothing. */ (
      element,
    ) => {
      element.scrollTop += 47;
      element.scrollLeft += 1000;
    },
  );
  await expect(fixedColumn).toHaveCount(0);
  await expect(fixedRow).toHaveCount(0);
  expect(await corner.boundingBox()).toEqual(initial);
  await expect(name).toHaveValue("F11");

  /** Reads the moving origin while allowing for the fixture's hidden fixed column and row. @returns First cell of the movable pane. */
  function movingOrigin(): Promise<string | null | undefined> {
    return grid.evaluate(
      /** Locates each movable axis in the real grid. @param element - Spreadsheet viewport. @returns First movable cell label. */
      (element) => {
        const column = Array.from(
          element.querySelectorAll<HTMLElement>('[data-calc-row="0"][data-calc-column]'),
        ).find(
          /** Skips the fixed columns. @param cell - Visible cell. @returns Whether it can scroll horizontally. */
          (cell) => Number(cell.dataset.calcColumn) >= 5,
        )?.dataset.calcColumn;
        const row = Array.from(
          element.querySelectorAll<HTMLElement>('[data-calc-column="0"][data-calc-row]'),
        ).find(
          /** Skips the fixed rows. @param cell - Visible cell. @returns Whether it can scroll vertically. */
          (cell) => Number(cell.dataset.calcRow) >= 10,
        )?.dataset.calcRow;
        return element
          .querySelector(`[data-calc-column="${column}"][data-calc-row="${row}"]`)
          ?.getAttribute("aria-label");
      },
    );
  }
  const origin = await movingOrigin();
  expect(origin).toMatch(/^[A-Z]+[1-9][0-9]*$/u);

  await corner.dblclick();
  await expect(page.getByRole("textbox", { name: "Edit cell A1" })).toBeInViewport();
  await page.keyboard.press("Escape");
  await expect(name).toHaveValue("A1");
  expect(await corner.boundingBox()).toEqual(initial);
  await expect.poll(movingOrigin).toBe(origin);

  await page.getByRole("menuitem", { name: "File" }).click();
  await page.getByRole("menuitem", { name: "Save As…" }).click();
  await page.getByRole("textbox", { name: "New copy name" }).fill("Scrolled frozen worksheet");
  await page.getByRole("button", { name: "Save copy" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.reload();
  await page.getByRole("button", { name: "Open", exact: true }).click();
  await page.getByRole("tab", { name: "In browser" }).click();
  await page
    .getByRole("dialog", { name: "Open", exact: true })
    .getByRole("button", { name: "Scrolled frozen worksheet", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect.poll(movingOrigin).toBe(origin);
  await expect(name).toHaveValue("A1");

  const download = page.waitForEvent("download");
  await page.getByRole("menuitem", { name: "File" }).click();
  await page.getByRole("menuitem", { name: "Export…" }).click();
  await page.getByRole("button", { name: "Download XLSX" }).click();
  const output = await (await download).path();
  if (!output) throw new Error("Missing frozen worksheet XLSX download.");
  const archive = await DocumentArchive.open(await readFile(output));
  const xml = await archive.readTextEntry("xl/worksheets/sheet1.xml");
  expect(xml.match(/<pane[^>]*\/>/u)?.[0]).toBe(
    `<pane xSplit="5" ySplit="10" topLeftCell="${origin}" activePane="bottomRight" state="frozen"/>`,
  );
});

test("Calc freezes the first row from View even when it is scrolled out of the grid", /** Checks the production freeze command, scroll behavior and XLSX pane output. @param fixtures - Chromium fixtures. @param fixtures.page - Page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid", { name: "Spreadsheet" });
  const top = grid.locator('[data-calc-column="0"][data-calc-row="0"]');
  await expect(top).toBeInViewport();
  await grid.evaluate(
    /** Scrolls the first row out of the body. @param element - Grid viewport. @returns Nothing. */
    (element) => {
      element.scrollTop += 100;
    },
  );
  await expect(top).toHaveCount(0);
  await page.getByRole("menuitem", { name: "View", exact: true }).click();
  await page.getByRole("menuitem", { name: "Freeze Cells", exact: true }).click();
  await page.getByRole("menuitem", { name: "Freeze First Row", exact: true }).click();
  await expect(top).toBeInViewport();
  const before = await top.boundingBox();
  await grid.evaluate(
    /** Scrolls the lower pane while leaving the first row fixed. @param element - Grid viewport. @returns Nothing. */
    (element) => {
      element.scrollTop += 100;
    },
  );
  await expect(top).toBeInViewport();
  expect(await top.boundingBox()).toEqual(before);

  const download = page.waitForEvent("download");
  await page.getByRole("menuitem", { name: "File", exact: true }).click();
  await page.getByRole("menuitem", { name: "Export…" }).click();
  await page.getByRole("button", { name: "Download XLSX" }).click();
  const output = await (await download).path();
  if (!output) throw new Error("Missing XLSX download after freezing first row.");
  const archive = await DocumentArchive.open(await readFile(output));
  const xml = await archive.readTextEntry("xl/worksheets/sheet1.xml");
  expect(xml.match(/<pane[^>]*\/>/u)?.[0]).toMatch(
    /<pane xSplit="0" ySplit="1" [^>]*state="frozen"\/>/u,
  );
});

test("Calc wheel moves only the unfrozen axes under the pointer", /** Checks the wheel across each band of a frozen sheet. @param fixtures - Browser fixture. @param fixtures.page - Calc sheet. @returns Completion. */ async ({
  page,
}) => {
  const { grid, corner } = await openFrozenGrid(page);
  const fixedColumn = grid.locator('[data-calc-column="0"][data-calc-row="13"]');
  const fixedRow = grid.locator('[data-calc-column="7"][data-calc-row="0"]');
  const top = await fixedRow.boundingBox({ timeout: 1500 }),
    left = await fixedColumn.boundingBox({ timeout: 1500 });
  if (!top || !left) throw new Error("Missing frozen cells");
  await corner.hover({ timeout: 3000 });
  await page.mouse.wheel(25, 25);
  await fixedColumn.hover({ timeout: 3000 });
  await page.mouse.wheel(25, 25);
  await expect
    .poll(async () => (await fixedColumn.boundingBox({ timeout: 1500 }))?.y, { timeout: 2500 })
    .toBe(left.y - 25);
  await expect.poll(() => fixedRow.boundingBox({ timeout: 1500 }), { timeout: 2500 }).toEqual(top);
  await fixedRow.hover({ timeout: 3000 });
  await page.mouse.wheel(25, 25);
  await expect
    .poll(async () => (await fixedRow.boundingBox({ timeout: 1500 }))?.x, { timeout: 2500 })
    .toBe(top.x - 25);
  await expect
    .poll(async () => (await fixedColumn.boundingBox({ timeout: 1500 }))?.y, { timeout: 2500 })
    .toBe(left.y - 25);
  await expect(page.getByRole("textbox", { name: "Name Box" })).toHaveValue("F11");
});

test("Calc scrolls the live editor inside frozen rows", /** Checks frozen view bounds. @param fixtures - Chrome fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  const { grid, corner } = await openFrozenGrid(page);
  await checkPaneDraft(
    page,
    corner,
    grid.locator('[data-calc-column="0"][data-calc-row="10"]'),
    grid.locator('[data-calc-column="5"][data-calc-row="0"]'),
  );
});

for (const horizontal of [true, false]) {
  test(`Calc returns the moving pane to the divider when Shift+${horizontal ? "Left" : "Up"} enters frozen cells`, /** Checks alignment before the active pane changes. @param fixtures - Browser fixture. @param fixtures.page - Sheet window. @returns Completion. */ async ({
    page,
  }) => {
    const { grid, corner } = await openFrozenGrid(page);
    const start = grid.locator('[data-calc-column="5"][data-calc-row="10"]');
    await start.click();
    const fixed = await corner.boundingBox();
    await grid.evaluate((element, across) => {
      if (across) element.scrollLeft += 1000;
      else element.scrollTop += 400;
    }, horizontal);
    await expect(start).toHaveCount(0);
    await page.keyboard.press(horizontal ? "Shift+ArrowLeft" : "Shift+ArrowUp");
    await expect(start).toBeInViewport({ timeout: 2500 });
    await expect(start).toHaveAttribute("aria-selected", "true");
    expect(await corner.boundingBox()).toEqual(fixed);
  });
}

/** Samples actual paint in a CSS-pixel screenshot. @param page - Browser. @param image - PNG. @param points - Coordinates within the image. @returns RGB samples. */
async function sampleColors(page: Page, image: Buffer, points: { x: number; y: number }[]) {
  return page.evaluate(
    /** Reads painted pixels. @param data - PNG and samples. @returns RGB values. */ async (
      data,
    ) => {
      const img = new Image();
      img.src = "data:image/png;base64," + data.encoded;
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Missing canvas");
      context.drawImage(img, 0, 0);
      return data.points.map(
        /** Reads one pixel. @param p - Point. @returns RGB. */ (p) =>
          Array.from(context.getImageData(p.x, p.y, 1, 1).data.slice(0, 3)),
      );
    },
    { encoded: image.toString("base64"), points },
  );
}

for (const divider of ["E5", "A5"]) {
  test(`Calc paints a frozen merge and edits its lower half after scrolling at ${divider}`, /** Verifies the rendered fill across later sticky rows. @param fixtures - Browser fixtures. @param fixtures.page - Calc. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    const name = page.getByRole("textbox", { name: "Name Box", exact: true });
    await name.fill("B2:C4");
    await name.press("Enter");
    await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
    const merged = grid.getByRole("gridcell", { name: "B2", exact: true });
    await expect(merged).toHaveAttribute("aria-rowspan", "3");
    await page.getByRole("button", { name: "Background Color", exact: true }).click();
    await expect(merged).toHaveCSS("background-color", "rgb(255, 255, 0)");
    const start = grid.getByRole("gridcell", { name: divider, exact: true });
    await start.click();
    await page.getByRole("button", { name: "Freeze Panes", exact: true }).click();
    const before = await merged.boundingBox();
    if (!before) throw new Error("Missing frozen merge");
    await grid.evaluate(
      /** Scrolls the lower pane. @param element - Sheet grid. */ (element) => {
        element.scrollTop = 420;
      },
    );
    await expect(start).toHaveCount(0, { timeout: 2500 });
    expect(await merged.boundingBox()).toEqual(before);
    const colors = await sampleColors(
      page,
      await merged.screenshot({ scale: "css" }),
      [0.15, 0.85].map(
        /** Samples upper and lower rows. @param y - Height fraction. @returns Point. */ (y) => ({
          x: before.width * 0.75,
          y: before.height * y,
        }),
      ),
    );
    expect.soft(colors).toEqual([
      [255, 255, 0],
      [255, 255, 0],
    ]);
    await merged.dblclick({
      position: { x: before.width * 0.75, y: before.height * 0.85 },
      timeout: 2000,
    });
    const editor = page.getByRole("textbox", { name: "Edit cell B2" });
    await expect(editor).toBeFocused({ timeout: 2000 });
    await page.keyboard.type("Frozen");
    await page.keyboard.press("Enter");
    await expect(grid.getByRole("gridcell", { name: /^B2\s/ })).toContainText("Frozen", {
      timeout: 2000,
    });
  });
}

test("Calc crossing merge maps all four pane fragments to its origin", /** Checks pane clipping and physical hit targets. @param fixtures - Browser fixtures. @param fixtures.page - Sheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  const divider = grid.getByRole("gridcell", { name: "C3", exact: true });
  await divider.click();
  await page.getByRole("button", { name: "Freeze Panes", exact: true }).click();
  const seam = await divider.boundingBox();
  if (!seam) throw new Error("Missing pane boundary");
  await name.fill("B2:E6");
  await name.press("Enter");
  await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
  const pieces = grid.locator('[data-calc-column="1"][data-calc-row="1"]');
  await expect(pieces).toHaveCount(4, { timeout: 2000 });
  await page.getByRole("button", { name: "Background Color", exact: true }).click();
  /** Locates a cell center relative to the freeze divider. @param dx - Column shift. @param dy - Row shift. @returns Page coordinates. */
  const center = (dx: number, dy: number) => ({
    x: seam.x + (dx + 0.5) * seam.width,
    y: seam.y + (dy + 0.5) * seam.height,
  });
  for (const offset of [0, 1]) {
    if (offset) {
      await page.mouse.move(seam.x + seam.width * 5, seam.y + seam.height * 6);
      await page.mouse.wheel(seam.width, seam.height);
      await expect
        .poll(
          /** Reads the first scrolling row and column. @returns Pane offsets. */ async () => [
            (
              await grid
                .getByRole("gridcell", { name: "D1", exact: true })
                .boundingBox({ timeout: 1500 })
            )?.x,
            (
              await grid
                .getByRole("gridcell", { name: "A4", exact: true })
                .boundingBox({ timeout: 1500 })
            )?.y,
          ],
          { timeout: 2500 },
        )
        .toEqual([seam.x, seam.y]);
    }
    const right = 2 - offset,
      bottom = 3 - offset;
    const points = [center(-1, -1), center(right, -1), center(-1, bottom), center(right, bottom)];
    const colors = await sampleColors(page, await page.screenshot({ scale: "css" }), [
      ...points,
      center(right + 1, bottom),
      center(right, bottom + 1),
    ]);
    const yellow = [255, 255, 0],
      white = [255, 255, 255];
    expect.soft(colors).toEqual([yellow, yellow, yellow, yellow, white, white]);
    for (const [index, point] of points.entries()) {
      const hit = await page.evaluate(
        /** Returns the visible owner at the sampled coordinate. @param p - Point. @returns Cell id. */ (
          p,
        ) => document.elementFromPoint(p.x, p.y)?.closest('[role="gridcell"]')?.id,
        point,
      );
      expect.soft(hit, `offset ${offset} pane ${index}`).toBe(`calc-0-1-1-${index}`);
      await grid.getByRole("gridcell", { name: "A1", exact: true }).click();
      await page.mouse.click(point.x, point.y);
      await expect
        .soft(grid)
        .toHaveAttribute("aria-activedescendant", /^calc-0-1-1-/, { timeout: 1000 });
    }
  }
  await page.keyboard.press("ArrowRight");
  await expect(name).toHaveValue("F2", { timeout: 1500 });
  await page.keyboard.press("ArrowLeft");
  await expect(grid).toHaveAttribute("aria-activedescendant", /^calc-0-1-1-/, { timeout: 1500 });
  await page.mouse.move(seam.x + seam.width * 5, seam.y + seam.height * 6);
  await page.mouse.wheel(seam.width * 6, seam.height * 8);
  await expect(pieces).toHaveCount(1, { timeout: 2000 });
  const corner = center(-1, -1);
  await grid.getByRole("gridcell", { name: "A1", exact: true }).click();
  await page.mouse.click(corner.x, corner.y);
  await expect(grid).toHaveAttribute("aria-activedescendant", "calc-0-1-1-0");
});
