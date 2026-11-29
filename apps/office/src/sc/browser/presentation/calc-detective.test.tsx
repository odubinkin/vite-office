/** @fileoverview Calc invalid-data circles through the actual Detective menu and worksheet. */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { FormulaGrammar } from "../../../formula/inc/grammar";
import { SfxUInt32Item } from "../../../svl/inc/intitem";
import { ScAddress } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { ATTR_VALIDDATA } from "../../inc/scitems";
import { ScConditionMode } from "../../source/core/data/conditio.entry";
import { ScValidationData, ScValidationMode } from "../../source/core/data/validat";
import { createCalcSession } from "../composition/calc-module";
import { decodeCalcDocument, encodeCalcDocument } from "../filter/xml/calc-document-codec";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases the Calc grid and model. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Opens the real Calc workbench. @returns Controller. */
function mount() {
  session = createCalcSession();
  render(<CalcWorkbench {...session} />);
  return session.controller;
}

/** Installs a native integer rule on one cell. @param doc - Sheet owner. @param pos - Cell. @param blank - Allow empty cells. @returns Nothing. */
function addRule(doc: ScDocument, pos: ScAddress, blank = false): void {
  const rule = new ScValidationData(
    ScValidationMode.Whole,
    ScConditionMode.Equal,
    ["5"],
    doc,
    pos,
    FormulaGrammar.Grammar.GRAM_NATIVE,
  );
  rule.SetIgnoreBlank(blank);
  const item = new SfxUInt32Item(ATTR_VALIDDATA, doc.AddValidationEntry(rule));
  try {
    doc.ApplyAttr(...pos.GetVars(), item);
  } finally {
    item.Dispose();
    rule.Dispose();
  }
}

/** Invokes the original Detective submenu item. @param command - Source command label. @returns Nothing. */
function detective(command: string): void {
  fireEvent.click(screen.getByRole("menuitem", { name: "Tools" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Detective" }));
  fireEvent.click(screen.getByRole("menuitem", { name: command }));
}

it("marks invalid cells on the active sheet and clears a corrected formula circle", /** Ports tdf138134 through the real Calc grid. @returns Nothing. */ () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const formula = new ScAddress(0, 2, 0);
  act(
    /** Populates the source values and formula. @returns Nothing. */ () => {
      doc.SetValue(new ScAddress(0, 0, 0), 1);
      doc.SetValue(new ScAddress(0, 1, 0), 3);
      controller.Select(0, 2);
      expect(controller.EnterString("=SUM(A1:A2)")).toBe(true);
      addRule(doc, formula);
    },
  );
  detective("Mark Invalid Data");
  expect(doc.FetchTable(0)?.drawPage.GetValidationCircles()).toEqual([{ column: 0, row: 2 }]);
  expect(document.querySelectorAll("[data-calc-invalid-circle]")).toHaveLength(1);
  act(
    /** Updates one referenced cell through the real input owner. @returns Nothing. */ () => {
      controller.Select(0, 0);
      expect(controller.EnterString("2")).toBe(true);
    },
  );
  expect(doc.GetValue(formula)).toBe(5);
  expect(doc.FetchTable(0)?.drawPage.GetValidationCircles()).toHaveLength(0);
  expect(document.querySelectorAll("[data-calc-invalid-circle]")).toHaveLength(0);
});

it("retains an empty-cell drawing through the Worker, ODS and Detective undo history", /** Verifies drawing-only sparse storage and the original clear operation. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const pos = new ScAddress(2, 4, 0);
  addRule(doc, pos);
  detective("Mark Invalid Data");
  expect(doc.FetchTable(0)?.drawPage.HasValidationCircle(2, 4)).toBe(true);
  const worker = decodeCalcDocument(structuredClone(encodeCalcDocument(doc)));
  try {
    const reopened = await readOdsDocument(await writeOdsDocument(worker));
    try {
      expect(reopened.FetchTable(0)?.drawPage.GetValidationCircles()).toEqual([
        { column: 2, row: 4 },
      ]);
      expect(reopened.GetRefCellValue(pos).isEmpty()).toBe(true);
    } finally {
      reopened.Dispose();
    }
  } finally {
    worker.Dispose();
  }
  detective("Remove All Traces");
  expect(doc.FetchTable(0)?.drawPage.GetValidationCircles()).toHaveLength(0);
  act(
    /** Restores the original circle group. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(doc.FetchTable(0)?.drawPage.HasValidationCircle(2, 4)).toBe(true);
  act(
    /** Replays the native removal. @returns Nothing. */ () => {
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(doc.FetchTable(0)?.drawPage.GetValidationCircles()).toHaveLength(0);
});
