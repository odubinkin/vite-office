/** @fileoverview Actual shared Wrap Text toolbar, native/manual geometry, primary ODS and DOM-free Worker contracts. */
import { expect, test } from "@playwright/test";
import { installKernelFixture } from "../shared/kernel-fixture";
const nativeExports = [
  { module: "src/sc/browser/workflows/calc-ods-io.ts", names: ["createCalcDocumentStore"] },
  { module: "src/sc/source/filter/xml/xmlwrap.ts", names: ["readOdsDocument", "writeOdsDocument"] },
  { module: "src/sc/inc/address.ts", names: ["ScAddress"] },
  { module: "src/sc/source/ui/docshell/docsh.ts", names: ["ScDocShell"] },
  { module: "src/sc/source/ui/view/formatsh.ts", names: ["ScFormatShell"] },
  { module: "src/sc/source/ui/view/viewdata.ts", names: ["ScViewData"] },
  { module: "src/sc/inc/attrib.ts", names: ["ScLineBreakCell"] },
  { module: "src/sfx2/source/control/request.ts", names: ["SfxRequest"] },
] as const;
/** Actual bundled source owners. */
type Runtime = typeof import("../../src/sc/browser/workflows/calc-ods-io") &
  typeof import("../../src/sc/source/filter/xml/xmlwrap") &
  typeof import("../../src/sc/inc/address") &
  typeof import("../../src/sc/source/ui/docshell/docsh") &
  typeof import("../../src/sc/source/ui/view/formatsh") &
  typeof import("../../src/sc/source/ui/view/viewdata") &
  typeof import("../../src/sc/inc/attrib") &
  typeof import("../../src/sfx2/source/control/request");
