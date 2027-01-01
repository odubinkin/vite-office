/** @fileoverview Actual browser mouse formula entry and DOM-free native-owner dispatch. */
import { expect, test } from "@playwright/test";
import { installKernelFixture } from "../shared/kernel-fixture";
for (const width of [1280, 390])
  test(`points formula references and cell/header blocks at ${width}px`, /** Real browser caret and captured mouse gestures operate on the production document. @param fixtures - Browser. @returns Completion. */ async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/calc");
    const grid = page.getByRole("grid"),
      line = page.getByRole("textbox", { name: "Input line" });
    await grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ }).click();
    await page.keyboard.type("4");
    await page.keyboard.press("Enter");
    await page.keyboard.type("6");
    await page.keyboard.press("Enter");
    const name = page.getByRole("textbox", { name: "Name Box" });
    await name.fill("D5");
    await name.press("Enter");
    await page.getByRole("button", { name: "Formula", exact: true }).click();
    await line.fill("=SUM(");
    const first = await grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ }).boundingBox(),
      last = await grid.getByRole("gridcell", { name: /^A2(?:\s|$)/ }).boundingBox();
    if (!first || !last) throw Error("Missing actual grid geometry");
    await page.mouse.move(first.x + first.width / 2, first.y + first.height / 2);
    await page.mouse.down();
    await page.mouse.move(last.x + last.width / 2, last.y + last.height / 2, { steps: 4 });
    await page.mouse.up();
    await expect(line).toHaveValue("=SUM(A1:A2");
    await expect(line).toBeFocused();
    expect(
      await line.evaluate(
        /** Reads actual browser UTF16 selection. @param element - Input. @returns Endpoints. */ (
          element,
        ) => [
          (element as HTMLInputElement).selectionStart,
          (element as HTMLInputElement).selectionEnd,
        ],
      ),
    ).toEqual([5, 10]);
    await page.keyboard.type(")");
    await expect(line).toHaveValue("=SUM(A1:A2)");
    await line.press("Enter");
    await expect(grid.getByRole("gridcell", { name: /^D5(?:\s|$)/ })).toHaveText("10");
    await grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ }).click();
    await grid.getByRole("gridcell", { name: /^C4(?:\s|$)/ }).click({ modifiers: ["Shift"] });
    await expect(grid.getByRole("gridcell", { name: /^B4(?:\s|$)/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(grid).toHaveAttribute("aria-activedescendant", /-0-1-1$/);
    await grid
      .getByRole("gridcell", { name: /^C3(?:\s|$)/ })
      .click({ modifiers: ["ControlOrMeta"] });
    await expect(grid.getByRole("gridcell", { name: /^C3(?:\s|$)/ })).toHaveAttribute(
      "aria-selected",
      "false",
    );
    await page.getByRole("button", { name: "Column B", exact: true }).click();
    await page
      .getByRole("button", { name: "Column C", exact: true })
      .click({ modifiers: ["Shift"] });
    await expect(grid.getByRole("gridcell", { name: /^B5(?:\s|$)/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(grid.getByRole("gridcell", { name: /^C5(?:\s|$)/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await name.fill("A1");
    await name.press("Enter");
    await page.keyboard.type("=");
    const inline = page.getByRole("textbox", { name: "Edit cell A1" }),
      original = await inline.elementHandle(),
      start = await grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ }).boundingBox(),
      viewport = await grid.boundingBox();
    if (!original || !start || !viewport) throw Error("Missing actual inline reference window");
    const mouseX = start.x + start.width / 2,
      mouseY = Math.min(799, viewport.y + viewport.height + 5);
    await page.mouse.move(mouseX, start.y + start.height / 2);
    await page.mouse.down();
    await page.mouse.move(mouseX, mouseY, { steps: 6 });
    // The selection timer samples outside moves only while the button is held.
    await expect(grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ })).toHaveCount(0);
    await page.mouse.up();
    await expect(grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ })).toHaveCount(0);
    await expect(inline).toBeFocused();
    expect(
      await inline.evaluate(
        /** Verifies actual DOM edit-view identity across virtual painting. @param node - Current editor. @param previous - Original editor. @returns Same view. */ (
          node,
          previous,
        ) => node === previous,
        original,
      ),
    ).toBe(true);
    const pointed = await inline.inputValue();
    await page.keyboard.type("+1");
    await expect(inline).toHaveValue(pointed + "+1");
    await page.keyboard.press("Escape");
    await expect(inline).toHaveCount(0);
    await expect(grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ })).toHaveText("4");
    await page.keyboard.type("=SUM(B2)");
    const caretEditor = page.getByRole("textbox", { name: "Edit cell A1" });
    await caretEditor.click({ position: { x: 15, y: 5 } });
    await page.keyboard.press("ArrowRight");
    await expect(caretEditor).toHaveValue("=SUM(B2)");
    await page.keyboard.press("Escape");
    await page.keyboard.type("=");
    await grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ }).click();
    const wordEditor = page.getByRole("textbox", { name: "Edit cell A1" });
    await wordEditor.dblclick({ position: { x: 15, y: 5 } });
    await page.keyboard.type("7");
    await expect(wordEditor).toHaveValue("=7");
    await page.keyboard.press("Escape");
    await page.screenshot({ path: `output/playwright/task77-pointing-${width}.png` });
  });
