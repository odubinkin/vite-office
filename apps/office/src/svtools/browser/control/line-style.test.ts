/** @fileoverview Checks SvtLineListBox sample components independently of the applied document line. */
import { expect, it } from "vitest";
import { SvxBorderLineStyle as Style } from "../../../editeng/source/items/borderline";
import { lineStyleImage } from "./line-style";

/** Decodes one generated sample. @param style - Line style. @param width - Hundredths of a point. @returns SVG markup. */
function sample(style: Style, width = 75): string {
  return decodeURIComponent(lineStyleImage(style, width));
}

it("uses native device dash lengths without scaling the pattern with thickness", /** Checks dotted, dashed and composite patterns. @returns Nothing. */ () => {
  for (const [style, pattern] of [
    [Style.DOTTED, "1 2"],
    [Style.DASHED, "16 5"],
    [Style.FINE_DASHED, "6 2"],
    [Style.DASH_DOT, "16 5 5 5"],
    [Style.DASH_DOT_DOT, "16 5 5 5 5 5"],
  ] as const) {
    for (const width of [5, 450])
      expect(sample(style, width)).toContain('stroke-dasharray="' + pattern + '"');
  }
  expect(sample(Style.SOLID)).not.toContain("stroke-dasharray");
  expect(sample(Style.SOLID, 5)).toContain('stroke-width="1"');
  expect(sample(Style.SOLID, 450)).toContain('stroke-width="6"');
});

it("rounds both strokes and the intervening gap separately and reverses relief lighting", /** Checks native fixed and variable components. @returns Nothing. */ () => {
  const pair = sample(Style.DOUBLE_THIN, 225);
  expect(pair).toContain('height="4"');
  expect(pair).toContain('stroke-width="1"');
  expect(pair).toContain('y="3" width="120" height="1"');
  expect(sample(Style.THINTHICK_LARGEGAP, 450)).toContain('stroke-width="2"');
  expect(sample(Style.THICKTHIN_LARGEGAP, 450)).toContain('stroke-width="1"');
  expect(sample(Style.EMBOSSED)).toContain('stroke="#535353"');
  expect(sample(Style.ENGRAVED)).toContain('fill="#535353"');
});
