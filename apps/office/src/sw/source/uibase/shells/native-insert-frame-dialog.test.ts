/** @fileoverview Ports the pinned Writer Frame dialog insertion defaults and exercises native insertion history. */
import { assert, expect, it } from "vitest";
import { convertTwipToMm100 } from "../../../../tools/inc/UnitConversion";
import { KEY_MOD1 } from "../../../../vcl/keycodes";
import { WrapTextMode } from "../../../../offapi/com/sun/star/text/WrapTextMode";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { createWriterDocumentSession } from "../../../browser/composition/writer-module";
import { SwLineNumberInfo } from "../../../inc/lineinfo";
import { SwFlyFrameFormat } from "../../core/layout/atrfrm";
import { DocumentArchive } from "../../../../package/source/zippackage/document-archive";
import {
  decodeWriterDocument,
  encodeWriterDocument,
} from "../../../browser/filter/xml/writer-document-codec";
import { SwFrameSize } from "../../../inc/fmtfsize";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { readOdtDocument } from "../../filter/xml/swxml";
import { writeOdtDocument } from "../../filter/xml/wrtxml";
import { SwTableNode } from "../../core/docnode/node";
import { SwPosition } from "../../core/crsr/pam";
import {
  ChangeFramePageAnchor,
  FillFramePageItemSet,
  ResetFramePage,
} from "../../ui/frmdlg/frmpage";

const command = WRITER_COMMAND_IDS.insertFrame;

it.each([undefined, "Named frame"])(
  "inserts a native frame with the dialog's geometry defaults and name (%s)",
  /** Ports test_insert_frame_dialog and test_insert_simple_frame. @param authoredName - Optional name entered in Options. @returns Completion. */ async (
    authoredName,
  ) => {
    const session = createWriterDocumentSession();
    const { view } = session;
    const shell = view.GetWrtShell();
    const doc = shell.GetDoc();
    const dialogs = view.GetDialogController();
    try {
      const canceled = view.Execute(command);
      assert(canceled.status === "executed");
      const first = dialogs.GetSnapshot();
      assert(first?.request.kind === "frame-properties");
      expect(first.request.commandUrl).toBe(command);
      expect(first.request.input.showFlySplit).toBe(false);
      expect(dialogs.Cancel(first.id)).toBe(true);
      await expect(canceled.value).resolves.toBe(false);
      expect(doc.GetUndoManager().GetUndoActionCount()).toBe(0);
      shell.GetViewOptions().SetReadonly(true);
      expect(view.QueryState(command).enabled).toBe(false);
      shell.GetViewOptions().SetReadonly(false);

      const dispatch = view.Execute(command);
      assert(dispatch.status === "executed");
      const pending = dialogs.GetSnapshot();
      assert(pending?.request.kind === "frame-properties");
      const input = pending.request.input;
      expect(ResetFramePage(input)).toMatchObject({
        frameName: "Frame1",
        print: true,
        width: 1134,
        height: 283,
        heightType: SwFrameSize.Minimum,
        anchor: RndStdIds.FLY_AT_CHAR,
      });
      dialogs.Complete(pending.id, {
        attributes: input.attributes.Clone(false),
        anchor: input.anchor,
        frameName: authoredName,
      });
      await expect(dispatch.value).resolves.toBe(true);
      const frame = shell.GetSelectedFlyFrame();
      assert(frame);
      expect(frame.GetName()).toBe(authoredName ?? "Frame1");
      expect(convertTwipToMm100(BigInt(frame.GetFrameSize().GetWidth()))).toBe(2000n);
      expect(frame.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AT_CHAR);
      expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
      expect(shell.Undo()).toBe(true);
      expect(doc.GetSpzFrameFormats().IsAlive(frame)).toBe(false);
      expect(shell.Redo()).toBe(true);
      expect(shell.GetSelectedFlyFrame()).toBe(frame);
      expect(frame.GetName()).toBe(authoredName ?? "Frame1");
    } finally {
      session.Close();
    }
  },
);

