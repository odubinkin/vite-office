/** @fileoverview Native contour child, selection ownership and explicit Apply through the mounted Writer UI. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it, vi } from "vitest";
import { decodeBase64 } from "../../../comphelper/source/misc/base64";
import { WrapTextMode } from "../../../offapi/com/sun/star/text/WrapTextMode";
import { SfxItemSet } from "../../../svl/source/items/itemset";
import { RndStdIds } from "../../../svx/inc/swframetypes";
import { Size } from "../../../tools/inc/gen";
import { Graphic } from "../../../vcl/source/gdi/graph";
import { SwFormatAnchor } from "../../inc/fmtanchr";
import { RES_ANCHOR } from "../../inc/hintids";
import { SwPaM, SwPosition } from "../../source/core/crsr/pam";
import type { SwWrtShell } from "../../source/uibase/wrtsh/wrtsh1";
import { WRITER_COMMAND_IDS as ids } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

const png = decodeBase64(
  "iVBORw0KGgoAAAANSUhEUgAAAFAAAAAoCAYAAABpYH0BAAAAf0lEQVR4nO3OsQ0AIAAEod9/aR3CglxiQc+2ne8JD9TxQB0P1PFAHQ/U8UAdD9TxQB0P1PFAHQ/U8UAdD9TxQB0P1PFAHQ/U8UAdD9TxQB0P1PFAHQ/U8UAdD9TxQB0P1PFAHQ/U8UAdD9TxQB0PpF1WqHQ15OWIZgAAAABJRU5ErkJggg==",
);

/** Inserts a paragraph-anchored bitmap with Wrap Off. @param shell - Active Writer editing shell. @returns The actual image owners. */
function insertPicture(shell: SwWrtShell) {
  const doc = shell.GetDoc();
  const paragraph = doc.paragraphs[0];
  assert(paragraph);
  const position = new SwPosition(paragraph);
  const range = new SwPaM(position);
  const items = new SfxItemSet(doc.GetAttrPool(), [[RES_ANCHOR, RES_ANCHOR]]);
  const anchor = new SwFormatAnchor(RndStdIds.FLY_AT_PARA);
  items.Put(anchor);
  try {
    const frame = doc
      .GetDocumentContentOperationsManager()
      .InsertGraphic(range, new Graphic(png, "image/png", new Size(1200, 600)), items);
    const wrap = frame.GetSurround().Clone();
    try {
      wrap.SetSurround(WrapTextMode.NONE);
      frame.SetFormatAttr(wrap);
    } finally {
      wrap.Dispose();
    }
    const start = frame.GetContent().GetContentIdx()?.GetNode();
    const node = start
      ?.GetNodes()
      .at(start.GetIndex() + 1)
      .GetGrfNode();
    assert(node);
    return { frame, node };
  } finally {
    anchor.Dispose();
    items.Dispose();
    range.Dispose();
    position.Dispose();
  }
}

/** Finds the current native modeless child. @returns Queries scoped to the editor. */
function contourEditor() {
  return within(screen.getByRole("dialog", { name: "Contour Editor" }));
}

/** Performs a pointer gesture on a bitmap displayed in its original pixel size. @param start - Original pointer position. @param end - Gesture end. @returns Nothing. */
function drag([x, y]: readonly [number, number], [endX, endY]: readonly [number, number]) {
  const surface = contourEditor().getByLabelText("Contour workspace");
  fireEvent.pointerDown(surface, { button: 0, pointerId: 1, clientX: x, clientY: y });
  fireEvent.pointerMove(surface, { pointerId: 1, clientX: endX, clientY: endY });
  fireEvent.pointerUp(surface, { button: 0, pointerId: 1, clientX: endX, clientY: endY });
}

