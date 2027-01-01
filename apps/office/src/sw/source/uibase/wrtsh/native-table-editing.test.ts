/** @fileoverview Verifies real table text sections use Writer cursor, input, history and presentation owners without upstream execution. */
import { describe, expect, it, vi } from "vitest";
import { SwDoc } from "../../core/doc/doc";
import { RedlineFlags } from "../../../inc/IDocumentRedlineAccess";
import { GetRedlineMerge } from "../../core/text/redlnitr";
import { SwTextNode } from "../../core/txtnode/ndtxt";
import { SwDocShell } from "../app/docsh";

import { SwEditWin } from "../docvw/edtwin";
import { createDocument } from "../../../../sfx2/source/doc/objsh";
import { WriterViewProjection } from "../../../browser/presentation/writer-view-projection";
import { SwView } from "../uiview/view";

/** Requires an actual owner. @param value - Optional node. @returns Owner. */
function required<T>(value: T | undefined): T {
  if (value === undefined) throw new Error("Missing native table fixture");
  return value;
}
/** Creates real adjacent cells and a separate body owner. @returns Graph and edit owners. */
function fixture() {
  const doc = new SwDoc(),
    body = required(doc.paragraphs[0]);
  body.SetText("body");
  const table = doc.nodes.MakeTableNode("Table1", {}, body);
  table.AddColumnWidth(3000);
  table.AddColumnWidth(3000);
  const row = doc.nodes.AppendTableRow(table, 2),
    box = required(row.GetTabBoxes()[0]),
    neighborBox = required(row.GetTabBoxes()[1]);
  const node = required(box.GetParagraphs()[0]),
    neighbor = required(neighborBox.GetParagraphs()[0]);
  node.SetText("abcd");
  neighbor.SetText("neighbor");
  const metadata = createDocument({ id: "native-table", suiteId: "writer", title: "Table" }),
    shell = new SwView(new SwDocShell(doc, metadata)).GetWrtShell(),
    invalidate = vi.fn(),
    edit = new SwEditWin(shell.GetView(), invalidate);
  return { doc, body, table, box, neighborBox, node, neighbor, metadata, shell, edit, invalidate };
}
/** Sets literal actual-node coordinates. @param owner - Fixture. @param offset - Point offset. @param mark - Optional fixed offset. @returns Nothing. */
function select(owner: ReturnType<typeof fixture>, offset: number, mark?: number) {
  expect(
    owner.edit.SetSelection({
      point: { nodeIndex: owner.node.GetIndex(), contentIndex: offset },
      ...(mark === undefined
        ? {}
        : { mark: { nodeIndex: owner.node.GetIndex(), contentIndex: mark } }),
    }),
  ).toBe(true);
}

