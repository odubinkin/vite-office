/** @fileoverview Mounted replacement through the native Writer graphic shell. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it, vi } from "vitest";
import { decodeBase64 } from "../../../comphelper/source/misc/base64";
import { SvxProtectItem } from "../../../editeng/source/items/frmitems";
import { SfxItemSet } from "../../../svl/source/items/itemset";
import { RndStdIds } from "../../../svx/inc/swframetypes";
import { Size } from "../../../tools/inc/gen";
import { Graphic } from "../../../vcl/source/gdi/graph";
import { SwFormatAnchor } from "../../inc/fmtanchr";
import { RES_ANCHOR, RES_PROTECT } from "../../inc/hintids";
import { SwPaM, SwPosition } from "../../source/core/crsr/pam";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

const png = decodeBase64(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aorgAAAAASUVORK5CYII=",
);
const replacementBytes = Uint8Array.from([255, 216, 255, 224, 0, 16, 74, 70, 73, 70]);
const imageSelector = "[data-writer-graphic-fly], [data-writer-inline-graphic]";

/** Builds a selected-image fixture through the native content owner. @param type - Native anchor type. @returns Writer session with the original graphic. */
function createReplacementFixture(type: RndStdIds) {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const doc = shell.GetDoc();
  const text = doc.paragraphs[0];
  assert(text);
  const point = new SwPosition(text);
  const range = new SwPaM(point);
  const items = new SfxItemSet(doc.GetAttrPool(), [[RES_ANCHOR, RES_ANCHOR]]);
  const original = new Graphic(png, "image/png", new Size(1200, 800));
  try {
    items.Put(new SwFormatAnchor(type), true);
    const format = doc.GetDocumentContentOperationsManager().InsertGraphic(range, original, items);
    const start = format.GetContent().GetContentIdx()?.GetNode();
    assert(start);
    const node = doc
      .GetNodes()
      .at(start.GetIndex() + 1)
      .GetGrfNode();
    assert(node);
    session.docShell.ResetModified();
    return { session, shell, doc, text, format, node, original };
  } finally {
    items.Dispose();
    range.Dispose();
    point.Dispose();
  }
}

/** Stubs browser file reading and selects a raster in the shared file picker. @returns Mounted dialog. */
function chooseReplacement() {
  vi.stubGlobal(
    "createImageBitmap",
    vi.fn().mockResolvedValue({ width: 10, height: 30, close: vi.fn() }),
  );
  const buffer = Uint8Array.from(replacementBytes).buffer;
  const file = new File([buffer], "replacement.jpg", { type: "image/jpeg" });
  Object.defineProperty(file, "arrayBuffer", { value: vi.fn().mockResolvedValue(buffer) });
  const dialog = within(screen.getByRole("dialog", { name: "Insert Image" }));
  fireEvent.change(dialog.getByLabelText("Image file"), { target: { files: [file] } });
  return dialog;
}