for (const width of [1280, 390]) {
  test(`wraps real text in native manual row geometry and reopens primary ODS at ${width}px`, /** Exercises production controls without test state. @param fixtures - Browser page. @returns Completion. */ async ({
    page,
  }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height: 800 });
    const errors: string[] = [];
    page.on(
      "pageerror",
      /** Captures actual app crashes. @param error - Browser error. @returns Nothing. */ (
        error,
      ) => {
        errors.push(error.message);
      },
    );
    await page.goto("/calc");
    await installKernelFixture(page, "CalcWrapFixture", nativeExports, { officeServices: true });
    const input = page.getByRole("textbox", { name: "Input line", exact: true }),
      cell = page.getByRole("gridcell", { name: /^A1(?:\s|$)/ }),
      button = page.getByRole("button", { name: "Wrap Text", exact: true });
    await input.fill("Native wrapping text across multiple lines");
    await page.getByRole("button", { name: "Accept input", exact: true }).click();
    await page.getByRole("menuitem", { name: "Format", exact: true }).click();
    await page.getByRole("menuitem", { name: "Rows", exact: true }).click();
    await page.getByRole("menuitem", { name: "Row Height…", exact: true }).click();
    await page.getByRole("spinbutton", { name: "Height", exact: true }).fill("1in");
    await page.getByRole("button", { name: "OK", exact: true }).click();
    await expect(cell).toHaveCSS("height", "96px");
    await expect(cell).toHaveCSS("white-space", "nowrap");
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(cell).toHaveCSS("white-space", "pre-wrap");
    expect((await cell.locator("div.shrink-0").boundingBox())?.height).toBeGreaterThan(25);
    await page.getByRole("button", { name: "Undo", exact: true }).click();
    await expect(cell).toHaveCSS("white-space", "nowrap");
    await page.getByRole("button", { name: "Redo", exact: true }).click();
    await expect(cell).toHaveCSS("white-space", "pre-wrap");
    await expect
      .poll(
        /** Reads genuine committed primary ODS through original package owners. @returns Persisted wrap and height. */ () =>
          page.evaluate(
            /** Loads actual storage bytes. @returns Native saved fields or absence. */ async () => {
              const n = (globalThis as unknown as { CalcWrapFixture: Runtime }).CalcWrapFixture,
                store = n.createCalcDocumentStore(),
                records = await store.list(),
                record = records.find(
                  /** Resolves the genuine document identity. @param record - Primary metadata. @returns Matching title. */ (
                    record,
                  ) => record.title === "Native wrapping",
                );
              if (!record) return null;
              const saved = await store.load(record.id);
              if (!saved) return null;
              const doc = await n.readOdsDocument(saved.content);
              try {
                return [
                  (
                    doc.GetPattern(new n.ScAddress())?.GetItem(139) as InstanceType<
                      typeof n.ScLineBreakCell
                    >
                  ).GetValue(),
                  doc.GetRowHeight(0, 0, false),
                ];
              } finally {
                doc.DisposeAttributes();
              }
            },
          ),
        { timeout: 45_000 },
      )
      .toEqual([true, 1440]);
    await page.reload();
    await page.getByRole("button", { name: "Open", exact: true }).click();
    await page
      .getByRole("dialog", { name: "Open", exact: true })
      .getByRole("button", { name: "Native wrapping", exact: true })
      .click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(cell).toHaveCSS("white-space", "pre-wrap");
    await expect(cell).toHaveCSS("height", "96px");
    expect((await cell.locator("div.shrink-0").boundingBox())?.height).toBeGreaterThan(25);
    await page.screenshot({ path: test.info().outputPath(`wrap-reopened-${width}.png`) });
    expect(errors).toEqual([]);
  });
}
test("retains native wrap request,history and ODS behavior in a DOM-free Worker", /** Uses actual bundled owners in both realms. @param fixtures - Browser page. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  await installKernelFixture(page, "CalcWrapFixture", nativeExports, { officeServices: true });
  const result = await page.evaluate(
    /** Runs actual native classes without a UI document substitute. @returns Realm observations. */ async () => {
      /** Executes a genuine native wrap operation and original undo/redo. @returns Native fields. */ async function run() {
        const n = (globalThis as unknown as { CalcWrapFixture: Runtime }).CalcWrapFixture,
          shell = new n.ScDocShell(),
          doc = shell.GetDocument(),
          view = new n.ScViewData(doc),
          format = new n.ScFormatShell(view, shell),
          pos = new n.ScAddress(),
          request = new n.SfxRequest(10230);
        try {
          format.ExecuteWrapText(request);
          const on = format.GetWrapTextState();
          shell.GetUndoManager().Undo(shell);
          const undo = format.GetWrapTextState();
          shell.GetUndoManager().Redo(shell);
          const redo = format.GetWrapTextState();
          const reopened = await n.readOdsDocument(await n.writeOdsDocument(doc));
          try {
            return {
              on,
              undo,
              redo,
              done: request.IsDone(),
              which: request.GetArgs()[0]?.Which(),
              saved: (
                reopened.GetPattern(pos)?.GetItem(139) as InstanceType<typeof n.ScLineBreakCell>
              ).GetValue(),
            };
          } finally {
            reopened.DisposeAttributes();
          }
        } finally {
          shell.Close();
        }
      }
      const script = Array.from(document.scripts).find(
        /** Finds the genuine installed kernel bundle. @param node - Script. @returns Bundle identity. */ (
          node,
        ) => node.textContent?.includes(';globalThis["CalcWrapFixture"]='),
      )?.textContent;
      if (!script) throw Error("Missing native bundle");
      const url = URL.createObjectURL(
          new Blob(
            [
              script,
              "\nonmessage=async()=>postMessage({value:await(",
              run.toString(),
              ")(),dom:typeof document});",
            ],
            { type: "text/javascript" },
          ),
        ),
        worker = new Worker(url);
      try {
        const other = new Promise(
          /** Observes actual Worker success or error. @param resolve - Success. @param reject - Error. @returns Nothing. */ (
            resolve,
            reject,
          ) => {
            worker.onmessage =
              /** Publishes genuine result. @param event - Worker event. @returns Nothing. */ (
                event,
              ) => {
                resolve(event.data);
              };
            worker.onerror =
              /** Publishes genuine failure. @param event - Worker error. @returns Nothing. */ (
                event,
              ) => {
                reject(Error(event.message));
              };
          },
        );
        worker.postMessage(null);
        return { main: await run(), other: await other };
      } finally {
        worker.terminate();
        URL.revokeObjectURL(url);
      }
    },
  );
  const expected = { on: true, undo: false, redo: true, done: true, which: 139, saved: true };
  expect(result).toEqual({ main: expected, other: { value: expected, dom: "undefined" } });
});