it("moves an inline selection and restores its original direction and format through history", /** Verifies the typed command and native move ownership. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const source = shell.GetActiveParagraph();
  source.SetText("aFRAMEz");
  const first = new SwPosition(source, 1);
  const last = new SwPosition(source, 6);
  try {
    shell.SetPaM(first, last);
    expect(shell.ToggleCharacterFormat("bold")).toBe(true);
    const dispatch = view.Execute(command, {
      AnchorType: RndStdIds.FLY_AS_CHAR,
      Pos: { X: 240, Y: 120 },
      Size: { Width: 1500, Height: 540 },
    });
    assert(dispatch.status === "executed");
    await expect(dispatch.value).resolves.toBe(true);
    const frame = shell.GetSelectedFlyFrame();
    assert(frame);
    const start = frame.GetContent().GetContentIdx()?.GetNode();
    assert(start?.IsStartNode());
    const text = start
      .GetNodes()
      .at(start.GetIndex() + 1)
      .GetTextNode();
    assert(text);
    expect(source.GetText()).toHaveLength(3);
    expect(text.GetText()).toBe("FRAME");
    expect(text.GetTextRangeFormatState(0, 5, "bold")).toBe("on");
    expect(frame.GetFrameSize().GetWidth()).toBe(1500);
    expect(frame.GetAnchor().GetAnchorContentOffset()).toBe(1);

    expect(shell.Undo()).toBe(true);
    expect(source.GetText()).toBe("aFRAMEz");
    expect(source.GetTextRangeFormatState(1, 6, "bold")).toBe("on");
    expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(1);
    expect(shell.GetCursor().GetMark().GetContentIndex()).toBe(6);
    expect(shell.Redo()).toBe(true);
    expect(shell.GetSelectedFlyFrame()).toBe(frame);
    expect(text.GetText()).toBe("FRAME");
    expect(text.GetTextRangeFormatState(0, 5, "bold")).toBe("on");
  } finally {
    last.Dispose();
    first.Dispose();
    session.Close();
  }
});

it.each([false, true])(
  "moves the whole selected table with source frame defaults and stable ownership (terminal=%s)",
  /** Ports test_insert_floating_table and checks native node history. @param terminal - Whether the table is the final body block. @returns Completion. */ async (
    terminal,
  ) => {
    const session = createWriterDocumentSession();
    const { view } = session;
    const shell = view.GetWrtShell();
    const doc = shell.GetDoc();
    const nodes = doc.GetNodes();
    const table = nodes.MakeTableNode("Original", { width: 3600, align: "left" });
    table.AddColumnWidth(3600);
    const box = nodes.AppendTableRow(table, 1, {}).GetTabBoxes()[0];
    const cell = box?.GetParagraphs()[0];
    assert(box && cell);
    cell.SetText("Original cell");
    if (!terminal) nodes.MakeTextNode("After");
    const originalBody = nodes.getBodyContent();
    const tableNode = table.GetTableNode();
    const dialogs = view.GetDialogController();
    try {
      shell.FocusNode(cell);
      shell.SelTable();
      expect(shell.IsTableMode()).toBe(true);
      expect(shell.GetTableSel()).toEqual([box]);
      const dispatch = view.Execute(command);
      assert(dispatch.status === "executed");
      const request = dialogs.GetSnapshot();
      assert(request?.request.kind === "frame-properties");
      const input = request.request.input;
      expect(input.showFlySplit).toBe(true);
      expect(input.anchor).toBe(RndStdIds.FLY_AT_PARA);
      expect(ResetFramePage(input)).toMatchObject({ width: 3600, flySplit: false });
      const delta = input.attributes.Clone(false);
      FillFramePageItemSet(input, { ...ResetFramePage(input), flySplit: true }, delta);
      dialogs.Complete(request.id, { attributes: delta, anchor: input.anchor });
      await expect(dispatch.value).resolves.toBe(true);

      const frame = shell.GetSelectedFlyFrame();
      assert(frame);
      const start = frame.GetContent().GetContentIdx()?.GetNode();
      assert(start?.IsStartNode());
      expect(nodes.GetSectionContent(start)).toEqual([tableNode]);
      expect(frame.GetFrameSize().GetWidth()).toBe(3600);
      expect(frame.GetBox().GetLeft()).toBeUndefined();
      expect(frame.GetFlySplit().GetValue()).toBe(true);
      expect(frame.GetAnchor().GetAnchorNode()?.FindTableNode()).toBeNull();
      expect(shell.IsTableMode()).toBe(false);
      expect(tableNode.GetTable()).toBe(table);
      expect(box.GetParagraphs()[0]).toBe(cell);
      const movedBody = nodes.getBodyContent();

      const properties = view.Execute(WRITER_COMMAND_IDS.frameDialog);
      assert(properties.status === "executed");
      const pending = dialogs.GetSnapshot();
      assert(pending?.request.kind === "frame-properties");
      expect(pending.request.input.showFlySplit).toBe(true);
      const existing = pending.request.input;
      expect(ResetFramePage(existing).flySplit).toBe(true);
      const edit = existing.attributes.Clone(false);
      FillFramePageItemSet(existing, { ...ResetFramePage(existing), flySplit: false }, edit);
      dialogs.Complete(pending.id, { attributes: edit, anchor: existing.anchor });
      await expect(properties.value).resolves.toBe(true);
      expect(frame.GetFlySplit().GetValue()).toBe(false);
      expect(shell.Undo()).toBe(true);
      expect(frame.GetFlySplit().GetValue()).toBe(true);

      expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
      expect(shell.Undo()).toBe(true);
      expect(nodes.getBodyContent()).toEqual(originalBody);
      expect(shell.GetTableSel()).toEqual([box]);
      expect(shell.Redo()).toBe(true);
      expect(nodes.GetSectionContent(start)).toEqual([tableNode]);
      expect(nodes.getBodyContent()).toEqual(movedBody);
      expect(shell.GetSelectedFlyFrame()).toBe(frame);
      expect(cell.GetText()).toBe("Original cell");

      const metadata = { title: "Floating table" };
      const reopened = (await readOdtDocument(await writeOdtDocument(doc, metadata), metadata))
        .document;
      try {
        const saved = reopened.GetSpzFrameFormats().FindFormatByName(frame.GetName());
        assert(saved);
        expect(saved.GetFlySplit().GetValue()).toBe(true);
        const section = saved.GetContent().GetContentIdx()?.GetNode();
        assert(section?.IsStartNode());
        const restored = reopened.GetNodes().GetSectionContent(section);
        expect(restored).toHaveLength(1);
        const savedTable = restored[0];
        assert(savedTable instanceof SwTableNode);
        expect(
          savedTable.GetTable().GetTabLines()[0]?.GetTabBoxes()[0]?.GetParagraphs()[0]?.GetText(),
        ).toBe("Original cell");
      } finally {
        reopened.Dispose();
      }
    } finally {
      session.Close();
    }
  },
);

