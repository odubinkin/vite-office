/** @fileoverview Checks rounded paragraph ruler coordinates preserve precise Writer items and history. */
import { serializeStyleValue } from "../../../test/css-style-matchers";
import { FieldUnit } from "../../../tools/inc/fldunit";
import { createTabs } from "../../../../test/tab-item-fixtures";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { SvxIndentValue } from "../../../editeng/inc/lrspitem";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  SvxFirstLineIndentItem,
  SvxRightMarginItem,
  SvxTextLeftMarginItem,
} from "../../../editeng/source/items/frmitems";
import { SvxTabStop, SvxTabAdjust } from "../../../editeng/inc/tstpitem";
import {
  RES_MARGIN_FIRSTLINE,
  RES_MARGIN_RIGHT,
  RES_MARGIN_TEXTLEFT,
  RES_PARATR_TABSTOP,
  RES_UL_SPACE,
} from "../../inc/hintids";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterRulers } from "./WriterRulers";
import { WriterWorkbench } from "./writer-view";
import { WriterViewStore } from "./writer-view-projection";

const sessions: ReturnType<typeof createWriterDocumentSession>[] = [];
const stores: WriterViewStore[] = [];
afterEach(
  /** Releases retained DOM tracking before model owners. @returns Nothing. */ () => {
    cleanup();
    for (const store of stores.splice(0)) store.Close();
    for (const session of sessions.splice(0)) session.Close();
    vi.restoreAllMocks();
  },
);

/** Builds actual logical paragraph attributes before creating the immutable store. @param left - Signed text margin. @param firstLine - Signed first-line offset. @param right - Signed right margin. @returns Writer owners. */
function fixture(left = 487, firstLine = 367, right = 6503) {
  const session = createWriterDocumentSession();
  // This geometry scenario explicitly selects the native CM snapping grid.
  session.view.GetModule().ApplyUserMetric(FieldUnit.CM, false);
  sessions.push(session);
  const shell = session.view.GetWrtShell();
  shell.Insert("RulerIndentPixelsProof");
  shell.SetParagraphItems([
    new SvxTextLeftMarginItem(SvxIndentValue.twips(left), RES_MARGIN_TEXTLEFT),
    new SvxFirstLineIndentItem(SvxIndentValue.twips(firstLine), RES_MARGIN_FIRSTLINE),
    new SvxRightMarginItem(SvxIndentValue.twips(right), RES_MARGIN_RIGHT),
    createTabs(RES_PARATR_TABSTOP, [new SvxTabStop(1700, SvxTabAdjust.Right, ",", "_")], 7),
  ]);
  const store = new WriterViewStore(session.view);
  stores.push(store);
  return { session, shell, store };
}

/** Reads complete stored indent, spacing and tab values. @param shell - Editing owner. @returns Primitive fields. */
function values(shell: ReturnType<typeof fixture>["shell"]) {
  const node = shell.GetActiveParagraph();
  return {
    left: (
      node.GetAttr(RES_MARGIN_TEXTLEFT) as { QueryValue(member?: number): unknown }
    ).QueryValue(11),
    firstLine: firstValues(node.GetAttr(RES_MARGIN_FIRSTLINE)),
    right: (node.GetAttr(RES_MARGIN_RIGHT) as SvxRightMarginItem).QueryValue(5),
    spacing: node.GetAttr(RES_UL_SPACE).QueryValue(),
    tabs: node.GetAttr(RES_PARATR_TABSTOP).QueryValue(),
  };
}

/** Reads the three displayed anchors without reimplementing rounding. @returns CSS pixel anchors. */
function anchors() {
  return ["Paragraph left indent", "First line indent", "Paragraph right indent"].map(
    /** Reads one actual marker coordinate. @param name - Accessible marker name. @returns Inline CSS coordinate. */
    (name) => screen.getByRole("button", { name }).style.left,
  );
}

