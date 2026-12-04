/** @fileoverview Exercises native rejection across tracked Writer section edges. */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { RedlineType } from "../../../svx/inc/ctredlin";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { SwPaM, SwPosition } from "../../source/core/crsr/pam";
import { InsertRedlineAuthor, SwRangeRedline, SwRedlineData } from "../../source/core/doc/docredln";
import { GetSectionRedlineEnd } from "../../source/core/doc/docredln.section";
import type { SwSectionNode } from "../../source/core/docnode/ndsect";
import { SectionType, SwSectionData } from "../../source/core/docnode/section";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { WRITER_COMMAND_IDS as commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Editing shell reached through the actual Writer view. */
type Shell = ReturnType<ReturnType<typeof createWriterDocumentSession>["view"]["GetWrtShell"]>;

/** Creates a native structural insertion from its already connected section. @param section - Tracked section. @param terminal - Whether ODT bound the end to the section sentinel itself. @returns Registered insertion. */
function trackSection(section: SwSectionNode, terminal = false): SwRangeRedline {
  const start = new SwPosition(section);
  const end = new SwPosition(terminal ? section.EndOfSectionNode() : GetSectionRedlineEnd(section));
  try {
    const data = new SwRedlineData(
      RedlineType.Insert,
      InsertRedlineAuthor("Section author"),
      new DateTime(DateTime.SYSTEM),
      0,
      "",
    );
    const range = new SwRangeRedline(data, start, end);
    section.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().Insert(range);
    return range;
  } finally {
    end.Dispose();
    start.Dispose();
  }
}

/** Sets the original shell selection using native text positions. @param shell - Live Writer shell. @param first - Leading text. @param from - Leading offset. @param last - Trailing text. @param to - Trailing offset. @returns Nothing. */
function select(shell: Shell, first: SwTextNode, from: number, last: SwTextNode, to: number): void {
  const a = new SwPosition(first, from);
  const b = new SwPosition(last, to);
  try {
    shell.SetPaM(b, a);
  } finally {
    b.Dispose();
    a.Dispose();
  }
}

/** Creates a set of ordinary paragraphs without changing Writer history. @param shell - Active Writer shell. @param values - Paragraph strings. @returns Actual text owners. */
function makeParagraphs(shell: Shell, values: readonly string[]): SwTextNode[] {
  return values.map(
    /** Attaches one original paragraph to the body. @param value - Paragraph text. @returns Connected paragraph. */
    (value) => {
      const node = shell.GetDoc().nodes.MakeTextNode();
      node.SetText(value);
      return node;
    },
  );
}

it("rejects one selection across adjacent tracked sections and restores their nodes", /** Exercises native trailing full-paragraph and leading partial deletion in one history action. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const [left1, left2, cut1, cut2, right1, right2] = makeParagraphs(shell, [
    "Left first",
    "Left second",
    "Tail alpha",
    "Tail beta",
    "Right prefix",
    "Remove retained",
  ]);
  assert(left1 && left2 && cut1 && cut2 && right1 && right2);
  const left = doc.nodes.InsertTextSection(
    left1,
    new SwSectionData(SectionType.Content, "Left"),
    undefined,
    cut2,
  );
  const right = doc.nodes.InsertTextSection(
    right1,
    new SwSectionData(SectionType.Content, "Right"),
    undefined,
    right2,
  );
  const leftChange = trackSection(left);
  const rightChange = trackSection(right);
  const markStart = new SwPosition(cut2, 1);
  const markEnd = new SwPosition(cut2, 3);
  const bookmarkRange = new SwPaM(markEnd, markStart);
  const marks = doc.GetIDocumentMarkAccess();
  try {
    assert(marks.MakeBookmark(bookmarkRange, "Tail bookmark"));
    const table = doc.GetIDocumentRedlineAccess().GetRedlineTable();
    const outside = doc.paragraphs[0];
    render(<WriterWorkbench view={view} isActive />);
    act(
      /** Rejects a tail and a prefix in one native dispatch. @returns Nothing. */
      () => {
        select(shell, cut1, 4, right2, 7);
        expect(view.Execute(commands.rejectTrackedChange).status).toBe("executed");
      },
    );
    expect(doc.paragraphs).toEqual([outside, left1, left2, right2]);
    expect(left2.FindSectionNode()).toBe(left);
    expect(right2.FindSectionNode()).toBe(right);
    expect(right2.GetText()).toBe("retained");
    expect(marks.FindMark("Tail bookmark")).toBeUndefined();
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
    expect(table.entries()).toHaveLength(2);
    expect(table.entries()[0]?.Start().GetNode()).toBe(left1);
    expect(table.entries()[0]?.End().GetNode()).toBe(left2);
    expect(table.entries()[1]?.Start().GetNode()).toBe(right2);

    for (let repeat = 0; repeat < 2; repeat++) {
      act(
        /** Reconnects both original body ranges and their metadata. @returns Nothing. */
        () => expect(shell.Undo()).toBe(true),
      );
      expect(doc.paragraphs).toEqual([outside, left1, left2, cut1, cut2, right1, right2]);
      expect(right2.GetText()).toBe("Remove retained");
      expect(table.entries()).toEqual([leftChange, rightChange]);
      expect(marks.FindMark("Tail bookmark")?.GetMarkPos().GetNode()).toBe(cut2);
      act(
        /** Replays the same structural selection with a single history action. @returns Nothing. */
        () => expect(shell.Redo()).toBe(true),
      );
      expect(doc.paragraphs).toEqual([outside, left1, left2, right2]);
      expect(table.entries()).toHaveLength(2);
    }

    const title = "Section edge review";
    const reopened = await readOdtDocument(await writeOdtDocument(doc, { title }), { title });
    try {
      const retained = reopened.document.paragraphs;
      expect(retained[1]?.FindSectionNode()?.GetSection().GetFormat().GetName()).toBe("Left");
      expect(retained.at(-1)?.FindSectionNode()?.GetSection().GetFormat().GetName()).toBe("Right");
      const remaining = reopened.document.GetIDocumentRedlineAccess().GetRedlineTable().entries();
      expect(remaining).toHaveLength(2);
      for (const record of remaining)
        expect(record.End().GetNode().StartOfSectionNode()).toBe(
          record.Start().GetNode().StartOfSectionNode(),
        );
    } finally {
      reopened.document.Dispose();
    }
  } finally {
    bookmarkRange.Dispose();
    markEnd.Dispose();
    markStart.Dispose();
    cleanup();
    session.Close();
  }
});

