/** @fileoverview Pinned Calc zoom UI sequence and browser view-geometry regressions. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { SID_ATTR_ZOOM, SvxZoomItem, SvxZoomType } from "../../../sfx2/inc/zoomitem";
import { SID_ATTR_ZOOMSLIDER } from "../../../svx/inc/zoomslideritem";
import { ScRange } from "../../inc/address";
import { getSheetZoom } from "../../source/core/data/document.sheet-visibility";
import { readOdsDocument, writeOdsXml } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { decodeCalcDocument, encodeCalcDocument } from "../filter/xml/calc-document-codec";
import { CalcWorkbench } from "./calc-workbench";

afterEach(
  /** Releases the workbench and its test-specific profile. @returns Nothing. */ () => {
    cleanup();
    for (const key of ["Value", "Type", "Synchronize"])
      localStorage.removeItem("org.openoffice.Office.Calc/Layout/Zoom/" + key);
  },
);

/** Mounts the actual Calc workspace with its active Sfx frame. @returns Workspace and dispatch owners. */
function setup() {
  const session = createCalcSession();
  const { controller, frame, fileWorkflows, sheetWorkflows } = session;
  render(<CalcWorkbench {...{ controller, frame, fileWorkflows, sheetWorkflows }} />);
  return { ...session, dispatch: frame.GetDispatcher() };
}