describe("native table cell editing owners", /** Registers real-owner table editing contracts. @returns Nothing. */ () => {
  it("groups ordinary cell typing and restores its actual cursor through Undo/Redo", /** Checks the common input/history and notification owners. @returns Nothing. */ () => {
    const owner = fixture(),
      { doc, node, shell, edit } = owner,
      insert = vi.spyOn(node, "InsertText");
    select(owner, 2);
    expect(edit.InsertText("X")).toBe(true);
    expect(edit.InsertText("Y")).toBe(true);
    expect(node.GetText()).toBe("abXYcd");
    expect(
      insert.mock.calls.map(
        /** Reads native input modes. @param call - Actual insertion. @returns Mode. */ (call) =>
          call[2],
      ),
    ).toEqual([1, 1]);
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
    expect(owner.invalidate).toHaveBeenCalledTimes(2);
    expect(edit.Undo()).toBe(true);
    expect(node.GetText()).toBe("abcd");
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(node);
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(2);
    expect(edit.Redo()).toBe(true);
    expect(node.GetText()).toBe("abXYcd");
    expect(doc.paragraphs).toEqual([owner.body]);
    expect(owner.neighbor.GetText()).toBe("neighbor");
    shell.Close();
  });
  it.each([false, true])(
    "uses native mode5 for directional cell selection reverse=%s",
    /** Checks raw deletion and selected insertion history. @param reverse - Point before mark. @returns Nothing. */ (
      reverse,
    ) => {
      const owner = fixture(),
        { node, edit, shell } = owner;
      node.SetHyperlink(1, 3, { url: "https://cell.example/" });
      const insert = vi.spyOn(node, "InsertText");
      select(owner, reverse ? 1 : 3, reverse ? 3 : 1);
      expect(edit.ReplaceSelection("XY")).toBe(true);
      expect(node.GetText()).toBe("aXYd");
      expect(insert.mock.calls[0]?.[2]).toBe(5);
      for (let cycle = 0; cycle < 2; cycle++) {
        expect(edit.Undo()).toBe(true);
        expect(node.GetText()).toBe("abcd");
        expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(reverse ? 1 : 3);
        expect(shell.GetCursor().GetMark().GetContentIndex()).toBe(reverse ? 3 : 1);
        expect(node.GetpSwpHints()?.Count()).toBe(1);
        expect(edit.Redo()).toBe(true);
        expect(node.GetText()).toBe("aXYd");
      }
      shell.Close();
    },
  );
  it("ignores composition updates denied by cell protection", /** Checks that rejected input has no undo effect. @returns Nothing. */ () => {
    const owner = fixture();
    try {
      select(owner, 1);
      expect(owner.shell.ProtectCells()).toBe(true);
      select(owner, 1);
      expect(owner.shell.HasReadonlySel()).toBe(true);
      const count = owner.doc.GetUndoManager().GetUndoActionCount();
      owner.edit.StartExtTextInput();
      owner.edit.UpdateExtTextInput("draft");
      owner.edit.UpdateExtTextInput("中");
      expect(owner.edit.EndExtTextInput()).toBe(false);
      expect(owner.doc.GetUndoManager().GetUndoActionCount()).toBe(count);
      expect(owner.node.GetText()).toBe("abcd");
      expect(owner.shell.UnProtectCells()).toBe(true);
      owner.edit.UpdateExtTextInput("中");
      expect(owner.edit.EndExtTextInput()).toBe(true);
      expect(owner.node.GetText()).toBe("a中bcd");
    } finally {
      owner.shell.Close();
    }
  });
  it("commits composition once through the same cell shell", /** Checks composition owns no transient document mutation. @returns Nothing. */ () => {
    const owner = fixture();
    select(owner, 1);
    owner.edit.StartExtTextInput();
    owner.edit.UpdateExtTextInput("draft");
    owner.edit.UpdateExtTextInput("中");
    expect(owner.node.GetText()).toBe("abcd");
    expect(owner.doc.GetUndoManager().GetUndoActionCount()).toBe(0);
    expect(owner.edit.EndExtTextInput()).toBe(true);
    expect(owner.node.GetText()).toBe("a中bcd");
    expect(owner.doc.GetUndoManager().GetUndoActionCount()).toBe(1);
    expect(owner.edit.Undo()).toBe(true);
    expect(owner.node.GetText()).toBe("abcd");
    owner.shell.Close();
  });
  it.each(["backward", "forward"])(
    "reads split/join cell nodes from their section, direction=%s",
    /** Checks structural edit and history update the single node-array owner. @param direction - Join direction. @returns Nothing. */ (
      direction,
    ) => {
      const owner = fixture();
      select(owner, 2);
      expect(owner.edit.SplitNode()).toBe(true);
      const trailing = required(owner.box.GetParagraphs()[1]);
      expect(owner.box.GetParagraphs()).toEqual([owner.node, trailing]);
      expect([owner.node.GetText(), trailing.GetText()]).toEqual(["ab", "cd"]);
      expect(trailing.StartOfSectionNode()).toBe(owner.box.GetStartNode());
      expect(owner.edit.Undo()).toBe(true);
      expect(owner.box.GetParagraphs()).toEqual([owner.node]);
      expect(owner.edit.Redo()).toBe(true);
      expect(owner.box.GetParagraphs()).toEqual([owner.node, trailing]);
      owner.edit.SetSelection({
        point: {
          nodeIndex: direction === "backward" ? trailing.GetIndex() : owner.node.GetIndex(),
          contentIndex: direction === "backward" ? 0 : 2,
        },
      });
      expect(direction === "backward" ? owner.edit.DeleteLeft() : owner.edit.DeleteRight()).toBe(
        true,
      );
      expect(owner.box.GetParagraphs()).toEqual([owner.node]);
      expect(owner.node.GetText()).toBe("abcd");
      expect(owner.edit.Undo()).toBe(true);
      expect(owner.box.GetParagraphs()).toEqual([owner.node, trailing]);
      expect(owner.edit.Redo()).toBe(true);
      expect(owner.box.GetParagraphs()).toEqual([owner.node]);
      expect(owner.neighborBox.GetParagraphs()).toEqual([owner.neighbor]);
      owner.shell.Close();
    },
  );
  for (const tracking of [false, true]) {
    it(`reveals blocked deletion across table/cell boundaries with tracking=${tracking}`, /** Checks body and adjacent cells remain separate. @returns Nothing. */ () => {
      const owner = fixture();
      try {
        const access = owner.doc.GetIDocumentRedlineAccess();
        if (tracking) access.SetRedlineFlags(access.GetRedlineFlags() | RedlineFlags.On);
        select(owner, 0);
        const before = owner.shell.GetCursorRevealRevision();
        expect(owner.edit.DeleteLeft()).toBe(false);
        expect(owner.shell.GetCursorRevealRevision()).toBe(before + 1);
        select(owner, 4);
        const next = owner.shell.GetCursorRevealRevision();
        expect(owner.edit.DeleteRight()).toBe(false);
        expect(owner.shell.GetCursorRevealRevision()).toBe(next + 1);
        expect(owner.box.GetParagraphs()).toEqual([owner.node]);
        expect(owner.neighborBox.GetParagraphs()).toEqual([owner.neighbor]);
        expect(owner.body.GetText()).toBe("body");
        expect(access.GetRedlineTable().entries()).toHaveLength(0);
        expect(owner.doc.GetUndoManager().GetUndoActionCount()).toBe(0);
      } finally {
        owner.shell.Close();
      }
    });
  }
  it("projects the actual active cell without inserting it in the body layout list", /** Checks immutable presentation identity and formatting ownership. @returns Nothing. */ () => {
    const owner = fixture();
    select(owner, 3);
    const projection = new WriterViewProjection();
    const before = projection.Project(
      owner.doc,
      owner.shell.GetActiveParagraph(),
      owner.shell.GetCursor(),
      owner.metadata,
    );
    expect(before.activeParagraph.nodeIndex).toBe(owner.node.GetIndex());
    expect(before.activeParagraph.text).toBe("abcd");
    expect(before.paragraphs).toHaveLength(1);
    expect(before.textNodes).toHaveLength(3);
    expect(before.cursorSelection.point.paragraphId).toBe(before.activeParagraph.id);
    owner.edit.SetSelection({
      point: { nodeIndex: owner.node.GetIndex(), contentIndex: 3 },
      mark: { nodeIndex: owner.node.GetIndex(), contentIndex: 1 },
    });
    owner.edit.ToggleCharacterFormat("bold");
    const after = projection.Project(
      owner.doc,
      owner.shell.GetActiveParagraph(),
      owner.shell.GetCursor(),
      owner.metadata,
    );
    expect(after.activeParagraph.id).toBe(before.activeParagraph.id);
    expect(
      after.activeParagraph.runs.some(
        /** Finds literal formatted text. @param run - Display portion. @returns Whether the selection is bold. */ (
          run,
        ) => run.text === "bc" && run.attributes.bold === true,
      ),
    ).toBe(true);
    expect(owner.edit.Undo()).toBe(true);
    owner.shell.Close();
  });
  it("retains one text paragraph per cell section when removing nodes", /** Checks actual section guards preserve neighboring owners. @returns Nothing. */ () => {
    const owner = fixture();
    expect(
      /** Attempts removal of the sole cell text. @returns Nothing. */ () =>
        owner.doc.nodes.removeTextNode(owner.node),
    ).toThrow("retain one paragraph");
    expect(owner.box.GetParagraphs()).toEqual([owner.node]);
    expect(owner.neighbor.GetText()).toBe("neighbor");
    expect(owner.doc.paragraphs).toEqual([owner.body]);
    owner.shell.Close();
  });
  it("formats the actual two-paragraph PaM span within a cell and restores history", /** Checks selected text traversal includes both cell nodes. @returns Nothing. */ () => {
    const owner = fixture();
    select(owner, 2);
    owner.edit.SplitNode();
    const trailing = required(owner.box.GetParagraphs()[1]);
    owner.edit.SetSelection({
      point: { nodeIndex: trailing.GetIndex(), contentIndex: 1 },
      mark: { nodeIndex: owner.node.GetIndex(), contentIndex: 1 },
    });
    expect(owner.edit.ToggleCharacterFormat("bold")).toBe(true);
    const projection = new WriterViewProjection(),
      snapshot = projection.Project(owner.doc, trailing, owner.shell.GetCursor(), owner.metadata);
    expect(
      snapshot.textNodes
        .filter(
          /** Finds literal selected bold text. @param node - Display node. @returns Whether it includes bold text. */ (
            node,
          ) =>
            node.runs.some(
              /** Finds the formatted display portion. @param run - Display portion. @returns Whether bold. */ (
                run,
              ) => run.attributes.bold === true,
            ),
        )
        .map(
          /** Reads only literal text. @param node - Display node. @returns Text. */ (node) =>
            node.text,
        ),
    ).toEqual(["ab", "cd"]);
    expect(owner.edit.Undo()).toBe(true);
    expect(owner.box.GetParagraphs()).toEqual([owner.node, trailing]);
    expect(owner.edit.Redo()).toBe(true);
    expect(owner.neighbor.GetText()).toBe("neighbor");
    owner.shell.Close();
  });
  it("requires connected cell owners and retargets content indices within that section", /** Checks membership and successor isolation on real table nodes. @returns Nothing. */ () => {
    const owner = fixture(),
      foreign = fixture();
    expect(
      /** Rejects a cell from another graph. @returns Nothing. */ () =>
        owner.doc.nodes.removeTextNode(foreign.node),
    ).toThrow("another SwNodes");
    const second = owner.doc.nodes.AppendTableCellParagraph(owner.box);
    second.SetText("second");
    const detached = new SwTextNode(
      owner.doc.nodes,
      owner.box.GetStartNode(),
      owner.doc.GetDfltTextFormatColl(),
      "detached",
    );
    expect(
      /** Rejects an unconnected node with the correct section backlink. @returns Nothing. */ () =>
        owner.doc.nodes.removeTextNode(detached),
    ).toThrow("not body content or connected cell text");
    select(owner, 2);
    owner.doc.nodes.removeTextNode(owner.node);
    expect(owner.shell.GetCursor().GetPoint().GetNode()).toBe(second);
    expect(owner.shell.GetCursor().GetPoint().GetContentIndex()).toBe(0);
    expect(owner.box.GetParagraphs()).toEqual([second]);
    expect(owner.neighborBox.GetParagraphs()).toEqual([owner.neighbor]);
    expect(owner.body.GetText()).toBe("body");
    owner.shell.Close();
    foreign.shell.Close();
  });
});

