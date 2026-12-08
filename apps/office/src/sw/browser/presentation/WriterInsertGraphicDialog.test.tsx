/** @fileoverview Writer's original image insertion command and automatic caption integration. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it, vi } from "vitest";
import { decodeBase64 } from "../../../comphelper/source/misc/base64";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { SwInsertTableFlags } from "../../inc/itabenum";
import { RedlineFlags } from "../../inc/IDocumentRedlineAccess";
import { RndStdIds } from "../../../svx/inc/swframetypes";
import { SwFlyFrameFormat } from "../../source/core/layout/atrfrm";
import { SwModule } from "../../source/uibase/app/swmodule";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

const pixels = decodeBase64(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aorgAAAAASUVORK5CYII=",
);

it.each([
  [false, false, 1, 1, 23, 23, false, 0],
  [false, false, 80, 40, 1200, 600, false, 0],
  [true, false, 80, 40, 1200, 600, false, 0],
  [true, true, 80, 40, 1200, 600, false, 0],
  [true, false, 2400, 1200, 10000, 5000, false, 0],
  [false, false, 800, 3200, 4000, 16000, false, 0],
  [false, true, 1600, 3200, 6300, 12600, false, 0],
  [false, false, 2400, 1200, 4880, 2440, true, 0],
  [false, false, 137, 101, 1745, 1287, false, 113],
  [false, false, 80, 40, 1200, 600, false, -1],
] as const)(
  "inserts a local raster through the Writer source command with auto caption enabled=%s and changes tracked=%s at %d × %d pixels, expecting %d × %d twips, table=%s, preferred DPI=%s",
  /** Exercises insertion, fitting and history at the actual Writer anchor. @param enabled - Whether to add an automatic caption. @param tracked - Whether to track the insertion. @param width - Decoded image width. @param height - Decoded image height. @param expectedWidth - Fitted width in twips. @param expectedHeight - Fitted height in twips. @param inTable - Whether to anchor in a table cell. @param dpi - Preferred DPI from the current document. @returns Completion. */
  async (enabled, tracked, width, height, expectedWidth, expectedHeight, inTable, dpi = 0) => {
    const image = new File([Uint8Array.from(pixels).buffer], "diagram.png", { type: "image/png" });
    const closeBitmap = vi.fn();
    vi.stubGlobal(
      "createImageBitmap",
      vi.fn().mockResolvedValue({ width, height, close: closeBitmap }),
    );
    Object.defineProperty(image, "arrayBuffer", {
      value: vi.fn().mockResolvedValue(Uint8Array.from(pixels).buffer),
    });
    const module = new SwModule();
    const config = module.GetInsertConfig();
    config.SetInsWithCaption(enabled);
    config.SetCapOption("Graphic", {
      ...config.GetCapOption("Graphic"),
      enabled,
      category: "Figure",
      caption: ": Diagram",
      level: 10,
    });
    const session = createWriterDocumentSession(undefined, undefined, module);
    const { view } = session;
    const shell = view.GetWrtShell();
    const doc = shell.GetDoc();
    doc.GetDocumentSettingManager().setImagePreferredDPI(dpi);
    const page = doc.GetPageDesc();
    page.SetValue({
      ...page.GetValue(),
      width: 12000,
      height: 16000,
      leftMargin: 1000,
      rightMargin: 1000,
      topMargin: 1000,
      bottomMargin: 1000,
    });
    if (inTable) {
      shell.InsertTable({ mnInsMode: SwInsertTableFlags.All, mnRowsToRepeat: 0 }, 1, 2);
      assert(shell.IsCursorInTable());
    }
    const initialUndoCount = doc.GetUndoManager().GetUndoActionCount();
    const redlines = doc.GetIDocumentRedlineAccess();
    if (tracked)
      redlines.SetRedlineFlags(RedlineFlags.On | RedlineFlags.ShowInsert | RedlineFlags.ShowDelete);
    const workspace = render(<WriterWorkbench isActive view={view} />);
    try {
      if (enabled) {
        fireEvent.click(screen.getByRole("menuitem", { name: "Insert" }));
        fireEvent.click(screen.getByRole("menuitem", { name: "Image…" }));
      } else {
        const toolbar = within(screen.getByRole("toolbar", { name: "Writer standard toolbar" }));
        fireEvent.click(toolbar.getByRole("button", { name: "Image" }));
      }
      const dialog = within(screen.getByRole("dialog", { name: "Insert Image" }));
      expect(dialog.getByRole("button", { name: "Open" })).toBeDisabled();
      expect(dialog.getByRole("combobox", { name: "Style" })).toHaveValue("Graphics");
      fireEvent.change(dialog.getByLabelText("Image file"), { target: { files: [image] } });
      await act(
        /** Accepts the image and releases the dialog's asynchronous command. @returns Completion. */
        async () => {
          fireEvent.click(dialog.getByRole("button", { name: "Open" }));
        },
      );
      expect(closeBitmap).toHaveBeenCalledOnce();
      const formats = doc.GetSpzFrameFormats();
      expect(formats.GetFormatCount()).toBe(enabled ? 2 : 1);
      const graphic = formats.GetFormat(0);
      const section = graphic.GetContent().GetContentIdx()?.GetNode();
      assert(section);
      const raster = doc
        .GetNodes()
        .at(section.GetIndex() + 1)
        .GetGrfNode();
      assert(raster);
      expect(raster.GetGraphic().GetNativeData()).toEqual(pixels);
      expect(raster.GetGraphic().GetSizePixel().Width()).toBe(width);
      expect(raster.GetGraphic().GetSizePixel().Height()).toBe(height);
      expect(raster.GetGraphic().GetPrefSize().Width()).toBe(width * 15);
      expect(raster.GetGraphic().GetPrefSize().Height()).toBe(height * 15);
      expect(graphic.GetFrameSize().GetWidth()).toBe(expectedWidth);
      expect(graphic.GetFrameSize().GetHeight()).toBe(expectedHeight);
      if (enabled) {
        const caption = graphic.GetAnchor().GetAnchorNode()?.GetTextNode();
        expect(caption?.GetText()).toContain(": Diagram");
        expect(caption?.GetpSwpHints()?.GetSequenceFields()[0]?.GetAttr().GetField().Expand()).toBe(
          "1",
        );
        expect(shell.GetSelectedFlyFrame()).toBe(caption?.GetFlyFormat());
      } else {
        expect(shell.GetSelectedFlyFrame()).toBe(graphic);
      }
      expect(shell.GetSelectedFlyFrame()?.GetAnchor().GetAnchorId()).toBe(
        tracked ? RndStdIds.FLY_AS_CHAR : RndStdIds.FLY_AT_PARA,
      );
      expect(redlines.GetRedlineTable().entries()).toHaveLength(tracked ? 1 : 0);
      expect(doc.GetUndoManager().GetUndoActionCount()).toBe(initialUndoCount + 1);
      act(
        /** Reverts and replays the image with its optional graphic wrapper. @returns Nothing. */
        () => {
          expect(shell.Undo()).toBe(true);
          expect(formats.GetFormatCount()).toBe(0);
          expect(redlines.GetRedlineTable().entries()).toHaveLength(0);
          expect(shell.Redo()).toBe(true);
        },
      );
      expect(formats.GetFormatCount()).toBe(enabled ? 2 : 1);
      expect(formats.GetFormat(0)).toBe(graphic);
      expect(graphic.GetFrameSize().GetWidth()).toBe(expectedWidth);
      expect(graphic.GetFrameSize().GetHeight()).toBe(expectedHeight);
      expect(redlines.GetRedlineTable().entries()).toHaveLength(tracked ? 1 : 0);
      if (tracked) {
        const wrap = shell.GetSelectedFlyFrame();
        const anchor = wrap?.GetAnchor();
        const marker = anchor
          ?.GetAnchorNode()
          ?.GetTextNode()
          ?.GetpSwpHints()
          ?.GetTextAttrForCharAt(anchor.GetAnchorContentOffset());
        expect(marker?.GetAttr().GetFrameFormat()).toBe(wrap);
      }
      expect(
        workspace.container.querySelector(
          "[data-writer-graphic-fly], [data-writer-inline-graphic]",
        ),
      ).toBeTruthy();
      const metadata = { title: "Inserted image" };
      const { document: loaded } = await readOdtDocument(
        await writeOdtDocument(doc, metadata),
        metadata,
      );
      try {
        expect(loaded.GetDocumentSettingManager().getImagePreferredDPI()).toBe(dpi);
        const reopened = loaded.GetSpzFrameFormats().FindFormatByName(graphic.GetName());
        assert(reopened instanceof SwFlyFrameFormat);
        expect(reopened.GetFrameSize().GetWidth()).toBe(expectedWidth);
        expect(reopened.GetFrameSize().GetHeight()).toBe(expectedHeight);
        const start = reopened.GetContent().GetContentIdx()?.GetNode();
        assert(start);
        expect(
          loaded
            .GetNodes()
            .at(start.GetIndex() + 1)
            .GetGrfNode()
            ?.GetGraphic()
            .GetNativeData(),
        ).toEqual(pixels);
      } finally {
        loaded.Dispose();
      }
    } finally {
      workspace.unmount();
      session.Close();
      vi.unstubAllGlobals();
    }
  },
);

