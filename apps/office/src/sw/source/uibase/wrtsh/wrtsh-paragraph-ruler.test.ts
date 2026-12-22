/** @fileoverview Verifies Writer shell paragraph dialog and ruler command boundaries. */
import { SwFormatLineNumber } from "../../../inc/fmtline";
import { createTabs } from "../../../../../test/tab-item-fixtures";
import { SvxLineSpaceRule } from "../../../../editeng/inc/svxenum";

import { describe, expect, it } from "vitest";
import { createDocument } from "../../../../sfx2/source/doc/objsh";
import { createWriterDocument } from "../../core/doc/doc";
import type { SwTextNode } from "../../core/txtnode/ndtxt";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SvxTabStopItem, SvxTabStop, SvxTabAdjust } from "../../../../editeng/inc/tstpitem";
import { SvxLineSpacingItem } from "../../../../editeng/inc/lspcitem";
import { SvxULSpaceItem } from "../../../../editeng/source/items/frmitems";
import {
  RES_KEEP,
  RES_LINENUMBER,
  RES_PARATR_LINESPACING,
  RES_PARATR_TABSTOP,
  RES_UL_SPACE,
} from "../../../inc/hintids";
import { SwDocShell } from "../app/docsh";
import { SwWrtShell } from "./wrtsh1";
import {
  fixtureSplitParagraph,
  setTestCursor,
  setTestSelection,
} from "../../../../test/wrtsh-test-helpers";

/** Creates a shell fixture. @param text - Initial text. @returns Writer shell. */
function createShell(text: string): SwWrtShell {
  const document = createWriterDocument();
  document.paragraphs[0]?.InsertText(text, 0);
  return new SwWrtShell(
    new SwDocShell(
      document,
      createDocument({ id: "ruler-document", suiteId: "writer", title: "Ruler document" }),
    ),
  );
}

