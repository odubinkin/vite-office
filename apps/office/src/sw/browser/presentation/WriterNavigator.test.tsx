/** @fileoverview Verifies native Writer Navigator content ownership, keyboard activation and physical page movement. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { HoriOrientation } from "../../../offapi/com/sun/star/text/HoriOrientation";
import { SfxInt16Item } from "../../../svl/inc/intitem";
import { RES_BREAK } from "../../inc/hintids";
import { SwFormatLayoutSplit } from "../../inc/fmtlsplt";
import { SwPaM, SwPosition } from "../../source/core/crsr/pam";
import { OutlineTrackingMode } from "../../source/uibase/utlui/navicfg";
import type { SwNavigatorHeadingCommand } from "../../source/uibase/utlui/content";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

it("tracks heading and bookmark priority in the native tdf159428 cursor sequence", /** Moves the real document cursor across bookmark ranges under headings and before the first heading. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const document = shell.GetDoc();
  const before = document.paragraphs[0];
  assert(before);
  before.SetText("Earlier bookmarked text");
  const first = document.nodes.MakeTextNode();
  first.SetText("H1");
  first.SetAttrOutlineLevel(1);
  const body = document.nodes.MakeTextNode();
  body.SetText("Bookmarked words after H1");
  const second = document.nodes.MakeTextNode();
  second.SetText("H1 mit Lesezeichen");
  second.SetAttrOutlineLevel(1);
  const marks = document.GetIDocumentMarkAccess();
  /** Attaches an expanded bookmark to an existing paragraph. @param node - Actual text node. @param name - Source case name. @returns Nothing. */
  function addBookmark(node: typeof first, name: string): void {
    const start = new SwPosition(node, 0);
    const end = new SwPosition(node, node.GetText().length);
    const selection = new SwPaM(end, start);
    try {
      marks.MakeBookmark(selection, name);
    } finally {
      selection.Dispose();
      end.Dispose();
      start.Dispose();
    }
  }
  addBookmark(before, "Lesezeichen 3");
  addBookmark(body, "Lesezeichen 1");
  addBookmark(second, "Lesezeichen 2");
  try {
    session.view.ToggleNavigator();
    render(<WriterWorkbench view={session.view} isActive />);
    const navigator = within(screen.getByRole("dialog", { name: "Navigator" }));
    const editor = screen.getByRole("textbox", { name: "Writer document text" });
    for (const [node, heading] of [
      [body, "H1"],
      [second, "H1 mit Lesezeichen"],
      [before, "Lesezeichen 3"],
    ] as const) {
      act(
        /** Transfers focus and the original selection to the document. @returns Nothing. */
        () => {
          editor.focus();
          const point = new SwPosition(node, 2);
          shell.SetCursor(point);
          point.Dispose();
        },
      );
      expect(navigator.getByRole("treeitem", { name: heading })).toHaveAttribute(
        "aria-selected",
        "true",
      );
      expect(navigator.getAllByRole("treeitem", { selected: true })).toHaveLength(1);
    }
    act(
      /** Keeps an explicitly focused tree entry selected during a document cursor update. @returns Nothing. */
      () => {
        navigator.getByRole("treeitem", { name: "Lesezeichen 3" }).focus();
        const point = new SwPosition(first, 0);
        shell.SetCursor(point);
        point.Dispose();
      },
    );
    expect(navigator.getByRole("treeitem", { name: "Lesezeichen 3" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    const tree = session.view.GetNavigator();
    tree.SetOutlineTracking(OutlineTrackingMode.Off);
    try {
      const point = new SwPosition(body, 1);
      act(
        /** Puts the cursor inside a bookmark under a disabled outline target. @returns Nothing. */
        () => shell.SetCursor(point),
      );
      point.Dispose();
      const bookmark = tree
        .GetContents()
        .find(
          /** Gets the native bookmark group. @param group - Navigator category. @returns Whether it owns bookmarks. */
          (group) => group.type === "bookmark",
        )
        ?.contents.find(
          /** Identifies the mark at the active cursor. @param entry - Original bookmark. @returns Whether it is the test target. */
          (entry) => entry.title === "Lesezeichen 1",
        );
      assert(bookmark);
      expect(tree.UpdateTracking()).toBe(bookmark.id);
      tree.SetContentTypeTracking("bookmark", false);
      expect(tree.UpdateTracking()).toBeUndefined();
    } finally {
      tree.SetContentTypeTracking("bookmark", true);
      tree.SetOutlineTracking(OutlineTrackingMode.Default);
    }
  } finally {
    cleanup();
    session.Close();
  }
});

it("tracks the actual table over its enclosing heading only in the matching root", /** Exercises table identity and headings root tracking using the live shell. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const document = shell.GetDoc();
  const heading = document.paragraphs[0];
  assert(heading);
  heading.SetText("Heading");
  heading.SetAttrOutlineLevel(1);
  const table = document.nodes.MakeTableNode("Document table", { width: 6000 });
  table.AddColumnWidth(6000);
  document.nodes.AppendTableRow(table, 1);
  try {
    const tree = session.view.GetNavigator();
    const entries = tree.GetContents();
    const tableId = entries.find(
      /** Resolves the tables content group. @param group - Native tree group. @returns Whether it owns tables. */
      (group) => group.type === "table",
    )?.contents[0]?.id;
    const headingId = entries.find(
      /** Resolves the headings content group. @param group - Native tree group. @returns Whether it owns outlines. */
      (group) => group.type === "outline",
    )?.contents[0]?.id;
    assert(tableId);
    assert(headingId);
    expect(tree.GotoContent(headingId)).toBe(true);
    expect(tree.SelectToContent(tableId)).toBe(true);
    expect(shell.GetCursor().GetPoint().GetNode() === heading).toBe(true);
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(heading.Len());
    expect(shell.GetCursor().GetMark().GetContentIndex()).toBe(0);
    expect(tree.GotoContent(tableId)).toBe(true);
    expect(tree.SelectToContent(headingId)).toBe(true);
    expect(shell.GetCursor().HasMark()).toBe(false);
    expect(tree.UpdateTracking()).toBe(tableId);
    expect(tree.UpdateTracking("outline")).toBe(headingId);
    expect(tree.UpdateTracking("bookmark")).toBeUndefined();
    tree.SetContentTypeTracking("table", false);
    try {
      expect(tree.UpdateTracking()).toBe(headingId);
      expect(tree.UpdateTracking("table")).toBeUndefined();
    } finally {
      tree.SetContentTypeTracking("table", true);
    }
    const tablePoint = new SwPosition(shell.GetCursor().GetPoint());
    try {
      expect(tree.GotoContent(headingId)).toBe(true);
      shell.SetCursor(tablePoint);
      expect(tree.UpdateTracking()).toBe(headingId);
    } finally {
      tablePoint.Dispose();
    }
  } finally {
    session.Close();
  }
});