it("rejects the complete suffix at its sentinel when enough paragraphs survive", /** Pins DelFullPara outside the native guard and verifies the restored original paragraph identity. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const [first, second, last] = makeParagraphs(shell, ["First", "Second", "Before the mark"]);
  assert(first && second && last);
  const section = doc.nodes.InsertTextSection(
    first,
    new SwSectionData(SectionType.Content, "Terminal"),
    undefined,
    last,
  );
  const start = new SwPosition(last, 7);
  const end = new SwPosition(section.EndOfSectionNode());
  const range = new SwRangeRedline(
    new SwRedlineData(
      RedlineType.Insert,
      InsertRedlineAuthor("Section author"),
      new DateTime(DateTime.SYSTEM),
      0,
      "",
    ),
    end,
    start,
  );
  start.Dispose();
  end.Dispose();
  const table = doc.GetIDocumentRedlineAccess().GetRedlineTable();
  table.Insert(range);
  const caret = new SwPosition(last, 8);
  try {
    shell.SetCursor(caret);
    expect(view.Execute(commands.rejectTrackedChange).status).toBe("executed");
    expect(doc.paragraphs).not.toContain(last);
    expect(second.FindSectionNode()).toBe(section);
    expect(table.entries()).toHaveLength(0);
    expect(shell.Undo()).toBe(true);
    expect(doc.paragraphs.at(-1)).toBe(last);
    expect(last.GetText()).toBe("Before the mark");
    expect(table.entries()).toEqual([range]);
    expect(range.Start().GetContentIndex()).toBe(7);
  } finally {
    caret.Dispose();
    session.Close();
  }
});

it.each([false, true])(
  "rejects selected text around whole nested sections, trailing paragraph survives %s",
  /** Follows lcl_RejectRedline's two-text-bound decision through the mounted Writer command. @param joinPrev - Whether the unselected suffix supplies the paragraph owner. @returns Nothing. */
  (joinPrev) => {
    const session = createWriterDocumentSession();
    const { view } = session;
    const shell = view.GetWrtShell();
    const doc = shell.GetDoc();
    const [outerStart, first, nestedStart, bookmarked, nestedEnd, last, outerEnd] = makeParagraphs(
      shell,
      [
        "Keep before",
        "left part",
        "Remove before inner",
        "Marked text",
        "Remove after inner",
        "right part",
        "Keep after",
      ],
    );
    assert(outerStart && first && nestedStart && bookmarked && nestedEnd && last && outerEnd);
    const outer = doc.nodes.InsertTextSection(
      outerStart,
      new SwSectionData(SectionType.Content, "Outer"),
      undefined,
      outerEnd,
    );
    const nested = doc.nodes.InsertTextSection(
      nestedStart,
      new SwSectionData(SectionType.Content, "Nested"),
      undefined,
      nestedEnd,
    );
    const inner = doc.nodes.InsertTextSection(
      bookmarked,
      new SwSectionData(SectionType.Content, "Inner"),
      undefined,
      bookmarked,
    );
    const original = trackSection(outer);
    const table = doc.GetIDocumentRedlineAccess().GetRedlineTable();
    const marks = doc.GetIDocumentMarkAccess();
    const from = new SwPosition(bookmarked, 1);
    const to = new SwPosition(bookmarked, 5);
    const mark = new SwPaM(to, from);
    const survivor = joinPrev ? last : first;
    const loser = joinPrev ? first : last;
    const startOffset = joinPrev ? 0 : 4;
    try {
      assert(marks.MakeBookmark(mark, "Nested bookmark"));
      render(<WriterWorkbench view={view} isActive />);
      act(
        /** Rejects just the selected part of the tracked section. @returns Nothing. */
        () => {
          select(shell, first, startOffset, last, 5);
          expect(view.Execute(commands.rejectTrackedChange).status).toBe("executed");
        },
      );
      const assertDeleted =
        /** Checks the surviving model throughout the history cycle. @returns Nothing. */ () => {
          expect(doc.paragraphs.slice(1)).toEqual([outerStart, survivor, outerEnd]);
          expect(survivor.GetText()).toBe(joinPrev ? " part" : "left part");
          expect(survivor.StartOfSectionNode()).toBe(outer);
          for (const removed of [loser, nested, inner])
            expect(doc.nodes.indexOfOrUndefined(removed)).toBeUndefined();
          expect(marks.FindMark("Nested bookmark")).toBeUndefined();
          expect(table.entries()).toHaveLength(2);
        };
      assertDeleted();
      expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
      for (let repeat = 0; repeat < 2; ++repeat) {
        act(
          /** Restores the exact native section owners and text boundaries. @returns Nothing. */
          () => expect(shell.Undo()).toBe(true),
        );
        expect(doc.paragraphs.slice(1)).toEqual([
          outerStart,
          first,
          nestedStart,
          bookmarked,
          nestedEnd,
          last,
          outerEnd,
        ]);
        expect([first.GetText(), last.GetText()]).toEqual(["left part", "right part"]);
        expect(nested.StartOfSectionNode()).toBe(outer);
        expect(inner.StartOfSectionNode()).toBe(nested);
        expect(bookmarked.StartOfSectionNode()).toBe(inner);
        expect(table.entries()).toEqual([original]);
        const restored = marks.FindMark("Nested bookmark");
        expect(restored?.GetMarkStart().GetNode()).toBe(bookmarked);
        expect(restored?.GetMarkStart().GetContentIndex()).toBe(1);
        expect(restored?.GetMarkEnd().GetContentIndex()).toBe(5);
        act(
          /** Reapplies the deletion against the restored original nodes. @returns Nothing. */
          () => expect(shell.Redo()).toBe(true),
        );
        assertDeleted();
      }
      act(
        /** Accepts the same selection after restoring the tracked insertion. @returns Nothing. */
        () => {
          expect(shell.Undo()).toBe(true);
          select(shell, first, startOffset, last, 5);
          expect(view.Execute(commands.acceptTrackedChange).status).toBe("executed");
        },
      );
      expect(table.entries()).toHaveLength(2);
      expect(nested.StartOfSectionNode()).toBe(outer);
      expect(inner.StartOfSectionNode()).toBe(nested);
      expect(marks.FindMark("Nested bookmark")?.GetMarkStart().GetNode()).toBe(bookmarked);
    } finally {
      cleanup();
      mark.Dispose();
      to.Dispose();
      from.Dispose();
      doc.Dispose();
    }
  },
);

