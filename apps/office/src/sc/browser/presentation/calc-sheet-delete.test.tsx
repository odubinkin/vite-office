/** @fileoverview Native Calc Remove command, selective confirmation and tab history. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { SvxBrushItem } from "../../../editeng/inc/brushitem";
import { FormulaError } from "../../../formula/inc/errorcodes";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { Color } from "../../../tools/inc/color";
import { ScAddress } from "../../inc/address";
import { ATTR_BACKGROUND } from "../../inc/scitems";
import type { ScDocument } from "../../inc/document";
import { HasDataStart } from "../../source/core/data/table1";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let active: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Releases the workbook and its undo snapshots. @returns Nothing. */ () => {
    cleanup();
    active?.Close();
    active = undefined;
  },
);

/** Mounts the original sheet controls over the requested workbook shape. @param count - Existing visible tabs. @param mounted - Whether to render UI for this case. @returns Live Calc session. */
function mount(count = 3, mounted = true) {
  const session = createCalcSession();
  active = session;
  const doc = session.controller.shell.GetDocument();
  for (let tab = 1; tab < count; tab++) {
    const name = unicode(`Sheet${tab + 1}`);
    try {
      expect(doc.InsertTab(tab, name)).toBe(true);
    } finally {
      name.dispose();
    }
  }
  if (mounted) render(<CalcWorkbench {...session} />);
  return { ...session, doc };
}

/** Reads the names from their original table positions. @param doc - Workbook. @returns Names in tab order. */
function names(doc: ScDocument): string[] {
  const result: string[] = [];
  for (let tab = 0; tab < doc.GetTableCount(); tab++) {
    const sheet = doc.FetchTable(tab);
    assert(sheet);
    result.push(text(sheet.GetName()));
  }
  return result;
}

/** Opens Delete Sheet from the native tab popup. @param tab - Selected tab label. @returns Nothing. */
function removeFromPopup(tab: string): void {
  fireEvent.contextMenu(screen.getByRole("tab", { name: tab }));
  fireEvent.click(
    within(screen.getByRole("menu", { name: "Calc sheet context menu" })).getByRole("menuitem", {
      name: /Delete Sheet/u,
    }),
  );
}

/** Signs off the current native question. @param label - Button caption. @returns Completion. */
async function respond(label: string): Promise<void> {
  await act(
    /** Dispatches the modal response. @returns Completion. */ async () => {
      fireEvent.click(
        within(screen.getByRole("alertdialog", { name: "Delete Sheet" })).getByRole("button", {
          name: label,
        }),
      );
    },
  );
}