it("uses the native modifier rectangle and retains the drawn frame through Writer history", /** Checks the platform-neutral device contract for the source interactive slot. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const edit = view.GetEditWin();
  const shell = view.GetWrtShell();
  const anchor = shell.GetActiveParagraph();
  const modes: boolean[] = [];
  const detach = edit.BindFrameCreationDevice({
    /** Records the mode while the browser paints creation affordances. @param active - Original edit-window mode. @returns Nothing. */
    SetActive(active) {
      modes.push(active);
    },
    /** Supplies the captured native center geometry. @param width - Requested width in twips. @param height - Requested height in twips. @returns Device position relative to its anchor. */
    CenterFrame(width, height) {
      expect([width, height]).toEqual([4536, 2268]);
      return { nodeIndex: anchor.GetIndex(), x: 240, y: 320, width, height };
    },
  });
  try {
    const interactive = WRITER_COMMAND_IDS.insertFrameInteract;
    expect(view.QueryState(interactive).enabled).toBe(true);
    const activation = view.Execute(interactive);
    assert(activation.status === "executed");
    expect(activation.value).toBe(true);
    expect(edit.IsInsFrame()).toBe(true);
    expect(shell.GetDoc().GetUndoManager().GetUndoActionCount()).toBe(0);
    expect(edit.EndFrameCreation()).toBe(false);
    expect(modes).toEqual([false, true, false]);

    const direct = view.Execute(interactive, { Modifier: KEY_MOD1 });
    assert(direct.status === "executed");
    expect(direct.value).toBe(true);
    const frame = shell.GetSelectedFlyFrame();
    assert(frame);
    expect(frame.GetAnchor().GetAnchorNode()).toBe(anchor);
    expect(frame.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AT_PARA);
    expect(frame.GetFrameSize().GetWidth()).toBe(4536);
    expect(frame.GetFrameSize().GetHeight()).toBe(2268);
    expect(frame.GetHoriOrient().GetPos()).toBe(240);
    expect(frame.GetVertOrient().GetPos()).toBe(320);
    expect(frame.GetSurround().GetSurround()).toBe(WrapTextMode.PARALLEL);
    expect(shell.Undo()).toBe(true);
    expect(shell.Redo()).toBe(true);
    expect(shell.GetSelectedFlyFrame()).toBe(frame);
  } finally {
    detach();
    session.Close();
  }
});

