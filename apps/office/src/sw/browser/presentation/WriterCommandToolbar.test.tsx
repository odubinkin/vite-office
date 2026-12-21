/** @fileoverview Shared office icon extraction preserves actual Writer toolbar visuals and resource order. */
import hyperlink from "../../../icon-themes/colibre_svg/cmd/sc_inserthyperlink.svg";
import annotation from "../../../icon-themes/colibre_svg/cmd/sc_shownote.svg";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { createWriterDocumentSession } from "../composition/writer-module";
import { createBrowserCommandSource } from "../../../framework/browser/presentation/command-surface";
import { WriterCommandToolbar } from "./WriterCommandToolbar";
import { writerStandardBarItems } from "../../uiconfig/swriter/toolbar/standardbar";
import { getWriterCommandResource } from "../../uiconfig/swriter/writer-command-resources";
it("preserves Writer standard toolbar source order and pinned Colibre symbols", /** Uses actual Writer Sfx bindings with the shared icon vocabulary. @returns Nothing. */ () => {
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
    const images = screen.getAllByRole("button").map(
      /** Reads the Vite URL, which may be inlined. @param button - Live tool. @returns Command image. */
      (button) => button.querySelector("svg.office-colibre image")?.getAttribute("href"),
    );
    expect(images.every(Boolean)).toBe(true);
    expect(new Set(images).size).toBe(items.length);
    for (const [index, item] of items.entries()) {
      if (item.commandId === ".uno:HyperlinkDialog") expect(images[index]).toBe(hyperlink);
      if (item.commandId === ".uno:InsertAnnotation") expect(images[index]).toBe(annotation);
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