describe("Writer paragraph indent pixel conversion", /** Groups source-domain projection and actual transactions. @returns Nothing. */ () => {
  for (const item of [
    { left: 487, first: 367, right: 6503, pixels: [152, 177, 262] },
    { left: 7, first: 7, right: 7, pixels: [120, 121, 696] },
    { left: -1810, first: -10, right: 10450, pixels: [-1, -1, -1] },
    { left: -1800, first: 0, right: 10440, pixels: [0, 0, 0] },
    { left: -1810, first: 20, right: -10, pixels: [-1, 1, 697] },
    {
      left: 2147483647,
      first: -2147483648,
      right: 2147483647,
      pixels: [143165696, 120, -143164880],
    },
    {
      left: -2147483648,
      first: 2147483647,
      right: -2147483648,
      pixels: [-143165457, 120, 143166273],
    },
  ])
    it(`rounds complete indent tuple ${item.left}/${item.first}/${item.right}`, /** Checks literal native signed coordinates without mutating underlying logical values. @returns Nothing. */ function roundsIndentTuple() {
      const owner = fixture(item.left, item.first, item.right);
      const before = values(owner.shell);
      const history = owner.session.docShell.GetUndoManager().GetUndoActionCount();
      const generation = owner.session.docShell.GetContentGeneration();
      const snapshot = owner.store.GetSnapshot();
      const stylePrototype = Object.getPrototypeOf(
        document.createElement("div").style,
      ) as CSSStyleDeclaration;
      const originalLeft = Object.getOwnPropertyDescriptor(stylePrototype, "left")?.set;
      if (!originalLeft) throw new Error("Missing native CSS left setter");
      const nativePixels = new Map<CSSStyleDeclaration, string>();
      vi.spyOn(stylePrototype, "left", "set").mockImplementation(
        /** Captures the exact native position before browser serialization. @param this - Real declaration. @param value - Native CSS input. @returns Nothing. */
        function (this: CSSStyleDeclaration, value: string): void {
          nativePixels.set(this, value);
          originalLeft.call(this, value);
        },
      );
      render(
        <WriterRulers
          horizontalVisible
          page={snapshot.pageDescriptor}
          paragraph={snapshot.activeParagraph}
          onPageChange={vi.fn()}
          onParagraphIndentChange={vi.fn()}
        />,
      );
      expect(
        ["Paragraph left indent", "First line indent", "Paragraph right indent"].map(
          /** Reads the exact integer supplied to the real CSS setter. @param name - Native anchor. @returns Original integer pixel coordinate. */
          (name) =>
            Number.parseFloat(
              nativePixels.get(screen.getByRole("button", { name }).style) ?? "NaN",
            ),
        ),
      ).toEqual(item.pixels);
      expect(anchors()).toEqual(
        item.pixels.map(
          /** Converts literal expectations to CSS. @param pixel - Expected integer. @returns CSS position. */ (
            pixel,
          ) => serializeStyleValue("left", `${pixel}px`),
        ),
      );
      expect(snapshot.activeParagraph.textLeftMargin).toBe(item.left);
      expect(snapshot.activeParagraph.computedStyle.firstLineIndentPt).toBe(item.first / 20);
      expect(snapshot.activeParagraph.computedStyle.rightMarginPt).toBe(item.right / 20);
      expect(Object.isFrozen(snapshot.activeParagraph)).toBe(true);
      expect(Object.isFrozen(snapshot.activeParagraph.computedStyle)).toBe(true);
      expect(values(owner.shell)).toEqual(before);
      expect(owner.session.docShell.GetUndoManager().GetUndoActionCount()).toBe(history);
      expect(owner.session.docShell.GetContentGeneration()).toBe(generation);
    });

  for (const item of [
    {
      edge: "left",
      name: "Paragraph left indent",
      delta: 307,
      field: "left",
      value: 794,
      pixels: [173, 197, 262],
    },
    {
      edge: "firstLine",
      name: "First line indent",
      delta: 313,
      field: "firstLine",
      value: 680,
      pixels: [152, 198, 262],
    },
    {
      edge: "right",
      name: "Paragraph right indent",
      delta: 323,
      field: "right",
      value: 6180,
      pixels: [152, 177, 284],
    },
  ] as const)
    it(`tracks ${item.edge} from the native pixel anchor`, /** Checks actual accepted tuple transition and one Undo while no-motion/cancel preserve precision. @returns Nothing. */ function movesIndentAnchor() {
      const owner = fixture();
      const before = values(owner.shell);
      const history = owner.session.docShell.GetUndoManager().GetUndoActionCount();
      const retained = owner.store.GetSnapshot().activeParagraph;
      render(
        <WriterWorkbench
          fileDialogs={owner.session.fileDialogs}
          isActive
          services={owner.session.services}
          view={owner.session.view}
        />,
      );
      const handle = screen.getByRole("button", { name: item.name });
      const move = vi.spyOn(owner.shell, "AdjustParagraphRulerIndent");
      fireEvent.pointerDown(handle, { button: 0, pointerId: 7, clientX: 100 });
      fireEvent.keyDown(window, { key: "Enter" });
      fireEvent.pointerUp(window, { pointerId: 7, clientX: 100 });
      expect(move).toHaveBeenLastCalledWith(item.edge, 0);
      expect(values(owner.shell)).toEqual(before);
      expect(owner.session.docShell.GetUndoManager().GetUndoActionCount()).toBe(history);
      fireEvent.pointerDown(handle, { button: 0, pointerId: 7, clientX: 100 });
      fireEvent.pointerMove(window, { pointerId: 7, clientX: 120 });
      fireEvent.keyDown(window, { key: "Escape" });
      fireEvent.pointerUp(window, { pointerId: 7, clientX: 120 });
      expect(move).toHaveBeenCalledTimes(1);
      expect(values(owner.shell)).toEqual(before);
      expect(anchors()).toEqual(["152px", "177px", "262px"]);
      fireEvent.pointerDown(handle, { button: 0, pointerId: 7, clientX: 100 });
      fireEvent.pointerMove(window, { pointerId: 7, clientX: 120 });
      expect(values(owner.shell)).toEqual(before);
      fireEvent.pointerUp(window, { pointerId: 7, clientX: 120 });
      expect(move).toHaveBeenLastCalledWith(item.edge, item.delta);
      expect(values(owner.shell)).toEqual({ ...before, [item.field]: item.value });
      expect(anchors()).toEqual(
        item.pixels.map(
          /** Converts literal accepted anchors. @param pixel - Expected integer. @returns CSS position. */ (
            pixel,
          ) => `${pixel}px`,
        ),
      );
      expect(retained.textLeftMargin).toBe(487);
      expect(retained.computedStyle.firstLineIndentPt).toBe(18.35);
      expect(retained.computedStyle.rightMarginPt).toBe(325.15);
      expect(owner.session.docShell.GetUndoManager().GetUndoActionCount()).toBe(history + 1);
      act(
        /** Restores precise full tuple and unrelated attributes. @returns Nothing. */ () => {
          expect(owner.shell.Undo()).toBe(true);
        },
      );
      expect(values(owner.shell)).toEqual(before);
      expect(anchors()).toEqual(["152px", "177px", "262px"]);
      act(
        /** Reprojects the accepted precise tuple. @returns Nothing. */ () => {
          expect(owner.shell.Redo()).toBe(true);
        },
      );
      expect(values(owner.shell)).toEqual({ ...before, [item.field]: item.value });
      expect(anchors()).toEqual(
        item.pixels.map(
          /** Converts literal redo anchors. @param pixel - Expected integer. @returns CSS position. */ (
            pixel,
          ) => `${pixel}px`,
        ),
      );
    });
});

