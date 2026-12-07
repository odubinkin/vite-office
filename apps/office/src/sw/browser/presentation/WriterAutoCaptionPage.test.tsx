/** @fileoverview Automatic captions through Writer's profile, options and insertion commands. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SwModule } from "../../source/uibase/app/swmodule";
import { WRITER_COMMAND_IDS as commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import {
  createWriterBrowserSessionServices,
  createWriterDocumentSession,
} from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Creates an isolated browser profile and a real Writer session. @returns Session and its persisted caption configuration. */
function createAutoCaptionSession() {
  const module = new SwModule();
  const storage = new Map<string, boolean | number | string>();
  const session = createWriterDocumentSession(
    {
      ...createWriterBrowserSessionServices(),
      insertConfiguration: {
        /** Reads from the test profile in the original primitive type. @param name - Profile path. @param fallback - Configured default. @returns Effective value. */
        Get(name, fallback) {
          const value = storage.get(name);
          return typeof value === typeof fallback ? (value as typeof fallback) : fallback;
        },
        /** Persists an accepted setting in the test profile. @param name - Profile path. @param value - Approved value. @returns Nothing. */
        Put(name, value) {
          storage.set(name, value);
        },
      },
    },
    undefined,
    module,
  );
  return { session, module, storage };
}

it("uses accepted AutoCaption settings from Writer Options when inserting a table", /** Exercises the actual browser table command and native sequence field. @returns Nothing. */ () => {
  const { session, module, storage } = createAutoCaptionSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const workspace = render(<WriterWorkbench isActive view={view} />);
  try {
    act(
      /** Opens Writer Options. @returns Nothing. */
      () => {
        view.Execute(commands.optionsDialog);
      },
    );
    const options = within(screen.getByRole("dialog", { name: "Options" }));
    fireEvent.click(options.getByRole("treeitem", { name: "AutoCaption" }));
    expect(options.getByRole("textbox", { name: "Before caption" })).toBeDisabled();
    fireEvent.click(options.getByRole("checkbox", { name: "Writer Table" }));
    fireEvent.change(options.getByRole("textbox", { name: "Before caption" }), {
      target: { value: ": Inventory" },
    });
    fireEvent.change(options.getByRole("combobox", { name: "Position" }), {
      target: { value: "0" },
    });
    expect(options.getByRole("status")).toHaveTextContent("Table 1: Inventory");
    fireEvent.click(options.getByRole("button", { name: "OK" }));
    act(
      /** Dispatches the normal Insert Table dialog. @returns Nothing. */
      () => {
        view.Execute(commands.insertTable);
      },
    );
    const insert = within(screen.getByRole("dialog", { name: "Insert Table" }));
    fireEvent.click(insert.getByRole("button", { name: "Insert" }));
    const table = shell.IsCursorInTable();
    assert(table);
    const label = doc.nodes.at(table.GetIndex() - 1).GetTextNode();
    assert(label);
    expect(label.GetTextFormatColl().GetName()).toBe("Table");
    expect(label.GetpSwpHints()?.GetSequenceFields()[0]?.GetAttr().GetField().Expand()).toBe("1");
    expect(label.GetText()).toContain(": Inventory");
    expect(module.GetInsertConfig().GetCapOption("Frame").enabled).toBe(false);
    const profile = session.services.insertConfiguration;
    assert(profile);
    const reloaded = new SwModule().GetInsertConfig();
    reloaded.Load(profile);
    expect(reloaded.IsInsWithCaption(false)).toBe(true);
    expect(reloaded.IsInsWithCaption(true)).toBe(false);
    expect(reloaded.GetCapOption("Table")).toMatchObject({
      enabled: true,
      caption: ": Inventory",
      position: 0,
    });
    expect(storage.get("Office.Writer/Insert/Caption/Automatic")).toBe(true);
    expect(
      storage.get("Office.Writer/Insert/Caption/WriterObject/Table/Settings/CaptionText"),
    ).toBe(": Inventory");
  } finally {
    workspace.unmount();
    session.Close();
  }
});

it("commits AutoCaption independently of a cancelled Insert Caption and uses it for a new frame", /** Exercises the native child settings and frame insertion undo group. @returns Completion. */ async () => {
  const { session, module } = createAutoCaptionSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const workspace = render(<WriterWorkbench isActive view={view} />);
  try {
    act(
      /** Inserts one table through the browser command. @returns Nothing. */
      () => {
        view.Execute(commands.insertTable);
      },
    );
    const insert = within(screen.getByRole("dialog", { name: "Insert Table" }));
    fireEvent.click(insert.getByRole("button", { name: "Insert" }));
    fireEvent.click(screen.getByRole("button", { name: "Caption" }));
    const caption = within(screen.getByRole("dialog", { name: "Insert Caption" }));
    fireEvent.click(caption.getByRole("button", { name: "AutoCaption…" }));
    const auto = within(screen.getByRole("dialog", { name: "AutoCaption" }));
    expect(auto.getByRole("checkbox", { name: "Writer Table" })).not.toBeChecked();
    fireEvent.click(auto.getByRole("checkbox", { name: "Writer Frame" }));
    expect(auto.getByRole("combobox", { name: "Category" })).toHaveValue("Text");
    fireEvent.change(auto.getByRole("textbox", { name: "Before caption" }), {
      target: { value: ": Notes" },
    });
    fireEvent.click(auto.getByRole("button", { name: "OK" }));
    expect(caption.getByRole("button", { name: "AutoCaption…" })).toHaveFocus();
    await act(
      /** Releases the manual command after its independent child is committed. @returns Completion. */
      async () => {
        fireEvent.click(caption.getByRole("button", { name: "Cancel" }));
      },
    );
    expect(module.GetInsertConfig().GetCapOption("Frame").enabled).toBe(true);
    const doc = shell.GetDoc();
    const following = doc.paragraphs[0];
    assert(following);
    shell.FocusNode(following);
    const undo = doc.GetUndoManager().GetUndoActionCount();
    let result: ReturnType<typeof view.Execute> | undefined;
    act(
      /** Opens the original frame insertion dialog. @returns Nothing. */
      () => {
        result = view.Execute(commands.insertFrame);
      },
    );
    const dialog = within(screen.getByRole("dialog", { name: "Frame" }));
    await act(
      /** Accepts the default frame placement and waits for automatic captioning. @returns Completion. */
      async () => {
        fireEvent.click(dialog.getByRole("button", { name: "OK" }));
        if (result?.status === "executed") await result.value;
      },
    );
    const frame = shell.GetSelectedFlyFrame();
    const start = frame?.GetContent().GetContentIdx()?.GetNode();
    assert(start?.IsStartNode());
    const blocks = doc.nodes.GetSectionContent(start);
    expect(blocks).toHaveLength(2);
    const label = blocks[1]?.GetTextNode();
    expect(label?.GetText()).toContain(": Notes");
    expect(label?.GetpSwpHints()?.GetSequenceFields()[0]?.GetAttr().GetField().Expand()).toBe("1");
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(undo + 1);
    act(
      /** Replays the original frame and label as one insertion action. @returns Nothing. */
      () => {
        expect(shell.Undo()).toBe(true);
        expect(doc.GetSpzFrameFormats().GetFormatCount()).toBe(0);
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(doc.GetSpzFrameFormats().GetFormatCount()).toBe(1);
    expect(label?.GetText()).toContain(": Notes");
  } finally {
    workspace.unmount();
    session.Close();
  }
});
