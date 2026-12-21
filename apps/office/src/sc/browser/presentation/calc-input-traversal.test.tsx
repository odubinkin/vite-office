/** @fileoverview Native Calc relative cursor and input traversal in the browser. */
import { readFile } from "node:fs/promises";
import { DocumentArchive } from "../../../package/source/zippackage/document-archive";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { readOdsDocument } from "../../source/filter/xml/xmlwrap";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { SfxCallMode } from "../../../sfx2/source/control/bindings";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxBoolItem } from "../../../svl/source/items/cenumitm";
import { SfxInt16Item } from "../../../svl/source/items/intitem";
import { ScAddress, ScRange } from "../../inc/address";
import { ScProtectionAttr } from "../../inc/attrib";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { ScTableProtectionOption } from "../../inc/tabprotection";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

afterEach(/** Releases each mounted session view. @returns Nothing. */ () => cleanup());

it("ports tdf95306 by retaining disjoint columns through adding-mode GoRight slots", /** Verifies the original add-mode movement and subsequent column hiding. @returns Nothing. */ () => {
  const s = createCalcSession();
  const c = s.controller,
    d = s.frame.GetDispatcher(),
    doc = c.shell.GetDocument();
  d.Execute(".uno:StatusSelectionModeExp");
  c.Select(1, 0);
  d.Execute(".uno:SelectColumn");
  d.Execute(".uno:GoRight");
  d.Execute(".uno:GoRight");
  expect(c.Address()).toBe("D1");
  d.Execute(".uno:SelectColumn");
  d.Execute(".uno:HideColumn");
  expect(
    [0, 1, 2, 3, 4].map(
      /** Reads the source column's hidden state. @param col - Column. @returns Hidden. */ (col) =>
        doc.ColHidden(col, 0),
    ),
  ).toEqual([false, true, false, true, false]);
  d.Execute(".uno:Undo");
  expect(doc.ColHidden(1, 0)).toBe(false);
  expect(doc.ColHidden(3, 0)).toBe(false);
  s.Close();
});

it("routes arrow repeats and Shift selection through the native Sfx requests", /** Checks command IDs, recorded typed items and physical direction on RTL sheets. @returns Nothing. */ () => {
  const s = createCalcSession();
  const c = s.controller,
    d = s.frame.GetDispatcher();
  c.shell.GetDocument().SetLayoutRTL(0, true);
  c.Select(4, 1);
  render(<CalcWorkbench {...s} />);
  const grid = screen.getByRole("grid");
  act(
    /** Dispatches a repeated source cursor slot. @returns Nothing. */ () => {
      const request = new SfxRequest(5734, [new SfxInt16Item(21160, 2)]);
      d.ExecuteRequest(request);
      expect(request.IsDone()).toBe(true);
      const args = request.GetArgs();
      expect(args[0]).toBeInstanceOf(SfxInt16Item);
      expect((args[1] as SfxBoolItem).GetValue()).toBe(false);
    },
  );
  expect(c.Address()).toBe("C2");
  fireEvent.keyDown(grid, { key: "ArrowLeft", shiftKey: true });
  expect(c.viewData.GetMarkData().IsCellMarked(3, 1)).toBe(true);
  expect(c.Address()).toBe("C2");
  cleanup();
  s.Close();
});

it("returns Enter after Tab to the start column when completing edited input", /** Verifies original Tab memory through accepted input and its reset on ordinary navigation. @returns Nothing. */ () => {
  const s = createCalcSession(),
    c = s.controller;
  c.Select(1, 1);
  render(<CalcWorkbench {...s} />);
  const grid = screen.getByRole("grid");
  fireEvent.keyDown(grid, { key: "Tab" });
  fireEvent.keyDown(grid, { key: "Tab" });
  expect(c.Address()).toBe("D2");
  fireEvent.keyDown(grid, { key: "4" });
  fireEvent.keyDown(screen.getByRole("textbox", { name: "Edit cell D2" }), { key: "Enter" });
  expect(c.Address()).toBe("B3");
  expect(c.shell.GetDocument().GetValue(new ScAddress(3, 1, 0))).toBe(4);
  fireEvent.keyDown(grid, { key: "Tab" });
  fireEvent.keyDown(grid, { key: "ArrowRight" });
  fireEvent.keyDown(grid, { key: "Enter" });
  expect(c.Address()).toBe("D4");
  cleanup();
  s.Close();
});

