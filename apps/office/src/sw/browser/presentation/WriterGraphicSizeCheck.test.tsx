/** @fileoverview Exercises native Writer document DPI settings and Graphic Size Check in the workbench. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { decodeBase64 } from "../../../comphelper/source/misc/base64";
import { Any } from "../../../cppu/inc/com/sun/star/uno/Any";
import { Size } from "../../../tools/inc/gen";
import { Graphic } from "../../../vcl/source/gdi/graph";
import { SwFrameSize, SwFormatFrameSize } from "../../inc/fmtfsize";
import { SwPaM, SwPosition } from "../../source/core/crsr/pam";
import type { SwDoc } from "../../source/core/doc/doc";
import { CheckGraphicSize } from "../../source/core/graphic/GraphicSizeCheck";
import { unicode } from "../../source/core/unocore/unocrsrhelper";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { SwXDocumentSettings } from "../../source/uibase/uno/SwXDocumentSettings";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { encodeWriterDocument, decodeWriterDocument } from "../filter/xml/writer-document-codec";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

const pixels = decodeBase64(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aorgAAAAASUVORK5CYII=",
);

/** Sets the preferred DPI through the original signed UNO property. @param doc - Active Writer model. @param dpi - Signed value from the document property. @returns Nothing. */
function setDpi(doc: SwDoc, dpi: number): void {
  const setting = unicode("ImagePreferredDPI");
  const value = new Any([dpi], "sal_Int32");
  try {
    new SwXDocumentSettings(doc).setPropertyValue(setting, value);
  } finally {
    value.dispose();
    setting.dispose();
  }
}

/** Inserts a graphic with a known encoded raster and original authored frame size. @param doc - Active Writer model. @param width - Width in twips. @param height - Height in twips. @returns Native image frame. */
function insertGraphic(doc: SwDoc, width: number, height: number) {
  const text = doc.paragraphs[0];
  assert(text);
  const point = new SwPosition(text);
  const range = new SwPaM(point);
  const size = new SwFormatFrameSize(SwFrameSize.Fixed, width, height);
  try {
    const image = new Graphic(pixels, "image/png", new Size(15, 15));
    const format = doc.GetDocumentContentOperationsManager().InsertGraphic(range, image);
    format.SetFormatAttr(size);
    return format;
  } finally {
    size.Dispose();
    range.Dispose();
    point.Dispose();
  }
}

it("checks both native DPI tolerances and opens Image properties from the original result list", /** Checks the setting, live result actions and retained dialog snapshot. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  expect(view.QueryState(WRITER_COMMAND_IDS.graphicSizeCheck).enabled).toBe(false);
  setDpi(doc, 10);
  const mixed = insertGraphic(doc, 1440, 24);
  const adequate = insertGraphic(doc, 160, 72);
  const high = insertGraphic(doc, 24, 24);
  expect(CheckGraphicSize(doc)).toEqual([
    { format: mixed, dpiX: 1, dpiY: 60, low: true },
    { format: high, dpiX: 60, dpiY: 60, low: false },
  ]);
  expect(view.QueryState(WRITER_COMMAND_IDS.graphicSizeCheck).enabled).toBe(true);
  const elementsFromPoint = Object.getOwnPropertyDescriptor(document, "elementsFromPoint");
  Object.defineProperty(document, "elementsFromPoint", {
    configurable: true,
    value: /** Supplies an empty layout hit in jsdom. @returns No enclosing frames. */ () => [],
  });
  const workspace = render(<WriterWorkbench isActive view={view} />);
  try {
    fireEvent.click(screen.getByRole("menuitem", { name: "Format" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Image" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Graphic Size Check…" }));
    const dialog = screen.getByRole("dialog", { name: "Graphic Size Check" });
    const [first, second] = within(dialog).getAllByRole("listitem");
    assert(first && second);
    expect(first).toHaveTextContent(
      `Image '${mixed.GetName()}' has too few pixels for the current size (1 x 60 DPI)`,
    );
    expect(second).toHaveTextContent(
      `Image '${high.GetName()}' has too many pixels for the current size (60 x 60 DPI)`,
    );
    expect(dialog).not.toHaveTextContent(adequate.GetName());
    fireEvent.click(within(first).getByRole("button", { name: "Mark" }));
    expect(shell.GetSelectedFlyFrame()).toBe(mixed);
    expect(view.QueryState(WRITER_COMMAND_IDS.graphicDialog).enabled).toBe(true);
    await act(
      /** Opens properties for the second native check entry. @returns Completion. */
      async () => fireEvent.click(within(second).getByRole("button", { name: "Properties" })),
    );
    const properties = screen.getByRole("dialog", { name: "Image" });
    expect(within(properties).getByRole("tab", { name: "Position and Size" })).toBeVisible();
    expect(shell.GetSelectedFlyFrame()).toBe(high);
    await act(
      /** Returns to the original check result after property editing is dismissed. @returns Completion. */
      async () => fireEvent.click(within(properties).getByRole("button", { name: "Cancel" })),
    );
    const resumed = within(screen.getByRole("dialog", { name: "Graphic Size Check" }));
    expect(resumed.getAllByRole("listitem")).toHaveLength(2);
    fireEvent.click(resumed.getByRole("button", { name: "OK" }));
    expect(screen.queryByRole("dialog", { name: "Graphic Size Check" })).not.toBeInTheDocument();
  } finally {
    if (elementsFromPoint) Object.defineProperty(document, "elementsFromPoint", elementsFromPoint);
    else Reflect.deleteProperty(document, "elementsFromPoint");
    workspace.unmount();
    session.Close();
  }
});