it.each([
  ["one  ", 3, true, "one", 3],
  ["one\u00a0\u200b", 3, true, "one", 3],
  ["one two three", 0, true, "two three", 0],
  ["one two three", 3, true, "onethree", 3],
  ["one two three", 5, true, "one t three", 5],
  ["one  two three", 4, true, "one  three", 4],
  ["one two three", 8, false, "one three", 4],
  ["one two three", 6, false, "one o three", 4],
  ["один,\u00a0два", 6, false, "одиндва", 4],
  ["a😀 b", 3, false, "a b", 1],
] as const)(
  "deletes words at %s offset %i forward=%s",
  /** Checks exact text, cursor and history. @param source - Paragraph. @param offset - Caret. @param forward - Direction. @param result - Remaining text. @param caret - Expected point. @returns Nothing. */ (
    source,
    offset,
    forward,
    result,
    caret,
  ) => {
    const owner = fixture();
    try {
      owner.node.SetText(source);
      select(owner, offset);
      expect(owner.edit.DeleteWord(forward)).toBe(true);
      expect(owner.node.GetText()).toBe(result);
      expect(owner.shell.getShellCursor().GetPoint().GetContentIndex()).toBe(caret);
      expect(owner.shell.getShellCursor().HasMark()).toBe(false);
      expect(owner.edit.Undo()).toBe(true);
      expect(owner.node.GetText()).toBe(source);
      expect(owner.edit.Redo()).toBe(true);
      expect(owner.node.GetText()).toBe(result);
      expect(owner.neighbor.GetText()).toBe("neighbor");
    } finally {
      owner.shell.Close();
    }
  },
);