it("wraps Tab through marked cells and leaves API Enter relative to the cursor", /** Verifies the original row-major and column-major traversal inside a mark. @returns Nothing. */ () => {
  const s = createCalcSession(),
    c = s.controller,
    d = s.frame.GetDispatcher();
  c.Select(1, 1);
  c.GetViewShell().MarkRange(new ScRange(1, 1, 0, 3, 2, 0), false);
  c.shell.GetDocument().SetColHidden(3, 3, 0, true);
  render(<CalcWorkbench {...s} />);
  const grid = screen.getByRole("grid");
  fireEvent.keyDown(grid, { key: "Tab" });
  expect(c.Address()).toBe("C2");
  fireEvent.keyDown(grid, { key: "Tab" });
  expect(c.Address()).toBe("B3");
  fireEvent.keyDown(grid, { key: "Enter" });
  expect(c.Address()).toBe("C2");
  expect(c.viewData.GetMarkData().IsCellMarked(1, 1)).toBe(true);
  act(
    /** Sends the actual API flag through the source command. @returns Nothing. */ () => {
      d.ExecuteRequest(new SfxRequest(26559, [], SfxCallMode.API));
    },
  );
  expect(c.Address()).toBe("C3");
  expect(c.viewData.GetMarkData().IsCellMarked(1, 1)).toBe(false);
  cleanup();
  s.Close();
});

it("wraps protected Tab navigation through visible unlocked cells in both directions", /** Exercises sparse protected ranges containing gaps and a hidden unlocked cell. @returns Nothing. */ () => {
  const s = createCalcSession(),
    c = s.controller,
    doc = c.shell.GetDocument();
  const protection = new ScTableProtection();
  protection.setProtected(true);
  protection.setOption(ScTableProtectionOption.SELECT_LOCKED_CELLS, false);
  protection.setOption(ScTableProtectionOption.SELECT_UNLOCKED_CELLS, true);
  doc.SetTabProtection(0, protection);
  const unlocked = new ScProtectionAttr(false);
  doc.ApplyAttr(1, 1, 0, unlocked);
  doc.ApplyAttr(3, 1, 0, unlocked);
  doc.ApplyAttr(4, 1, 0, unlocked);
  doc.ApplyAttr(1, 2, 0, unlocked);
  unlocked.Dispose();
  doc.SetColHidden(3, 3, 0, true);
  c.Select(1, 1);
  render(<CalcWorkbench {...s} />);
  const grid = screen.getByRole("grid");
  for (const address of ["E2", "B3", "B2"]) {
    fireEvent.keyDown(grid, { key: "Tab" });
    expect(c.Address()).toBe(address);
  }
  fireEvent.keyDown(grid, { key: "Tab", shiftKey: true });
  expect(c.Address()).toBe("B3");
  cleanup();
  s.Close();
});

/** Opens an original navigation fixture in the actual Calc shell. @param name - Pinned ODS basename. @param navigationOnly - Import cell geometry and occupied positions independently of drawings and formula evaluation. @returns Bound session. */
async function openNative(name: string, navigationOnly = false) {
  const bytes = new Uint8Array(
    await readFile(`../../vendor/libreoffice-reference/sc/qa/unit/uicalc/data/${name}`),
  );
  let source: Parameters<typeof readOdsDocument>[0] = bytes;
  if (navigationOnly) {
    const archive = await DocumentArchive.open(bytes);
    const content = (await archive.readTextEntry("content.xml"))
      .replace(/<table:shapes\b[^>]*>[\s\S]*?<\/table:shapes>/gu, "")
      .replace(
        /<table:table-cell\b[^>]*\stable:formula="[^"]*"[^>]*>/gu,
        /** Preserves the source formula position and cached type without evaluating the formula. @param cell - ODS opening tag. @returns Cell tag preserving occupancy. */ (
          cell,
        ) =>
          cell.replace(
            /\stable:formula="[^"]*"/u,
            cell.includes("office:value-type=")
              ? ""
              : ' office:value-type="float" office:value="0"',
          ),
      );
    source = {
      format: "xml",
      files: {
        mimetype: await archive.readTextEntry("mimetype"),
        "META-INF/manifest.xml": await archive.readTextEntry("META-INF/manifest.xml"),
        "settings.xml": await archive.readTextEntry("settings.xml"),
        "meta.xml": await archive.readTextEntry("meta.xml"),
        "styles.xml": await archive.readTextEntry("styles.xml"),
        "content.xml": content,
      },
    };
  }
  const doc = await readOdsDocument(source);
  const s = createCalcSession();
  s.controller.shell.ReplaceDocument(
    doc,
    createDocument({ id: name, suiteId: "calc", title: name }),
    { kind: "input", name, source: { kind: "external", reference: bytes } },
  );
  return s;
}