it.each([
  [RndStdIds.FLY_AT_PARA, true],
  [RndStdIds.FLY_AS_CHAR, false],
] as const)(
  "rereads the original graphic through the native command for anchor %s, context menu=%s",
  /** Verifies original frame identity, payload and history. @param type - Original anchor. @param fromContextMenu - Whether to use Replace Image or the Image toolbar slot. @returns Completion. */
  async (type, fromContextMenu) => {
    const f = createReplacementFixture(type);
    let rasterId = 0;
    vi.stubGlobal(
      "URL",
      /** Provides deterministic raster URLs in the browser test device. */
      class extends URL {
        /** Supplies a distinct URL when a raster is painted. @returns Synthetic raster URL. */
        public static override createObjectURL(): string {
          return `blob:writer-raster-${++rasterId}`;
        }
        /** Releases a synthetic URL without browser resource allocation. @returns Nothing. */
        public static override revokeObjectURL(): void {}
      },
    );
    const workspace = render(<WriterWorkbench isActive view={f.session.view} />);
    try {
      const image = workspace.container.querySelector(imageSelector);
      assert(image);
      const raster = image.querySelector("img");
      assert(raster);
      const originalSrc = raster.getAttribute("src");
      expect(originalSrc).toMatch(/^blob:writer-raster-/);
      const anchor = f.format.GetAnchor();
      const size = f.format.GetFrameSize();
      const style = f.format.DerivedFrom();
      const selectedMarker = f.text.GetpSwpHints()?.GetTextAttrForCharAt(0);
      fireEvent.click(image);
      expect(f.shell.GetSelectedFlyFrame()).toBe(f.format);
      if (fromContextMenu) {
        fireEvent.contextMenu(image);
        const popup = within(screen.getByRole("menu", { name: "Writer context menu" }));
        fireEvent.click(popup.getByRole("menuitem", { name: /^Replace/ }));
      } else {
        const toolbar = within(screen.getByRole("toolbar", { name: "Writer standard toolbar" }));
        fireEvent.click(toolbar.getByRole("button", { name: "Image" }));
      }
      const dialog = chooseReplacement();
      const styleChoices = dialog.getByRole("combobox", { name: "Style" });
      fireEvent.change(styleChoices, { target: { value: "Frame" } });
      expect(styleChoices).toHaveValue("Frame");
      await act(
        /** Resolves the asynchronous image file picker. @returns Completion. */
        async () => fireEvent.click(dialog.getByRole("button", { name: "Open" })),
      );
      expect(raster.getAttribute("src")).toMatch(/^blob:writer-raster-/);
      expect(raster.getAttribute("src")).not.toBe(originalSrc);
      const replacement = f.node.GetGraphic();
      expect(replacement.GetNativeData()).toEqual(replacementBytes);
      expect(replacement.GetPrefSize().Width()).toBe(150);
      expect(replacement.GetPrefSize().Height()).toBe(450);
      expect(f.doc.GetSpzFrameFormats().GetFormatCount()).toBe(1);
      expect(f.doc.GetSpzFrameFormats().GetFormat(0)).toBe(f.format);
      expect(f.format.GetAnchor()).toBe(anchor);
      expect(f.format.GetFrameSize()).toBe(size);
      expect(f.format.DerivedFrom()).toBe(style);
      expect(f.text.GetpSwpHints()?.GetTextAttrForCharAt(0)).toBe(selectedMarker);
      expect(f.session.docShell.IsModified()).toBe(true);
      expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(1);
      act(
        /** Undoes replacement without removing the selected image. @returns Nothing. */
        () => {
          expect(f.shell.Undo()).toBe(true);
          expect(f.node.GetGraphic()).toBe(f.original);
          expect(f.shell.GetSelectedFlyFrame()).toBe(f.format);
        },
      );
      act(
        /** Redoes replacement on the same content node. @returns Nothing. */
        () => {
          expect(f.shell.Redo()).toBe(true);
          expect(f.node.GetGraphic()).toBe(replacement);
          expect(f.shell.GetSelectedFlyFrame()).toBe(f.format);
        },
      );
      const metadata = { title: "Replaced image" };
      const { document: reopened } = await readOdtDocument(
        await writeOdtDocument(f.doc, metadata),
        metadata,
      );
      try {
        const fly = reopened.GetSpzFrameFormats().GetFormat(0);
        const start = fly.GetContent().GetContentIdx()?.GetNode();
        assert(start);
        expect(
          reopened
            .GetNodes()
            .at(start.GetIndex() + 1)
            .GetGrfNode()
            ?.GetGraphic()
            .GetNativeData(),
        ).toEqual(replacementBytes);
        expect(fly.GetAnchor().GetAnchorId()).toBe(type);
        expect(fly.GetFrameSize().GetWidth()).toBe(size.GetWidth());
      } finally {
        reopened.Dispose();
      }
    } finally {
      workspace.unmount();
      f.session.Close();
      vi.unstubAllGlobals();
    }
  },
);

