/** @fileoverview Native Calc Detective trace commands, drawing levels and file ownership. */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress } from "../../inc/address";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { decodeCalcDocument, encodeCalcDocument } from "../filter/xml/calc-document-codec";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases the workbench and clipboard owner. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Mounts the real Calc grid. @returns Calc session. */
function mount() {
  session = createCalcSession();
  render(<CalcWorkbench {...session} />);
  return session;
}

/** Invokes the source Tools Detective menu command. @param name - Existing command label. @returns Nothing. */
function detective(name: string): void {
  fireEvent.click(screen.getByRole("menuitem", { name: "Tools" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Detective" }));
  fireEvent.click(screen.getByRole("menuitem", { name }));
}

/** Sends native selection and cell entry through the mounted controller. @param values - Worksheet inputs in column order. @returns Nothing. */
function enterRow(values: readonly string[]): void {
  const controller = session?.controller;
  if (!controller) throw new Error("No active Calc session.");
  act(
    /** Populates the reference chain. @returns Nothing. */ () => {
      for (const [col, input] of values.entries()) {
        controller.Select(col, 0);
        expect(controller.EnterString(input)).toBe(true);
      }
    },
  );
}

it("adds and removes one drawn precedent or dependent level at a time with undo", /** Exercises native menu and accelerator paths against an actual chain. @returns Nothing. */ () => {
  const { controller } = mount();
  enterRow(["1", "=A1+1", "=B1+1", "=SUM(A1:C1)"]);
  const doc = controller.shell.GetDocument();
  const page = doc.FetchTable(0)?.drawPage;
  if (!page) throw new Error("Missing draw page.");
  detective("Trace Precedents");
  expect(page.GetDetectiveArrows()).toEqual([
    { source: [0, 0, 2, 0], destination: [3, 0], error: false },
  ]);
  const grid = screen.getByRole("grid", { name: "Spreadsheet" });
  fireEvent.keyDown(grid, { key: "F9", shiftKey: true });
  expect(page.GetDetectiveArrows()).toHaveLength(3);
  expect(document.querySelectorAll("[data-calc-detective-arrow]")).toHaveLength(3);
  detective("Remove Precedents");
  expect(page.GetDetectiveArrows()).toEqual([
    { source: [0, 0, 2, 0], destination: [3, 0], error: false },
    { source: [1, 0, 1, 0], destination: [2, 0], error: false },
  ]);
  act(
    /** Restores the deeper drawing group. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(page.GetDetectiveArrows()).toHaveLength(3);
  detective("Remove All Traces");
  expect(page.GetDetectiveArrows()).toHaveLength(0);
  act(
    /** Returns to the start of the chain. @returns Nothing. */ () => {
      controller.Select(0, 0);
    },
  );
  fireEvent.keyDown(grid, { key: "F5", shiftKey: true });
  expect(
    page.GetDetectiveArrows().map(
      /** Reads the local destinations. @param arrow - Drawn entry. @returns Destination. */
      (arrow) => arrow.destination,
    ),
  ).toEqual([
    [1, 0],
    [3, 0],
  ]);
  detective("Trace Dependents");
  expect(page.GetDetectiveArrows()).toHaveLength(3);
  detective("Remove Dependents");
  expect(page.GetDetectiveArrows()).toEqual([
    { source: [1, 0, 1, 0], destination: [2, 0], error: false },
  ]);
});

it("round-trips cross-sheet arrows and range frames across Worker and ODS", /** Verifies the original alien endpoints and drawing-only source range. @returns Completion. */ async () => {
  const { controller } = mount();
  enterRow(["4", "=SUM(A1:A2)"]);
  detective("Trace Precedents");
  const doc = controller.shell.GetDocument();
  const name = unicode("Other");
  try {
    act(
      /** Adds a separate worksheet and enters an explicit external-sheet reference. @returns Nothing. */ () => {
        expect(doc.InsertTab(1, name)).toBe(true);
        controller.SelectTab(1);
        expect(controller.EnterString("=$Sheet1.A1")).toBe(true);
      },
    );
  } finally {
    name.dispose();
  }
  detective("Trace Precedents");
  expect(doc.FetchTable(1)?.drawPage.GetDetectiveArrows()).toEqual([
    { source: null, destination: [0, 0], error: false },
  ]);
  act(
    /** Returns to the referenced sheet and its source cell. @returns Nothing. */ () => {
      controller.SelectTab(0);
      controller.Select(0, 0);
    },
  );
  detective("Trace Dependents");
  expect(doc.FetchTable(0)?.drawPage.GetDetectiveArrows().at(-1)).toEqual({
    source: [0, 0, 0, 0],
    destination: null,
    error: false,
  });
  const worker = decodeCalcDocument(structuredClone(encodeCalcDocument(doc)));
  try {
    const reopened = await readOdsDocument(await writeOdsDocument(worker));
    try {
      expect(reopened.FetchTable(0)?.drawPage.GetDetectiveArrows()).toEqual([
        { source: [0, 0, 0, 0], destination: null, error: false },
        { source: [0, 0, 0, 1], destination: [1, 0], error: false },
      ]);
      expect(reopened.FetchTable(1)?.drawPage.GetDetectiveArrows()).toEqual(
        doc.FetchTable(1)?.drawPage.GetDetectiveArrows(),
      );
      expect(reopened.GetValue(new ScAddress(0, 0, 1))).toBe(4);
      reopened.SetEmptyCell(new ScAddress(0, 0, 1));
      expect(reopened.GetRefCellValue(new ScAddress(0, 0, 1)).isEmpty()).toBe(true);
    } finally {
      reopened.Dispose();
    }
  } finally {
    worker.Dispose();
  }
});