test("dispatches pointing-created formulas through actual owners in Chromium and a DOM-free Worker", /** Real model input,calculation and history need no DOM implementation. @param fixtures - Browser. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/");
  const nativeExports = [
    { module: "src/sc/browser/controller/calc-view-controller.ts", names: ["CalcViewController"] },
    { module: "src/sc/inc/address.ts", names: ["ScAddress"] },
    { module: "src/sc/inc/global.ts", names: ["ScInputMode"] },
  ];
  await installKernelFixture(page, "CalcPointingFixture", nativeExports, { officeServices: true });
  const result = await page.evaluate(
    /** Runs identical actual owner dispatch in both runtimes. @returns Observations. */ async () => {
      /** Uses the production controller and original input/module/view/document owners. @returns Actual formula/history observations. */ function run() {
        const n = (
          globalThis as unknown as {
            CalcPointingFixture: typeof import("../../src/sc/browser/controller/calc-view-controller") &
              typeof import("../../src/sc/inc/address") &
              typeof import("../../src/sc/inc/global");
          }
        ).CalcPointingFixture;
        const c = new n.CalcViewController(),
          doc = c.shell.GetDocument();
        doc.SetValue(new n.ScAddress(), 4);
        doc.SetValue(new n.ScAddress(0, 1, 0), 6);
        c.Select(3, 4);
        c.StartInput(n.ScInputMode.SC_INPUT_TYPE, "=SUM(");
        c.StartPointer(new n.ScAddress(), false, false);
        c.MovePointer(new n.ScAddress(0, 1, 0));
        c.EndPointer();
        const draft = c.Input(),
          origin = c.Position().GetVars();
        c.inputHandler.PrepareReferenceInput();
        c.ChangeInput(c.Input() + ")");
        const accepted = c.Commit(),
          value = doc.GetValue(new n.ScAddress(3, 4, 0)),
          undo = c.shell.Undo(),
          redo = c.shell.Redo();
        c.Close();
        return { draft, origin, accepted, value, undo, redo };
      }
      const script = Array.from(document.scripts).find(
        /** Locates the bundled actual production owners. @param item - Script. @returns Match. */ (
          item,
        ) => item.textContent?.includes(';globalThis["CalcPointingFixture"]='),
      )?.textContent;
      if (!script) throw Error("Missing actual owner bundle");
      const url = URL.createObjectURL(
          new Blob(
            [script, "\npostMessage({value:(", run.toString(), ")(),dom:typeof document});"],
            { type: "text/javascript" },
          ),
        ),
        worker = new Worker(url);
      try {
        const other = await new Promise(
          /** Observes actual Worker dispatch completion. @param resolve - Result. @param reject - Failure. @returns Nothing. */ (
            resolve,
            reject,
          ) => {
            worker.onmessage =
              /** Receives the actual Worker result. @param event - Message. @returns Nothing. */ (
                event,
              ) => resolve(event.data);
            worker.onerror =
              /** Forwards actual Worker errors. @param event - Error. @returns Nothing. */ (
                event,
              ) => reject(Error(event.message));
          },
        );
        return { main: run(), other };
      } finally {
        worker.terminate();
        URL.revokeObjectURL(url);
      }
    },
  );
  const expected = {
    draft: "=SUM(A1:A2",
    origin: [3, 4, 0],
    accepted: true,
    value: 10,
    undo: true,
    redo: true,
  };
  expect(result).toEqual({ main: expected, other: { value: expected, dom: "undefined" } });
});