it.each([false, true])(
  "deletes complete section nodes between text endpoints with undo disabled and different owners %s",
  /** Checks the native DeleteRange path and surviving redlines without SwUndoDelete. @param crosses - Whether the trailing bound is in a separate section. @returns Nothing. */
  (crosses) => {
    const shell = createWriterDocumentSession().view.GetWrtShell();
    const doc = shell.GetDoc();
    const [first, middle, last, after] = makeParagraphs(shell, ["left", "marked", "right", "next"]);
    assert(first && middle && last && after);
    const section = doc.nodes.InsertTextSection(
      middle,
      new SwSectionData(SectionType.Content, "Between"),
      undefined,
      middle,
    );
    if (crosses)
      doc.nodes.InsertTextSection(
        last,
        new SwSectionData(SectionType.Content, "Right"),
        undefined,
        after,
      );
    const start = new SwPosition(first, 2);
    const end = new SwPosition(last, 2);
    const markStart = new SwPosition(middle, 1);
    const markEnd = new SwPosition(middle, 3);
    const changeStart = new SwPosition(last, 3);
    const changeEnd = new SwPosition(after, after.Len());
    const selection = new SwPaM(end, start);
    const mark = new SwPaM(markEnd, markStart);
    const table = doc.GetIDocumentRedlineAccess().GetRedlineTable();
    table.Insert(
      new SwRangeRedline(
        new SwRedlineData(
          RedlineType.Insert,
          InsertRedlineAuthor("Suffix author"),
          new DateTime(DateTime.SYSTEM),
          0,
          "",
        ),
        changeEnd,
        changeStart,
      ),
    );
    try {
      assert(doc.GetIDocumentMarkAccess().MakeBookmark(mark, "Deleted bookmark"));
      doc.GetUndoManager().DoUndo(false);
      expect(doc.GetDocumentContentOperationsManager().DeleteAndJoin(selection)).toBe(true);
      expect(doc.paragraphs.slice(1)).toEqual([first, after]);
      expect(first.GetText()).toBe("leght");
      expect(doc.nodes.indexOfOrUndefined(section)).toBeUndefined();
      expect(doc.GetIDocumentMarkAccess().FindMark("Deleted bookmark")).toBeUndefined();
      expect(doc.GetUndoManager().GetUndoActionCount()).toBe(0);
      expect(table.entries()).toHaveLength(crosses ? 2 : 1);
      for (const range of table.entries())
        expect(range.Start().GetNode().StartOfSectionNode()).toBe(
          range.End().GetNode().StartOfSectionNode(),
        );
      expect(table.entries()[0]?.Start().GetNode()).toBe(first);
      expect(table.entries()[0]?.Start().GetContentIndex()).toBe(3);
    } finally {
      mark.Dispose();
      selection.Dispose();
      changeEnd.Dispose();
      changeStart.Dispose();
      markEnd.Dispose();
      markStart.Dispose();
      end.Dispose();
      start.Dispose();
      doc.Dispose();
    }
  },
);

