/** @fileoverview Verifies the native page-owned footnote settings through the mounted Writer workbench. */
import { readFileSync } from "node:fs";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { BorderLineStyle } from "../../../offapi/com/sun/star/table/BorderLineStyle";
import { FN_PARAM_FTN_INFO } from "../../inc/cmdid";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { SwFootNotePage } from "../../source/ui/misc/pgfnote";
import { PageDescToItemSet } from "../../source/uibase/utlui/uitool";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { decodeWriterDocument, encodeWriterDocument } from "../filter/xml/writer-document-codec";
import { WriterWorkbench } from "./writer-view";

const metadata = { title: "Page footnote settings" };

it("edits a named page's footnote area, preserves the other style and survives undo, Worker and ODT", /** Exercises both real Page Style dialog entry points. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const doc = session.docShell.GetDoc();
  const shell = session.view.GetWrtShell();
  const current = doc.GetPageDesc();
  const original = current.GetFootnoteInfo();
  const cover = doc.MakePageDesc("Cover", current);
  const mounted = render(<WriterWorkbench isActive view={session.view} />);
  try {
    let result: Promise<boolean> | undefined;
    act(
      /** Opens the same named page-style dialog used by the Styles family. @returns Nothing. */ () => {
        result = session.view.OpenPageDialog(cover);
      },
    );
    fireEvent.click(screen.getByRole("tab", { name: "Footnote" }));
    const panel = within(screen.getByRole("tabpanel", { name: "Footnote" }));
    expect(panel.getByRole("group", { name: "Footnote Area" })).toBeVisible();
    expect(panel.getByRole("group", { name: "Separator Line" })).toBeVisible();
    expect(panel.getByRole("spinbutton", { name: "Maximum footnote height" })).toBeDisabled();
    fireEvent.click(panel.getByRole("radio", { name: "Maximum footnote height" }));
    fireEvent.change(panel.getByRole("spinbutton", { name: "Maximum footnote height" }), {
      target: { value: "2.54 cm" },
    });
    fireEvent.change(panel.getByRole("spinbutton", { name: "Space to text" }), {
      target: { value: "1.27 cm" },
    });
    fireEvent.change(panel.getByRole("spinbutton", { name: "Spacing to footnote contents" }), {
      target: { value: "2.54 cm" },
    });
    fireEvent.change(panel.getByRole("spinbutton", { name: "Thickness" }), {
      target: { value: "1.50 pt" },
    });
    fireEvent.change(panel.getByRole("combobox", { name: "Position" }), { target: { value: "2" } });
    fireEvent.change(panel.getByRole("combobox", { name: "Style" }), {
      target: { value: String(BorderLineStyle.DASHED) },
    });
    fireEvent.change(panel.getByLabelText("Color"), { target: { value: "#0000ff" } });
    fireEvent.change(panel.getByRole("spinbutton", { name: "Length" }), {
      target: { value: "45" },
    });
    expect(cover.GetFootnoteInfo()).toEqual(original);
    fireEvent.click(screen.getByRole("tab", { name: "Page" }));
    fireEvent.click(screen.getByRole("tab", { name: "Footnote" }));
    expect(screen.getByRole("spinbutton", { name: "Length" })).toHaveValue(45);
    await act(
      /** Accepts the page style through its actual request. @returns Completion. */ async () => {
        fireEvent.click(screen.getByRole("button", { name: "OK" }));
        expect(screen.queryByRole("alert")).not.toBeInTheDocument();
        expect(await result).toBe(true);
      },
    );
    const expected = {
      adjustment: 2,
      lineStyle: BorderLineStyle.DASHED,
      lineColor: 0x0000ff,
      maxHeight: 1440,
      topDistance: 720,
      bottomDistance: 1440,
      lineWidth: 30,
      relativeWidth: 0.45,
    };
    expect(cover.GetFootnoteInfo()).toEqual(expected);
    expect(current.GetFootnoteInfo()).toEqual(original);
    expect(cover.GetMaster().GetAttrSet().GetItemIfSet(FN_PARAM_FTN_INFO, false)).toBeUndefined();
    act(
      /** Verifies the native descriptor history owns the accepted settings. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
        expect(cover.GetFootnoteInfo()).toEqual(original);
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(cover.GetFootnoteInfo()).toEqual(expected);
    const restored = decodeWriterDocument(structuredClone(encodeWriterDocument(doc)));
    let reopened;
    try {
      reopened = (await readOdtDocument(await writeOdtDocument(restored, metadata), metadata))
        .document;
      expect(restored.FindPageDesc("Cover")?.GetFootnoteInfo()).toEqual(expected);
      expect(reopened.FindPageDesc("Cover")?.GetFootnoteInfo()).toEqual(expected);
    } finally {
      reopened?.Dispose();
      restored.Dispose();
    }
    act(
      /** Opens the standalone Page Style slot for the current page. @returns Nothing. */ () => {
        expect(session.view.Execute(WRITER_COMMAND_IDS.pageDialog).status).toBe("executed");
      },
    );
    fireEvent.click(screen.getByRole("tab", { name: "Footnote" }));
    fireEvent.change(screen.getByRole("spinbutton", { name: "Length" }), {
      target: { value: "32" },
    });
    await act(
      /** Cancels the standalone draft. @returns Completion. */ async () => {
        fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
      },
    );
    expect(current.GetFootnoteInfo()).toEqual(original);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("retains the native hidden height edit in the shared area budget", /** Checks pgfnote.cxx HeightModify order, including the disabled metric. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const descriptor = session.docShell.GetDoc().GetPageDesc();
  const input = PageDescToItemSet(descriptor);
  try {
    const page = new SwFootNotePage(input);
    const height = page.GetValue().maxHeight;
    expect(page.IsHeightLimited()).toBe(false);
    page.ActivatePage(5000);
    expect(page.GetMaximum("topDistance")).toBe(4000 - height - 57);
    page.SetValue("topDistance", page.GetMaximum("topDistance"));
    expect(page.GetMaximum("bottomDistance")).toBe(57);
  } finally {
    input.Dispose();
    session.Close();
  }
});

it("imports the old ODF separator as solid in the pinned tdf113289 document", /** Ports the native separator style regression through ODT import. @returns Completion. */ async () => {
  const bytes = readFileSync(
    "../../vendor/libreoffice-reference/sw/qa/extras/odfimport/data/tdf113289.odt",
  );
  const { document } = await readOdtDocument(new Uint8Array(bytes), metadata);
  try {
    const standard = document.FindPageDesc("Standard");
    assert(standard);
    expect(standard.GetFootnoteInfo()).toMatchObject({
      lineStyle: BorderLineStyle.SOLID,
      lineWidth: 10,
      adjustment: 0,
      relativeWidth: 0.25,
    });
  } finally {
    document.Dispose();
  }
});

it("omits the native Footnote tab in HTML mode", /** Verifies the Page Style HTML projection from tmpdlg.cxx. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const doc = session.docShell.GetDoc();
  doc.GetDocumentSettingManager().set("HTML_MODE", true);
  const mounted = render(<WriterWorkbench isActive view={session.view} />);
  try {
    act(
      /** Opens the current page under the native HTML document flag. @returns Nothing. */ () => {
        expect(session.view.Execute(WRITER_COMMAND_IDS.pageDialog).status).toBe("executed");
      },
    );
    expect(screen.getByRole("tab", { name: "Page" })).toBeVisible();
    expect(screen.queryByRole("tab", { name: "Footnote" })).not.toBeInTheDocument();
    await act(
      /** Cancels the original request. @returns Completion. */ async () => {
        fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
      },
    );
  } finally {
    mounted.unmount();
    session.Close();
  }
});