it("starts word deletion at the active point and stops at cell boundaries", /** Checks selection release and boundary guards. @returns Nothing. */ () => {
  const owner = fixture();
  try {
    owner.node.SetText("one two three");
    select(owner, 4, 0);
    expect(owner.edit.DeleteWord(true)).toBe(true);
    expect(owner.node.GetText()).toBe("one three");
    select(owner, 0);
    expect(owner.edit.DeleteWord(false)).toBe(false);
    select(owner, owner.node.Len());
    expect(owner.edit.DeleteWord(true)).toBe(false);
    expect(owner.neighbor.GetText()).toBe("neighbor");
    expect(owner.shell.IsTableMode()).toBe(false);
  } finally {
    owner.shell.Close();
  }
});

it("continues forward word deletion after crossing a paragraph break in one box", /** Checks that the second paragraph contributes one word and the join is reversible. @returns Nothing. */ () => {
  const owner = fixture();
  try {
    select(owner, 4);
    expect(owner.edit.InsertParagraph()).toBe(true);
    expect(owner.edit.InsertText("two three")).toBe(true);
    select(owner, 4);
    expect(owner.edit.DeleteWord(true)).toBe(true);
    expect(owner.node.GetText()).toBe("abcdthree");
    expect(owner.box.GetParagraphs()).toHaveLength(1);
    expect(owner.edit.Undo()).toBe(true);
    expect(
      owner.box
        .GetParagraphs()
        .map(
          /** Reads restored text. @param node - Paragraph. @returns Content. */ (node) =>
            node.GetText(),
        ),
    ).toEqual(["abcd", "two three"]);
  } finally {
    owner.shell.Close();
  }
});