/** Opens the actual View menu. @param name - Native Zoom submenu command. @returns Nothing. */
function openZoomMenu(name: string) {
  fireEvent.click(screen.getByRole("menuitem", { name: "View" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Zoom" }));
  fireEvent.click(screen.getByRole("menuitem", { name }));
}

/** Returns the currently displayed factor dialog. @returns Dialog query. */
function zoomDialog() {
  return within(screen.getByRole("dialog", { name: "Zoom & View Layout" }));
}

/** Chooses a native zoom factor and completes the modal request. @param name - Original radio label. @returns Completion. */
async function acceptFactor(name: string) {
  const dialog = zoomDialog();
  fireEvent.click(dialog.getByRole("radio", { name }));
  await act(
    /** Completes the asynchronous native frame request. @returns Completion. */ async () => {
      fireEvent.click(dialog.getByRole("button", { name: "OK" }));
    },
  );
}

it("ports the original calc_tests zoom sequence with native dialog factors and display state", /** Validates the mounted scope and zoom values. @returns Completion. */ async () => {
  const { controller: c, dispatch, Close } = setup();
  try {
    act(
      /** Measures a viewport that supports both fitted modes. @returns Nothing. */ () => {
        c.MeasureViewport(0, 0, 820, 690);
        c.Select(0, 0);
      },
    );
    expect(dispatch.QueryDispatch(".uno:Zoom")?.slot.slotId).toBe(SID_ATTR_ZOOM);
    expect(dispatch.QueryDispatch(".uno:ZoomSlider")?.slot.slotId).toBe(SID_ATTR_ZOOMSLIDER);
    expect(c.viewData.GetZoomPercent()).toBe(100);

    openZoomMenu("Zoom…");
    expect(
      zoomDialog()
        .getAllByRole("radio")
        .map(
          /** Reads the original factor order. @param radio - Factor choice. @returns Visible label. */
          (radio) => radio.parentElement?.textContent,
        ),
    ).toEqual(["Optimal", "Fit width and height", "Fit width", "100%", "Custom:"]);
    expect(zoomDialog().getByRole("radio", { name: "Optimal" })).toBeDisabled();
    await acceptFactor("Fit width and height");
    expect(c.viewData.GetZoomType()).toBe(SvxZoomType.WHOLEPAGE);
    const fitted = c.viewData.GetZoomPercent();
    expect(fitted).toBeLessThan(100);
    act(
      /** Changes physical height and recalculates the native fitted zoom. @returns Nothing. */ () => {
        c.MeasureViewport(0, 0, 820, 500);
      },
    );
    expect(c.viewData.GetZoomPercent()).toBeLessThan(fitted);

    act(
      /** Reopens the original command. @returns Nothing. */ () => {
        dispatch.Execute(".uno:Zoom");
      },
    );
    expect(zoomDialog().getByRole("radio", { name: "Fit width and height" })).toBeChecked();
    await acceptFactor("Fit width");
    expect(c.viewData.GetZoomType()).toBe(SvxZoomType.PAGEWIDTH);
    act(
      /** Opens Zoom again to reset to the original factor. @returns Nothing. */ () => {
        dispatch.Execute(".uno:Zoom");
      },
    );
    await acceptFactor("100%");
    expect(c.viewData.GetZoomPercent()).toBe(100);

    act(
      /** Supplies the native 103% slot item. @returns Nothing. */ () => {
        dispatch.Execute(".uno:Zoom", [new SvxZoomItem(SvxZoomType.PERCENT, 103)]);
      },
    );
    fireEvent.click(screen.getByRole("button", { name: "Zoom: 103%" }));
    const dialog = zoomDialog();
    const spin = dialog.getByRole<HTMLInputElement>("spinbutton", { name: "Custom zoom" });
    expect(spin).toHaveValue(103);
    expect(spin).toHaveFocus();
    for (const value of [102, 101, 100]) fireEvent.change(spin, { target: { value } });
    await act(
      /** Completes the modified dialog. @returns Completion. */ async () => {
        fireEvent.click(dialog.getByRole("button", { name: "OK" }));
      },
    );
    expect(c.viewData.GetZoomPercent()).toBe(100);
    fireEvent.click(screen.getByRole("button", { name: "Zoom: 100%" }));
    const cancelled = zoomDialog();
    fireEvent.click(cancelled.getByRole("radio", { name: "Custom:" }));
    fireEvent.change(cancelled.getByRole("spinbutton", { name: "Custom zoom" }), {
      target: { value: "175" },
    });
    await act(
      /** Cancels the staged factor through Escape. @returns Completion. */ async () => {
        fireEvent.keyDown(cancelled.getByRole("spinbutton"), { key: "Escape" });
      },
    );
    expect(screen.queryByRole("dialog", { name: "Zoom & View Layout" })).toBeNull();
    expect(c.viewData.GetZoomPercent()).toBe(100);
    expect(c.shell.IsModified()).toBe(false);
    expect(c.shell.GetUndoManager().GetUndoActionCount()).toBe(0);
  } finally {
    cleanup();
    Close();
  }
});

it("applies native slider steps, selected-cell fit, and frozen pane geometry", /** Checks the actual view and row/column sizes after dispatch. @returns Completion. */ async () => {
  const { controller: c, dispatch, Close } = setup();
  const grid = screen.getByRole("grid");
  const widthMeasurement = vi.spyOn(grid, "clientWidth", "get").mockReturnValue(640);
  const heightMeasurement = vi.spyOn(grid, "clientHeight", "get").mockReturnValue(430);
  const bounds = vi
    .spyOn(grid, "getBoundingClientRect")
    .mockReturnValue(new DOMRect(0, 0, 640, 430));
  try {
    act(
      /** Freezes the first row and column in the actual view. @returns Nothing. */ () => {
        c.MeasureViewport(0, 0, 640, 430);
        dispatch.Execute(".uno:FreezePanesRow");
        dispatch.Execute(".uno:FreezePanesColumn");
      },
    );
    const cell = screen.getByRole("gridcell", { name: "A1" });
    const width = Number.parseFloat(cell.style.width);
    const height = Number.parseFloat(cell.style.height);
    const layout = c.viewData.GetPaneLayout();
    const history = c.shell.GetUndoManager().GetUndoActionCount();
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(c.viewData.GetZoomPercent()).toBe(110);
    fireEvent.click(screen.getByRole("button", { name: "Zoom out" }));
    expect(c.viewData.GetZoomPercent()).toBe(100);
    fireEvent.change(screen.getByRole("slider", { name: "Zoom slider" }), {
      target: { value: "200" },
    });
    expect(c.viewData.GetZoomPercent()).toBe(400);
    fireEvent.change(screen.getByRole("slider", { name: "Zoom slider" }), {
      target: { value: "101" },
    });
    expect(c.viewData.GetZoomPercent()).toBe(100);
    fireEvent.wheel(screen.getByRole("grid"), { ctrlKey: true, deltaY: -100 });
    expect(c.viewData.GetZoomPercent()).toBe(110);
    expect(c.scModule.GetAppOptions().GetZoom()).toBe(100);
    fireEvent.contextMenu(screen.getByRole("button", { name: "Zoom: 110%" }));
    const presets = within(screen.getByRole("menu", { name: "Zoom presets" }));
    expect(
      presets.getAllByRole("menuitem").map(
        /** Looks up the original status preset labels in visible order. @param item - Menu item. @returns Caption. */
        (item) => item.textContent,
      ),
    ).toEqual(["Entire Page", "Page Width", "Optimal View", "50%", "75%", "100%", "150%", "200%"]);
    fireEvent.click(presets.getByRole("menuitem", { name: "200%" }));
    expect(c.viewData.GetZoomPercent()).toBe(200);
    openZoomMenu("150%");
    expect(c.viewData.GetZoomPercent()).toBe(150);
    openZoomMenu("200%");
    expect(c.viewData.GetZoomPercent()).toBe(200);
    expect(Number.parseFloat(cell.style.width)).toBeGreaterThanOrEqual(width * 2);
    expect(Number.parseFloat(cell.style.height)).toBeGreaterThanOrEqual(height * 2);
    expect(c.viewData.GetPaneLayout()).toEqual(layout);
    expect(c.shell.GetUndoManager().GetUndoActionCount()).toBe(history);

    const x = 48 + (c.viewport.frozenColumns?.pixels ?? 0) + 10;
    const y = 22 + (c.viewport.frozenRows?.pixels ?? 0) + 10;
    fireEvent.pointerDown(cell, { button: 0, pointerId: 7, clientX: 60, clientY: 30 });
    fireEvent.pointerMove(window, { pointerId: 7, clientX: x, clientY: y });
    fireEvent.pointerUp(window, { pointerId: 7, clientX: x, clientY: y });
    expect(c.viewData.GetMarkData().IsCellMarked(1, 1)).toBe(true);

    act(
      /** Marks a range extending both frozen bands. @returns Nothing. */ () => {
        c.viewData.GetMarkData().SetMarkArea(new ScRange(4, 4, 0, 7, 9, 0));
        c.Changed();
        dispatch.Execute(".uno:Zoom");
      },
    );
    expect(zoomDialog().getByRole("radio", { name: "Optimal" })).toBeEnabled();
    await acceptFactor("Optimal");
    expect(c.viewData.GetZoomType()).toBe(SvxZoomType.PERCENT);
    expect(c.viewData.GetPaneLayout()?.second).toEqual([4, 4]);
  } finally {
    bounds.mockRestore();
    widthMeasurement.mockRestore();
    heightMeasurement.mockRestore();
    cleanup();
    Close();
  }
});

it("applies the View options synchronization choice and round-trips independent sheet values", /** Verifies the app profile and native ODS zoom through the worker codec. @returns Completion. */ async () => {
  const { controller: c, dispatch, Close } = setup();
  const documents = [];
  try {
    act(
      /** Adds a second sheet and opens the native Options command. @returns Nothing. */ () => {
        c.InsertSheet();
        c.SelectTab(0);
        dispatch.Execute(".uno:Zoom150Percent");
        dispatch.Execute(".uno:OptionsTreeDialog");
      },
    );
    expect(getSheetZoom(c.shell.GetDocument(), 1)?.value).toBe(150);
    const options = within(screen.getByRole("dialog", { name: "Options" }));
    fireEvent.click(options.getByRole("treeitem", { name: "View" }));
    const sync = options.getByRole("checkbox", { name: "Synchronize sheets" });
    expect(sync).toBeChecked();
    fireEvent.click(sync);
    await act(
      /** Accepts the edited application profile. @returns Completion. */ async () => {
        fireEvent.click(options.getByRole("button", { name: "OK" }));
      },
    );
    expect(c.scModule.GetAppOptions().GetSynchronizeZoom()).toBe(false);
    act(
      /** Assigns a different zoom to the second sheet. @returns Nothing. */ () => {
        c.SelectTab(1);
        dispatch.Execute(".uno:Zoom75Percent");
        c.SelectTab(0);
      },
    );
    expect(c.viewData.GetZoomPercent()).toBe(150);
    act(
      /** Renders and reports the original fractional precision difference. @returns Nothing. */ () => {
        dispatch.Execute(".uno:Zoom", [new SvxZoomItem(SvxZoomType.PERCENT, 113)]);
      },
    );
    expect(c.viewData.GetZoomPercent()).toBe(113);
    expect(screen.getByRole("button", { name: "Zoom: 112%" })).toBeInTheDocument();
    const revision = c.viewData.GetZoomRevision();
    act(
      /** Applies 113 again because the original command compares it to reported 112. @returns Nothing. */
      () => {
        dispatch.Execute(".uno:Zoom", [new SvxZoomItem(SvxZoomType.PERCENT, 113)]);
      },
    );
    expect(c.viewData.GetZoomRevision()).toBe(revision + 1);
    expect(c.viewData.GetZoomPercent()).toBe(113);
    const worker = decodeCalcDocument(structuredClone(encodeCalcDocument(c.shell.GetDocument())));
    documents.push(worker);
    expect(getSheetZoom(worker, 0)?.value).toBe(113);
    const xml = await writeOdsXml(worker);
    expect(xml.files["settings.xml"]).toContain('config:name="ZoomValue" config:type="int">112');
    const restored = await readOdsDocument(xml);
    documents.push(restored);
    expect(getSheetZoom(restored, 0)).toEqual({
      type: SvxZoomType.PERCENT,
      value: 112,
      pageValue: 60,
    });
    expect(getSheetZoom(restored, 1)).toEqual({
      type: SvxZoomType.PERCENT,
      value: 75,
      pageValue: 60,
    });
  } finally {
    cleanup();
    for (const document of documents) document.Dispose();
    Close();
  }
});

it("reveals the fitted mark on an untouched unsplit sheet", /** Checks the native first cell origin before a pane layout exists. @returns Nothing. */ () => {
  const session = createCalcSession();
  const { controller: c, frame } = session;
  try {
    c.MeasureViewport(0, 0, 650, 480);
    expect(c.viewData.GetPaneLayout()).toBeUndefined();
    c.viewData.GetMarkData().SetMarkArea(new ScRange(4, 6, 0, 7, 10, 0));
    frame.GetDispatcher().Execute(".uno:ZoomOptimal");
    expect(c.viewData.GetPaneLayout()?.first).toEqual([4, 6]);
  } finally {
    session.Close();
  }
});
