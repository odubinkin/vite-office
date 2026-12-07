/** @fileoverview Native Writer canvas crop command and one-action edit history. */
import { act, fireEvent, render, screen } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { decodeBase64 } from "../../../comphelper/source/misc/base64";
import { HoriOrientation } from "../../../offapi/com/sun/star/text/HoriOrientation";
import { RelOrientation } from "../../../offapi/com/sun/star/text/RelOrientation";
import { Size } from "../../../tools/inc/gen";
import { Graphic } from "../../../vcl/source/gdi/graph";
import { SwFormatHoriOrient } from "../../inc/fmtornt";
import { SwPaM, SwPosition } from "../../source/core/crsr/pam";
import { WRITER_COMMAND_IDS as ids } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

const raster =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aorgAAAAASUVORK5CYII=";

/** Delivers native PointerEvent fields to React in jsdom. @param target - Original crop handle. @param type - Event name. @param x - Pointer X. @param y - Pointer Y. @returns Nothing. */
function pointer(target: Element, type: string, x: number, y: number): void {
  const event = new MouseEvent(type, {
    bubbles: true,
    cancelable: true,
    button: 0,
    clientX: x,
    clientY: y,
  });
  Object.defineProperty(event, "pointerId", { value: 1 });
  fireEvent(target, event);
}

it("enters Crop from the native graphic context menu and groups the grip move with clipping", /** Checks selection, preview, undo, cancellation and rotated grip coordinates. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const text = doc.paragraphs[0];
  assert(text);
  const point = new SwPosition(text);
  const selection = new SwPaM(point);
  const frame = doc
    .GetDocumentContentOperationsManager()
    .InsertGraphic(selection, new Graphic(decodeBase64(raster), "image/png", new Size(1440, 960)));
  selection.Dispose();
  point.Dispose();
  const horizontal = new SwFormatHoriOrient(300, HoriOrientation.NONE, RelOrientation.FRAME);
  frame.SetFormatAttr(horizontal);
  horizontal.Dispose();
  const start = frame.GetContent().GetContentIdx()?.GetNode();
  assert(start);
  const node = start
    .GetNodes()
    .at(start.GetIndex() + 1)
    .GetGrfNode();
  assert(node);
  const workspace = render(<WriterWorkbench view={view} isActive />);
  try {
    expect(view.QueryState(ids.cropImage).enabled).toBe(false);
    const fly = workspace.container.querySelector("[data-writer-graphic-fly]");
    assert(fly);
    fireEvent.contextMenu(fly);
    expect(view.QueryState(ids.cropImage).enabled).toBe(true);
    fireEvent.click(screen.getByRole("menuitem", { name: "Crop" }));
    expect(screen.getAllByRole("button", { name: /^Crop / })).toHaveLength(8);
    const grip = screen.getByRole("button", { name: "Crop left" });
    pointer(grip, "pointerdown", 20, 20);
    pointer(grip, "pointermove", 36, 20);
    expect(grip).toHaveStyle({ left: "16px" });
    expect(node.GetCropGrf().GetLeft()).toBe(0);
    pointer(grip, "pointerup", 36, 20);
    expect(node.GetCropGrf().QueryValue()).toEqual([240, 0, 0, 0]);
    expect(frame.GetFrameSize().GetWidth()).toBe(1200);
    expect(frame.GetHoriOrient().GetPos()).toBe(540);
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
    act(
      /** Restores the original geometry and crop together. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(node.GetCropGrf().GetLeft()).toBe(0);
    expect(frame.GetFrameSize().GetWidth()).toBe(1440);
    expect(frame.GetHoriOrient().GetPos()).toBe(300);

    act(
      /** Rotates the selected original graphic in the retained crop mode. @returns Nothing. */ () => {
        view.Execute(ids.rotateLeft);
      },
    );
    const rotated = screen.getByRole("button", { name: "Crop left" });
    pointer(rotated, "pointerdown", 20, 36);
    pointer(rotated, "pointermove", 20, 20);
    expect(rotated).toHaveStyle({ left: "16px" });
    pointer(rotated, "pointercancel", 20, 20);
    expect(node.GetCropGrf().GetLeft()).toBe(0);
    expect(frame.GetFrameSize().GetWidth()).toBe(1440);
    pointer(rotated, "pointerdown", 20, 36);
    pointer(rotated, "pointerup", 20, 20);
    expect(node.GetCropGrf().GetLeft()).toBe(240);
    expect(frame.GetFrameSize().GetWidth()).toBe(1200);
    const host = workspace.container.querySelector("[data-writer-editing-host]");
    assert(host);
    fireEvent.keyDown(host, { key: "Escape" });
    expect(screen.queryByRole("button", { name: "Crop left" })).toBeNull();
    expect(shell.GetSelectedFlyFrame()).toBe(frame);
    act(
      /** Returns to the original graphic through the native physical traversal. @returns Nothing. */
      () => {
        expect(shell.GotoObj("graphic", true)).toBe(true);
      },
    );
    expect(shell.GetSelectedFlyFrame()).toBe(frame);
    act(
      /** Matches native drawing admission when a crop target is protected against resize. @returns Nothing. */
      () => {
        const protection = frame.GetProtect().Clone();
        protection.SetSizeProtect(true);
        try {
          frame.SetFormatAttr(protection);
          expect(view.QueryState(ids.cropImage).enabled).toBe(true);
          view.Execute(ids.cropImage);
        } finally {
          protection.Dispose();
        }
      },
    );
    expect(screen.getByRole("button", { name: "Crop left" })).toBeDisabled();
  } finally {
    workspace.unmount();
    session.Close();
  }
});
