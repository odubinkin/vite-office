/** @fileoverview Ports the pinned Writer Frame dialog insertion defaults and exercises native insertion history. */
import { assert, expect, it } from "vitest";
import { convertTwipToMm100 } from "../../../../tools/inc/UnitConversion";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { createWriterDocumentSession } from "../../../browser/composition/writer-module";
import { SwFrameSize } from "../../../inc/fmtfsize";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { SwPosition } from "../../core/crsr/pam";
import { ResetFramePage } from "../../ui/frmdlg/frmpage";

const command = WRITER_COMMAND_IDS.insertFrame;

it("inserts a native frame with the dialog's 2 cm width and To Character defaults", /** Ports test_insert_frame_dialog and test_insert_simple_frame. @returns Completion. */ async () => {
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
      width: 1134,
      height: 283,
      heightType: SwFrameSize.Minimum,
      anchor: RndStdIds.FLY_AT_CHAR,
    });
    dialogs.Complete(pending.id, {
      attributes: input.attributes.Clone(false),
      anchor: input.anchor,
    });
    await expect(dispatch.value).resolves.toBe(true);
    const frame = shell.GetSelectedFlyFrame();
    assert(frame);
    expect(convertTwipToMm100(BigInt(frame.GetFrameSize().GetWidth()))).toBe(2000n);
    expect(frame.GetAnchor().GetAnchorId()).toBe(RndStdIds.FLY_AT_CHAR);
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
    expect(shell.Undo()).toBe(true);
    expect(doc.GetSpzFrameFormats().IsAlive(frame)).toBe(false);
    expect(shell.Redo()).toBe(true);
    expect(shell.GetSelectedFlyFrame()).toBe(frame);
  } finally {
    session.Close();
  }
});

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