it("edits and deletes native bookmarks through the Navigator toolbar and restores their ranges", /** Verifies cursor admission, the native dialog, grouped deletion and mark metadata. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const document = shell.GetDoc();
  const text = document.paragraphs[0];
  assert(text);
  text.SetText("Bookmarked words");
  const marks = document.GetIDocumentMarkAccess();
  marks.MakeMark(text, 0, "Earlier");
  const start = new SwPosition(text, 4);
  const end = new SwPosition(text, 10);
  const range = new SwPaM(end, start);
  const last = marks.MakeBookmark(range, "Last");
  range.Dispose();
  end.Dispose();
  start.Dispose();
  last.Hide(true);
  last.SetHideCondition("condition");
  try {
    const caret = new SwPosition(text, 4);
    shell.SetCursor(caret);
    caret.Dispose();
    session.view.ToggleNavigator();
    render(<WriterWorkbench view={session.view} isActive />);
    const navigator = within(screen.getByRole("dialog", { name: "Navigator" }));
    const row = navigator.getByRole("treeitem", { name: "Last" });
    fireEvent.click(row);
    // The pinned cursor scan falls through when the last bookmark was never activated.
    expect(navigator.queryByRole("button", { name: "Edit Bookmark" })).toBeNull();
    fireEvent.doubleClick(row);
    fireEvent.click(navigator.getByRole("button", { name: "Edit Bookmark" }));
    const dialog = within(screen.getByRole("dialog", { name: "Bookmark" }));
    expect(dialog.getByRole("option", { name: "Last" })).toHaveProperty("selected", true);
    const close = dialog.getAllByRole("button", { name: "Close" }).at(-1);
    assert(close);
    fireEvent.click(close);
    fireEvent.click(navigator.getByRole("button", { name: "Delete Bookmark" }));
    expect(marks.GetBookmarkNames()).toEqual(["Earlier"]);
    act(
      /** Restores the deleted ordinary bookmark. @returns Nothing. */
      () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    const restored = marks.FindMark("Last");
    expect(restored?.GetMarkStart().GetContentIndex()).toBe(4);
    expect(restored?.GetMarkEnd().GetContentIndex()).toBe(10);
    expect(restored?.GetHideCondition()).toBe("condition");
    expect(restored?.IsHidden()).toBe(true);
    const target = navigator.getByRole("treeitem", { name: "Last" });
    fireEvent.click(target);
    fireEvent.keyDown(target, { key: "Delete", shiftKey: true });
    expect(marks.GetBookmarkNames()).toEqual(["Earlier", "Last"]);
    fireEvent.keyDown(target, { key: "Delete" });
    expect(marks.GetBookmarkNames()).not.toContain("Last");
    act(
      /** Restores keyboard removal before exercising the category button. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    fireEvent.click(navigator.getByRole("treeitem", { name: "Bookmarks" }));
    fireEvent.click(navigator.getByRole("button", { name: "Delete All Bookmarks" }));
    expect(marks.GetBookmarkNames()).toEqual([]);
    act(
      /** Restores the entire category with one undo. @returns Nothing. */
      () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(marks.GetBookmarkNames()).toEqual(["Earlier", "Last"]);
    act(
      /** Reapplies the complete category removal. @returns Nothing. */
      () => {
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(marks.GetBookmarkNames()).toEqual([]);
  } finally {
    cleanup();
    session.Close();
  }
});

it("groups selected outline chapters and restores the selected heading identities", /** Exercises the heading-root range selection and original grouped command order. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const document = shell.GetDoc();
  const chapters = ["First", "Child", "Second", "Third"].map(
    /** Creates a body chapter or its one descendant. @param title - Heading text. @param index - Initial document order. @returns Attached heading. */
    (title, index) => {
      const heading = index === 0 ? document.paragraphs[0] : document.nodes.MakeTextNode();
      assert(heading);
      heading.SetText(title);
      heading.SetAttrOutlineLevel(index === 1 ? 2 : 1);
      return heading;
    },
  );
  try {
    session.view.ToggleNavigator();
    render(<WriterWorkbench view={session.view} isActive />);
    const navigator = within(screen.getByRole("dialog", { name: "Navigator" }));
    const tree = navigator.getByRole("tree");
    const first = navigator.getByRole("treeitem", { name: "First" });
    const child = navigator.getByRole("treeitem", { name: "Child" });
    const second = navigator.getByRole("treeitem", { name: "Second" });
    const third = navigator.getByRole("treeitem", { name: "Third" });
    fireEvent.click(first);
    fireEvent.click(second, { ctrlKey: true });
    expect(first).toHaveAttribute("aria-selected", "false");
    expect(tree).not.toHaveAttribute("aria-multiselectable");

    fireEvent.click(navigator.getByRole("button", { name: "Content Navigation View" }));
    expect(tree).toHaveAttribute("aria-multiselectable", "true");
    fireEvent.keyDown(second, { key: "a", ctrlKey: true });
    expect(first).toHaveAttribute("aria-selected", "true");
    expect(third).toHaveAttribute("aria-selected", "true");
    fireEvent.click(third);
    fireEvent.keyDown(third, { key: "a", ctrlKey: true });
    fireEvent.keyDown(third, { key: "ArrowDown" });
    expect(third).toHaveAttribute("aria-selected", "true");
    expect(first).toHaveAttribute("aria-selected", "false");
    expect(third).toHaveFocus();
    fireEvent.click(first);
    fireEvent.keyDown(first, { key: "ArrowDown", shiftKey: true });
    fireEvent.keyDown(child, { key: "ArrowDown", shiftKey: true });
    expect(first).toHaveAttribute("aria-selected", "true");
    expect(child).toHaveAttribute("aria-selected", "true");
    expect(second).toHaveAttribute("aria-selected", "true");
    expect(third).toHaveAttribute("aria-selected", "false");
    fireEvent.click(navigator.getByRole("button", { name: "Demote Outline Level" }));
    expect(child).toHaveAttribute("aria-selected", "false");
    expect(first).toHaveAttribute("aria-selected", "true");
    expect(second).toHaveAttribute("aria-selected", "true");
    expect(
      chapters.map(
        /** Reads the native levels independently of the rendered row depth. @param heading - Actual heading. @returns Current outline level. */
        (heading) => heading.GetAttrOutlineLevel(),
      ),
    ).toEqual([2, 3, 2, 1]);
    act(
      /** Undoes the complete outline group in one history step. @returns Nothing. */
      () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(
      chapters.map(
        /** Reads the restored levels. @param heading - Actual heading. @returns Restored outline level. */
        (heading) => heading.GetAttrOutlineLevel(),
      ),
    ).toEqual([1, 2, 1, 1]);
    fireEvent.click(first);
    fireEvent.click(second, { ctrlKey: true });
    fireEvent.click(navigator.getByRole("button", { name: "Move Heading Down" }));
    /** Reads the live outline order after each grouped history action. @returns Ordered chapter names. */
    function chapterOrder(): string[] {
      return document.paragraphs.map(
        /** Reads actual document text. @param paragraph - Current chapter node. @returns Heading title. */
        (paragraph) => paragraph.GetText(),
      );
    }
    expect(chapterOrder()).toEqual(["Third", "First", "Child", "Second"]);
    expect(first).toHaveAttribute("aria-selected", "true");
    expect(second).toHaveAttribute("aria-selected", "true");
    act(
      /** Restores both moved chapters in one history step. @returns Nothing. */
      () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(chapterOrder()).toEqual(["First", "Child", "Second", "Third"]);
    act(
      /** Replays the same ordered movement as one action. @returns Nothing. */
      () => {
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(chapterOrder()).toEqual(["Third", "First", "Child", "Second"]);
  } finally {
    cleanup();
    session.view.GetNavigator().SetRootType();
    session.Close();
  }
});

it.each([
  {
    fixture: "MoveChapterUpDown",
    levels: [1, 2, 2, 1, 3, 2, 2, 1, 2, 2],
    moves: [
      ["chapterup", 3, [3, 4, 5, 6, 0, 1, 2, 7, 8, 9]],
      ["chapterdown", 3, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]],
      ["chapterdown", 3, [0, 1, 2, 7, 8, 9, 3, 4, 5, 6]],
      ["chapterup", 3, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]],
      ["chapterup", 5, [0, 1, 2, 3, 5, 4, 6, 7, 8, 9]],
      ["chapterdown", 5, [0, 1, 2, 3, 6, 5, 4, 7, 8, 9]],
      ["chapterup", 4, [0, 1, 2, 3, 6, 4, 5, 7, 8, 9]],
      ["chapterup", 4, [0, 1, 2, 3, 4, 6, 5, 7, 8, 9]],
      ["chapterdown", 6, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]],
      ["chapterup", 1, [1, 0, 2, 3, 4, 5, 6, 7, 8, 9]],
      ["chapterdown", 1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]],
    ],
  },
  {
    fixture: "tdf164074",
    levels: [1, 2, 3, 4, 5, 5, 4, 5, 5, 3, 4, 5, 5, 4, 5, 5, 1, 2, 3, 4, 5, 5, 4, 5, 5],
    moves: [
      [
        "chapterup",
        16,
        [16, 17, 18, 19, 20, 21, 22, 23, 24, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
      ],
      [
        "chapterdown",
        16,
        [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
      ],
      [
        "chapterup",
        9,
        [0, 1, 9, 10, 11, 12, 13, 14, 15, 2, 3, 4, 5, 6, 7, 8, 16, 17, 18, 19, 20, 21, 22, 23, 24],
      ],
      [
        "chapterdown",
        9,
        [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
      ],
      [
        "chapterup",
        6,
        [0, 1, 2, 6, 7, 8, 3, 4, 5, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
      ],
      [
        "chapterdown",
        6,
        [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24],
      ],
    ],
  },
] as const)(
  "moves the native $fixture chapter sequences and restores each committed move",
  /** Ports the pinned Navigator chapter UI tests through the mounted browser toolbar. @param scenario - Upstream heading fixture and expected chapter order. @returns Nothing. */
  ({ levels, moves }) => {
    const session = createWriterDocumentSession();
    const shell = session.view.GetWrtShell();
    const document = shell.GetDoc();
    const headings = levels.map(
      /** Creates the upstream chapter fixture using real outline nodes. @param level - Outline level. @param index - Stable original order. @returns Actual heading. */
      (level, index) => {
        const heading = index === 0 ? document.paragraphs[0] : document.nodes.MakeTextNode();
        assert(heading);
        heading.SetText(`Chapter ${index}`);
        heading.SetAttrOutlineLevel(level);
        return heading;
      },
    );
    try {
      session.view.ToggleNavigator();
      render(<WriterWorkbench view={session.view} isActive />);
      const navigator = within(screen.getByRole("dialog", { name: "Navigator" }));
      const outlines = document.nodes.GetOutLineNds();
      /** Reads the sequence of identities in native outline order. @returns Fixture indexes. */
      function currentOrder(): number[] {
        return outlines.entries().map(
          /** Finds the immutable fixture index for the reordered node. @param node - Moved indexed heading. @returns Fixture index. */
          (node) => headings.indexOf(node),
        );
      }
      for (const [command, index, order] of moves) {
        const before = currentOrder();
        const row = navigator.getByRole("treeitem", { name: `Chapter ${index}` });
        fireEvent.click(row);
        fireEvent.click(
          navigator.getByRole("button", {
            name: command === "chapterup" ? "Move Heading Up" : "Move Heading Down",
          }),
        );
        expect(currentOrder()).toEqual(order);
        expect(row).toHaveAttribute("aria-selected", "true");
        expect(shell.GetCursor().GetPoint().GetNode()).toBe(headings[index]);
        act(
          /** Reverts the current move through native history. @returns Nothing. */
          () => {
            expect(shell.Undo()).toBe(true);
          },
        );
        expect(currentOrder()).toEqual(before);
        act(
          /** Replays the same chapter range through native history. @returns Nothing. */
          () => {
            expect(shell.Redo()).toBe(true);
          },
        );
        expect(currentOrder()).toEqual(order);
        expect(shell.GetCursor().GetPoint().GetNode()).toBe(headings[index]);
      }
    } finally {
      cleanup();
      session.Close();
    }
  },
);

it("keeps chapter body, table and bookmark identity and obeys the modifier for sublevels", /** Moves connected nodes and uses the same heading selection for grouped level changes. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const document = shell.GetDoc();
  const heading = document.paragraphs[0];
  assert(heading);
  heading.SetText("First");
  heading.SetAttrOutlineLevel(1);
  const body = document.nodes.MakeTextNode();
  body.SetText("Chapter body");
  const table = document.nodes.MakeTableNode("Chapter table", { width: 6000 });
  table.AddColumnWidth(6000);
  document.nodes.AppendTableRow(table, 1);
  const child = document.nodes.MakeTextNode();
  child.SetText("Child");
  child.SetAttrOutlineLevel(2);
  const peer = document.nodes.MakeTextNode();
  peer.SetText("Second");
  peer.SetAttrOutlineLevel(1);
  document.GetIDocumentMarkAccess().MakeMark(body, 2, "In chapter");
  const tree = session.view.GetNavigator();
  const id = tree.GetContents()[0]?.contents[0]?.id;
  assert(id);
  const command =
    /** Runs commands on the same selected original heading. @param action - Heading action. @param withChildren - Include the subtree. @returns Nothing. */
    (action: SwNavigatorHeadingCommand, withChildren = true) => {
      expect(tree.ExecCommand([id], action, withChildren)).toEqual([id]);
    };
  try {
    command("chapterdown", false);
    expect(document.paragraphs).toEqual([child, peer, heading, body]);
    expect(table.GetTableNode()?.GetIndex()).toBe(body.GetIndex() + 1);
    expect(document.GetIDocumentMarkAccess().GetBookmarks()[0]?.GetMarkStart().GetNode()).toBe(
      body,
    );
    expect(shell.Undo()).toBe(true);
    expect(document.paragraphs).toEqual([heading, body, child, peer]);
    command("chapterdown");
    expect(document.paragraphs).toEqual([peer, heading, body, child]);
    expect(shell.Undo()).toBe(true);
    child.SetAttrOutlineLevel(10);
    command("demote");
    expect(heading.GetAttrOutlineLevel()).toBe(1);
    command("demote", false);
    expect(heading.GetAttrOutlineLevel()).toBe(2);
    expect(child.GetAttrOutlineLevel()).toBe(10);
    command("promote", false);
    child.SetAttrOutlineLevel(2);
    command("demote");
    expect([heading.GetAttrOutlineLevel(), child.GetAttrOutlineLevel()]).toEqual([2, 3]);
    expect(shell.Undo()).toBe(true);
    expect([heading.GetAttrOutlineLevel(), child.GetAttrOutlineLevel()]).toEqual([1, 2]);
    expect(shell.Redo()).toBe(true);
    expect([heading.GetAttrOutlineLevel(), child.GetAttrOutlineLevel()]).toEqual([2, 3]);
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(heading);
  } finally {
    session.Close();
  }
});

it("retains native Navigator expansion and activates live headings, tables and bookmarks", /** Drives the actual child-window command and registered content owners. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const document = shell.GetDoc();
  const first = document.paragraphs[0];
  assert(first);
  first.SetText("Chapter title");
  first.SetAttrOutlineLevel(1);
  const second = document.nodes.MakeTextNode();
  second.SetText("Chapter details");
  second.SetAttrOutlineLevel(2);
  const tail = document.nodes.MakeTextNode();
  tail.SetText("Body text");
  const at = new SwPosition(tail, 0);
  const table = document.InsertTable(
    { mnInsMode: 0, mnRowsToRepeat: 0 },
    at,
    1,
    1,
    HoriOrientation.FULL,
    null,
    null,
    false,
    true,
    "Summary table",
  );
  at.Dispose();
  assert(table);
  const marks = document.GetIDocumentMarkAccess();
  marks.MakeMark(second, 8, "Draft bookmark");
  const tree = session.view.GetNavigator();
  const originalBookmark = tree
    .GetContents()
    .find(
      /** Finds the native bookmark root. @param group - Existing content root. @returns Whether bookmarks. */ (
        group,
      ) => group.type === "bookmark",
    )?.contents[0];
  assert(originalBookmark);
  try {
    render(<WriterWorkbench view={session.view} isActive />);
    const modified = session.docShell.IsModified();
    act(
      /** Opens the original View Navigator command. @returns Nothing. */ () => {
        expect(session.view.Execute(WRITER_COMMAND_IDS.toggleNavigator).status).toBe("executed");
      },
    );
    const navigator = screen.getByRole("dialog", { name: "Navigator" });
    const contents = within(navigator).getByRole("tree", { name: "Document content" });
    const level = within(navigator).getByRole("button", { name: "Show Up to Outline Level" });
    expect(within(contents).getByRole("treeitem", { name: "Chapter title" })).toHaveAttribute(
      "aria-level",
      "2",
    );
    expect(within(contents).getByRole("treeitem", { name: "Chapter details" })).toHaveAttribute(
      "aria-level",
      "3",
    );
    fireEvent.click(level);
    fireEvent.click(screen.getByRole("menuitemradio", { name: "1" }));
    expect(within(contents).queryByRole("treeitem", { name: "Chapter details" })).toBeNull();
    fireEvent.click(within(contents).getByRole("treeitem", { name: "Headings" }));
    fireEvent.click(within(navigator).getByRole("button", { name: "Close Navigator" }));
    expect(screen.queryByRole("dialog", { name: "Navigator" })).toBeNull();
    act(
      /** Restores the retained Navigator child window. @returns Nothing. */ () => {
        session.view.ToggleNavigator();
      },
    );
    expect(within(contents).getByRole("treeitem", { name: "Headings" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    fireEvent.click(level);
    const checkedLevel = screen.getByRole("menuitemradio", { name: "1", checked: true });
    fireEvent.keyDown(checkedLevel, { key: "Escape" });
    expect(level).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(within(contents).getByRole("treeitem", { name: "Headings" }));
    fireEvent.click(level);
    fireEvent.click(screen.getByRole("menuitemradio", { name: "10" }));
    fireEvent.doubleClick(within(contents).getByRole("treeitem", { name: "Chapter details" }));
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(second);
    fireEvent.doubleClick(within(contents).getByRole("treeitem", { name: "Summary table" }));
    expect(shell.GetCursor().GetPoint().GetNode().FindTableNode()?.GetTable()).toBe(table);
    const bookmark = within(contents).getByRole("treeitem", { name: "Draft bookmark" });
    fireEvent.click(bookmark);
    fireEvent.keyDown(bookmark, { key: "Enter" });
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(second);
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(8);
    expect(session.docShell.IsModified()).toBe(modified);
    act(
      /** Renames the existing bookmark without retaining a copied navigation graph. @returns Nothing. */ () => {
        expect(marks.RenameMark("Draft bookmark", "Final bookmark")).toBe(true);
      },
    );
    expect(tree.GotoContent(originalBookmark.id)).toBe(true);
    expect(within(contents).getByRole("treeitem", { name: "Final bookmark" })).toBeInTheDocument();
  } finally {
    cleanup();
    session.Close();
  }
});

it("goes to the first row of a follow table on its physical page", /** Uses actual table fragments and registered cell positions. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const document = shell.GetDoc();
  const table = document.nodes.MakeTableNode("Split table", { width: 6000 });
  table.AddColumnWidth(6000);
  document.nodes.AppendTableRow(table, 1);
  document.nodes.AppendTableRow(table, 1);
  table.SetRowsToRepeat(0);
  const split = new SwFormatLayoutSplit(true);
  table.GetFrameFormat().SetFormatAttr(split);
  split.Dispose();
  try {
    const layout = session.view.GetLayout().Format(
      document.paragraphs.map(
        /** Supplies a single physical line for actual body paragraphs. @param node - Body paragraph. @returns Formatter input. */
        (node) => ({
          id: String(node.GetIndex()),
          lines: [{ start: 0, end: node.GetText().length, height: 240 }],
        }),
      ),
      document.GetPageDesc().GetValue(),
      undefined,
      document.GetLineNumberInfo().QueryValue(),
      0,
      [{ tableName: table.GetName(), rowHeights: [9000, 9000] }],
    );
    expect(layout.pages[1]?.tableFrames[0]?.firstRow).toBe(1);
    const tree = session.view.GetNavigator();
    expect(tree.GotoPage(2)).toBe(true);
    expect(shell.GetCursor().GetPoint().GetNode().GetTableBox()?.GetUpper()).toBe(
      table.GetTabLines()[1],
    );
    expect(tree.GetPageState().current).toBe(2);
  } finally {
    session.Close();
  }
});