test("Calc follows the formula endpoint while the edit origin scrolls away", /** Verifies keyboard reference movement and cancellation through the mounted cell editor. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 720 });
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const origin = grid.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
  await origin.click();
  await page.keyboard.type("=");
  const inline = page.getByRole("textbox", { name: "Edit cell A1" });
  await page.keyboard.press("ArrowRight");
  await expect(inline).toHaveValue("=B1");
  for (let i = 0; i < 7; i++) await page.keyboard.press("Shift+ArrowRight");
  await expect(inline).toHaveValue("=B1:I1");
  await expect(grid.getByRole("gridcell", { name: /^I1(?:\s|$)/ })).toBeInViewport();
  await expect(inline).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(inline).toHaveValue("=J1");
  await expect(grid.getByRole("gridcell", { name: /^J1(?:\s|$)/ })).toBeInViewport();
  await expect(inline).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(origin).toBeInViewport();
  await expect(origin).toHaveText("");
});

test("Calc jumps from the formula reference endpoint to data boundaries", /** Checks area navigation without leaving formula input. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  for (const address of ["J1", "K1", "A1"]) {
    await name.fill(address);
    await name.press("Enter");
    if (address !== "A1") {
      await page.keyboard.type("1");
      await page.keyboard.press("Enter");
    }
  }
  await page.keyboard.type("=");
  const inline = page.getByRole("textbox", { name: "Edit cell A1" });
  await page.keyboard.press("ArrowRight");
  await expect(inline).toHaveValue("=B1");
  await page.keyboard.press("Control+Shift+ArrowRight");
  await expect(inline).toHaveValue("=B1:J1");
  await page.keyboard.press("Control+ArrowRight");
  await expect(inline).toHaveValue("=K1");
  await page.keyboard.press("Control+ArrowLeft");
  await expect(inline).toHaveValue("=J1");
  await expect(inline).toBeFocused();
  await page.keyboard.press("Escape");
});

test("Calc page and edge keys move formula references without committing", /** Checks the real cell editor and retained focus across viewport changes. @param fixtures - Browser. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: /^C3(?:\s|$)/ }).click();
  await page.keyboard.press("=");
  const input = page.getByRole("textbox", { name: "Edit cell C3" });
  await page.keyboard.press("Home");
  await expect(input).toHaveValue("=A3");
  await page.keyboard.press("Shift+PageDown");
  await expect(input).toHaveValue(/^=A3:A[1-9]\d+$/);
  await expect(input).toBeFocused();
  await page.keyboard.press("Control+Home");
  await expect(input).toHaveValue("=A1");
  await page.keyboard.press("Escape");
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-2-2$/);
  await page.keyboard.type("28");
  await page.keyboard.press("Home");
  await expect(grid).toBeFocused();
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-0-2$/);
  await expect(grid.getByRole("gridcell", { name: /^C3(?:\s|$)/ })).toContainText("28");
});

test("Calc distinguishes a signed number from an open signed formula", /** Checks browser key sequences and caret ownership. @param fixtures - Browser. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ }).click();
  await page.keyboard.type("-12");
  await page.keyboard.press("Home");
  await expect(grid).toHaveAttribute("aria-activedescendant", /-0-0-1$/);
  await expect(grid.getByRole("gridcell", { name: /^B2(?:\s|$)/ })).toContainText("-12");
  await page.keyboard.type("-12+(");
  await page.keyboard.press("ArrowRight");
  const editor = page.getByRole("textbox", { name: "Edit cell A2" });
  await expect(editor).toHaveValue("-12+(B2");
  await page.keyboard.press("Escape");
  await page.keyboard.press("F2");
  await page.keyboard.type("=B2");
  await page.keyboard.press("Home");
  await expect(editor).toHaveValue("=B2");
  await expect(editor).toBeFocused();
});

test("Calc scrolls a dragged formula range once per tick and on release", /** Tracks the reference at the bottom of the worksheet. @param fixtures - Browser fixture. @param fixtures.page - Calc frame. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid"),
    line = page.getByRole("textbox", { name: "Input line" });
  await grid.getByRole("gridcell", { name: "F6", exact: true }).click();
  await line.fill("=SUM(A1:B2)");
  await line.press("Enter");
  await page.keyboard.press("ArrowUp");
  await line.click();
  await expect(page.locator('[data-calc-range-finder="0"]').first()).toBeVisible();
  const b2 = await grid.getByRole("gridcell", { name: "B2", exact: true }).boundingBox();
  const rect = await grid.boundingBox();
  if (!b2 || !rect) throw Error("Missing worksheet geometry");
  await page.mouse.move(b2.x + b2.width - 2, b2.y + b2.height - 2);
  await expect(grid).toHaveCSS("cursor", "crosshair");
  await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
  await page.clock.pauseAt(new Date("2026-01-01T00:00:02Z"));
  await page.mouse.down();
  await page.mouse.move(b2.x + b2.width / 2, rect.y + rect.height + 3);
  const row = Number((await line.inputValue()).match(/:B(\d+)/u)?.[1]);
  expect(row).toBeGreaterThan(6);
  await page.clock.runFor(10);
  await expect(line).toHaveValue("=SUM(A1:B" + (row + 1) + ")");
  await page.mouse.up();
  await page.clock.runFor(50);
  await expect(line).toHaveValue("=SUM(A1:B" + (row + 2) + ")");
  await expect(line).toBeFocused();
});

for (const extend of [false, true]) {
  test(`Calc pages a reference past hidden rows from the editing cell's screen position extend=${extend}`, /** Checks fixed page alignment independently of the reference endpoint. @param fixtures - Browser fixture. @param fixtures.page - Calc window. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    const name = page.getByRole("textbox", { name: "Name Box", exact: true });
    await name.fill("A2:A4");
    await name.press("Enter");
    for (const command of ["Format", "Rows", "Hide Rows"])
      await page.getByRole("menuitem", { name: command, exact: true }).click();
    const start = grid.locator('[data-calc-column="0"][data-calc-row="0"]');
    await start.click();
    const top = (await start.boundingBox())?.y;
    await page.keyboard.press("=");
    const input = page.getByRole("textbox", { name: "Edit cell A1" });
    await page.keyboard.press("ArrowDown");
    await expect(input).toHaveValue("=A5");
    await page.keyboard.press(extend ? "Shift+PageDown" : "PageDown");
    await expect(input).toHaveValue(extend ? /^=A5:A[1-9]\d+$/ : /^=A[1-9]\d+$/);
    const row = Number((await input.inputValue()).split("A").at(-1)) - 1;
    const target = grid.locator(`[data-calc-column="0"][data-calc-row="${row}"]`);
    await expect
      .poll(
        /** Reads the rendered reference endpoint. @returns Screen Y. */ async () =>
          (await target.boundingBox())?.y,
        { timeout: 2200 },
      )
      .toBe(top);
    await expect(input).toBeFocused();
    await page.keyboard.press("Escape");
  });
}