it.each([false, true])(
  "moves selected text into the interactive frame in one action (immediate=%s)",
  /** Verifies the original cursor anchor and formatted fragment across frame history. @param immediate - Whether the modifier commits the rectangle immediately. @returns Nothing. */ (
    immediate,
  ) => {
    const session = createWriterDocumentSession();
    const { view } = session;
    const edit = view.GetEditWin();
    const shell = view.GetWrtShell();
    const source = shell.GetActiveParagraph();
    const doc = shell.GetDoc();
    const drawAnchor = doc.GetNodes().MakeTextNode("Draw target");
    source.SetText("aFRAMEz");
    const first = new SwPosition(source, 1);
    const last = new SwPosition(source, 6);
    const rect = { nodeIndex: drawAnchor.GetIndex(), x: 240, y: 320, width: 4536, height: 2268 };
    const detach = edit.BindFrameCreationDevice({
      /** Receives the platform mode. @returns Nothing. */ SetActive() {},
      /** Supplies the viewport-centered placement. @returns Placement. */ CenterFrame() {
        return rect;
      },
    });
    try {
      shell.SetPaM(first, last);
      expect(shell.ToggleCharacterFormat("bold")).toBe(true);
      const history = doc.GetUndoManager();
      const before = history.GetUndoActionCount();
      const dispatch = view.Execute(
        WRITER_COMMAND_IDS.insertFrameInteract,
        immediate ? { Modifier: KEY_MOD1 } : undefined,
      );
      assert(dispatch.status === "executed");
      expect(dispatch.value).toBe(true);
      if (!immediate) expect(edit.EndFrameCreation(rect)).toBe(true);
      const frame = shell.GetSelectedFlyFrame();
      assert(frame);
      expect(frame.GetAnchor().GetAnchorNode()).toBe(source);
      expect(frame.GetHoriOrient().GetPos()).toBe(rect.x);
      expect(frame.GetVertOrient().GetPos()).toBe(rect.y);
      const start = frame.GetContent().GetContentIdx()?.GetNode();
      assert(start?.IsStartNode());
      const text = start
        .GetNodes()
        .at(start.GetIndex() + 1)
        .GetTextNode();
      assert(text);
      expect(source.GetText()).toBe("az");
      expect(text.GetText()).toBe("FRAME");
      expect(text.GetTextRangeFormatState(0, 5, "bold")).toBe("on");
      expect(history.GetUndoActionCount()).toBe(before + 1);
      expect(shell.Undo()).toBe(true);
      expect(source.GetText()).toBe("aFRAMEz");
      expect(shell.GetCursor().GetPoint().GetContentIndex()).toBe(1);
      expect(shell.GetCursor().GetMark().GetContentIndex()).toBe(6);
      expect(shell.Redo()).toBe(true);
      expect(shell.GetSelectedFlyFrame()).toBe(frame);
      expect(text.GetText()).toBe("FRAME");
      expect(text.GetTextRangeFormatState(0, 5, "bold")).toBe("on");
    } finally {
      detach();
      last.Dispose();
      first.Dispose();
      session.Close();
    }
  },
);

