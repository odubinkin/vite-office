/** @fileoverview Calc Detective refresh commands, error audit and native replay persistence. */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress } from "../../inc/address";
import { ScDetOpType } from "../../source/core/tool/detdata";
import { ScDocShell } from "../../source/ui/docshell/docsh";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { decodeCalcDocument, encodeCalcDocument } from "../filter/xml/calc-document-codec";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases the window and restores independent configuration for the next test. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
    globalThis.localStorage.removeItem("org.openoffice.Office.Calc/Input/DetectiveAuto");
  },
);

/** Mounts the original Calc command menus. @returns Active controller. */
function mount() {
  session = createCalcSession();
  render(<CalcWorkbench {...session} />);
  return session.controller;
}

/** Opens the source Detective submenu. @returns Nothing. */
function openDetective(): void {
  fireEvent.click(screen.getByRole("menuitem", { name: "Tools" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Detective" }));
}

/** Invokes a command using its rendered menu role. @param name - Native label. @param checkable - Whether the menu command carries an option state. @returns Nothing. */
function detective(name: string, checkable = false): void {
  openDetective();
  fireEvent.click(screen.getByRole(checkable ? "menuitemcheckbox" : "menuitem", { name }));
}

/** Enters text or a formula at the selected sheet cell. @param col - Target column. @param row - Target row. @param value - UI input. @returns Nothing. */
function edit(col: number, row: number, value: string): void {
  const controller = session?.controller;
  if (!controller) throw new Error("Missing Calc view.");
  act(
    /** Runs the native editing and history entry points. @returns Nothing. */ () => {
      controller.Select(col, row);
      expect(controller.EnterString(value)).toBe(true);
    },
  );
}

it("replays the cross-sheet arrow after a manual refresh with auto refresh off", /** Ports the source XDocumentAuditing::testRefreshArrows flow. @returns Nothing. */ () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const other = unicode("Other");
  try {
    edit(6, 6, "9");
    expect(doc.InsertTab(1, other)).toBe(true);
  } finally {
    other.dispose();
  }
  openDetective();
  expect(screen.getByRole("menuitem", { name: "Refresh Traces" })).toBeDisabled();
  const toggle = screen.getByRole("menuitemcheckbox", { name: "AutoRefresh Traces" });
  expect(toggle).toHaveAttribute("aria-checked", "true");
  fireEvent.click(toggle);
  const nextSession = createCalcSession();
  try {
    expect(nextSession.controller.scModule.GetAppOptions().GetDetectiveAuto()).toBe(false);
  } finally {
    nextSession.Close();
  }
  act(
    /** Selects the second worksheet without changing the application option. @returns Nothing. */ () =>
      controller.SelectTab(1),
  );
  edit(6, 6, "16");
  edit(6, 7, "=SQRT(G7)");
  detective("Trace Precedents");
  const page = doc.FetchTable(1)?.drawPage;
  expect(doc.GetValue(new ScAddress(6, 7, 1))).toBe(4);
  const old = [{ source: [6, 6, 6, 6], destination: [6, 7], error: false }];
  expect(page?.GetDetectiveArrows()).toEqual(old);
  page?.InsertValidationCircle(0, 0);
  edit(6, 7, "=SQRT($Sheet1.G7)");
  expect(doc.GetValue(new ScAddress(6, 7, 1))).toBe(3);
  expect(page?.GetDetectiveArrows()).toEqual(old);
  detective("Refresh Traces");
  const updated = [{ source: null, destination: [6, 7], error: false }];
  expect(page?.GetDetectiveArrows()).toEqual(updated);
  expect(page?.HasValidationCircle(0, 0)).toBe(true);
  act(
    /** Undoes just the manual refresh. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(page?.GetDetectiveArrows()).toEqual(old);
  expect(doc.GetValue(new ScAddress(6, 7, 1))).toBe(3);
  act(
    /** Reapplies the drawing refresh. @returns Nothing. */ () => {
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(page?.GetDetectiveArrows()).toEqual(updated);
});

it("updates the error chain after value edits in the same history action", /** Exercises the original HasAddError path without a change to formula references. @returns Nothing. */ () => {
  const controller = mount();
  const { shell } = controller;
  const doc = shell.GetDocument();
  const page = doc.FetchTable(0)?.drawPage;
  edit(0, 0, "0");
  detective("Trace Error");
  expect(doc.GetDetOpList()).toBeUndefined();
  edit(1, 0, "=1/A1");
  edit(2, 0, "=B1+1");
  detective("Trace Error");
  const old = [
    { source: [1, 0, 1, 0], destination: [2, 0], error: true },
    { source: [0, 0, 0, 0], destination: [1, 0], error: false },
  ];
  expect(page?.GetDetectiveArrows()).toEqual(old);
  const list = doc.GetDetOpList();
  expect(list?.Count()).toBe(1);
  expect(list?.HasAddError()).toBe(true);
  const count = shell.GetUndoManager().GetUndoActionCount();
  edit(0, 0, "2");
  expect(page?.GetDetectiveArrows()).toEqual([]);
  expect(shell.GetUndoManager().GetUndoActionCount()).toBe(count + 1);
  act(
    /** Undoes one value change and restores the errors. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(doc.GetValue(new ScAddress())).toBe(0);
  expect(page?.GetDetectiveArrows()).toEqual(old);
  act(
    /** Reapplies the value and the drawing update together. @returns Nothing. */ () => {
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(doc.GetValue(new ScAddress())).toBe(2);
  expect(page?.GetDetectiveArrows()).toEqual([]);
});

it("preserves operation order through Worker and ODS, including an empty recorded cell", /** Reopens original operation-only cells and exercises the replay list. @returns Completion. */ async () => {
  const { shell } = mount();
  edit(0, 0, "2");
  edit(9, 5, "=A1+1");
  detective("Trace Precedents");
  const doc = shell.GetDocument();
  const formula = new ScAddress(9, 5);
  // The source operation remains after the original target formula is removed.
  doc.SetEmptyCell(formula);
  edit(3, 0, "=A1+3");
  detective("Trace Precedents");
  const worker = decodeCalcDocument(structuredClone(encodeCalcDocument(doc)));
  try {
    const reopened = new ScDocShell(await readOdsDocument(await writeOdsDocument(worker)));
    try {
      const restored = reopened.GetDocument();
      const operations = restored
        .GetDetOpList()
        ?.GetDataVector()
        .map(
          /** Reads original operation addresses in replay order. @param op - Replay entry. @returns Document position and command. */
          (op) => [op.GetPos().GetVars(), op.GetOperation()],
        );
      expect(operations).toEqual([
        [[9, 5, 0], ScDetOpType.SCDETOP_ADDPRED],
        [[3, 0, 0], ScDetOpType.SCDETOP_ADDPRED],
      ]);
      expect(restored.GetRefCellValue(formula).isEmpty()).toBe(true);
      expect(reopened.GetDocFunc().DetectiveRefresh()).toBe(true);
      expect(restored.FetchTable(0)?.drawPage.GetDetectiveArrows()).toEqual([
        { source: [0, 0, 0, 0], destination: [3, 0], error: false },
      ]);
    } finally {
      reopened.Close();
    }
  } finally {
    worker.Dispose();
  }
});
