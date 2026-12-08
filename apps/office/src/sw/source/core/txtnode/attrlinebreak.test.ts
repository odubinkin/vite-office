/** @fileoverview Exercises native clearing line-break content and attachment. */
import { assert, expect, it } from "vitest";
import { createDocument } from "../../../../sfx2/source/doc/objsh";
import { SwFormatLineBreak, SwLineBreakClear } from "../../../inc/formatlinebreak";
import { RES_TXTATR_LINEBREAK } from "../../../inc/hintids";
import { SetAttrMode } from "../../../inc/swtypes";
import { SwDoc } from "../doc/doc";
import { SwPosition } from "../crsr/pam";
import { SwDocShell } from "../../uibase/app/docsh";
import { SwWrtShell } from "../../uibase/wrtsh/wrtsh1";
import { SwTextLineBreak } from "./attrlinebreak";

it("inserts the native line-break hint and its LF as one text point", /** Adapts the model assertions of upstream testLineBreakInsert. @returns Nothing. */ () => {
  const doc = new SwDoc();
  try {
    const node = doc.paragraphs[0];
    assert(node);
    const item = new SwFormatLineBreak(SwLineBreakClear.ALL);
    const point = new SwTextLineBreak(item, 0);
    expect(node.InsertHint(point)).toBe(true);
    expect(node.GetText()).toBe("\n");
    expect(point.GetEnd()).toBeUndefined();
    expect(point.HasDummyChar()).toBe(true);
    expect(node.GetpSwpHints()?.GetTextAttrForCharAt(0, RES_TXTATR_LINEBREAK)).toBe(point);
    expect(point.GetAttr().GetValue()).toBe(SwLineBreakClear.ALL);
    expect(item.GetTextLineBreak()).toBe(point);
    expect(point.GetTextNode()).toBe(node);
    expect(item.Clone().GetTextLineBreak()).toBeUndefined();
    expect(
      (doc.GetAttrPool().GetPoolDefaultItem(RES_TXTATR_LINEBREAK) as SwFormatLineBreak).GetValue(),
    ).toBe(SwLineBreakClear.NONE);
  } finally {
    doc.Dispose();
  }
});

it("keeps clearing points through native split, join, copy and deletion history", /** Checks the actual owner, snapshot, and history lifetimes. @returns Nothing. */ () => {
  const doc = new SwDoc();
  const docShell = new SwDocShell(
    doc,
    createDocument({ suiteId: "writer", id: "clear-break", title: "Clear break" }),
  );
  const shell = new SwWrtShell(docShell);
  try {
    const node = shell.GetActiveParagraph();
    node.SetText("AB");
    const point = new SwTextLineBreak(new SwFormatLineBreak(SwLineBreakClear.LEFT), 1);
    expect(node.InsertHint(point)).toBe(true);
    const split = new SwPosition(node, 1);
    try {
      const next = doc.GetDocumentContentOperationsManager().SplitNode(split);
      expect(point.GetTextNode()).toBe(next);
      expect(point.GetStart()).toBe(0);
      node.JoinNext();
      expect(point.GetTextNode()).toBe(node);
      expect(point.GetStart()).toBe(1);
      expect(node.GetText()).toBe("A\nB");
    } finally {
      split.Dispose();
    }

    const fragment = node.CaptureTextFragment(1, 2);
    try {
      expect(fragment.text).toBe("\n");
      const copied = fragment.hints.GetTextAttrForCharAt(0, RES_TXTATR_LINEBREAK);
      expect(copied).not.toBe(point);
      expect(copied?.GetTextNode()).toBeUndefined();
      expect(copied?.GetAttr().GetValue()).toBe(SwLineBreakClear.LEFT);
    } finally {
      fragment.hints.Dispose();
    }

    const position = new SwPosition(node, 1);
    try {
      shell.SetPaM(position);
      expect(shell.DelRight()).toBe(true);
    } finally {
      position.Dispose();
    }
    expect(node.GetText()).toBe("AB");
    expect(point.GetTextNode()).toBeUndefined();
    expect(point.GetAttr().GetTextLineBreak()).toBeUndefined();
    expect(shell.Undo()).toBe(true);
    expect(node.GetText()).toBe("A\nB");
    expect(
      node.GetpSwpHints()?.GetTextAttrForCharAt(1, RES_TXTATR_LINEBREAK)?.GetAttr().GetValue(),
    ).toBe(SwLineBreakClear.LEFT);
    expect(shell.Redo()).toBe(true);
    expect(node.GetText()).toBe("AB");
  } finally {
    docShell.Close();
  }
});

it("rejects a dummy that is missing or already owned", /** Ensures attaching an existing LF cannot replace the current hint. @returns Nothing. */ () => {
  const doc = new SwDoc();
  try {
    const node = doc.paragraphs[0];
    assert(node);
    node.SetText("a\nb");
    const attached = new SwTextLineBreak(new SwFormatLineBreak(SwLineBreakClear.RIGHT), 1);
    expect(node.InsertHint(attached, SetAttrMode.NOTXTATRCHR)).toBe(true);
    for (const offset of [0, 1]) {
      const item = new SwFormatLineBreak(SwLineBreakClear.LEFT);
      const hint = new SwTextLineBreak(item, offset);
      try {
        expect(
          /** Attempts to attach to a non-LF or an occupied LF. @returns Whether accepted. */ () =>
            node.InsertHint(hint, SetAttrMode.NOTXTATRCHR),
        ).toThrow("unclaimed dummy character");
      } finally {
        item.Dispose();
      }
    }
    expect(node.GetpSwpHints()?.GetTextAttrForCharAt(1, RES_TXTATR_LINEBREAK)).toBe(attached);
    expect(node.GetText()).toBe("a\nb");
  } finally {
    doc.Dispose();
  }
});
