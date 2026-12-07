/** @fileoverview Shared office icon extraction preserves actual Writer toolbar visuals and resource order. */
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { createWriterDocumentSession } from "../composition/writer-module";
import { createBrowserCommandSource } from "../../../framework/browser/presentation/command-surface";
import { WriterCommandToolbar } from "./WriterCommandToolbar";
import { writerStandardBarItems } from "../../uiconfig/swriter/toolbar/standardbar";
import { getWriterCommandResource } from "../../uiconfig/swriter/writer-command-resources";
it("preserves Writer standard toolbar source order and original Lucide symbols", /** Uses actual Writer Sfx bindings with the shared icon vocabulary. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  try {
    render(
      <WriterCommandToolbar
        commandSource={createBrowserCommandSource(session.view.GetViewFrame())}
        resolveArguments={/** No parameterized commands. @returns Undefined. */ () => undefined}
        onInsertTable={/** Not exercised here. @returns Nothing. */ () => undefined}
        onTableMoreOptions={/** Not exercised here. @returns Nothing. */ () => undefined}
      />,
    );
    const items = writerStandardBarItems.filter(
      /** Selects command placements. @param item - Placement. @returns Whether command. */ (
        item,
      ) => item.kind === "command",
    );
    expect(
      screen
        .getAllByRole("button")
        .map(
          /** Reads actual accessible labels. @param button - Shared control. @returns Label. */ (
            button,
          ) => button.getAttribute("aria-label"),
        ),
    ).toEqual(
      items.map(
        /** Reads native Writer labels including table controller. @param item - Source placement. @returns Label. */ (
          item,
        ) =>
          item.commandId === ".uno:InsertTable"
            ? "Insert Table"
            : getWriterCommandResource(item.commandId).label,
      ),
    );
    for (const [url, icon] of [
      [".uno:AddDirect", "file-plus"],
      [".uno:Open", "folder-open"],
      [".uno:Print", "printer"],
      [".uno:Cut", "scissors"],
      [".uno:Copy", "copy"],
      [".uno:Paste", "clipboard-paste"],
      [".uno:Undo", "undo-2"],
      [".uno:Redo", "redo-2"],
      [".uno:HyperlinkDialog", "link"],
      [".uno:InsertBookmark", "bookmark"],
      [".uno:InsertGraphic", "image"],
      [".uno:InsertAnnotation", "message-square"],
      [".uno:InsertPagebreak", "separator-horizontal"],
    ] as const) {
      expect(
        screen
          .getByRole("button", { name: getWriterCommandResource(url).label })
          .querySelector(`svg.lucide-${icon}`),
      ).not.toBeNull();
    }
  } finally {
    cleanup();
    session.Close();
  }
});

it("opens the original Insert Field toolbar popup and dispatches its native slots", /** Exercises the resource controller and standard toolbar bindings. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  try {
    render(
      <WriterCommandToolbar
        commandSource={createBrowserCommandSource(session.view.GetViewFrame())}
        resolveArguments={/** Field slots have no arguments. @returns Undefined. */ () => undefined}
        onInsertTable={/** Not exercised here. @returns Nothing. */ () => undefined}
        onTableMoreOptions={/** Not exercised here. @returns Nothing. */ () => undefined}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Field" }));
    const popup = screen.getByRole("menu", { name: "Field" });
    const items = within(popup).getAllByRole("menuitem");
    expect(
      items.map(
        /** Queries the original resource item label. @param item - Rendered entry. @returns Text label. */ (
          item,
        ) => item.textContent,
      ),
    ).toEqual([
      "Page Number Field",
      "Page Count",
      "Page Count In Range",
      "Date (fixed)",
      "Date (variable)",
      "Time (fixed)",
      "Time (variable)",
      "Title",
      "First Author",
      "Subject",
    ]);
    fireEvent.click(within(popup).getByRole("menuitem", { name: "Time (variable)" }));
    expect(screen.queryByRole("menu", { name: "Field" })).toBeNull();
    const node = session.view.GetWrtShell().GetActiveParagraph();
    expect(node.GetpSwpHints()?.GetOrdinaryFields()).toHaveLength(1);
  } finally {
    cleanup();
    session.Close();
  }
});