it("abandons a replacement when the original image is deselected while its picker is open", /** Verifies asynchronous graphic selection admission. @returns Completion. */ async () => {
  const f = createReplacementFixture(RndStdIds.FLY_AT_PARA);
  const workspace = render(<WriterWorkbench isActive view={f.session.view} />);
  try {
    const image = workspace.container.querySelector(imageSelector);
    assert(image);
    fireEvent.click(image);
    fireEvent.contextMenu(image);
    const popup = within(screen.getByRole("menu", { name: "Writer context menu" }));
    fireEvent.click(popup.getByRole("menuitem", { name: /^Replace/ }));
    const dialog = chooseReplacement();
    act(
      /** Leaves the selected object while the picker owns its old target. @returns Nothing. */
      () => {
        f.shell.UnselectFrame();
      },
    );
    await act(
      /** Accepts the original request after the selection changed. @returns Completion. */
      async () => fireEvent.click(dialog.getByRole("button", { name: "Open" })),
    );
    expect(f.doc.GetSpzFrameFormats().GetFormatCount()).toBe(1);
    expect(f.node.GetGraphic()).toBe(f.original);
    expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(0);
    expect(f.session.docShell.IsModified()).toBe(false);
  } finally {
    workspace.unmount();
    f.session.Close();
    vi.unstubAllGlobals();
  }
});

it("keeps the native protection-state distinction between Replace Image and Insert Image", /** Verifies the original GraphicShell state of both graphic commands. @returns Nothing. */ () => {
  const f = createReplacementFixture(RndStdIds.FLY_AT_PARA);
  const protect = new SvxProtectItem(RES_PROTECT);
  protect.SetContentProtect(true);
  try {
    f.format.SetFormatAttr(protect);
    f.shell.SelectFlyFrame(f.format);
    expect(f.session.view.QueryState(WRITER_COMMAND_IDS.insertGraphic).enabled).toBe(false);
    expect(f.session.view.QueryState(WRITER_COMMAND_IDS.changePicture).enabled).toBe(true);
  } finally {
    protect.Dispose();
    f.session.Close();
  }
});

it("includes the configured automatic caption in the replacement undo group", /** Verifies the original shared view dialog's successful caption action. @returns Completion. */ async () => {
  const f = createReplacementFixture(RndStdIds.FLY_AT_PARA);
  const config = f.session.view.GetModule().GetInsertConfig();
  config.SetInsWithCaption(true);
  config.SetCapOption("Graphic", {
    ...config.GetCapOption("Graphic"),
    enabled: true,
    category: "Figure",
    caption: ": Updated",
  });
  const workspace = render(<WriterWorkbench isActive view={f.session.view} />);
  try {
    const image = workspace.container.querySelector(imageSelector);
    assert(image);
    fireEvent.click(image);
    fireEvent.contextMenu(image);
    const popup = within(screen.getByRole("menu", { name: "Writer context menu" }));
    fireEvent.click(popup.getByRole("menuitem", { name: /^Replace/ }));
    const dialog = chooseReplacement();
    await act(
      /** Resolves the picker with the new graphic. @returns Completion. */
      async () => fireEvent.click(dialog.getByRole("button", { name: "Open" })),
    );
    const caption = f.format.GetAnchor().GetAnchorNode()?.GetTextNode();
    expect(caption?.GetText()).toContain(": Updated");
    expect(f.node.GetGraphic().GetNativeData()).toEqual(replacementBytes);
    expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(1);
    act(
      /** Restores the original raster and anchor together. @returns Nothing. */
      () => {
        expect(f.shell.Undo()).toBe(true);
        expect(f.doc.GetSpzFrameFormats().GetFormatCount()).toBe(1);
        expect(f.format.GetAnchor().GetAnchorNode()).toBe(f.text);
        expect(f.node.GetGraphic()).toBe(f.original);
        expect(f.shell.GetSelectedFlyFrame()).toBe(f.format);
      },
    );
    act(
      /** Replays both operations as one action. @returns Nothing. */
      () => {
        expect(f.shell.Redo()).toBe(true);
        expect(f.doc.GetSpzFrameFormats().GetFormatCount()).toBe(2);
        expect(f.format.GetAnchor().GetAnchorNode()?.GetTextNode()?.GetText()).toContain(
          ": Updated",
        );
        expect(f.node.GetGraphic().GetNativeData()).toEqual(replacementBytes);
      },
    );
  } finally {
    workspace.unmount();
    f.session.Close();
    vi.unstubAllGlobals();
  }
});
