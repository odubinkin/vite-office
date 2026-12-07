/** @fileoverview Writer transformed-frame bounds and text wrapping regressions. */
import { expect, it } from "vitest";
import { VertOrientation } from "../../../../offapi/com/sun/star/text/VertOrientation";
import { RelOrientation } from "../../../../offapi/com/sun/star/text/RelOrientation";
import { WrapTextMode as Wrap } from "../../../../offapi/com/sun/star/text/WrapTextMode";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { SwFormatVertOrient } from "../../../inc/fmtornt";
import { SwFormatSurround } from "../../../inc/fmtsrnd";
import { SwRect } from "../../../inc/swrect";
import { SwDoc } from "../doc/doc";
import { SwFlyFrameFormat } from "../layout/atrfrm";
import { GetObjRectWithSpaces } from "../layout/anchoredobject";
import { TransformFrameArea } from "../layout/wsfrm";
import {
  AnchoredObjToRect,
  CalcTextFlyBottomLine,
  CreateTextFlyContourRanger,
  GetSurroundForTextWrap,
  GetTextFlyAnchorBounds,
  GetTextFlyContourRanges,
  GetTextFlyLineSpans,
} from "./txtfly";

/** Represents the native LR horizontal master around one fly. */
const master = { printLeft: 0, printRight: 3499, rightToLeft: false, atAnchor: true };

it("lays out the tdf145542 stretched graphic using transformed, not authored, frame extents", /** Adapts the pinned stretched and rotated image assertion to the frame geometry owner. @returns Nothing. */ () => {
  const source = new SwRect(900, 1200, 1600, 600);
  const bounds = TransformFrameArea(source, 300);
  expect([bounds.Left(), bounds.Top(), bounds.Width(), bounds.Height()]).toEqual([
    857, 840, 1686, 1320,
  ]);
  expect([source.Left(), source.Top(), source.Width(), source.Height()]).toEqual([
    900, 1200, 1600, 600,
  ]);
  const print = new SwRect(940, 1230, 1500, 540);
  expect(TransformFrameArea(print, 300, source.Center()).Width()).toBe(1569);
  expect(TransformFrameArea(source, 900).Equals(new SwRect(1400, 700, 600, 1600))).toBe(true);
});

it("resolves wrap sides around transformed bounds and admits the original ideal-wrap thresholds", /** Verifies physical exclusions, anchor-only fallback, and run-through. @returns Nothing. */ () => {
  const doc = new SwDoc();
  const frame = new SwFlyFrameFormat(doc.GetAttrPool(), "Graphic wrap", doc.GetDfltFrameFormat());
  const anchor = new SwFormatAnchor(RndStdIds.FLY_AT_PARA);
  const surround = new SwFormatSurround(Wrap.RIGHT);
  try {
    frame.SetFormatAttr(anchor);
    frame.SetFormatAttr(surround);
    const object = GetObjRectWithSpaces(frame, new SwRect(1000, 200, 600, 1200), { x: 0, y: 0 });
    expect(AnchoredObjToRect(frame, object, master)?.Equals(new SwRect(0, 200, 1600, 1200))).toBe(
      true,
    );
    expect(AnchoredObjToRect(frame, object, { ...master, rightToLeft: true })?.Left()).toBe(1000);
    surround.SetSurround(Wrap.DYNAMIC);
    frame.SetFormatAttr(surround);
    expect(GetSurroundForTextWrap(frame, object, master)).toBe(Wrap.RIGHT);
    expect(GetSurroundForTextWrap(frame, object, { ...master, smallWrap: true })).toBe(
      Wrap.PARALLEL,
    );
    surround.SetAnchorOnly(true);
    frame.SetFormatAttr(surround);
    expect(AnchoredObjToRect(frame, object, { ...master, atAnchor: false })?.Width()).toBe(3500);
    surround.SetSurround(Wrap.THROUGH);
    frame.SetFormatAttr(surround);
    expect(AnchoredObjToRect(frame, object, master)).toBeUndefined();
  } finally {
    surround.Dispose();
    anchor.Dispose();
    frame.Dispose();
    doc.Dispose();
  }
});