it.each([
  [false, false],
  [false, true],
  [true, false],
  [true, true],
])(
  "rejects across different named section owners, trailing survivor %s and losing section retained %s",
  /** Covers the native losing paragraph move and the expansion used when its section empties. @param joinPrev - Whether the trailing paragraph survives. @param retainLosingSection - Whether unselected text keeps the consumed paragraph's original section. @returns Nothing. */
  (joinPrev, retainLosingSection) => {
    const { view } = createWriterDocumentSession();
    const shell = view.GetWrtShell();
    const doc = shell.GetDoc();
    const [outerBefore, leftBefore, first, middle, last, rightAfter, outerAfter] = makeParagraphs(
      shell,
      [
        "Outside left",
        "Before left bound",
        "left rest",
        "Middle",
        "right suffix",
        "After right bound",
        "Outside right",
      ],
    );
    assert(outerBefore && leftBefore && first && middle && last && rightAfter && outerAfter);
    const outer = doc.nodes.InsertTextSection(
      outerBefore,
      new SwSectionData(SectionType.Content, "Outer"),
      undefined,
      outerAfter,
    );
    const left = doc.nodes.InsertTextSection(
      !joinPrev || retainLosingSection ? leftBefore : first,
      new SwSectionData(SectionType.Content, "Left edge"),
      undefined,
      first,
    );
    const section = doc.nodes.InsertTextSection(
      middle,
      new SwSectionData(SectionType.Content, "Entire selection"),
      undefined,
      middle,
    );
    const right = doc.nodes.InsertTextSection(
      last,
      new SwSectionData(SectionType.Content, "Right edge"),
      undefined,
      joinPrev || retainLosingSection ? rightAfter : last,
    );
    const original = trackSection(outer);
    const nestedChange = trackSection(section);
    const table = doc.GetIDocumentRedlineAccess().GetRedlineTable();
    const marks = doc.GetIDocumentMarkAccess();
    const suffixStart = new SwPosition(last, 6);
    const suffixEnd = new SwPosition(last, 8);
    const mark = new SwPaM(suffixEnd, suffixStart);
    const survivor = joinPrev ? last : first;
    const consumed = joinPrev ? first : last;
    const survivingSection = joinPrev ? right : left;
    const otherSection = joinPrev ? left : right;
    const originalNodes = doc.nodes.entries();
    const from = joinPrev ? 0 : 4;
    try {
      assert(marks.MakeBookmark(mark, "Retained suffix"));
      render(<WriterWorkbench view={view} isActive />);
      act(
        /** Rejects the clipped outer insertion from within two different child sections. @returns Nothing. */
        () => {
          select(shell, first, from, last, 5);
          expect(view.Execute(commands.rejectTrackedChange).status).toBe("executed");
        },
      );
      for (let repeat = 0; repeat < 2; ++repeat) {
        expect(doc.paragraphs.slice(1)).toEqual([
          outerBefore,
          leftBefore,
          survivor,
          rightAfter,
          outerAfter,
        ]);
        expect(survivor.GetText()).toBe(joinPrev ? " suffix" : "left suffix");
        expect(survivor.StartOfSectionNode()).toBe(survivingSection);
        expect(doc.nodes.indexOfOrUndefined(consumed)).toBeUndefined();
        expect(doc.nodes.indexOfOrUndefined(section)).toBeUndefined();
        expect(doc.nodes.indexOfOrUndefined(otherSection) !== undefined).toBe(retainLosingSection);
        expect(table.entries().length).toBeGreaterThan(0);
        expect(table.entries()).not.toContain(nestedChange);
        for (const range of table.entries()) {
          expect(range.Start().GetNode().StartOfSectionNode()).toBe(
            range.End().GetNode().StartOfSectionNode(),
          );
          expect(range.Start().compare(range.End())).toBeLessThan(0);
        }
        const remaining = marks.FindMark("Retained suffix");
        expect(remaining?.GetMarkStart().GetNode()).toBe(survivor);
        expect(remaining?.GetMarkStart().GetContentIndex()).toBe(from + 1);
        expect(remaining?.GetMarkEnd().GetContentIndex()).toBe(from + 3);
        act(
          /** Restores the old positions, owners, and tracked change. @returns Nothing. */
          () => expect(shell.Undo()).toBe(true),
        );
        expect(doc.nodes.entries()).toEqual(originalNodes);
        expect(first.StartOfSectionNode()).toBe(left);
        expect(last.StartOfSectionNode()).toBe(right);
        expect(first.GetText()).toBe("left rest");
        expect(last.GetText()).toBe("right suffix");
        expect(table.entries()).toEqual([original, nestedChange]);
        const restored = marks.FindMark("Retained suffix");
        expect(restored?.GetMarkStart().GetNode()).toBe(last);
        expect(restored?.GetMarkStart().GetContentIndex()).toBe(6);
        expect(restored?.GetMarkEnd().GetContentIndex()).toBe(8);
        if (repeat === 0)
          act(
            /** Applies the same native movement and section deletion again. @returns Nothing. */
            () => expect(shell.Redo()).toBe(true),
          );
      }
    } finally {
      cleanup();
      mark.Dispose();
      suffixEnd.Dispose();
      suffixStart.Dispose();
      doc.Dispose();
    }
  },
);