it("ports the native empty and populated single-sheet deletion interactions", /** Checks confirmation, cancellation and text restoration through the real sheet UI. @returns Completion. */ async () => {
  const { controller, doc, frame } = mount();
  const dispatcher = frame.GetDispatcher();
  expect(dispatcher.QueryDispatch(".uno:Remove")?.slot.slotId).toBe(26223);
  removeFromPopup("Sheet3");
  expect(screen.queryByRole("alertdialog", { name: "Delete Sheet" })).toBeNull();
  expect(names(doc)).toEqual(["Sheet1", "Sheet2"]);
  act(
    /** Restores the empty sheet. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  const b2 = new ScAddress(1, 1, 2);
  const textValue = unicode("abcd");
  try {
    act(
      /** Writes the native fixture's B2 text. @returns Nothing. */ () => {
        doc.SetString(b2, textValue);
      },
    );
  } finally {
    textValue.dispose();
  }
  fireEvent.click(screen.getByRole("tab", { name: "Sheet3" }));
  expect(controller.viewData.GetTabNumber()).toBe(2);
  const populated = doc.GetRefCellValue(b2).getSharedString();
  assert(populated);
  expect(text(populated.getString())).toBe("abcd");
  const selected = doc.FetchTable(2);
  assert(selected);
  expect(HasDataStart(selected)).toBe(true);
  expect([...controller.viewData.GetMarkData().GetSelectedTabs()]).toEqual([2]);
  expect(dispatcher.QueryState(".uno:Remove").enabled).toBe(true);
  fireEvent.click(screen.getByRole("menuitem", { name: "Sheet" }));
  const command = screen.getByRole("menuitem", { name: /Delete Sheet/u });
  expect(command).toBeEnabled();
  fireEvent.click(command);
  expect(doc.GetTableCount()).toBe(3);
  const question = within(
    screen.getByRole("alertdialog", {
      name: "Delete Sheet",
      description: "Are you sure you want to delete the selected sheet?",
    }),
  );
  expect(question.getByText("Are you sure you want to delete the selected sheet?")).toBeVisible();
  expect(question.getByRole("button", { name: "Yes" })).toHaveFocus();
  await respond("No");
  expect(names(doc)).toEqual(["Sheet1", "Sheet2", "Sheet3"]);
  removeFromPopup("Sheet3");
  await respond("Yes");
  expect(names(doc)).toEqual(["Sheet1", "Sheet2"]);
  act(
    /** Restores B2 and the original selected sheet. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  const restored = doc.GetRefCellValue(b2).getSharedString();
  assert(restored);
  expect(text(restored.getString())).toBe("abcd");
  act(
    /** Reapplies deletion. @returns Nothing. */ () => {
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(names(doc)).toEqual(["Sheet1", "Sheet2"]);
}, 120_000);

it("deletes disjoint marked sheets together and recovers cross-sheet references and RTL", /** Verifies atomic tab history, reference owners and ODS. @returns Completion. */ async () => {
  const { controller, doc } = mount(5);
  const formulaText = unicode("=$Sheet2.$A$1+$Sheet4.$A$1");
  const left = new ScAddress(0, 0, 1);
  const right = new ScAddress(0, 0, 3);
  try {
    act(
      /** Seeds two removed sheets and the surviving reference. @returns Nothing. */ () => {
        doc.SetValue(left, 3);
        doc.SetValue(right, 5);
        doc.SetString(new ScAddress(0, 0, 2), formulaText);
        doc.FetchTable(3)?.SetLayoutRTL(true);
        controller.SelectTab(1);
        controller.SelectTab(3, true);
      },
    );
  } finally {
    formulaText.dispose();
  }
  const history = controller.shell.GetUndoManager();
  const undoCount = history.GetUndoActionCount();
  removeFromPopup("Sheet2");
  expect(screen.getByText("Are you sure you want to delete the 2 selected sheets?")).toBeVisible();
  await respond("Yes");
  expect(names(doc)).toEqual(["Sheet1", "Sheet3", "Sheet5"]);
  expect(history.GetUndoActionCount()).toBe(undoCount + 1);
  expect(doc.GetErrCode(new ScAddress(0, 0, 1))).toBe(FormulaError.NoRef);
  act(
    /** Restores both sheets from a single history entry. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(names(doc)).toEqual(["Sheet1", "Sheet2", "Sheet3", "Sheet4", "Sheet5"]);
  expect(doc.FetchTable(3)?.IsLayoutRTL()).toBe(true);
  expect(doc.GetValue(new ScAddress(0, 0, 2))).toBe(8);
  doc.SetValue(left, 7);
  expect(doc.GetValue(new ScAddress(0, 0, 2))).toBe(12);
  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    expect(reopened.GetValue(new ScAddress(0, 0, 2))).toBe(12);
  } finally {
    reopened.Dispose();
  }
  act(
    /** Reapplies the grouped deletion. @returns Nothing. */ () => {
      expect(controller.Redo()).toBe(true);
    },
  );
  expect(names(doc)).toEqual(["Sheet1", "Sheet3", "Sheet5"]);
}, 120_000);

it("confirms visible formatting, skips protected marked sheets and accepts the typed protected target", /** Checks the native table state and typed Index contract. @returns Completion. */ async () => {
  const { controller, doc, frame } = mount(4);
  const dispatcher = frame.GetDispatcher();
  const protection = new ScTableProtection();
  protection.setProtected(true);
  act(
    /** Seeds formatting and a protected sibling in the tab group. @returns Nothing. */ () => {
      doc.ApplyAttr(1, 2, 1, new SvxBrushItem(new Color(0xc58420), ATTR_BACKGROUND));
      doc.SetTabProtection(2, protection);
      controller.SelectTab(2);
      expect(dispatcher.QueryState(".uno:Remove").enabled).toBe(false);
      controller.SelectTab(1, true);
    },
  );
  removeFromPopup("Sheet2");
  expect(screen.getByText("Are you sure you want to delete the 2 selected sheets?")).toBeVisible();
  await respond("Yes");
  expect(names(doc)).toEqual(["Sheet1", "Sheet3", "Sheet4"]);
  expect(doc.IsTabProtected(1)).toBe(true);
  act(
    /** Sets an editable active sheet for typed dispatch. @returns Nothing. */ () =>
      controller.SelectTab(0),
  );
  await act(
    /** Deletes the indexed protected sheet without the menu question. @returns Completion. */ async () => {
      const result = dispatcher.Execute(".uno:Remove", { Index: 2 });
      assert(result.status === "executed");
      expect(await result.value).toBe(true);
    },
  );
  expect(screen.queryByRole("alertdialog", { name: "Delete Sheet" })).toBeNull();
  expect(names(doc)).toEqual(["Sheet1", "Sheet4"]);
  act(
    /** Restores the protected sheet through vector deletion history. @returns Nothing. */ () => {
      expect(controller.Undo()).toBe(true);
    },
  );
  expect(doc.IsTabProtected(1)).toBe(true);
});

it("ports native deletion, Undo and Redo of one hundred marked empty sheets", /** Checks the native large selection without mounting unrelated UI. @returns Completion. */ async () => {
  const { controller, doc, frame } = mount(101, false);
  const dispatcher = frame.GetDispatcher();
  controller.SelectTab(1);
  for (let tab = 2; tab <= 100; tab++) {
    const step = dispatcher.Execute(".uno:JumpToNextTableSel");
    assert(step.status === "executed");
  }
  expect(controller.viewData.GetMarkData().GetSelectCount()).toBe(100);
  const deletion = dispatcher.Execute(".uno:Remove");
  assert(deletion.status === "executed");
  expect(await deletion.value).toBe(true);
  expect(doc.GetTableCount()).toBe(1);
  expect(dispatcher.QueryState(".uno:Remove").enabled).toBe(false);
  expect(controller.Undo()).toBe(true);
  expect(doc.GetTableCount()).toBe(101);
  expect(controller.Redo()).toBe(true);
  expect(doc.GetTableCount()).toBe(1);
}, 120_000);

it("keeps the native visible-sheet fallback after deleting all marked visible tabs", /** Covers the source state admission and hidden-sheet fallback. @returns Completion. */ async () => {
  const { controller, doc, frame } = mount(3, false);
  doc.SetVisible(2, false);
  controller.SelectTab(1, true);
  const dispatcher = frame.GetDispatcher();
  expect(controller.viewData.GetMarkData().GetSelectCount()).toBe(2);
  expect(dispatcher.QueryState(".uno:Remove").enabled).toBe(true);
  const result = dispatcher.Execute(".uno:Remove");
  assert(result.status === "executed");
  expect(await result.value).toBe(true);
  expect(names(doc)).toEqual(["Sheet3"]);
  expect(doc.IsVisible(0)).toBe(true);
  expect(controller.viewData.GetTabNumber()).toBe(0);
});