it("retains the anchor-only inclusive bottom and excludes bottom-aligned flies", /** Verifies native bottom clearance independently of surround direction. @returns Nothing. */ () => {
  const doc = new SwDoc();
  const frame = new SwFlyFrameFormat(
    doc.GetAttrPool(),
    "Anchor clearance",
    doc.GetDfltFrameFormat(),
  );
  const surround = new SwFormatSurround(Wrap.THROUGH);
  const bottom = new SwFormatVertOrient(0, VertOrientation.BOTTOM, RelOrientation.FRAME);
  const area = new SwRect(100, 30, 80, 470);
  try {
    expect(GetTextFlyAnchorBounds(frame, area, 5)).toBeUndefined();
    surround.SetAnchorOnly(true);
    frame.SetFormatAttr(surround);
    const bounds = GetTextFlyAnchorBounds(frame, area, 5);
    expect(bounds).toEqual({ fragmentStart: 5, top: 30, bottom: 499 });
    if (!bounds) throw new Error("Expected the positioned anchor-only fly.");
    expect(CalcTextFlyBottomLine([bounds], 5, 200, 600)).toBe(500);
    expect(CalcTextFlyBottomLine([bounds], 5, 200, 375)).toBe(375);
    expect(CalcTextFlyBottomLine([bounds], 0, 200, 600)).toBe(200);
    expect(CalcTextFlyBottomLine([bounds], 5, 550, 600)).toBe(550);
    frame.SetFormatAttr(bottom);
    expect(GetTextFlyAnchorBounds(frame, area, 5)).toBeUndefined();
  } finally {
    bottom.Dispose();
    surround.Dispose();
    frame.Dispose();
    doc.Dispose();
  }
});

it("retains the native contour intervals before extending the chosen wrap side", /** Checks the line exclusion shared by full, one-sided and no-side text wrapping. @returns Nothing. */ () => {
  const doc = new SwDoc();
  const frame = new SwFlyFrameFormat(doc.GetAttrPool(), "Compound", doc.GetDfltFrameFormat());
  try {
    const ranger = CreateTextFlyContourRanger(frame, [
      [
        [100, 20],
        [200, 20],
        [200, 90],
        [100, 90],
      ],
      [
        [300, 20],
        [360, 20],
        [360, 90],
        [300, 90],
      ],
    ]);
    const context = { ...master, printLeft: 120, printRight: 550 };
    expect(GetTextFlyContourRanges(ranger, [35, 45], Wrap.PARALLEL, context)).toEqual([
      [120, 200],
      [300, 360],
    ]);
    expect(GetTextFlyContourRanges(ranger, [35, 45], Wrap.LEFT, context)).toEqual([[120, 550]]);
    expect(GetTextFlyContourRanges(ranger, [35, 45], Wrap.RIGHT, context)).toEqual([[120, 360]]);
    expect(GetTextFlyContourRanges(ranger, [95, 105], Wrap.NONE, context)).toEqual([]);
  } finally {
    frame.Dispose();
    doc.Dispose();
  }
});

it("finds all free portions between merged fly exclusions in native reading order", /** Exercises the core inline-fly spans and orthogonal line admission. @returns Nothing. */ () => {
  const left = { mode: Wrap.PARALLEL, bounds: new SwRect(400, 20, 200, 80) };
  const overlapping = { mode: Wrap.PARALLEL, bounds: new SwRect(550, 30, 150, 80) };
  const right = { mode: Wrap.PARALLEL, bounds: new SwRect(900, 0, 200, 100) };
  const behind = { mode: Wrap.THROUGH, bounds: new SwRect(0, 0, 3500, 100) };
  const objects = [right, overlapping, left, behind];
  const spans = [
    [0, 400],
    [700, 900],
    [1100, 3500],
  ];
  expect(GetTextFlyLineSpans(master, [40, 55], objects)).toEqual(spans);
  expect(GetTextFlyLineSpans({ ...master, rightToLeft: true }, [40, 55], objects)).toEqual(
    [...spans].reverse(),
  );
  expect(GetTextFlyLineSpans(master, [110, 130], objects)).toEqual([[0, 3500]]);
  expect(GetTextFlyLineSpans(master, [40, 55], [{ ...left, mode: Wrap.NONE }])).toEqual([]);
});