it("uses the current formatted physical pages and exact follow cursor offsets", /** Shapes two actual pages and moves the original Writer cursor. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const document = shell.GetDoc();
  const body = document.paragraphs[0];
  assert(body);
  body.SetText("Page one");
  const second = document.nodes.MakeTextNode();
  second.SetText("Page two");
  const before = new SfxInt16Item(RES_BREAK, 4);
  second.SetAttr(before);
  before.Dispose();
  try {
    const layout = session.view.GetLayout();
    layout.Format(
      [
        { id: "first", lines: [{ start: 0, end: 8, height: 300 }] },
        { id: "second", lines: [{ start: 0, end: 8, height: 300 }] },
      ],
      document.GetPageDesc().GetValue(),
      undefined,
      document.GetLineNumberInfo().QueryValue(),
    );
    const tree = session.view.GetNavigator();
    expect(tree.GetPageState()).toEqual({ count: 2, current: 1 });
    expect(tree.GotoPage(3)).toBe(false);
    expect(tree.GotoPage(2)).toBe(true);
    expect(tree.GetPageState()).toEqual({ count: 2, current: 2 });
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(second);
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(0);
  } finally {
    session.Close();
  }
});

it("collapses other top-level headings only while focused outline tracking follows a new row", /** Verifies the native focused expansion policy on the mounted tree. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const document = shell.GetDoc();
  const first = document.paragraphs[0];
  assert(first);
  const child = document.nodes.MakeTextNode();
  const second = document.nodes.MakeTextNode();
  const secondChild = document.nodes.MakeTextNode();
  for (const [node, title, depth] of [
    [first, "Chapter A", 1],
    [child, "Section A", 2],
    [second, "Chapter B", 1],
    [secondChild, "Section B", 2],
  ] as const) {
    node.SetText(title);
    node.SetAttrOutlineLevel(depth);
  }
  const tree = session.view.GetNavigator();
  try {
    session.view.ToggleNavigator();
    render(<WriterWorkbench view={session.view} isActive />);
    const navigator = within(screen.getByRole("dialog", { name: "Navigator" }));
    const editor = screen.getByRole("textbox", { name: "Writer document text" });
    /** Places the focused document cursor on a specific heading. @param node - Existing heading. @returns Nothing. */
    function track(node: typeof child): void {
      act(
        /** Uses the native shell to notify the mounted Navigator. @returns Nothing. */
        () => {
          editor.focus();
          const point = new SwPosition(node, 1);
          shell.SetCursor(point);
          point.Dispose();
        },
      );
    }
    track(child);
    expect(navigator.getByRole("treeitem", { name: "Section B" })).toBeVisible();
    const chapterA = navigator.getByRole("treeitem", { name: "Chapter A" });
    fireEvent.contextMenu(chapterA, { clientX: 12, clientY: 24 });
    fireEvent.mouseDown(screen.getByRole("menuitem", { name: "Outline Tracking" }));
    const focus = screen.getByRole("menuitemradio", { name: "Focus" });
    expect(screen.getByRole("menuitemradio", { name: "Default" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    fireEvent.click(focus);
    expect(chapterA).toHaveFocus();
    track(secondChild);
    expect(chapterA).toHaveAttribute("aria-expanded", "false");
    expect(navigator.queryByRole("treeitem", { name: "Section A" })).toBeNull();
    expect(navigator.getByRole("treeitem", { name: "Section B", selected: true })).toBeVisible();
    track(child);
    expect(chapterA).toHaveAttribute("aria-expanded", "true");
    expect(navigator.queryByRole("treeitem", { name: "Section B" })).toBeNull();
    expect(navigator.getByRole("treeitem", { name: "Section A", selected: true })).toBeVisible();
  } finally {
    tree.SetOutlineTracking(OutlineTrackingMode.Default);
    cleanup();
    session.Close();
  }
});

it("runs the native Navigator context actions for outline branches and bookmark rows", /** Drives the mounted native handlers with heading, table and bookmark content. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell();
  const document = shell.GetDoc();
  const first = document.paragraphs[0];
  assert(first);
  first.SetText("Chapter");
  first.SetAttrOutlineLevel(1);
  const child = document.nodes.MakeTextNode();
  child.SetText("Section");
  child.SetAttrOutlineLevel(2);
  const table = document.nodes.MakeTableNode("Reference table", { width: 6000 });
  table.AddColumnWidth(6000);
  document.nodes.AppendTableRow(table, 1);
  const marks = document.GetIDocumentMarkAccess();
  marks.MakeMark(child, 2, "Reference");
  const tree = session.view.GetNavigator();
  const previousLevel = tree.GetOutlineLevel();
  try {
    session.view.ToggleNavigator();
    render(<WriterWorkbench view={session.view} isActive />);
    const navigator = within(screen.getByRole("dialog", { name: "Navigator" }));
    /** Gets the active Navigator context popup. @returns Queries scoped to the menu. */
    function context() {
      return within(screen.getByRole("menu", { name: "Navigator context menu" }));
    }
    const chapter = navigator.getByRole("treeitem", { name: "Chapter" });
    const headings = navigator.getByRole("treeitem", { name: "Headings" });
    const depth = navigator.getByRole("button", { name: "Show Up to Outline Level" });

    fireEvent.contextMenu(chapter);
    expect(
      context()
        .getAllByRole("menuitem")
        .map(
          /** Reads the actual native projection order. @param item - Rendered action or submenu. @returns Its visible text. */
          (item) => item.textContent?.replace(/›$/u, ""),
        ),
    ).toEqual([
      "Collapse All",
      "Go to",
      "Move Heading Up",
      "Move Heading Down",
      "Promote Outline Level",
      "Demote Outline Level",
      "Outline Tracking",
      "Show Up to Outline Level",
      "Collapse All Categories",
    ]);
    fireEvent.click(context().getByRole("menuitem", { name: "Collapse All" }));
    expect(chapter).toHaveFocus();
    expect(navigator.queryByRole("treeitem", { name: "Section" })).toBeNull();
    fireEvent.contextMenu(headings);
    fireEvent.click(context().getByRole("menuitem", { name: "Expand All" }));
    expect(navigator.getByRole("treeitem", { name: "Section" })).toBeVisible();

    fireEvent.contextMenu(headings);
    fireEvent.mouseDown(context().getByRole("menuitem", { name: "Show Up to Outline Level" }));
    const depthOne = context().getByRole("menuitemradio", { name: "1" });
    fireEvent.click(depthOne);
    expect(tree.GetOutlineLevel()).toBe(1);
    fireEvent.click(depth);
    const checkedLevel = screen.getByRole("menuitemradio", { name: "1", checked: true });
    fireEvent.keyDown(checkedLevel, { key: "Escape" });
    expect(depth).toHaveAttribute("aria-expanded", "false");
    expect(navigator.queryByRole("treeitem", { name: "Section" })).toBeNull();
    fireEvent.click(depth);
    fireEvent.click(screen.getByRole("menuitemradio", { name: "2" }));
    expect(navigator.getByRole("treeitem", { name: "Section" })).toBeVisible();

    fireEvent.contextMenu(navigator.getByRole("treeitem", { name: "Reference table" }));
    fireEvent.click(context().getByRole("menuitem", { name: "Go to" }));
    expect(shell.GetCursor().GetPoint().GetNode().FindTableNode()?.GetTable()).toBe(table);

    fireEvent.contextMenu(navigator.getByRole("treeitem", { name: "Reference" }));
    expect(context().queryByRole("menuitem", { name: "Delete All Bookmarks" })).toBeNull();
    fireEvent.click(context().getByRole("menuitem", { name: "Delete Bookmark" }));
    expect(marks.GetBookmarks()).toHaveLength(0);
    act(
      /** Restores the deleted bookmark through ordinary document undo. @returns Nothing. */
      () => {
        session.view.Execute(WRITER_COMMAND_IDS.undo);
      },
    );
    expect(marks.GetBookmarks()).toHaveLength(1);
    fireEvent.contextMenu(navigator.getByRole("treeitem", { name: "Bookmarks" }));
    expect(context().getByRole("menuitem", { name: "Delete All Bookmarks" })).toBeVisible();
    fireEvent.click(context().getByRole("menuitem", { name: "Collapse All Categories" }));
    expect(headings).toHaveAttribute("aria-expanded", "false");
    expect(navigator.getByRole("treeitem", { name: "Bookmarks" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  } finally {
    tree.SetOutlineLevel(previousLevel);
    cleanup();
    session.Close();
  }
});

it("sorts only the chosen category, flattening headings without changing their document order", /** Uses the native context checkbox and checks the displayed order, focus and heading actions. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const document = session.view.GetWrtShell().GetDoc();
  const first = document.paragraphs[0];
  assert(first);
  const child = document.nodes.MakeTextNode();
  const last = document.nodes.MakeTextNode();
  for (const [paragraph, title, depth] of [
    [first, "Chapter 10", 1],
    [child, "Chapter 3", 2],
    [last, "Chapter 2", 1],
  ] as const) {
    paragraph.SetText(title);
    paragraph.SetAttrOutlineLevel(depth);
  }
  const tree = session.view.GetNavigator();
  const marks = document.GetIDocumentMarkAccess();
  marks.MakeMark(first, 0, "Bookmark 10");
  marks.MakeMark(last, 0, "Bookmark 2");
  /** Reads and selects the category's native sort checkbox. @param category - Tree category. @param checked - Expected sort state. @returns Nothing. */
  function toggleSort(category: HTMLElement, checked: boolean): void {
    fireEvent.contextMenu(category);
    const choice = screen.getByRole("menuitemcheckbox", { name: "Display Alphabetically" });
    expect(choice).toHaveAttribute("aria-checked", String(checked));
    fireEvent.click(choice);
  }
  try {
    session.view.ToggleNavigator();
    render(<WriterWorkbench view={session.view} isActive />);
    const navigator = within(screen.getByRole("dialog", { name: "Navigator" }));
    const category = navigator.getByRole("treeitem", { name: "Headings" });
    const nested = navigator.getByRole("treeitem", { name: "Chapter 3" });
    expect(nested).toHaveAttribute("aria-level", "3");
    toggleSort(category, false);
    expect(category).toHaveFocus();
    expect(navigator.getAllByRole("treeitem", { name: /^Chapter /u })).toEqual([
      navigator.getByRole("treeitem", { name: "Chapter 2" }),
      nested,
      navigator.getByRole("treeitem", { name: "Chapter 10" }),
    ]);
    expect(nested).toHaveAttribute("aria-level", "2");
    expect(navigator.getAllByRole("treeitem", { name: /^Bookmark [0-9]/u })).toEqual([
      navigator.getByRole("treeitem", { name: "Bookmark 10" }),
      navigator.getByRole("treeitem", { name: "Bookmark 2" }),
    ]);
    fireEvent.contextMenu(nested);
    expect(screen.queryByRole("menuitem", { name: "Move Heading Up" })).toBeNull();
    expect(screen.queryByRole("menuitemcheckbox", { name: "Display Alphabetically" })).toBeNull();
    fireEvent.keyDown(screen.getByRole("menu", { name: "Navigator context menu" }), {
      key: "Escape",
    });
    toggleSort(category, true);
    expect(nested).toHaveAttribute("aria-level", "3");
    expect(document.paragraphs).toEqual([first, child, last]);
  } finally {
    cleanup();
    tree.SetAlphabeticSort("outline", false);
    session.Close();
  }
});

it("keeps recursive keypad disclosure inside the active Navigator chapter", /** Verifies the single-root collapse boundary, range reset and expansion depth. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const doc = session.view.GetWrtShell().GetDoc();
  const tree = session.view.GetNavigator();
  const originalRoot = tree.GetRootType();
  try {
    for (const [index, level] of [1, 2, 3, 1, 2].entries()) {
      const node = index ? doc.nodes.MakeTextNode() : doc.paragraphs[0];
      assert(node);
      node.SetText("Heading " + index);
      node.SetAttrOutlineLevel(level);
    }
    session.view.ToggleNavigator();
    render(<WriterWorkbench view={session.view} isActive />);
    const nav = within(screen.getByRole("dialog", { name: "Navigator" }));
    const first = nav.getByRole("treeitem", { name: "Heading 0" });
    const nested = nav.getByRole("treeitem", { name: "Heading 1" });
    act(
      /** Focuses the nested heading before entering root mode. @returns Nothing. */ () =>
        nested.focus(),
    );
    fireEvent.click(nested);
    fireEvent.keyDown(nested, { key: "Enter", ctrlKey: true });
    fireEvent.keyDown(nested, { key: "-", code: "NumpadSubtract", ctrlKey: true });
    expect(first).toHaveFocus();
    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(nav.queryByRole("treeitem", { name: "Heading 1" })).toBeNull();
    expect(nav.getByRole("treeitem", { name: "Heading 4" })).toBeVisible();
    fireEvent.keyDown(first, { key: "+", code: "NumpadAdd" });
    expect(nav.getByRole("treeitem", { name: "Heading 1" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(nav.queryByRole("treeitem", { name: "Heading 2" })).toBeNull();
    fireEvent.keyDown(first, { key: "+", code: "NumpadAdd", ctrlKey: true });
    expect(nav.getByRole("treeitem", { name: "Heading 2" })).toBeVisible();
    expect(nav.getAllByRole("treeitem", { selected: true })).toEqual([first]);
    fireEvent.keyDown(first, { key: "ArrowRight", altKey: true });
    expect(first).toHaveFocus();
  } finally {
    cleanup();
    tree.SetRootType(originalRoot);
    session.Close();
  }
});

it("uses the active heading for root, subtree and chapter keyboard commands", /** Exercises the same native operations as the heading tools. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell(),
    doc = shell.GetDoc();
  const first = doc.paragraphs[0],
    child = doc.nodes.MakeTextNode(),
    second = doc.nodes.MakeTextNode();
  assert(first);
  first.SetText("First");
  first.SetAttrOutlineLevel(1);
  child.SetText("Child");
  child.SetAttrOutlineLevel(2);
  second.SetText("Second");
  second.SetAttrOutlineLevel(1);
  try {
    session.view.ToggleNavigator();
    render(<WriterWorkbench view={session.view} isActive />);
    const nav = within(screen.getByRole("dialog", { name: "Navigator" }));
    const row = nav.getByRole("treeitem", { name: "First" });
    act(/** Gives the row native focus. @returns Nothing. */ () => row.focus());
    fireEvent.click(row);
    expect(row).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(row, { key: "Enter", ctrlKey: true });
    expect(row).toHaveAttribute("aria-selected", "true");
    expect(row).toHaveAttribute("tabindex", "0");
    expect(nav.getByRole("tree")).toHaveAttribute("aria-multiselectable", "true");
    fireEvent.keyDown(row, { key: " ", ctrlKey: true });
    fireEvent.keyDown(row, { key: " ", shiftKey: true });
    fireEvent.keyDown(row, { key: "*", code: "NumpadMultiply", ctrlKey: true });
    fireEvent.keyDown(row, { key: "Enter", ctrlKey: true });
    expect(row).toHaveAttribute("aria-selected", "false");
    expect(row).toHaveAttribute("aria-expanded", "true");
    expect(nav.getByRole("tree")).toHaveAttribute("aria-multiselectable", "true");
    fireEvent.keyDown(row, { key: " ", ctrlKey: true });
    fireEvent.keyDown(row, { key: "*", code: "NumpadMultiply", ctrlKey: true });
    expect(row).toHaveAttribute("aria-expanded", "false");
    expect(row).toBeVisible();
    expect(nav.queryByRole("treeitem", { name: "Child" })).toBeNull();
    fireEvent.keyDown(row, { key: "*", code: "NumpadMultiply", ctrlKey: true });
    expect(nav.getByRole("treeitem", { name: "Child" })).toBeVisible();
    fireEvent.keyDown(row, { key: "ArrowRight", ctrlKey: true, shiftKey: true });
    expect(first.GetAttrOutlineLevel()).toBe(2);
    expect(child.GetAttrOutlineLevel()).toBe(2);
    fireEvent.keyDown(row, { key: "ArrowLeft", ctrlKey: true, shiftKey: true });
    expect(first.GetAttrOutlineLevel()).toBe(1);
    fireEvent.keyDown(row, { key: "ArrowDown", ctrlKey: true });
    expect(
      doc.paragraphs.map(
        /** Reads live order. @param node - Heading. @returns Text. */ (node) => node.GetText(),
      ),
    ).toEqual(["Second", "First", "Child"]);
    fireEvent.keyDown(row, { key: "ArrowUp", ctrlKey: true });
    expect(doc.paragraphs[0]).toBe(first);
    fireEvent.keyDown(row, { key: "Enter", ctrlKey: true });
    expect(nav.getByRole("tree")).not.toHaveAttribute("aria-multiselectable");
  } finally {
    cleanup();
    session.Close();
  }
});