it("deletes the next visible word across a hidden change and undoes each recorded range", /** Uses the original unmodified text and its visible projection. @returns Nothing. */ () => {
  const owner = fixture();
  try {
    owner.node.SetText("one hidden two three");
    const access = owner.doc.GetIDocumentRedlineAccess();
    access.SetRedlineFlags(access.GetRedlineFlags() | RedlineFlags.On);
    access.SetHideRedlines(true);
    select(owner, 11, 4);
    expect(owner.edit.DeleteSelection()).toBe(true);
    expect(GetRedlineMerge(owner.node)?.text).toBe("one two three");
    select(owner, 3);
    expect(owner.edit.DeleteWord(true)).toBe(true);
    expect(GetRedlineMerge(owner.node)?.text).toBe("onethree");
    expect(owner.node.GetText()).toBe("one hidden two three");
    expect(owner.edit.Undo()).toBe(true);
    expect(GetRedlineMerge(owner.node)?.text).toBe("one two three");
    expect(owner.edit.Undo()).toBe(true);
    expect(GetRedlineMerge(owner.node)).toBeUndefined();
  } finally {
    owner.shell.Close();
  }
});

it("clears a blocked word selection between cells but retains it at document boundaries", /** Checks both directions without generating edit history. @returns Nothing. */ () => {
  const owner = fixture();
  try {
    for (const forward of [true, false]) {
      const node = forward ? owner.node : owner.neighbor;
      const offset = forward ? node.Len() : 0;
      expect(
        owner.edit.SetSelection({
          point: { nodeIndex: node.GetIndex(), contentIndex: offset },
          mark: { nodeIndex: node.GetIndex(), contentIndex: 2 },
        }),
      ).toBe(true);
      const revision = owner.shell.GetCursorRevealRevision();
      expect(owner.edit.DeleteWord(forward)).toBe(true);
      expect(owner.shell.GetCursorRevealRevision()).toBe(revision + 1);
      expect(owner.shell.getShellCursor().HasMark()).toBe(false);
      expect(owner.edit.DeleteWord(forward)).toBe(false);
      expect(owner.shell.GetCursorRevealRevision()).toBe(revision + 2);
      expect(owner.shell.getShellCursor().GetPoint().GetContentIndex()).toBe(offset);
      const boundary = forward ? owner.neighbor : owner.body;
      expect(
        owner.edit.SetSelection({
          point: { nodeIndex: boundary.GetIndex(), contentIndex: forward ? boundary.Len() : 0 },
          mark: { nodeIndex: boundary.GetIndex(), contentIndex: 2 },
        }),
      ).toBe(true);
      const before = owner.shell.GetCursorRevealRevision();
      expect(owner.edit.DeleteWord(forward)).toBe(false);
      expect(owner.shell.GetCursorRevealRevision()).toBe(before);
      expect(owner.shell.getShellCursor().HasMark()).toBe(true);
    }
    expect(owner.doc.GetUndoManager().GetUndoActionCount()).toBe(0);
  } finally {
    owner.shell.Close();
  }
});
