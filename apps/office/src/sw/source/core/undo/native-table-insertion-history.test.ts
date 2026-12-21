/** @fileoverview Verifies live Writer selections at structural undo and redo notifications. */
import { assert, expect, it, vi } from "vitest";
import { createWriterDocumentSession } from "../../../browser/composition/writer-module";
import { SwInsertTableFlags } from "../../../inc/itabenum";
import { SwPosition } from "../crsr/pam";

it("releases selected cells before undoing and redoing a column insertion", /** Checks native editing cursors during synchronous node changes. @returns Nothing. */ () => {
  const session = createWriterDocumentSession(),
    shell = session.view.GetWrtShell(),
    doc = shell.GetDoc();
  try {
    const table = shell.InsertTable({ mnInsMode: SwInsertTableFlags.All, mnRowsToRepeat: 1 }, 2, 2);
    assert(table);
    const lines = table.GetTabLines();
    /** Selects the live first column and materializes the full editing ring. @returns Nothing. */
    function selectColumn() {
      const first = lines[0]?.GetTabBoxes()[0]?.GetParagraphs()[0],
        last = lines[1]?.GetTabBoxes()[0]?.GetParagraphs()[0];
      assert(first && last);
      const a = new SwPosition(first),
        b = new SwPosition(last);
      try {
        shell.UpdateCursor(a, b);
      } finally {
        a.Dispose();
        b.Dispose();
      }
      expect(shell.GetCursor().IsMultiSelection()).toBe(true);
    }
    doc.GetUndoManager().Clear();
    selectColumn();
    expect(shell.Undo()).toBe(false);
    expect(shell.Redo()).toBe(false);
    expect(shell.GetCursor().IsMultiSelection()).toBe(true);
    expect(shell.InsertCol(1, false)).toBe(true);
    selectColumn();
    doc.GetUndoManager().StartUndo("Pending table edit");
    try {
      expect(shell.Undo()).toBe(false);
      expect(shell.GetCursor().IsMultiSelection()).toBe(true);
    } finally {
      doc.GetUndoManager().EndUndo();
    }
    const notify = doc.NotifyModelChange.bind(doc);
    const changes: string[] = [];
    const observer = vi.spyOn(doc, "NotifyModelChange").mockImplementation(
      /** Observes the same cell state needed by toolbar availability queries. @param hint - Live notification. @returns Nothing. */ (
        hint,
      ) => {
        if (hint.kind === "node-removed" || hint.kind === "node-inserted") {
          changes.push(hint.kind);
          expect(shell.HasReadonlyTableSelection()).toBe(false);
          expect(shell.IsTableMode()).toBe(false);
          expect(shell.GetCursor().IsMultiSelection()).toBe(false);
        }
        notify(hint);
      },
    );
    try {
      expect(shell.Undo()).toBe(true);
      expect(shell.GetTableSel()).toHaveLength(2);
      expect(shell.GetCursor().IsMultiSelection()).toBe(true);
      expect(shell.Redo()).toBe(true);
      expect(shell.GetTableSel()).toHaveLength(2);
      expect(changes).toEqual(["node-removed", "node-removed", "node-inserted", "node-inserted"]);
    } finally {
      observer.mockRestore();
    }
  } finally {
    session.Close();
  }
});
