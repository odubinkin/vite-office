/** @fileoverview Native Writer formatting redline review at the menu, dialog and document slots. */
import { readFileSync } from "node:fs";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SvxWeightItem } from "../../../editeng/source/items/textitem";
import { SfxItemSet } from "../../../svl/source/items/itemset";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { FontWeight } from "../../../tools/inc/fontenum";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { RES_CHRATR_WEIGHT, RES_PARATR_ADJUST } from "../../inc/hintids";
import { SwPosition } from "../../source/core/crsr/pam";
import {
  InsertRedlineAuthor,
  SwRangeRedline,
  SwRedlineData,
  SwRedlineExtraData_FormatColl,
} from "../../source/core/doc/docredln";
import { applyWriterParagraphList } from "../../source/core/doc/list";
import { projectWriterTextRuns, type SwTextNode } from "../../source/core/txtnode/ndtxt";
import { importWriterXml } from "../../source/filter/xml/xmlimp";
import { WRITER_COMMAND_IDS as commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Opens an owned model and its first native paragraph. @param text - Original text. @returns Writer shell and model. */
function fixture(text: string) {
  const session = createWriterDocumentSession(),
    view = session.view;
  const shell = view.GetWrtShell(),
    node = shell.GetActiveParagraph(),
    doc = shell.GetDoc();
  node.SetText(text);
  return {
    session,
    view,
    shell,
    node,
    doc,
    changes: doc.GetIDocumentRedlineAccess().GetRedlineTable(),
  };
}

/** Registers a live redline with optional stacked metadata. @param node - First paragraph. @param type - Native change type. @param start - Leading offset. @param end - Trailing offset. @param options - Previous layer, range end or retained data. @returns Native tracked change. */
function redline(
  node: SwTextNode,
  type: RedlineType,
  start: number,
  end: number,
  options: Readonly<{
    next?: RedlineType;
    stop?: SwTextNode;
    extra?: SwRedlineExtraData_FormatColl;
  }> = {},
): SwRangeRedline {
  const first = new SwPosition(node, start),
    last = new SwPosition(options.stop ?? node, end);
  try {
    const stamp = new DateTime(DateTime.EMPTY);
    const data = new SwRedlineData(
      type,
      InsertRedlineAuthor("Format reviewer"),
      stamp,
      0,
      "",
      options.next === undefined
        ? undefined
        : new SwRedlineData(options.next, InsertRedlineAuthor("Earlier reviewer"), stamp, 0, ""),
    );
    if (options.extra) data.SetExtraData(options.extra);
    const change = new SwRangeRedline(data, last, first);
    node.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().Insert(change);
    return change;
  } finally {
    first.Dispose();
    last.Dispose();
  }
}

/** Reads the effective native font weight. @param node - Actual paragraph. @param offset - Cursor position. @returns Native font weight. */
function weight(node: SwTextNode, offset: number): FontWeight {
  const set = node.GetCharacterItemsAt(offset);
  try {
    return (set.Get(RES_CHRATR_WEIGHT) as SvxWeightItem).GetWeight();
  } finally {
    set.Dispose();
  }
}

/** Sets a native redline selection without disturbing the document input state. @param f - Test owners. @param start - Selection start. @param end - Optional selection end. @returns Nothing. */
function select(f: ReturnType<typeof fixture>, start: number, end?: number): void {
  const point = new SwPosition(f.node, end ?? start);
  const mark = end === undefined ? undefined : new SwPosition(f.node, start);
  try {
    f.shell.SetPaM(point, mark);
  } finally {
    point.Dispose();
    mark?.Dispose();
  }
}

it("resets the full format redline from a partial selection and preserves surrounding formatting", /** Checks source ResetAttrs geometry, original loss when no payload exists, and exact undo and redo. @returns Nothing. */ () => {
  const f = fixture("abcdefgh");
  try {
    f.node.SetAttr(new SvxWeightItem(FontWeight.WEIGHT_BOLD, RES_CHRATR_WEIGHT));
    const original = redline(f.node, RedlineType.Format, 2, 6);
    select(f, 3, 5);
    expect(f.view.QueryState(commands.rejectTrackedChange).enabled).toBe(true);
    expect(f.view.Execute(commands.rejectTrackedChange).status).toBe("executed");
    expect(f.changes.entries()).toEqual([]);
    expect(f.node.GetText()).toBe("abcdefgh");
    expect(weight(f.node, 1)).toBe(FontWeight.WEIGHT_BOLD);
    expect(weight(f.node, 3)).toBe(FontWeight.WEIGHT_NORMAL);
    expect(weight(f.node, 7)).toBe(FontWeight.WEIGHT_BOLD);
    expect(f.shell.Undo()).toBe(true);
    expect(f.changes.entries()).toEqual([original]);
    expect(weight(f.node, 3)).toBe(FontWeight.WEIGHT_BOLD);
    expect(f.shell.Redo()).toBe(true);
    expect(weight(f.node, 3)).toBe(FontWeight.WEIGHT_NORMAL);
  } finally {
    f.session.Close();
  }
});

it("restores the saved collection without changing the paragraph at a trailing zero offset", /** Exercises the FormatColl payload, direct formatting, endpoint clamp and undo. @returns Nothing. */ () => {
  const f = fixture("first");
  const items = new SfxItemSet(f.doc.GetAttrPool(), [[RES_CHRATR_WEIGHT, RES_CHRATR_WEIGHT]]);
  items.Put(new SvxWeightItem(FontWeight.WEIGHT_LIGHT, RES_CHRATR_WEIGHT));
  const extra = new SwRedlineExtraData_FormatColl(
    items,
    f.doc.GetTextFormatColl("heading-1").GetName(),
  );
  try {
    const second = f.doc.GetNodes().MakeTextNode("second");
    f.node.SetParagraphAlignment("center");
    second.ChgFormatColl(f.doc.GetTextFormatColl("heading-2"));
    const original = redline(f.node, RedlineType.FmtColl, 0, 0, { stop: second, extra });
    expect(f.view.Execute(commands.rejectAllTrackedChanges).status).toBe("executed");
    expect(f.node.GetParagraphStyle()).toBe("heading-1");
    expect(f.node.GetParagraphAlignment()).toBe("center");
    expect(weight(f.node, 2)).toBe(FontWeight.WEIGHT_LIGHT);
    expect(second.GetParagraphStyle()).toBe("heading-2");
    expect(f.shell.Undo()).toBe(true);
    expect(f.changes.entries()).toEqual([original]);
    expect(f.node.GetParagraphStyle()).toBe("default");
    expect(second.GetParagraphStyle()).toBe("heading-2");
  } finally {
    extra.Dispose();
    f.session.Close();
  }
});

it("rejects paragraph formatting through Manage Changes and restores numbering on Undo", /** Checks native command admission and paragraph-only reset, leaving effective character attributes in place. @returns Nothing. */ () => {
  const f = fixture("paragraph");
  f.node.SetParagraphAlignment("center");
  f.node.SetAttr(new SvxWeightItem(FontWeight.WEIGHT_BOLD, RES_CHRATR_WEIGHT));
  applyWriterParagraphList(f.node, { kind: "numbered", level: 0 });
  const original = redline(f.node, RedlineType.ParagraphFormat, 1, 4);
  select(f, 2);
  f.view.Execute(commands.acceptTrackedChanges);
  const mounted = render(<WriterWorkbench isActive view={f.view} />);
  try {
    const dialog = within(screen.getByRole("dialog", { name: "Manage Changes" }));
    const reject = dialog.getByRole("button", { name: "Reject" });
    expect(reject).toBeEnabled();
    fireEvent.click(reject);
    expect(f.node.GetpSwAttrSet()?.GetItemIfSet(RES_PARATR_ADJUST, false)).toBeUndefined();
    expect(f.node.GetNumRule()).toBeFalsy();
    expect(weight(f.node, 2)).toBe(FontWeight.WEIGHT_BOLD);
    expect(f.shell.Undo()).toBe(true);
    expect(f.node.GetParagraphAlignment()).toBe("center");
    expect(f.node.GetNumRule()).toBeDefined();
    expect(f.changes.entries()).toEqual([original]);
  } finally {
    mounted.unmount();
    f.session.Close();
  }
});

it("rejects a selected outer format and retains the underlying insertion", /** Exercises the native hierarchical direct-review and undo path. @returns Nothing. */ () => {
  const f = fixture("some text");
  try {
    f.node.SetAttr(new SvxWeightItem(FontWeight.WEIGHT_BOLD, RES_CHRATR_WEIGHT));
    const original = redline(f.node, RedlineType.Format, 0, 4, { next: RedlineType.Insert });
    select(f, 1);
    expect(f.view.Execute(commands.rejectTrackedChange).status).toBe("executed");
    const insertion = f.changes.entries()[0];
    expect(insertion?.GetRedlineData().GetType()).toBe(RedlineType.Insert);
    expect(weight(f.node, 2)).toBe(FontWeight.WEIGHT_NORMAL);
    expect(f.node.GetText()).toBe("some text");
    expect(f.shell.Undo()).toBe(true);
    expect(f.changes.entries()).toEqual([original]);
    expect(weight(f.node, 2)).toBe(FontWeight.WEIGHT_BOLD);
    expect(f.shell.Redo()).toBe(true);
    expect(f.changes.entries()).toEqual([insertion]);
  } finally {
    f.session.Close();
  }
});

it("rejects a filtered list's underlying deletion while retaining the outer format", /** Checks that the dialog's Reject All and direct Reject dispatch distinct native stack decisions. @returns Nothing. */ () => {
  const f = fixture("some text");
  f.node.SetAttr(new SvxWeightItem(FontWeight.WEIGHT_BOLD, RES_CHRATR_WEIGHT));
  const original = redline(f.node, RedlineType.Format, 0, 4, { next: RedlineType.Delete });
  select(f, 1);
  f.view.Execute(commands.acceptTrackedChanges);
  const mounted = render(<WriterWorkbench isActive view={f.view} />);
  try {
    const dialog = within(screen.getByRole("dialog", { name: "Manage Changes" }));
    fireEvent.click(dialog.getByRole("button", { name: "Reject All" }));
    const format = f.changes.entries()[0];
    expect(format?.GetRedlineData().GetType()).toBe(RedlineType.Format);
    expect(format?.GetRedlineData().GetNext()).toBeUndefined();
    expect(weight(f.node, 2)).toBe(FontWeight.WEIGHT_BOLD);
    fireEvent.click(dialog.getByRole("button", { name: "Reject All" }));
    expect(weight(f.node, 2)).toBe(FontWeight.WEIGHT_NORMAL);
    expect(f.shell.Undo()).toBe(true);
    expect(f.shell.Undo()).toBe(true);
    expect(f.changes.entries()).toEqual([original]);
  } finally {
    mounted.unmount();
    f.session.Close();
  }
});

it("ports the pinned tdf52391 reject-all run concatenation", /** Imports the exact flat ODF fixture and checks the native text runs after rejection. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  try {
    const source = readFileSync(
      "../../vendor/libreoffice-reference/sw/qa/extras/uiwriter/data/tdf52391.fodt",
      "utf8",
    );
    const { document } = importWriterXml(
      undefined,
      source.replaceAll("office:document", "office:document-content"),
      { title: "tdf52391" },
    );
    session.docShell.ReplaceDocument(document, session.docShell.GetDocumentState(), {
      kind: "untitled",
      name: "tdf52391",
    });
    const first = document.paragraphs[0];
    assert(first);
    expect(projectWriterTextRuns(first)[0]?.text).toBe("Portion1");
    expect(session.view.Execute(commands.rejectAllTrackedChanges).status).toBe("executed");
    expect(projectWriterTextRuns(first)[0]?.text).toBe("Portion1Portion2");
    expect(document.GetIDocumentRedlineAccess().GetRedlineTable().entries()).toEqual([]);
  } finally {
    session.Close();
  }
});

it.each([
  [RedlineType.Delete, "Accept All"],
  [RedlineType.Insert, "Reject All"],
] as const)(
  "reviews the underlying text change through %s and %s",
  /** Checks physical dialog review and restoration of the original formatted text in one undo action. @param type - Underlying text change. @param action - Dialog decision. @returns Nothing. */
  (type, action) => {
    const f = fixture("some text");
    f.node.SetAttr(new SvxWeightItem(FontWeight.WEIGHT_BOLD, RES_CHRATR_WEIGHT));
    const original = redline(f.node, RedlineType.Format, 0, 4, { next: type });
    select(f, 1);
    f.view.Execute(commands.acceptTrackedChanges);
    const mounted = render(<WriterWorkbench isActive view={f.view} />);
    try {
      const dialog = within(screen.getByRole("dialog", { name: "Manage Changes" }));
      fireEvent.click(dialog.getByRole("button", { name: action }));
      expect(f.node.GetText()).toBe(" text");
      expect(f.changes.entries()).toEqual([]);
      expect(f.doc.GetUndoManager().GetUndoActionCount()).toBe(1);
      expect(f.shell.Undo()).toBe(true);
      expect(f.node.GetText()).toBe("some text");
      expect(f.changes.entries()).toEqual([original]);
      expect(weight(f.node, 2)).toBe(FontWeight.WEIGHT_BOLD);
      expect(f.shell.Redo()).toBe(true);
      expect(f.node.GetText()).toBe(" text");
    } finally {
      mounted.unmount();
      f.session.Close();
    }
  },
);

it("restores saved direct formatting when rejecting an inline deletion", /** Checks the native deletion payload without clearing neighboring direct formatting. @returns Nothing. */ () => {
  const f = fixture("abcdef");
  f.node.SetAttr(new SvxWeightItem(FontWeight.WEIGHT_BOLD, RES_CHRATR_WEIGHT));
  const items = new SfxItemSet(f.doc.GetAttrPool(), [[RES_CHRATR_WEIGHT, RES_CHRATR_WEIGHT]]);
  items.Put(new SvxWeightItem(FontWeight.WEIGHT_LIGHT, RES_CHRATR_WEIGHT));
  const extra = new SwRedlineExtraData_FormatColl(items);
  try {
    const original = redline(f.node, RedlineType.Delete, 1, 5, { extra });
    select(f, 2);
    expect(f.view.Execute(commands.rejectTrackedChange).status).toBe("executed");
    expect(f.node.GetText()).toBe("abcdef");
    expect(weight(f.node, 3)).toBe(FontWeight.WEIGHT_LIGHT);
    expect(weight(f.node, 6)).toBe(FontWeight.WEIGHT_BOLD);
    expect(f.shell.Undo()).toBe(true);
    expect(weight(f.node, 3)).toBe(FontWeight.WEIGHT_BOLD);
    expect(f.changes.entries()).toEqual([original]);
  } finally {
    extra.Dispose();
    f.session.Close();
  }
});