/** Observes original measure and automatic state through their explicit native members. @param item - Native first-line item or direct absence. @returns Historical authored value with auto marker. */
function firstValues(item: { QueryValue(member?: number): unknown } | undefined): unknown {
  if (item === undefined) return undefined;
  const value = item.QueryValue(8);
  return item.QueryValue(10) === true ? [value, 1] : value;
}

it("keeps the first line fixed during a Ctrl left indent drag", /** Checks the alias for OBJECT_LEFT_INDENT_ONLY and exact undo. @returns Nothing. */ () => {
  const owner = fixture();
  const before = values(owner.shell);
  render(
    <WriterWorkbench
      fileDialogs={owner.session.fileDialogs}
      isActive
      services={owner.session.services}
      view={owner.session.view}
    />,
  );
  const handle = screen.getByRole("button", { name: "Paragraph left indent" });
  fireEvent.pointerDown(handle, { button: 0, pointerId: 7, clientX: 100, ctrlKey: true });
  fireEvent.pointerMove(window, { pointerId: 7, clientX: 120 });
  expect(anchors()).toEqual(["173px", "177px", "262px"]);
  fireEvent.pointerUp(window, { pointerId: 7, clientX: 120 });
  expect(values(owner.shell)).toEqual({ ...before, left: 794, firstLine: 60 });
  act(
    /** Restores both values together. @returns Nothing. */ () => {
      expect(owner.shell.Undo()).toBe(true);
    },
  );
  expect(values(owner.shell)).toEqual(before);
});
