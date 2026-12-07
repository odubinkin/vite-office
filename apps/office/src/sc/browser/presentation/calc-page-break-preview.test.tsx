/** @fileoverview Native Calc Page Break Preview, context commands and saved view integration. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { ScRange } from "../../inc/address";
import type { ScPageScaleToItem } from "../../inc/attrib";
import { ATTR_PAGE_SCALETO } from "../../inc/scitems";
import { SetPageScale } from "../../source/core/data/stlsheet";
import { GetPrintZoom } from "../../source/ui/docshell/docsh4";
import { readOdsDocument, writeOdsXml } from "../../source/filter/xml/xmlwrap";
import { GetDocumentPageBreakPreview } from "../../source/ui/view/viewdata.page-break";
import { createCalcSession } from "../composition/calc-module";
import { decodeCalcDocument, encodeCalcDocument } from "../filter/xml/calc-document-codec";
import { CalcWorkbench } from "./calc-workbench";

afterEach(
  /** Clears the workbench and the local zoom test profile. @returns Nothing. */ () => {
    cleanup();
    for (const key of ["Value", "Type", "Synchronize"])
      localStorage.removeItem("org.openoffice.Office.Calc/Layout/Zoom/" + key);
  },
);

/** Mounts actual session state and its shared native frame. @returns Calc session. */
function setup() {
  const session = createCalcSession();
  const { controller, frame, fileWorkflows, sheetWorkflows } = session;
  render(<CalcWorkbench {...{ controller, frame, fileWorkflows, sheetWorkflows }} />);
  return { ...session, dispatch: frame.GetDispatcher() };
}

/** Selects the original view radio command. @param name - Native view caption. @returns Nothing. */
function chooseView(name: string) {
  fireEvent.click(screen.getByRole("menuitem", { name: "View" }));
  fireEvent.click(screen.getByRole("menuitemradio", { name }));
}

it("shows preview page ranges and separates normal worksheet zoom from the source page-view factor", /** Exercises menu, grid, zoom and mode state in the mounted workbench. @returns Nothing. */ () => {
  const { controller, dispatch, Close } = setup();
  const sheet = controller.shell.GetDocument().FetchTable(0);
  assert(sheet);
  try {
    act(
      /** Creates a source selection-independent print range. @returns Nothing. */ () => {
        sheet.AddPrintRange(new ScRange(0, 0, 0, 4, 12, 0));
        controller.Changed();
        dispatch.Execute(".uno:Zoom150Percent");
      },
    );
    expect(dispatch.QueryState(".uno:NormalViewMode").checked).toBe(true);
    chooseView("Page Break");
    expect(dispatch.QueryState(".uno:PagebreakMode").checked).toBe(true);
    expect(controller.viewData.GetZoomPercent()).toBe(60);
    expect(screen.getAllByText("Page 1").length).toBeGreaterThan(0);
    expect(document.querySelector("[data-calc-print-area=manual]")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    const preview = controller.viewData.GetZoomPercent();
    expect(preview).toBeGreaterThan(60);
    expect(controller.scModule.GetAppOptions().GetZoom()).toBe(150);
    chooseView("Normal View");
    expect(controller.viewData.GetZoomPercent()).toBe(150);
    expect(screen.queryByText("Page 1")).toBeNull();
    chooseView("Page Break");
    expect(controller.viewData.GetZoomPercent()).toBe(preview);
  } finally {
    cleanup();
    Close();
  }
});

it("uses the preview's original context commands, manual-break history, and native print-scale reset", /** Verifies the context surface and history through the original Sfx commands. @returns Nothing. */ () => {
  const { controller, dispatch, Close } = setup();
  const doc = controller.shell.GetDocument();
  const sheet = doc.FetchTable(0);
  const items = doc.GetStyleSheetPool()?.GetPageStyle(doc.GetPageStyle(0))?.GetItemSet();
  assert(sheet && items);
  try {
    act(
      /** Initializes real print settings and manual source flags. @returns Nothing. */ () => {
        sheet.AddPrintRange(new ScRange(0, 0, 0, 4, 12, 0));
        sheet.SetColBreak(2, false, true);
        sheet.SetRowBreak(4, false, true);
        SetPageScale(items, 0, 0, 1, 1);
        controller.Changed();
      },
    );
    chooseView("Page Break");
    fireEvent.contextMenu(screen.getByRole("gridcell", { name: "A1" }));
    const menu = within(screen.getByRole("menu", { name: "Calc page break context menu" }));
    fireEvent.click(menu.getByRole("menuitem", { name: "Delete Page Breaks" }));
    expect(sheet.HasManualBreaks()).toBe(false);
    expect(dispatch.QueryState(".uno:DeleteAllBreaks").enabled).toBe(false);
    act(
      /** Replays the source snapshot in the original Undo action. @returns Nothing. */ () => {
        dispatch.Execute(".uno:Undo");
      },
    );
    expect(sheet.HasRowManualBreak(4)).toBe(true);
    expect(sheet.HasColManualBreak(2)).toBe(true);
    act(
      /** Reapplies the original removal history. @returns Nothing. */ () => {
        dispatch.Execute(".uno:Redo");
      },
    );
    expect(sheet.HasManualBreaks()).toBe(false);

    expect(GetPrintZoom(controller.shell, 0)).toEqual([0, 0]);
    act(
      /** Executes the original two-item print reset. @returns Nothing. */ () => {
        dispatch.Execute(".uno:ResetPrintZoom");
      },
    );
    expect(GetPrintZoom(controller.shell, 0)).toEqual([100, 0]);
    expect((items.Get(ATTR_PAGE_SCALETO) as ScPageScaleToItem).GetWidth()).toBe(1);
    expect(dispatch.QueryState(".uno:ResetPrintZoom").enabled).toBe(false);
    act(
      /** Restores the original print scale items from Undo. @returns Nothing. */ () => {
        dispatch.Execute(".uno:Undo");
      },
    );
    expect(GetPrintZoom(controller.shell, 0)).toEqual([0, 0]);
  } finally {
    cleanup();
    Close();
  }
});

it("round-trips native preview mode and both saved worksheet zoom values through Worker and ODS", /** Exercises detached view restoration using the actual document APIs. @returns Completion. */ async () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  const dispatch = frame.GetDispatcher();
  const documents = [];
  try {
    dispatch.Execute(".uno:Zoom150Percent");
    dispatch.Execute(".uno:PagebreakMode");
    dispatch.Execute(".uno:Zoom75Percent");
    const copy = decodeCalcDocument(
      structuredClone(encodeCalcDocument(controller.shell.GetDocument())),
    );
    documents.push(copy);
    expect(GetDocumentPageBreakPreview(copy)).toBe(true);
    const xml = await writeOdsXml(copy);
    expect(xml.files["settings.xml"]).toContain(
      'config:name="ShowPageBreakPreview" config:type="boolean">true',
    );
    expect(xml.files["settings.xml"]).toContain(
      'config:name="PageViewZoomValue" config:type="int">75',
    );
    expect(xml.files["settings.xml"]).toContain('config:name="ZoomValue" config:type="int">150');
    const imported = await readOdsDocument(xml);
    documents.push(imported);
    expect(GetDocumentPageBreakPreview(imported)).toBe(true);
  } finally {
    for (const doc of documents) doc.Dispose();
    session.Close();
  }
});
