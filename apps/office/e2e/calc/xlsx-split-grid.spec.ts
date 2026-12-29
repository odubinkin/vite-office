/** @fileoverview Production Chromium coverage of normal split windows loaded from XLSX. */
import { checkPaneDraft } from "./live-pane-edit";
import { readFile } from "node:fs/promises";
import { expect, test, type Locator, type Page } from "@playwright/test";
import {
  DocumentArchive,
  DocumentArchiveWriter,
} from "../../src/package/source/zippackage/document-archive";

const spreadsheetML = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

/** Creates a normal two-axis view in the pinned workbook's active sheet. @returns Local XLSX bytes. */
async function splitWorkbook(): Promise<Buffer> {
  const source = await DocumentArchive.open(
    await readFile(
      new URL(
        "../../../../vendor/libreoffice-reference/sc/qa/unit/data/xlsx/sheet-names.xlsx",
        import.meta.url,
      ),
    ),
  );
  const writer = new DocumentArchiveWriter();
  for (const part of source.getEntryNames()) {
    const content =
      part !== "xl/worksheets/sheet5.xml"
        ? await source.readEntry(part)
        : new TextEncoder().encode(
            (await source.readTextEntry(part))
              .replace(
                '<sheetViews><sheetView tabSelected="1" workbookViewId="0"/></sheetViews>',
                '<sheetViews><sheetView topLeftCell="B3" workbookViewId="0"><pane xSplit="5100" ySplit="3600" topLeftCell="G12" activePane="bottomRight" state="split"/><selection pane="bottomRight" activeCell="G12" sqref="G12"/></sheetView></sheetViews>',
              )
              .replace(
                "<sheetData/>",
                '<sheetData><row r="12"><c r="G12"><v>42</v></c></row></sheetData>',
              ),
          );
    writer.putNextEntry(part, content);
  }
  return Buffer.from(await writer.finish());
}

/** Queries the current first cell for one view pane. @param grid - Spreadsheet. @param part - Native view part. @returns First cell. */
function firstCell(grid: Locator, part: number): Locator {
  return grid.locator(`[data-calc-pane="${part}"]`).first();
}

/** Opens the split fixture with the native bottom-right cursor. @param page - Calc window. @returns Worksheet controls. */
async function openSplitSheet(page: Page) {
  const grid = page.getByRole("grid", { name: "Spreadsheet" });
  const open = page.getByRole("button", { name: "Open", exact: true });
  const name = page.getByRole("textbox", { name: "Name Box" });
  await page.goto("/calc");
  await open.click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles({
    buffer: await splitWorkbook(),
    name: "Normal split.xlsx",
    mimeType: spreadsheetML,
  });
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(firstCell(grid, 0)).toHaveAttribute("aria-label", "B3");
  await expect(firstCell(grid, 1)).toHaveAttribute("aria-label", "G3");
  await expect(firstCell(grid, 2)).toHaveAttribute("aria-label", "B12");
  await expect(firstCell(grid, 3)).toHaveAttribute("aria-label", "G12");
  await expect(name).toHaveValue("G12");

  return { grid, open, name };
}