test("Calc clips formula references to each row and column crossing a merge", /** Compares the outline across a merged block with the adjacent cells. @param fixtures - Browser fixture. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const grid = page.getByRole("grid");
  const name = page.getByRole("textbox", { name: "Name Box", exact: true });
  await name.fill("C3:D4");
  await name.press("Enter");
  await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
  const merged = grid.getByRole("gridcell", { name: /^C3\b/ });
  await expect(merged).toHaveAttribute("aria-colspan", "2");
  await expect(merged).toHaveAttribute("aria-rowspan", "2");
  await grid.getByRole("gridcell", { name: /^F6\b/ }).click();
  await page.keyboard.press("=");
  const editor = page.getByRole("textbox", { name: "Edit cell F6" });
  const selector = '[data-calc-reference="true"]';
  for (const [header, formula, neighbor, axis, extent] of [
    ["Column C", "=C1:C1048576", "C2", "x", "width"],
    ["Column D", "=D1:D1048576", "D2", "x", "width"],
    ["Row 4", "=A4:XFD4", "B4", "y", "height"],
    ["Row 3", "=A3:XFD3", "B3", "y", "height"],
  ] as const) {
    await grid.getByRole("button", { name: header, exact: true }).click();
    await expect(editor).toHaveValue(formula, { timeout: 2000 });
    const adjacent = await grid
      .getByRole("gridcell", { name: new RegExp(`^${neighbor}\\b`) })
      .locator(selector)
      .boundingBox();
    await expect(merged.locator(selector)).toBeVisible({ timeout: 1500 });
    await expect(merged.locator(selector)).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    const section = await merged.locator(selector).boundingBox();
    if (!adjacent || !section) throw Error("Missing reference geometry");
    expect.soft(section[axis]).toBeCloseTo(adjacent[axis], 0);
    expect.soft(section[extent]).toBeCloseTo(adjacent[extent], 0);
  }
  await page.keyboard.press("Escape");
  await expect(name).toHaveValue("F6");
});

for (const rtl of [false, true])
  test(`Calc keeps the range finder active on repeated presses over a merged reference rtl=${rtl}`, /** Repeats a grip press and resizes the existing formula. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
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
    const name = page.getByRole("textbox", { name: "Name Box", exact: true });
    const line = page.getByRole("textbox", { name: "Input line" });
    await name.fill("C3:D4");
    await name.press("Enter");
    await page.getByRole("button", { name: "Merge Cells", exact: true }).click();
    await grid.getByRole("gridcell", { name: "F6", exact: true }).click();
    await line.fill("=SUM(C3)+A1");
    await line.press("Enter");
    await page.keyboard.press("ArrowUp");
    await line.click();
    const frame = page.locator('[data-calc-range-finder="0"]');
    await expect(frame).toBeVisible();
    const grip = await grid.getByRole("gridcell", { name: "C3", exact: true }).boundingBox();
    const target = await grid.getByRole("gridcell", { name: "E5", exact: true }).boundingBox();
    if (!grip || !target) throw Error("Missing range finder or target cell");
    const x = rtl ? grip.x : grip.x + grip.width - 1,
      y = grip.y + grip.height - 2;
    await page.mouse.move(x, y);
    await expect(grid).toHaveCSS("cursor", "crosshair", { timeout: 1500 });
    await page.mouse.dblclick(x, y);
    await expect(line).toBeFocused({ timeout: 1500 });
    await expect(line).toHaveValue("=SUM(C3)+A1");
    await expect(frame).toBeVisible();
    await page.mouse.down({ clickCount: 3 });
    await page.mouse.move(
      rtl ? target.x : target.x + target.width / 2,
      target.y + target.height / 2,
    );
    await page.mouse.up({ clickCount: 3 });
    await expect(line).toHaveValue("=SUM(C3:E5)+A1", { timeout: 1500 });
    await expect(line).toBeFocused();
  });

test("Calc points relative to the editing cell in Excel R1C1 syntax", /** Checks the formula syntax chosen in Options across pointer and keyboard input. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await page.getByRole("menuitem", { name: "Tools", exact: true }).click();
  await page.getByRole("menuitem", { name: /^Options/ }).click();
  const dialog = page.getByRole("dialog", { name: "Options" });
  await dialog.getByRole("treeitem", { name: "Formula", exact: true }).click();
  await dialog
    .getByRole("combobox", { name: /Formula syntax/ })
    .selectOption({ label: "Excel R1C1" });
  await dialog.getByRole("button", { name: "OK", exact: true }).click();
  const grid = page.getByRole("grid");
  await grid.getByRole("gridcell", { name: "C3", exact: true }).click();
  await page.keyboard.press("=");
  const input = page.getByRole("textbox", { name: "Edit cell C3" });
  await grid.getByRole("gridcell", { name: "A1", exact: true }).click();
  await expect(input).toHaveValue("=R[-2]C[-2]");
  await page.keyboard.press("Shift+ArrowRight");
  await expect(input).toHaveValue("=R[-2]C[-2]:R[-2]C[-1]");
  await page.keyboard.press("Control+Shift+ArrowDown");
  await expect(input).toHaveValue("=C[-2]:C[-1]");
  await expect(input).toBeFocused();
  await page.keyboard.press("Escape");
});

for (const mode of ["Extending selection", "Adding selection"] as const) {
  test(`Calc formula headers use the pressed modifiers in ${mode} mode`, /** Checks ScHeaderControl reference input before selection engine locks. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    const status = page.getByRole("button", { name: "Selection mode", exact: true });
    await grid.getByRole("gridcell", { name: "F6", exact: true }).click();
    await status.click();
    await page.getByRole("menuitemradio", { name: mode }).click();
    await page.keyboard.press("=");
    const editor = page.getByRole("textbox", { name: "Edit cell F6" });
    const header =
      /** Finds a whole-axis reference target. @param name - Header label. @returns Target. */ (
        name: string,
      ) => grid.getByRole("button", { name, exact: true });
    await header("Column B").click();
    await expect(editor).toHaveValue("=B1:B1048576", { timeout: 1500 });
    await header("Row 3").click();
    await expect.soft(editor).toHaveValue("=A3:XFD3", { timeout: 1500 });
    await header("Row 5").click({ modifiers: ["Shift"] });
    await expect.soft(editor).toHaveValue("=A3:XFD5", { timeout: 1500 });
    await header("Column D").click({ modifiers: ["ControlOrMeta"] });
    await expect.soft(editor).toHaveValue("=A3:XFD5;D1:D1048576", { timeout: 1500 });
    await page.keyboard.press("Escape");
    await expect(status).toHaveAttribute("title", new RegExp(mode));
  });
}