it("retains an unsupported cross-paragraph selection without inserting an empty frame", /** Checks the native move admission boundary before changing history. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const first = shell.GetActiveParagraph();
  first.SetText("First paragraph");
  const second = doc.GetNodes().MakeTextNode("Second paragraph");
  const point = new SwPosition(first, 3);
  const mark = new SwPosition(second, 4);
  try {
    shell.SetPaM(point, mark);
    const before = doc.GetUndoManager().GetUndoActionCount();
    view.Execute(WRITER_COMMAND_IDS.insertFrameInteract);
    expect(
      view.GetEditWin().EndFrameCreation({
        nodeIndex: second.GetIndex(),
        x: 240,
        y: 320,
        width: 1200,
        height: 900,
      }),
    ).toBe(false);
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(before);
    expect(shell.GetCursor().GetPoint().GetNode()).toBe(first);
    expect(shell.GetCursor().GetMark().GetNode()).toBe(second);
    expect(shell.GetSelectedFlyFrame()).toBeUndefined();
    expect([first.GetText(), second.GetText()]).toEqual(["First paragraph", "Second paragraph"]);
  } finally {
    mark.Dispose();
    point.Dispose();
    session.Close();
  }
});

it("moves the original selected table directly when interactive insertion has a whole table", /** Checks the InsFrameMode table branch without arming a pointer drag. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const table = doc.GetNodes().MakeTableNode("Original", { width: 3600 });
  table.AddColumnWidth(3600);
  const cell = doc.GetNodes().AppendTableRow(table, 1).GetTabBoxes()[0]?.GetParagraphs()[0];
  assert(cell);
  const page = doc.GetPageDesc().GetValue();
  try {
    shell.FocusNode(cell);
    shell.SelTable();
    const dispatch = view.Execute(WRITER_COMMAND_IDS.insertFrameInteract);
    assert(dispatch.status === "executed");
    expect(dispatch.value).toBe(true);
    expect(view.GetEditWin().IsInsFrame()).toBe(false);
    const frame = shell.GetSelectedFlyFrame();
    assert(frame);
    expect(frame.GetFrameSize().GetWidth()).toBe(page.width - page.leftMargin - page.rightMargin);
    expect(frame.GetBox().GetLeft()).toBeUndefined();
    const start = frame.GetContent().GetContentIdx()?.GetNode();
    assert(start?.IsStartNode());
    expect(doc.GetNodes().GetSectionContent(start)).toEqual([table.GetTableNode()]);
    expect(shell.Undo()).toBe(true);
    expect(doc.GetTables()).toEqual([table]);
  } finally {
    session.Close();
  }
});

it("retains a physical page anchor through interactive insertion, layout history and ODT", /** Verifies page-bound fly ownership independently of body text. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const body = shell.GetActiveParagraph();
  body.SetText("Document body");
  const descriptor = doc.GetPageDesc().GetValue();
  const layout = shell.GetLayout();
  const lines = new SwLineNumberInfo().QueryValue();
  const rect = { page: { number: 2, x: 450, y: 900 }, x: 0, y: 0, width: 1400, height: 999 };
  try {
    const dispatch = view.Execute(WRITER_COMMAND_IDS.insertFrameInteract);
    assert(dispatch.status === "executed");
    expect(view.GetEditWin().EndFrameCreation(rect)).toBe(true);
    const frame = shell.GetSelectedFlyFrame();
    assert(frame);
    expect(frame.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AT_PAGE);
    expect(frame.GetAnchor().GetPageNum()).toBe(2);
    expect(frame.GetAnchor().GetAnchorNode()).toBeNull();
    expect(frame.GetHoriOrient().GetPos()).toBe(450);
    expect(frame.GetVertOrient().GetPos()).toBe(900);
    expect(layout.Format([], descriptor, undefined, lines).pages).toHaveLength(2);
    expect(shell.Undo()).toBe(true);
    expect(layout.Format([], descriptor, undefined, lines).pages).toHaveLength(1);
    expect(body.GetText()).toBe("Document body");
    expect(shell.Redo()).toBe(true);
    expect(shell.GetSelectedFlyFrame()).toBe(frame);
    expect(frame.GetAnchor().GetPageNum()).toBe(2);
    const start = frame.GetContent().GetContentIdx()?.GetNode();
    assert(start?.IsStartNode());
    const text = start
      .GetNodes()
      .at(start.GetIndex() + 1)
      .GetTextNode();
    assert(text);
    text.SetText("Page-bound text");
    const metadata = { title: "Page-bound frame" };
    const transferred = decodeWriterDocument(structuredClone(encodeWriterDocument(doc)));
    const bytes = await writeOdtDocument(transferred, metadata);
    const xml = await (await DocumentArchive.open(bytes)).readTextEntry("content.xml");
    expect(xml).toContain('text:anchor-type="page" text:anchor-page-number="2"');
    const reopened = (await readOdtDocument(bytes, metadata)).document;
    try {
      const imported = reopened.GetSpzFrameFormats().FindFormatByName(frame.GetName());
      assert(imported instanceof SwFlyFrameFormat);
      expect(imported.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AT_PAGE);
      expect(imported.GetAnchor().GetPageNum()).toBe(2);
      expect(imported.GetAnchor().GetAnchorNode()).toBeNull();
      expect(imported.GetHoriOrient().GetPos()).toBe(450);
      expect(imported.GetVertOrient().GetPos()).toBe(900);
      const importedStart = imported.GetContent().GetContentIdx()?.GetNode();
      assert(importedStart?.IsStartNode());
      expect(
        importedStart
          .GetNodes()
          .at(importedStart.GetIndex() + 1)
          .GetTextNode()
          ?.GetText(),
      ).toBe("Page-bound text");
    } finally {
      reopened.Dispose();
      transferred.Dispose();
    }
  } finally {
    session.Close();
  }
});

it("inserts a new native Frame dialog page anchor on the physical cursor page", /** Distinguishes the cursor's physical page from the document's first page. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const dialogs = view.GetDialogController();
  const disposeDevice = shell.SetFlyNavigationLayout({
    /** There is no selected frame before insertion. @returns No frame geometry. */ GetFramePosition:
      () => undefined,
    /** The native insertion uses the mounted cursor's actual physical page. @returns Physical page number. */ GetPageNumber:
      () => 2,
    /** Reports a document cursor. @returns Device origin. */ GetCursorPosition: () => ({
      x: 100,
      y: 1200,
    }),
  });
  try {
    const dispatch = view.Execute(command);
    assert(dispatch.status === "executed");
    const pending = dialogs.GetSnapshot();
    assert(pending?.request.kind === "frame-properties");
    const input = pending.request.input;
    const draft = ChangeFramePageAnchor(input, ResetFramePage(input), RndStdIds.FLY_AT_PAGE);
    const output = input.attributes.Clone(false);
    FillFramePageItemSet(input, draft, output);
    expect(dialogs.Complete(pending.id, { attributes: output, anchor: draft.anchor })).toBe(true);
    await expect(dispatch.value).resolves.toBe(true);
    const frame = shell.GetSelectedFlyFrame();
    assert(frame);
    expect(frame.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AT_PAGE);
    expect(frame.GetAnchor().GetPageNum()).toBe(2);
    expect(shell.Undo()).toBe(true);
    expect(shell.Redo()).toBe(true);
    expect(shell.GetSelectedFlyFrame()).toBe(frame);
    expect(frame.GetAnchor().GetPageNum()).toBe(2);
  } finally {
    disposeDevice();
    session.Close();
  }
});