test("Calc scrolls both pairs of normal XLSX panes independently", /** Verifies pane pairing, activation and storage in the built application. @param browser - Chromium fixtures. @param browser.page - Actual browser page. @returns Completion. */ async ({
  page,
}) => {
  const { grid, open, name } = await openSplitSheet(page);
  const top = await firstCell(grid, 0).boundingBox();
  if (!top) throw new Error("Top left split pane is missing.");
  await page.mouse.move(top.x + 8, top.y + 8);
  await page.mouse.wheel(120, 72);
  await expect(firstCell(grid, 0)).not.toHaveAttribute("aria-label", "B3");
  await expect(firstCell(grid, 1)).not.toHaveAttribute("aria-label", "G3");
  await expect(firstCell(grid, 2)).not.toHaveAttribute("aria-label", "B12");
  await expect(firstCell(grid, 3)).toHaveAttribute("aria-label", "G12");
  const first = await firstCell(grid, 0).getAttribute("aria-label");
  if (!first) throw new Error("Missing first position after scrolling.");
  const bottom = await firstCell(grid, 3).boundingBox();
  if (!bottom) throw new Error("Bottom right split pane is missing.");
  await page.mouse.move(bottom.x + 8, bottom.y + 8);
  await page.mouse.wheel(120, 72);
  await expect(firstCell(grid, 3)).not.toHaveAttribute("aria-label", "G12");
  await expect(firstCell(grid, 0)).toHaveAttribute("aria-label", first);
  const second = await firstCell(grid, 3).getAttribute("aria-label");
  if (!second) throw new Error("Missing second position after scrolling.");

  const right = await firstCell(grid, 1).boundingBox();
  if (!right) throw new Error("Top right split pane is missing.");
  // The first cell can be partially clipped. Choose a point a cell away from its clipped edges.
  await page.mouse.click(right.x + 110, right.y + 25);
  await expect(grid).toHaveAttribute("aria-activedescendant", /-1$/u);
  const cursor = await name.inputValue();
  await page.getByRole("menuitem", { name: "File" }).click();
  await page.getByRole("menuitem", { name: "Save As…" }).click();
  await page.getByRole("textbox", { name: "New copy name" }).fill("Normal split saved");
  await page.getByRole("button", { name: "Save copy" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.reload();
  await open.click();
  await page.getByRole("tab", { name: "In browser" }).click();
  await page
    .getByRole("dialog", { name: "Open", exact: true })
    .getByRole("button", { name: "Normal split saved", exact: true })
    .click();
  await expect(firstCell(grid, 0)).toHaveAttribute("aria-label", first);
  await expect(firstCell(grid, 3)).toHaveAttribute("aria-label", second);
  await expect(grid).toHaveAttribute("aria-activedescendant", /-1$/u);
  await expect(name).toHaveValue(cursor);

  const pending = page.waitForEvent("download");
  await page.getByRole("menuitem", { name: "File" }).click();
  await page.getByRole("menuitem", { name: "Export…" }).click();
  await page.getByRole("button", { name: "Download XLSX" }).click();
  const path = await (await pending).path();
  if (!path) throw new Error("Missing XLSX download.");
  const buffer = await readFile(path);
  const archive = await DocumentArchive.open(buffer);
  const xml = await archive.readTextEntry("xl/worksheets/sheet5.xml");
  expect(xml).toMatch(new RegExp(`<sheetView [^>]*topLeftCell="${first}"`, "u"));
  expect(xml.match(/<pane[^>]*\/>/u)?.[0]).toBe(
    `<pane xSplit="5100" ySplit="3600" topLeftCell="${second}" activePane="topRight" state="split"/>`,
  );
  await page.setViewportSize({ width: 430, height: 844 });
  await open.click();
  await page.getByRole("tab", { name: "On computer" }).click();
  await page.getByLabel("Browse").setInputFiles({
    buffer,
    name: "Normal split downloaded.xlsx",
    mimeType: spreadsheetML,
  });
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(firstCell(grid, 0)).toHaveAttribute("aria-label", first);
  await expect(firstCell(grid, 3)).toHaveAttribute("aria-label", second);
  await expect(name).toHaveValue(cursor);
});

test("Calc activates the pressed header pane and retains the other axis", /** Checks keyboard ownership and header coordinates on both sides of each split. @param fixtures - Browser fixture. @param fixtures.page - Calc. @returns Completion. */ async ({
  page,
}) => {
  const { grid } = await openSplitSheet(page);
  for (const [label, cell, pane] of [
    ["Column C", "C12", 2],
    ["Row 4", "B4", 0],
    ["Column H", "H3", 1],
    ["Row 13", "G13", 3],
  ] as const) {
    await grid.getByRole("button", { name: label, exact: true }).last().click();
    const active = grid.locator(`[data-calc-pane="${pane}"][aria-label="${cell}"]`);
    await expect(active).toBeVisible({ timeout: 2500 });
    await expect(grid).toHaveAttribute(
      "aria-activedescendant",
      await active.evaluate(
        /** Reads the rendered pane identifier. @param cell - Active cell. @returns DOM id. */ (
          cell,
        ) => cell.id,
      ),
      { timeout: 2500 },
    );
    await expect(grid).toBeFocused();
  }
});

test("Calc activates the split pane holding a dragged reference and keeps formula focus", /** Moves a reference outside the editing pane. @param fixtures - Browser fixtures. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  const { grid } = await openSplitSheet(page);
  const line = page.getByRole("textbox", { name: "Input line" });
  await line.fill("=SUM(G3:H4)");
  await line.press("Enter");
  await page.keyboard.press("ArrowUp");
  await line.click();
  await expect(page.locator('[data-calc-range-finder="0"]').first()).toBeVisible();
  const start = await firstCell(grid, 1).boundingBox();
  const end = await grid.locator('[data-calc-pane="1"][aria-label="H4"]').boundingBox();
  if (!start || !end) throw new Error("Missing reference cells");
  await page.mouse.move(start.x + start.width / 2, start.y + start.height / 2);
  await expect(grid).toHaveCSS("cursor", "grab");
  await page.mouse.down();
  await expect(grid).toHaveAttribute("aria-activedescendant", /-1$/u);
  await expect(grid).toHaveCSS("cursor", "grab");
  await page.mouse.move(end.x + end.width / 2, end.y + end.height / 2);
  await page.mouse.up();
  await expect(line).toHaveValue("=SUM(H4:I5)");
  await expect(line).toBeFocused();
  await page.mouse.move(end.x + 3, end.y + 3);
  await expect(grid).toHaveCSS("cursor", "crosshair");
  await page.mouse.down();
  const opposite = await grid.locator('[data-calc-pane="1"][aria-label="J6"]').boundingBox();
  if (!opposite) throw new Error("Missing target beyond the opposite corner");
  await page.mouse.move(opposite.x + opposite.width / 2, opposite.y + opposite.height / 2);
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await expect(line).toHaveValue("=SUM(I5:J6)");
  await expect(line).toBeFocused();
});

test("Calc scrolls only the pane axes under a dragged block at the split", /** Checks both sides of a pane separator and cancels the transfer. @param fixtures - Browser fixtures. @param fixtures.page - Calc frame. @returns Completion. */ async ({
  page,
}) => {
  const { grid } = await openSplitSheet(page);
  const source = firstCell(grid, 3);
  await source.click();
  await grid.locator('[data-calc-pane="3"][aria-label="H13"]').click({ modifiers: ["Shift"] });
  await source.hover();
  const start = await source.boundingBox();
  if (!start) throw Error("Missing split origin");
  await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
  await page.clock.pauseAt(new Date("2026-01-01T00:00:02Z"));
  await page.mouse.down();
  await page.mouse.move(start.x - 12, start.y - 12);
  await expect(grid).toHaveCSS("cursor", "move");
  await expect(firstCell(grid, 0)).toHaveAttribute("aria-label", "C4");
  await expect(firstCell(grid, 3)).toHaveAttribute("aria-label", "G12");
  await page.mouse.move(start.x - 2, start.y - 2);
  await expect(grid).toHaveCSS("cursor", "not-allowed");
  await expect(page.locator("[data-calc-drag-rect]")).toHaveCount(0);
  await page.mouse.move(start.x + 9, start.y + 9);
  await expect(firstCell(grid, 3)).toHaveAttribute("aria-label", "F11");
  await expect(firstCell(grid, 0)).toHaveAttribute("aria-label", "C4");
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await page.clock.runFor(300);
  await expect(firstCell(grid, 3)).toHaveAttribute("aria-label", "F11");
  await expect(grid.locator('[data-calc-pane="3"][aria-label="G12"]')).toHaveText("42");
  await expect(page.locator("[data-calc-drag-rect]")).toHaveCount(0);
});

test("Calc retains the capturing pane across both normal dividers", /** Verifies selection coordinates outside a scrolled pane. @param fixtures - Browser fixtures. @param fixtures.page - Sheet view. @returns Completion. */ async ({
  page,
}) => {
  const { grid, name } = await openSplitSheet(page);
  const origin = await firstCell(grid, 3).boundingBox();
  const start = await grid.locator('[data-calc-pane="3"][aria-label="H13"]').boundingBox();
  if (!origin || !start) throw new Error("Missing bottom right pane");
  await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
  await page.clock.pauseAt(new Date("2026-01-01T00:00:02Z"));
  await page.mouse.move(start.x + 8, start.y + 8);
  await page.mouse.down();
  await page.mouse.move(origin.x - 10, origin.y - 9);
  await expect(name).toHaveValue("F11:H13", { timeout: 2500 });
  await expect(firstCell(grid, 0)).toHaveAttribute("aria-label", "B3");
  await expect(firstCell(grid, 3)).toHaveAttribute("aria-label", "F11");
  await page.clock.runFor(310);
  await expect(firstCell(grid, 3)).toHaveAttribute("aria-label", "E10");
  await page.mouse.up();
  await page.clock.runFor(400);
  await expect(name).toHaveValue("E10:H13");
  await expect(firstCell(grid, 0)).toHaveAttribute("aria-label", "B3");
});

test("Calc AutoFill scrolls the captured bottom pane above its divider", /** Checks the source pane and committed series after crossing a normal split. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  const { grid } = await openSplitSheet(page);
  const origin = await firstCell(grid, 3).boundingBox();
  if (!origin) throw new Error("Missing split origin");
  await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
  await page.clock.pauseAt(new Date("2026-01-01T00:00:02Z"));
  await page.mouse.move(origin.x + origin.width - 1, origin.y + origin.height - 1);
  await page.mouse.down();
  await page.mouse.move(origin.x + origin.width * 0.75, origin.y - origin.height * 0.75);
  await expect(firstCell(grid, 3)).toHaveAttribute("aria-label", "G11", { timeout: 2500 });
  await expect(firstCell(grid, 1)).toHaveAttribute("aria-label", "G3");
  await expect(page.getByRole("tooltip")).toHaveText("41", { timeout: 2500 });
  await page.mouse.up();
  await expect(grid.locator('[data-calc-pane="3"][aria-label="G11"]')).toHaveText("41");
});

for (const columns of [true, false])
  test(`Calc header drag keeps its source across the ${columns ? "column" : "row"} divider`, /** Checks repeat timing and independent pane origins. @param fixtures - Browser fixtures. @param fixtures.page - Calc window. @returns Completion. */ async ({
    page,
  }) => {
    const { grid } = await openSplitSheet(page);
    const origin = await firstCell(grid, 3).boundingBox();
    const start = await grid
      .getByRole("button", { name: columns ? "Column H" : "Row 13", exact: true })
      .last()
      .boundingBox();
    if (!origin || !start) throw new Error("Missing split headers");
    await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
    await page.clock.pauseAt(new Date("2026-01-01T00:00:02Z"));
    const x = start.x + start.width / 2,
      y = start.y + start.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(columns ? origin.x - 10 : x, columns ? y : origin.y - 9);
    await page.clock.runFor(49);
    await expect(firstCell(grid, 3)).toHaveAttribute("aria-label", "G12", { timeout: 1500 });
    await page.clock.runFor(1);
    await expect(firstCell(grid, 3)).toHaveAttribute("aria-label", columns ? "F12" : "G11", {
      timeout: 1500,
    });
    await page.clock.runFor(50);
    await page.mouse.up();
    await page.clock.runFor(200);
    await expect(firstCell(grid, 3)).toHaveAttribute("aria-label", columns ? "E12" : "G10");
    await expect(firstCell(grid, 3)).toHaveAttribute("aria-selected", "true");
    await expect(grid.locator('[data-calc-pane="3"][aria-label="H13"]')).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(grid.locator('[data-calc-pane="3"][aria-label="I14"]')).toHaveAttribute(
      "aria-selected",
      "false",
    );
    await expect(firstCell(grid, 0)).toHaveAttribute("aria-label", "B3");
  });

test("Calc scrolls the live editor inside a normal split", /** Checks split view bounds. @param fixtures - Chrome fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  const { grid } = await openSplitSheet(page);
  await checkPaneDraft(page, firstCell(grid, 0), firstCell(grid, 2), firstCell(grid, 1));
});

test("Calc mirrors the cell cursor across overlapping split panes while keeping keyboard focus unique", /** Checks active and secondary cursor colors and movement. @param fixtures - Browser fixture. @param fixtures.page - Sheet window. @returns Completion. */ async ({
  page,
}) => {
  const { grid, name } = await openSplitSheet(page);
  await grid.evaluate((element) => element.scrollTo(0, 0));
  const copies = grid.locator('[data-calc-pane][aria-label="C4"]');
  await expect(copies).toHaveCount(4);
  for (const pane of [3, 0]) {
    const active = grid.locator(`[data-calc-pane="${pane}"][aria-label="C4"]`);
    await active.click();
    await expect(name).toHaveValue("C4");
    await expect(grid).toHaveAttribute(
      "aria-activedescendant",
      await active.evaluate((el) => el.id),
    );
    const colors = await copies.evaluateAll((cells) =>
      cells.map((cell) => getComputedStyle(cell).outlineColor),
    );
    await expect(grid.locator('[aria-label="C4"][aria-selected="true"]')).toHaveCount(4, {
      timeout: 1800,
    });
    for (const copy of await copies.all()) await expect(copy).toHaveCSS("outline-style", "solid");
    expect(new Set(colors).size).toBe(2);
    const activeColor = await active.evaluate((el) => getComputedStyle(el).outlineColor);
    expect(colors.filter((color) => color === activeColor)).toHaveLength(1);
    await page.keyboard.press("ArrowRight");
    await expect(name).toHaveValue("D4");
    await expect(grid).toHaveAttribute("aria-activedescendant", new RegExp(`-3-3-${pane}$`));
    for (const copy of await copies.all()) await expect(copy).toHaveCSS("outline-style", "none");
    const next = grid.locator('[data-calc-pane][aria-label="D4"]');
    await expect(next).toHaveCount(4);
    for (const copy of await next.all()) await expect(copy).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("Shift+ArrowLeft");
    await expect(name).toHaveValue("C4:D4");
    for (const copy of await next.all()) await expect(copy).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("F2");
    const editor = page.getByRole("textbox", { name: "Edit cell C4" });
    await expect(editor).toHaveCount(1);
    await expect(editor).toBeFocused();
    await page.keyboard.press("Escape");
  }
});

for (const top of [false, true]) {
  test(`Calc displays a live draft in overlapping panes during ${top ? "input line" : "cell"} editing`, /** Checks draft visibility, focus ownership and commit boundaries. @param fixtures - Browser fixture. @param fixtures.page - Sheet window. @returns Completion. */ async ({
    page,
  }) => {
    const { grid } = await openSplitSheet(page);
    await grid.evaluate((el) => el.scrollTo(0, 0));
    const cells = grid.locator('[data-calc-pane][aria-label="C4"]');
    await expect(cells).toHaveCount(4);
    await grid.locator('[data-calc-pane="0"][aria-label="C4"]').click();
    await page.keyboard.type("old");
    await page.keyboard.press("Enter");
    await page.keyboard.press("ArrowUp");
    const editor = page.getByRole("textbox", {
      name: top ? "Input line" : "Edit cell C4",
      exact: true,
    });
    for (const key of ["Escape", "Enter"]) {
      if (top) await editor.click();
      else await page.keyboard.press("F2");
      await editor.press("End");
      await page.keyboard.type("Text");
      await expect(editor).toBeFocused();
      const mirrors = page.locator("[data-calc-edit-mirror]");
      await expect(mirrors).toHaveCount(top ? 4 : 3, { timeout: 1800 });
      for (const mirror of await mirrors.all()) {
        await expect(mirror).toHaveText("oldText");
        await expect(mirror).toBeInViewport();
      }
      await expect(page.getByRole("textbox", { name: "Edit cell C4" })).toHaveCount(top ? 0 : 1);
      await page.keyboard.press(key);
      await expect(mirrors).toHaveCount(0);
      for (const cell of await cells.all())
        await expect(cell).toHaveText(key === "Escape" ? "old" : "oldText");
    }
  });
}