for (const axis of ["column", "row", "RTL column"] as const) {
  const columns = axis !== "row",
    rtl = axis === "RTL column";
  test(`Calc header reference follows the ${axis} border and captured pane`, /** Checks GetMousePos on press and reverse drag. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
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
    await grid.getByRole("gridcell", { name: "C3", exact: true }).click();
    await page.getByRole("button", { name: "Freeze Panes", exact: true }).click();
    await grid.getByRole("gridcell", { name: "F6", exact: true }).click();
    await page.keyboard.press("=");
    const editor = page.getByRole("textbox", { name: "Edit cell F6" });
    const point =
      /** Positions the pointer relative to the header start. @param index - One-based header. @param offset - Logical pixel. @returns Completion. */ async (
        index: number,
        offset: number,
      ) => {
        const bounds = await grid
          .getByRole(columns ? "columnheader" : "rowheader", {
            name: columns ? "Column " + String.fromCharCode(64 + index) : "Row " + index,
            exact: true,
          })
          .boundingBox();
        if (!bounds) throw Error("Missing header bounds");
        await page.mouse.move(
          bounds.x + (rtl ? bounds.width - 1 - offset : columns ? offset : bounds.width / 2),
          bounds.y + (columns ? bounds.height / 2 : offset),
        );
      };
    await point(4, 4);
    await page.mouse.down();
    await expect.soft(editor).toHaveValue(columns ? "=C1:C1048576" : "=A3:XFD3", { timeout: 1200 });
    await point(4, 5);
    await expect.soft(editor).toHaveValue(columns ? "=C1:D1048576" : "=A3:XFD4", { timeout: 1200 });
    await page.mouse.up();
    await point(5, 9);
    await page.mouse.down();
    await point(4, 4);
    await expect.soft(editor).toHaveValue(columns ? "=C1:E1048576" : "=A3:XFD5", { timeout: 1200 });
    await point(1, 9);
    await page.mouse.up();
    await expect(editor).toHaveValue(columns ? "=C1:E1048576" : "=A3:XFD5", { timeout: 1200 });
    await page.keyboard.press("Escape");
  });
}