for (const paste of [false, true])
  test(`Calc restores automatic heights across range edits and history paste=${paste}`, /** Checks rendered text against the real row after formatting and paste. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet frame. @returns Completion. */ async ({
    page,
  }) => {
    await page.goto("/calc");
    const grid = page.getByRole("grid");
    /** Reads a worksheet cell even after changes to its displayed value. @param address - A1 address. @returns Cell locator. */
    function cell(address: string) {
      return grid.getByRole("gridcell", { name: new RegExp("^" + address + "(?:\\s|$)") });
    }
    const first = cell("A1");
    await first.click();
    const base = (await first.boundingBox())?.height;
    if (!base) throw Error("Missing row");
    await page.keyboard.type(
      paste ? "line one" : "A long text that needs several lines to fit in the column",
    );
    if (paste) {
      await page.keyboard.press("Control+Enter");
      await page.keyboard.type("line two");
    }
    await page.keyboard.press("Enter");
    await page.keyboard.type("short");
    await page.keyboard.press("Enter");
    await first.click();
    await page.keyboard.press("Shift+ArrowDown");
    if (paste) {
      const transfer = await grid.evaluateHandle(
        /** Copies the active selection into a page-local clipboard. @param el - Worksheet. @returns Native clipboard payload. */ (
          el,
        ) => {
          const clipboardData = new DataTransfer();
          el.dispatchEvent(
            new ClipboardEvent("copy", { clipboardData, bubbles: true, cancelable: true }),
          );
          return clipboardData;
        },
      );
      await cell("B4").click();
      await grid.evaluate(
        /** Pastes the original range. @param el - Worksheet. @param clipboardData - Page-local transfer. @returns Nothing. */ (
          el,
          clipboardData,
        ) => {
          el.dispatchEvent(
            new ClipboardEvent("paste", { clipboardData, bubbles: true, cancelable: true }),
          );
        },
        transfer,
      );
      await transfer.dispose();
    } else await page.getByRole("button", { name: "Wrap Text", exact: true }).click();
    const target = paste ? cell("B4") : first,
      short = cell(paste ? "B5" : "A2");
    await expect(target).toContainText(paste ? "line two" : "column", { timeout: 2200 });
    /** Reads the actual cell height. @returns CSS pixels. */
    async function height() {
      return (await target.boundingBox())?.height ?? 0;
    }
    await expect.poll(height, { timeout: 2000 }).toBeGreaterThan(base);
    const measured = await height();
    expect((await short.boundingBox())?.height).toBe(base);
    expect((await target.locator("div.shrink-0").boundingBox())?.height).toBeLessThanOrEqual(
      measured,
    );
    await page.getByRole("button", { name: "Undo", exact: true }).click();
    await expect.poll(height, { timeout: 2000 }).toBe(base);
    await page.getByRole("button", { name: "Redo", exact: true }).click();
    await expect.poll(height, { timeout: 2000 }).toBe(measured);
  });

test("Calc keeps ordinary numbers on one line when wrapping a range", /** Verifies the numeric exception in the grid and row measurement. @param fixtures - Browser fixtures. @param fixtures.page - Worksheet. @returns Completion. */ async ({
  page,
}) => {
  await page.goto("/calc");
  const cell = page.getByRole("gridcell", { name: /^A1(?:\s|$)/ });
  await cell.click();
  const base = await cell.boundingBox();
  await page.keyboard.type("123456789012345");
  await page.keyboard.press("Enter");
  await cell.click();
  await page.keyboard.press("Shift+ArrowRight");
  await page.getByRole("button", { name: "Wrap Text", exact: true }).click();
  await expect(cell).toHaveCSS("white-space", "nowrap", { timeout: 2000 });
  expect((await cell.boundingBox())?.height).toBe(base?.height);
});
