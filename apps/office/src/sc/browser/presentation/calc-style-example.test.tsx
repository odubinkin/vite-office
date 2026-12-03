/** @fileoverview Native Calc cell style creation and update through actual Styles menu slots. */
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxStyleFamily } from "../../../svl/inc/style-values";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { ScAddress } from "../../inc/address";
import { ATTR_BACKGROUND, ATTR_FONT_WEIGHT, ATTR_VALIDDATA } from "../../inc/scitems";
import type { ScDocument } from "../../inc/document";
import { SID_STYLE_NEW_BY_EXAMPLE, SID_STYLE_UPDATE_BY_EXAMPLE } from "../../sdi/tabvwsh";
import { ScTableProtection } from "../../source/core/data/tabprotection";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let active: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases the original workbench and document. @returns Nothing. */ () => {
    cleanup();
    active?.Close();
    active = undefined;
  },
);

/** Mounts the Calc workbench and returns the canonical document. @returns Session and document. */
function mount() {
  const session = createCalcSession();
  active = session;
  render(<CalcWorkbench {...session} />);
  return {
    ...session,
    doc: session.controller.shell.GetDocument(),
    dispatch: session.frame.GetDispatcher(),
  };
}

/** Selects a cell or range using the original Name Box. @param name - A1 selection. @returns Nothing. */
function select(name: string): void {
  const box = screen.getByRole("textbox", { name: "Name Box" });
  fireEvent.change(box, { target: { value: name } });
  fireEvent.keyDown(box, { key: "Enter" });
}

/** Opens one of the native Styles actions. @param name - Menu item label. @returns Nothing. */
function styleMenu(name: string): void {
  fireEvent.click(screen.getByRole("menuitem", { name: "Styles" }));
  fireEvent.click(screen.getByRole("menuitem", { name }));
}

/** Queries the actual style pool. @param doc - Workbook. @param name - Style name. @returns Style definition. */
function find(doc: ScDocument, name: string) {
  const key = unicode(name);
  try {
    return doc.GetStyleSheetPool()?.Find(key, SfxStyleFamily.Para);
  } finally {
    key.dispose();
  }
}

/** Resolves the borrowed cell style at a position. @param doc - Document owner. @param col - Column. @param row - Row. @returns Style name. */
function styleAt(doc: ScDocument, col: number, row: number): string {
  const name = doc.GetPattern(new ScAddress(col, row))?.GetStyleName();
  return name ? text(name) : "";
}

/** Builds an original style dispatch alias. @param name - Cell style name. @returns Native URL. */
function useStyle(name: string): string {
  return `.uno:StyleApply?Style:string=${encodeURIComponent(name)}&FamilyName:string=CellStyles`;
}

/** Submits a style prompt control. @param dialog - Modal. @param name - Action label. @returns Completion. */
async function click(dialog: HTMLElement, name: string) {
  await act(
    /** Sends the native dialog button after React mounts the modal. @returns Nothing. */ async () => {
      fireEvent.click(within(dialog).getByRole("button", { name }));
    },
  );
}

it("ports the upstream opening and cancellation case and creates a cell style from cursor attributes", /** Checks native staging, inheritance, history and persistence. @returns Completion. */ async () => {
  const { dispatch, doc } = mount();
  select("A1:B1");
  act(
    /** Sets the uniform base style on both cells. @returns Nothing. */ () => {
      dispatch.Execute(useStyle("Good"));
    },
  );
  select("A1");
  act(
    /** Sets a direct attribute at the cursor only. @returns Nothing. */ () => {
      dispatch.Execute(".uno:Bold");
    },
  );
  select("A1:B1");
  styleMenu("New Style from Selection");
  let dialog = await screen.findByRole("dialog", { name: "New Style from Selection" });
  await click(dialog, "Cancel");
  expect(styleAt(doc, 0, 0)).toBe("Good");

  styleMenu("New Style from Selection");
  dialog = await screen.findByRole("dialog", { name: "New Style from Selection" });
  const name = within(dialog).getByRole("textbox", { name: "Style name" });
  fireEvent.change(name, { target: { value: "Review" } });
  await click(dialog, "OK");
  const style = find(doc, "Review");
  assert(style);
  expect(text(style.GetParent())).toBe("Good");
  expect(style.GetItemSet().GetItemIfSet(ATTR_FONT_WEIGHT, false)).toBeDefined();
  expect(style.GetItemSet().GetItemIfSet(ATTR_BACKGROUND, false)).toBeUndefined();
  expect(style.GetItemSet().GetItemIfSet(ATTR_VALIDDATA, false)).toBeUndefined();
  expect(styleAt(doc, 0, 0)).toBe("Review");
  expect(styleAt(doc, 1, 0)).toBe("Review");

  act(
    /** Reverses style creation and application as one action. @returns Nothing. */ () => {
      dispatch.Execute(".uno:Undo");
    },
  );
  expect(find(doc, "Review")).toBeNull();
  expect(styleAt(doc, 0, 0)).toBe("Good");
  expect(styleAt(doc, 1, 0)).toBe("Good");
  act(
    /** Restores the original definition before the selection history. @returns Nothing. */ () => {
      dispatch.Execute(".uno:Redo");
    },
  );
  expect(styleAt(doc, 1, 0)).toBe("Review");
  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    const stored = find(reopened, "Review");
    expect(stored && text(stored.GetParent())).toBe("Good");
    expect(stored?.GetItemSet().GetItemIfSet(ATTR_FONT_WEIGHT, false)).toBeDefined();
    expect(styleAt(reopened, 1, 0)).toBe("Review");
  } finally {
    reopened.Dispose();
  }
});