it("ports the tdf122232 Tab and Enter sequence from the pinned worksheet", /** Verifies the native saved cursor and protected form return. @returns Completion. */ async () => {
  const s = await openNative("tdf122232.ods");
  render(<CalcWorkbench {...s} />);
  const grid = screen.getByRole("grid");
  expect(s.controller.Address()).toBe("C6");
  fireEvent.keyDown(grid, { key: "Tab" });
  fireEvent.keyDown(grid, { key: "Tab" });
  expect(s.controller.Address()).toBe("G6");
  fireEvent.keyDown(grid, { key: "Enter" });
  expect(s.controller.Address()).toBe("C7");
  cleanup();
  s.Close();
});

it("ports the forward and backward tdf123052 protected worksheet positions", /** Verifies native Tab and Shift+Tab against the original ODS. @returns Completion. */ async () => {
  const s = await openNative("tdf123052.ods");
  render(<CalcWorkbench {...s} />);
  const grid = screen.getByRole("grid");
  const expected = ["F3", "D5", "E5", "F6", "A8", "E9"];
  for (const address of expected) {
    fireEvent.keyDown(grid, { key: "Tab" });
    expect(s.controller.Address()).toBe(address);
  }
  for (const address of expected.slice(0, -1).reverse()) {
    fireEvent.keyDown(grid, { key: "Tab", shiftKey: true });
    expect(s.controller.Address()).toBe(address);
  }
  cleanup();
  s.Close();
});

it("ports the tdf132057 protected Enter traversal across rows and columns", /** Checks the source fixture's saved address and wrapped destination. @returns Completion. */ async () => {
  const s = await openNative("tdf132057.ods", true);
  render(<CalcWorkbench {...s} />);
  expect(s.controller.Address()).toBe("AU43");
  fireEvent.keyDown(screen.getByRole("grid"), { key: "Enter" });
  expect(s.controller.Address()).toBe("G39");
  cleanup();
  s.Close();
});

it("ports the tdf131455 protected horizontal cursor stops", /** Verifies the exact horizontal positions and repeated boundary action from the fixed native fixture. @returns Completion. */ async () => {
  const s = await openNative("tdf131455-fixed.ods", true);
  const d = s.frame.GetDispatcher();
  expect(s.controller.Address()).toBe("A5");
  for (const address of ["B5", "E5", "F5", "I5", "J5", "M5", "N5", "N5", "N5", "N5", "N5"]) {
    d.Execute(".uno:GoRight");
    expect(s.controller.Address()).toBe(address);
  }
  s.Close();
});

it("keeps a marked block when a relative arrow cannot leave the first column or row", /** Checks MoveCursorRel's early return and subsequent normal navigation. @returns Nothing. */ () => {
  const session = createCalcSession();
  try {
    const controller = session.controller;
    render(<CalcWorkbench {...session} />);
    const grid = screen.getByRole("grid");
    fireEvent.keyDown(grid, { key: "ArrowRight", shiftKey: true });
    fireEvent.keyDown(grid, { key: "ArrowDown", shiftKey: true });
    for (const key of ["ArrowLeft", "ArrowUp"]) {
      fireEvent.keyDown(grid, { key });
      expect(controller.Address()).toBe("A1");
      expect(controller.viewData.GetMarkData().IsCellMarked(1, 1)).toBe(true);
    }
    fireEvent.keyDown(grid, { key: "ArrowRight" });
    expect(controller.Address()).toBe("B1");
    expect(controller.viewData.GetMarkData().IsCellMarked(1, 1)).toBe(false);
  } finally {
    cleanup();
    session.Close();
  }
});