it("draws and applies a native contour without closing the editor", /** Exercises upstream toolbar order, original Apply ownership and Wrap Off promotion. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const { frame, node } = insertPicture(shell);
  const device = render(<WriterWorkbench isActive view={view} />);
  try {
    expect(view.QueryState(ids.contourDialog).enabled).toBe(false);
    act(
      /** Selects the actual native frame and opens its original command. @returns Nothing. */ () => {
        expect(shell.GotoFly(frame)).toBe(true);
        expect(view.Execute(ids.contourDialog).status).toBe("executed");
      },
    );
    expect(view.QueryState(ids.contourDialog).checked).toBe(true);
    const bar = within(contourEditor().getByRole("toolbar", { name: "Contour tools" }));
    expect(
      bar.getAllByRole("button").map(
        /** Reads tool order independently of the displayed icons. @param tool - Toolbar button. @returns Label. */
        (tool) => tool.getAttribute("aria-label"),
      ),
    ).toEqual([
      "Apply",
      "Workspace",
      "Select",
      "Rectangle",
      "Ellipse",
      "Polygon",
      "Edit Points",
      "Move Points",
      "Insert Points",
      "Delete Points",
      "AutoContour",
      "Undo",
      "Redo",
      "Pipette",
    ]);
    expect(bar.getByRole("button", { name: "Apply" })).toBeDisabled();
    fireEvent.click(bar.getByRole("button", { name: "Rectangle" }));
    drag([8, 4], [42, 24]);
    expect(node.GetContourAPI()).toBeUndefined();
    expect(bar.getByRole("button", { name: "Apply" })).toBeEnabled();
    fireEvent.click(bar.getByRole("button", { name: "Apply" }));
    expect(frame.GetSurround().GetSurround()).toBe(WrapTextMode.PARALLEL);
    expect(frame.GetSurround().IsContour()).toBe(true);
    expect(node.GetContourAPI()).toEqual({
      pixel: true,
      automatic: false,
      polygons: [
        [
          [8, 4],
          [42, 4],
          [42, 24],
          [8, 24],
        ],
      ],
    });
    expect(contourEditor().getByRole("button", { name: "Apply" })).toBeDisabled();
    fireEvent.click(contourEditor().getByRole("button", { name: "Cancel" }));
    expect(screen.queryByRole("dialog", { name: "Contour Editor" })).not.toBeInTheDocument();
  } finally {
    device.unmount();
    session.Close();
  }
});

it("refreshes the editing object when selection changes and keeps unactioned drafts out of Writer", /** Checks original modeless identity gating and lazy raster AutoContour. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const first = insertPicture(shell);
  const second = insertPicture(shell);
  const pixels = new Uint8ClampedArray(80 * 40 * 4);
  pixels[(80 * 4 + 8) * 4 + 3] = 255;
  pixels[(80 * 10 + 19) * 4 + 3] = 1;
  vi.stubGlobal(
    "createImageBitmap",
    vi.fn().mockResolvedValue({ width: 80, height: 40, close: vi.fn() }),
  );
  const context = vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage: vi.fn(),
    getImageData: vi.fn().mockReturnValue({ data: pixels }),
  } as unknown as CanvasRenderingContext2D);
  const device = render(<WriterWorkbench isActive view={view} />);
  try {
    act(
      /** Shows the modeless child for the first bitmap. @returns Nothing. */ () => {
        expect(shell.GotoFly(first.frame)).toBe(true);
        view.Execute(ids.contourDialog);
      },
    );
    await act(
      /** Scans a local contour without writing the native document. @returns Completion. */ async () => {
        fireEvent.click(contourEditor().getByRole("button", { name: "AutoContour" }));
      },
    );
    expect(contourEditor().getByRole("button", { name: "Apply" })).toBeEnabled();
    expect(first.node.GetContourAPI()).toBeUndefined();
    act(
      /** Continues editing in the same child on the second selected bitmap. @returns Nothing. */ () => {
        expect(shell.GotoFly(second.frame)).toBe(true);
      },
    );
    expect(contourEditor().getByRole("button", { name: "Apply" })).toBeDisabled();
    expect(view.GetContourDialog().GetDraft()?.editingObject).toBe(second.node);
    expect(first.node.GetContourAPI()).toBeUndefined();
    expect(second.node.GetContourAPI()).toBeUndefined();
  } finally {
    device.unmount();
    session.Close();
    context.mockRestore();
    vi.unstubAllGlobals();
  }
});