it("keeps the original DPI through ODT and worker snapshots while allowing old records", /** Validates persistence and original signed default behavior. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const doc = session.view.GetWrtShell().GetDoc();
  const metadata = { title: "DPI setting" };
  try {
    expect(doc.GetDocumentSettingManager().getImagePreferredDPI()).toBe(0);
    setDpi(doc, 113);
    insertGraphic(doc, 1440, 1440);
    const snapshot = encodeWriterDocument(doc);
    const transported = decodeWriterDocument(structuredClone(snapshot));
    const { document: reopened } = await readOdtDocument(
      await writeOdtDocument(doc, metadata),
      metadata,
    );
    const old = decodeWriterDocument({ ...snapshot, imagePreferredDPI: undefined });
    try {
      expect(transported.GetDocumentSettingManager().getImagePreferredDPI()).toBe(113);
      expect(reopened.GetDocumentSettingManager().getImagePreferredDPI()).toBe(113);
      expect(old.GetDocumentSettingManager().getImagePreferredDPI()).toBe(0);
      expect(CheckGraphicSize(reopened)).toMatchObject([{ dpiX: 1, dpiY: 1, low: true }]);
      expect(
        /** Mimics a corrupt transported config. @returns Document decode result. */
        () => decodeWriterDocument({ ...snapshot, imagePreferredDPI: 0x80000000 }),
      ).toThrow("Stored Writer preferred image DPI is invalid");
      setDpi(doc, -1);
      expect(doc.GetDocumentSettingManager().getImagePreferredDPI()).toBe(-1);
      expect(session.view.QueryState(WRITER_COMMAND_IDS.graphicSizeCheck).enabled).toBe(false);
    } finally {
      old.Dispose();
      reopened.Dispose();
      transported.Dispose();
    }
  } finally {
    session.Close();
  }
});

it("reads JPEG and GIF pixel headers independently of their preferred size", /** Verifies represented raster header parsing and malformed input admission. @returns Nothing. */ () => {
  const jpeg = Uint8Array.of(
    0xff,
    0xd8,
    0xff,
    0xe0,
    0,
    4,
    0,
    0,
    0xff,
    0xc2,
    0,
    11,
    8,
    0,
    48,
    0,
    160,
    1,
    1,
    0x11,
    0,
  );
  const gif = Uint8Array.of(0x47, 0x49, 0x46, 0x38, 0x39, 0x61, 0x1f, 1, 73, 0);
  const preferred = new Size(1200, 800);
  for (const [bytes, mediaType, width, height] of [
    [jpeg, "image/jpeg", 160, 48],
    [gif, "image/gif", 287, 73],
  ] as const) {
    const image = new Graphic(bytes, mediaType, preferred);
    expect(image.GetSizePixel().Width()).toBe(width);
    expect(image.GetSizePixel().Height()).toBe(height);
    expect(image.GetPrefSize()).toEqual(preferred);
  }
  expect(new Graphic(jpeg.subarray(0, 19), "image/jpeg", preferred).GetSizePixel().IsEmpty()).toBe(
    true,
  );
});
