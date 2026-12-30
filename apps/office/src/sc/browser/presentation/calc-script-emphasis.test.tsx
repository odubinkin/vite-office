/** @fileoverview Verifies whole-cell emphasis state through the Calc toolbar and real script attributes. */
import { act, fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { createCalcSession } from "../composition/calc-module";
import { CalcFormattingToolbar } from "./CalcFormattingToolbar";
import { createBrowserCommandSource } from "../../../framework/browser/presentation/command-surface";
import { ScAddress } from "../../inc/address";
import { ScPatternAttr } from "../../inc/patattr";
import { ATTR_CJK_FONT_WEIGHT, ATTR_CTL_FONT_POSTURE } from "../../inc/scitems";
import { SvxWeightItem } from "../../../editeng/inc/wghtitem";
import { SvxPostureItem } from "../../../editeng/inc/postitem";
import { FontItalic, FontWeight } from "../../../tools/inc/fontenum";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";

it("tracks the scripts in selected cells for Bold and Italic, including mixed selections and history", /** Exercises live controller updates for differently formatted text scripts. @returns Nothing. */ () => {
  const session = createCalcSession(),
    c = session.controller,
    doc = c.shell.GetDocument();
  try {
    const pattern = new ScPatternAttr(doc.getCellAttributeHelper());
    pattern.ItemSetPut(new SvxWeightItem(FontWeight.WEIGHT_BOLD, ATTR_CJK_FONT_WEIGHT));
    pattern.ItemSetPut(new SvxPostureItem(FontItalic.ITALIC_NORMAL, ATTR_CTL_FONT_POSTURE));
    doc.ApplyPatternAreaTab(0, 0, 3, 0, 0, pattern);
    pattern.Dispose();
    for (const [col, text] of ["Latin", "漢字", "عربي", "A漢ع"].entries()) {
      const value = unicode(text);
      doc.SetTextCell(new ScAddress(col, 0, 0), value);
      value.dispose();
    }
    const mounted = render(
      <CalcFormattingToolbar
        objectShell={c.shell}
        commandSource={createBrowserCommandSource(session.frame)}
        resolveArguments={
          /** Supplies no explicit attributes. @returns No arguments. */ () => undefined
        }
      />,
    );
    try {
      const bold = screen.getByRole("button", { name: "Bold" }),
        italic = screen.getByRole("button", { name: "Italic" });
      for (const [col, weight, posture] of [
        [0, "false", "false"],
        [1, "true", "false"],
        [2, "false", "true"],
        [3, "mixed", "mixed"],
      ] as const) {
        act(
          /** Moves the real cell selection. @returns Nothing. */ () => {
            c.Select(col, 0);
          },
        );
        expect.soft(bold).toHaveAttribute("aria-pressed", weight);
        expect.soft(italic).toHaveAttribute("aria-pressed", posture);
      }
      fireEvent.click(bold);
      expect(bold).toHaveAttribute("aria-pressed", "true");
      expect(italic).toHaveAttribute("aria-pressed", "mixed");
      act(
        /** Restores the original script-specific emphasis. @returns Nothing. */ () => {
          c.Undo();
        },
      );
      expect(bold).toHaveAttribute("aria-pressed", "mixed");
      act(
        /** Selects adjacent Asian and complex-script cells. @returns Nothing. */ () => {
          c.Select(1, 0);
          c.Select(2, 0, true);
        },
      );
      expect(bold).toHaveAttribute("aria-pressed", "mixed");
      expect(italic).toHaveAttribute("aria-pressed", "mixed");
      fireEvent.click(italic);
      expect(italic).toHaveAttribute("aria-pressed", "true");
      act(
        /** Restores independent postures. @returns Nothing. */ () => {
          c.Undo();
        },
      );
      expect(italic).toHaveAttribute("aria-pressed", "mixed");
      act(
        /** Reapplies posture across the selected scripts. @returns Nothing. */ () => {
          c.Redo();
        },
      );
      expect(italic).toHaveAttribute("aria-pressed", "true");
      expect(bold).toHaveAttribute("aria-pressed", "mixed");
    } finally {
      mounted.unmount();
    }
  } finally {
    session.Close();
  }
});