it("keeps the document unchanged when a selected file cannot be opened as an image", /** Verifies failure and cancellation through the real slot. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const doc = view.GetWrtShell().GetDoc();
  const workspace = render(<WriterWorkbench isActive view={view} />);
  try {
    const toolbar = within(screen.getByRole("toolbar", { name: "Writer standard toolbar" }));
    fireEvent.click(toolbar.getByRole("button", { name: "Image" }));
    const dialog = within(screen.getByRole("dialog", { name: "Insert Image" }));
    const file = new File(["not an image"], "broken.png", { type: "image/png" });
    Object.defineProperty(file, "arrayBuffer", {
      value: vi.fn().mockResolvedValue(Uint8Array.of(0, 1, 2).buffer),
    });
    fireEvent.change(dialog.getByLabelText("Image file"), { target: { files: [file] } });
    await act(
      /** Lets the browser reject the selected file. @returns Completion. */
      async () => {
        fireEvent.click(dialog.getByRole("button", { name: "Open" }));
      },
    );
    expect(dialog.getByRole("alert")).toHaveTextContent("Choose a PNG or JPEG image");
    expect(doc.GetSpzFrameFormats().GetFormatCount()).toBe(0);
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(0);
    expect(session.docShell.IsModified()).toBe(false);
    fireEvent.click(dialog.getByRole("button", { name: "Cancel" }));
    expect(screen.queryByRole("dialog", { name: "Insert Image" })).not.toBeInTheDocument();
  } finally {
    workspace.unmount();
    session.Close();
  }
});