describe("Writer paragraph dialog and ruler shell", /** Registers command-boundary tests. @returns Nothing. */ () => {
  for (const reverse of [false, true]) {
    it(`aligns both endpoints and restores the original items in one step, reverse=${reverse}`, /** Checks inclusive offset zero, no-op detection and undo grouping. @returns Nothing. */ () => {
      const shell = createShell("firstsecond");
      const secondId = fixtureSplitParagraph(shell, "p-1", 5);
      const [first, second] = shell.GetDoc().paragraphs;
      second?.SetParagraphAlignment("right");
      const a = { paragraphId: "p-1", offset: 2 };
      const b = { paragraphId: secondId, offset: 0 };
      setTestSelection(shell, reverse ? { mark: b, point: a } : { mark: a, point: b });
      const manager = shell.GetDocShell().GetUndoManager();
      const count = manager.GetUndoActionCount();
      expect(shell.SetParagraphAlignment("justify")).toBe(true);
      expect(first?.GetParagraphAlignment()).toBe("justify");
      expect(second?.GetParagraphAlignment()).toBe("justify");
      expect(shell.SetParagraphAlignment("justify")).toBe(false);
      expect(manager.GetUndoActionCount()).toBe(count + 1);
      expect(shell.Undo()).toBe(true);
      expect(first?.GetParagraphAlignment()).toBe("left");
      expect(second?.GetParagraphAlignment()).toBe("right");
      expect(shell.Redo()).toBe(true);
      expect(first?.GetParagraphAlignment()).toBe("justify");
      expect(second?.GetParagraphAlignment()).toBe("justify");
    });
  }
  it("applies paragraph drafts across a mixed selection while preserving each tab's metadata", /** Verifies per-paragraph tab metadata and one undo group. @returns Nothing. */ () => {
    const shell = createShell("firstsecond");
    const secondId = fixtureSplitParagraph(shell, "p-1", 5);
    const first = shell.GetDoc().paragraphs[0] as SwTextNode;
    const second = shell.GetDoc().paragraphs[1] as SwTextNode;
    first.SetAttr(new SwFormatLineNumber(true, 17));
    second.SetAttr(new SwFormatLineNumber(true, 64));
    setTestCursor(shell, "p-1", 0);
    expect(
      shell.SetParagraphItem(
        createTabs(RES_PARATR_TABSTOP, [new SvxTabStop(720, SvxTabAdjust.Right, ".", "_")], 1134),
      ),
    ).toBe(true);
    setTestCursor(shell, secondId, 0);
    expect(
      shell.SetParagraphItem(
        createTabs(RES_PARATR_TABSTOP, [new SvxTabStop(720, SvxTabAdjust.Decimal, ",", ".")], 1134),
      ),
    ).toBe(true);
    setTestSelection(shell, {
      mark: { paragraphId: "p-1", offset: 1 },
      point: { paragraphId: secondId, offset: 1 },
    });
    const before = shell.GetDocShell().GetUndoManager().GetUndoActionCount();
    const draft = {
      upperPt: 6,
      lowerPt: 3,
      contextual: true,
      lineMode: "fixed" as const,
      lineValue: 240,
      tabStopsPt: [36, 72],
      keepWithNext: true,
      countLineNumbers: false,
    };
    expect(shell.ApplyParagraphFormat(draft)).toBe(true);
    expect(shell.GetDocShell().GetUndoManager().GetUndoActionCount()).toBe(before + 1);
    for (const paragraph of [first, second]) {
      expect((paragraph.GetAttr(RES_UL_SPACE) as SvxULSpaceItem).GetUpper()).toBe(120);
      expect((paragraph.GetAttr(RES_KEEP) as SfxBoolItem).GetValue()).toBe(true);
      expect((paragraph.GetAttr(RES_LINENUMBER) as SwFormatLineNumber).IsCount()).toBe(false);
    }
    expect((first.GetAttr(RES_PARATR_TABSTOP) as SvxTabStopItem).At(0).GetFill()).toBe("_");
    expect(first.GetSwAttrSet().GetLineNumber().GetStartValue()).toBe(17);
    expect(second.GetSwAttrSet().GetLineNumber().GetStartValue()).toBe(64);
    expect((second.GetAttr(RES_PARATR_TABSTOP) as SvxTabStopItem).At(0).GetAdjustment()).toBe(
      SvxTabAdjust.Decimal,
    );
    expect(shell.ApplyParagraphFormat(draft)).toBe(false);
    expect(shell.Undo()).toBe(true);
    expect((first.GetAttr(RES_KEEP) as SfxBoolItem).GetValue()).toBe(false);
    expect((second.GetAttr(RES_KEEP) as SfxBoolItem).GetValue()).toBe(false);
    expect(shell.Redo()).toBe(true);
    expect((second.GetAttr(RES_KEEP) as SfxBoolItem).GetValue()).toBe(true);
  });

  it("rejects invalid paragraph drafts and preserves ruler tab metadata through moves", /** Verifies validation and ruler tab transitions. @returns Nothing. */ () => {
    const shell = createShell("Body");
    const draft = {
      upperPt: 0,
      lowerPt: 0,
      contextual: false,
      lineMode: "proportional" as const,
      lineValue: 100,
      tabStopsPt: [36],
      keepWithNext: false,
      countLineNumbers: true,
    };
    const before = shell.GetDocShell().GetUndoManager().GetUndoActionCount();
    expect(shell.ApplyParagraphFormat({ ...draft, upperPt: -1 })).toBe(false);
    expect(shell.ApplyParagraphFormat({ ...draft, tabStopsPt: [Infinity] })).toBe(false);
    expect(shell.SetLineSpacingPercent(-1)).toBe(false);
    expect(shell.SetTabStopPositions([32768])).toBe(false);
    expect(shell.SetTabStopPositions([0])).toBe(false);
    expect(shell.GetDocShell().GetUndoManager().GetUndoActionCount()).toBe(before);
    expect(shell.SetTabStopPositions([720])).toBe(true);
    expect(shell.SetParagraphItems([lineSpacingFixture(150, RES_PARATR_LINESPACING)])).toBe(true);
    expect(
      shell.SetParagraphItem(
        createTabs(
          RES_PARATR_TABSTOP,
          [new SvxTabStop(720, SvxTabAdjust.Right, ".", "_"), new SvxTabStop(1440)],
          1134,
        ),
      ),
    ).toBe(true);
    expect(shell.MoveRulerTabStop(0, 120)).toBe(true);
    expect(shell.MoveRulerTabStop(-1, 10)).toBe(false);
    expect(shell.MoveRulerTabStop(99, 10)).toBe(false);
    expect(shell.MoveRulerTabStop(0, Infinity)).toBe(false);
    expect(shell.MoveRulerTabStop(0, 32768)).toBe(false);
    const tabs = shell.GetActiveParagraph().GetAttr(RES_PARATR_TABSTOP) as SvxTabStopItem;
    expect([
      tabs.At(0).GetTabPos(),
      tabs.At(0).GetAdjustment(),
      tabs.At(0).GetFill(),
      tabs.GetDefaultDistance(),
    ]).toEqual([840, SvxTabAdjust.Right, "_", 1134]);
    expect(shell.Undo()).toBe(true);
    expect(
      (shell.GetActiveParagraph().GetAttr(RES_PARATR_TABSTOP) as SvxTabStopItem).At(0).GetTabPos(),
    ).toBe(720);
    expect(shell.MoveRulerTabStop(0, -1000)).toBe(true);
    expect((shell.GetActiveParagraph().GetAttr(RES_PARATR_TABSTOP) as SvxTabStopItem).Count()).toBe(
      1,
    );
  });
  it("commits page and paragraph ruler deltas through undoable shell actions", /** Verifies shell-owned ruler bounds and history. @returns Nothing. */ () => {
    const shell = createShell("Body");
    const page = shell.GetDoc().GetPageDesc().GetValue();
    expect(shell.AdjustPageMargin("left", NaN)).toBe(false);
    expect(shell.AdjustPageMargin("left", 120)).toBe(true);
    expect(shell.AdjustPageMargin("right", 120)).toBe(true);
    expect(shell.AdjustPageMargin("top", 120)).toBe(true);
    expect(shell.AdjustPageMargin("bottom", 120)).toBe(true);
    const changed = shell.GetDoc().GetPageDesc().GetValue();
    expect(changed).toMatchObject({
      leftMargin: page.leftMargin + 120,
      rightMargin: page.rightMargin - 120,
      topMargin: page.topMargin + 120,
      bottomMargin: page.bottomMargin - 120,
    });
    expect(shell.AdjustParagraphRulerIndent("left", NaN)).toBe(false);
    expect(shell.AdjustParagraphRulerIndent("left", 120)).toBe(true);
    expect(shell.AdjustParagraphRulerIndent("firstLine", 60)).toBe(true);
    expect(shell.AdjustParagraphRulerIndent("right", -80)).toBe(true);
    const paragraph = shell.GetActiveParagraph();
    expect([
      paragraph.GetParagraphTextLeftMargin(),
      paragraph.GetParagraphFirstLineIndent(),
      paragraph.GetParagraphRightMargin(),
    ]).toEqual([120, 60, 80]);
    expect(shell.Undo()).toBe(true);
    expect(paragraph.GetParagraphRightMargin()).toBe(0);
    expect(shell.Redo()).toBe(true);
    expect(paragraph.GetParagraphRightMargin()).toBe(80);
  });
});

/** Creates a fixture through the actual native state setters. @param value - Active value. @param which - Identity. @param mode - Active rule. @returns Native item. */
function lineSpacingFixture(
  value: number,
  which: number,
  mode: "proportional" | "fixed" | "minimum" | "leading" = "proportional",
): SvxLineSpacingItem {
  const item = new SvxLineSpacingItem(200, which);
  if (mode === "proportional") item.SetPropLineSpace(value);
  else if (mode === "leading") item.SetInterLineSpace(value);
  else {
    item.SetLineHeight(value);
    if (mode === "fixed") item.SetLineSpaceRule(SvxLineSpaceRule.Fix);
  }
  return item;
}