it("updates an existing cell style and protects shared styles when any sheet is protected", /** Exercises typed creation, style update propagation and grouped history. @returns Completion. */ async () => {
  const { dispatch, controller, doc } = mount();
  const create = new SfxRequest(SID_STYLE_NEW_BY_EXAMPLE, [
    new SfxStringItem(SID_STYLE_NEW_BY_EXAMPLE, "Shared"),
  ]);
  await act(
    /** Creates a real style through the original typed request. @returns Completion. */ async () => {
      const result = dispatch.ExecuteRequest(create);
      if (result.status !== "executed") throw new Error("Typed style request was not executed.");
      expect(await result.value).toBe(true);
    },
  );
  expect(create.IsDone()).toBe(true);
  select("B1");
  act(
    /** Applies the new style to another cell. @returns Nothing. */ () => {
      dispatch.Execute(useStyle("Shared"));
    },
  );
  select("A1");
  act(
    /** Adds the direct format that will update the selected style. @returns Nothing. */ () => {
      dispatch.Execute(".uno:Bold");
    },
  );
  styleMenu("Update");
  await waitFor(
    /** Observes the definition updated from the cursor. @returns Assertion. */ () =>
      expect(find(doc, "Shared")?.GetItemSet().GetItemIfSet(ATTR_FONT_WEIGHT, false)).toBeDefined(),
  );
  expect(
    doc.GetPattern(new ScAddress(1, 0))?.GetItemSet().GetItemIfSet(ATTR_FONT_WEIGHT),
  ).toBeDefined();
  act(
    /** Restores the style definition globally. @returns Nothing. */ () => {
      dispatch.Execute(".uno:Undo");
      controller.InsertSheet();
      const lock = new ScTableProtection();
      lock.setProtected(true);
      doc.SetTabProtection(1, lock);
      controller.SelectTab(0);
    },
  );
  expect(find(doc, "Shared")?.GetItemSet().GetItemIfSet(ATTR_FONT_WEIGHT, false)).toBeUndefined();
  expect(dispatch.QueryState(".uno:StyleUpdateByExample").enabled).toBe(false);
  expect(dispatch.QueryState(".uno:StyleNewByExample").enabled).toBe(true);
});

it("confirms replacement and reattaches existing cells to the current style owner", /** Checks overwrite prompt, named reassociation and original undo. @returns Completion. */ async () => {
  const { dispatch, doc } = mount();
  await act(
    /** Creates the first definition at A1. @returns Nothing. */ async () => {
      const result = dispatch.ExecuteRequest(
        new SfxRequest(SID_STYLE_NEW_BY_EXAMPLE, [
          new SfxStringItem(SID_STYLE_NEW_BY_EXAMPLE, "Overwrite"),
        ]),
      );
      if (result.status === "executed") await result.value;
    },
  );
  const old = find(doc, "Overwrite");
  select("B1");
  act(
    /** Adds source direct format at a differently styled cell. @returns Nothing. */ () => {
      dispatch.Execute(".uno:Bold");
    },
  );
  styleMenu("New Style from Selection");
  const dialog = await screen.findByRole("dialog", { name: "New Style from Selection" });
  const field = within(dialog).getByRole("textbox", { name: "Style name" });
  fireEvent.change(field, { target: { value: "Overwrite" } });
  await click(dialog, "OK");
  const confirm = await screen.findByRole("alertdialog", { name: "Overwrite style?" });
  await click(confirm, "Yes");
  const replacement = find(doc, "Overwrite");
  expect(replacement).not.toBe(old);
  expect(doc.GetPattern(new ScAddress(0, 0))?.GetStyleSheet()).toBe(replacement);
  expect(styleAt(doc, 1, 0)).toBe("Overwrite");
  act(
    /** Restores prior style items without leaving detached cell references. @returns Nothing. */ () => {
      dispatch.Execute(".uno:Undo");
    },
  );
  expect(styleAt(doc, 0, 0)).toBe("Overwrite");
  expect(
    find(doc, "Overwrite")?.GetItemSet().GetItemIfSet(ATTR_FONT_WEIGHT, false),
  ).toBeUndefined();
  expect(styleAt(doc, 1, 0)).toBe("Default");
});

it("records the original update history for a mixed selection without changing any style", /** Covers the native empty before-and-after history action. @returns Completion. */ async () => {
  const { controller, dispatch, doc } = mount();
  act(
    /** Establishes distinct styles for the original mixed selection. @returns Nothing. */ () => {
      dispatch.Execute(useStyle("Good"));
    },
  );
  select("B1");
  act(
    /** Allocates the second column with a different style. @returns Nothing. */ () => {
      dispatch.Execute(useStyle("Bad"));
    },
  );
  select("A1:B1");
  const history = controller.shell.GetUndoManager();
  const count = history.GetUndoActionCount();
  const request = new SfxRequest(SID_STYLE_UPDATE_BY_EXAMPLE);
  await act(
    /** Dispatches update for the mixed selection through the real slot. @returns Completion. */ async () => {
      const result = dispatch.ExecuteRequest(request);
      if (result.status !== "executed")
        throw new Error("Mixed-selection style update did not execute.");
      expect(await result.value).toBe(false);
    },
  );
  expect(request.IsDone()).toBe(true);
  expect(history.GetUndoActionCount()).toBe(count + 1);
  expect(history.GetUndoAction()?.GetComment()).toBe("Edit Cell Style");
  expect(styleAt(doc, 0, 0)).toBe("Good");
  expect(styleAt(doc, 1, 0)).toBe("Bad");
});