it("deletes across a named section and keeps a tracked suffix reviewable", /** Exercises ordinary Delete with recording off and a surviving insertion on the moved text. @returns Nothing. */ () => {
  const { view } = createWriterDocumentSession();
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const [first, last, after] = makeParagraphs(shell, [
    "left head",
    "right suffix",
    "right following",
  ]);
  assert(first && last && after);
  const section = doc.nodes.InsertTextSection(
    last,
    new SwSectionData(SectionType.Content, "Right"),
    undefined,
    after,
  );
  const start = new SwPosition(last, 6);
  const end = new SwPosition(after, 5);
  const original = new SwRangeRedline(
    new SwRedlineData(
      RedlineType.Insert,
      InsertRedlineAuthor("Retained author"),
      new DateTime(DateTime.SYSTEM),
      0,
      "",
    ),
    end,
    start,
  );
  const table = doc.GetIDocumentRedlineAccess().GetRedlineTable();
  table.Insert(original);
  try {
    render(<WriterWorkbench view={view} isActive />);
    const leading = screen.getByRole("textbox", { name: "Writer paragraph 2" });
    const trailing = screen.getByRole("textbox", { name: "Writer paragraph 3" });
    const leadText = document.createTreeWalker(leading, NodeFilter.SHOW_TEXT).nextNode();
    const trailText = document.createTreeWalker(trailing, NodeFilter.SHOW_TEXT).nextNode();
    assert(leadText && trailText);
    const selection = window.getSelection();
    assert(selection);
    selection.setBaseAndExtent(leadText, 4, trailText, 5);
    fireEvent(document, new Event("selectionchange"));
    const input = new InputEvent("beforeinput", {
      bubbles: true,
      cancelable: true,
      inputType: "deleteContentForward",
    });
    fireEvent(trailing, input);
    expect(input.defaultPrevented).toBe(true);
    expect(doc.paragraphs.slice(1)).toEqual([first, after]);
    expect(first.GetText()).toBe("left suffix");
    expect(after.StartOfSectionNode()).toBe(section);
    expect(table.entries()).toHaveLength(2);
    const [joined, retained] = table.entries();
    expect(joined?.Start().GetNode()).toBe(first);
    expect(joined?.Start().GetContentIndex()).toBe(5);
    expect(joined?.End().GetContentIndex()).toBe(first.Len());
    expect(retained?.Start().GetNode()).toBe(after);
    expect(retained?.Start().GetContentIndex()).toBe(0);
    expect(retained?.End().GetContentIndex()).toBe(5);
    act(
      /** Restores the independent change across the two original right paragraphs. @returns Nothing. */
      () => expect(shell.Undo()).toBe(true),
    );
    expect(table.entries()).toEqual([original]);
    expect(original.Start().GetNode()).toBe(last);
    expect(original.Start().GetContentIndex()).toBe(6);
    expect(original.End().GetNode()).toBe(after);
    act(
      /** Replays the range partition from its restored source. @returns Nothing. */
      () => expect(shell.Redo()).toBe(true),
    );
    expect(table.entries()).toEqual([joined, retained]);
  } finally {
    cleanup();
    end.Dispose();
    start.Dispose();
    doc.Dispose();
  }
});