it("keeps heading and bookmark actions read-only when the document is locked", /** Checks keyboard, toolbar and popup admission. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const shell = session.view.GetWrtShell(),
    doc = shell.GetDoc(),
    heading = doc.paragraphs[0];
  assert(heading);
  heading.SetText("Read only");
  heading.SetAttrOutlineLevel(1);
  const marks = doc.GetIDocumentMarkAccess();
  marks.MakeMark(heading, 1, "Kept");
  try {
    shell.GetViewOptions().SetReadonly(true);
    session.view.ToggleNavigator();
    render(<WriterWorkbench view={session.view} isActive />);
    const nav = within(screen.getByRole("dialog", { name: "Navigator" }));
    const row = nav.getByRole("treeitem", { name: "Read only" });
    fireEvent.click(row);
    fireEvent.keyDown(row, { key: "ArrowRight", ctrlKey: true });
    expect(heading.GetAttrOutlineLevel()).toBe(1);
    expect(nav.getByRole("button", { name: "Demote Outline Level" })).toBeDisabled();
    const mark = nav.getByRole("treeitem", { name: "Kept" });
    fireEvent.click(mark);
    fireEvent.keyDown(mark, { key: "Delete" });
    expect(marks.GetBookmarkNames()).toEqual(["Kept"]);
    expect(nav.queryByRole("button", { name: "Delete Bookmark" })).toBeNull();
    fireEvent.contextMenu(mark);
    expect(screen.queryByRole("menuitem", { name: "Delete Bookmark" })).toBeNull();
  } finally {
    cleanup();
    session.Close();
  }
});

it("keeps the body anchor out of the editing range at a document-leading table", /** Checks native UpdateCursor after Shift activation cannot step left. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  try {
    const shell = session.view.GetWrtShell();
    const doc = shell.GetDoc();
    const body = doc.paragraphs[0];
    assert(body);
    body.SetText("After");
    const table = doc.nodes.MakeTableNodeBefore(body, "Leading", { width: 4000 });
    table.AddColumnWidth(4000);
    const cell = doc.nodes.AppendTableRow(table, 1).GetTabBoxes()[0]?.GetParagraphs()[0];
    assert(cell);
    cell.SetText("Cell");
    const anchor = new SwPosition(body, 3);
    shell.SetCursor(anchor);
    anchor.Dispose();
    const tree = session.view.GetNavigator();
    const id = tree.GetContents().find(
      /** Finds the table group. @param group - Navigator group. @returns Whether it lists tables. */
      (group) => group.type === "table",
    )?.contents[0]?.id;
    assert(id);
    expect(tree.SelectToContent(id)).toBe(true);
    expect(shell.IsTableMode()).toBe(true);
    expect(shell.GetCursor().HasMark()).toBe(false);
    expect(shell.getShellCursor().GetPoint().GetNode() === cell).toBe(true);
    expect(shell.getShellCursor().GetMark().GetNode() === body).toBe(true);
    expect(shell.getShellCursor().GetMark().GetContentIndex()).toBe(3);
    expect(tree.GotoContent(id)).toBe(true);
    expect(shell.IsTableMode()).toBe(false);
  } finally {
    session.Close();
  }
});
