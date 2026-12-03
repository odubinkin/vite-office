/** @fileoverview Exercises the nested Writer search dialog keyboard and focus contracts. */
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { TransliterationFlags } from "../../../i18nutil/inc/transliteration";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { SEARCH_OPTIONS_KEY } from "../storage/writer-search-options-store";
import { WriterWorkbench } from "./writer-view";

it("moves between Search Format pages with native keys and restores the active input", /** Covers both search subdialogs and search/replace field focus. @returns Completion. */ async () => {
  localStorage.removeItem(SEARCH_OPTIONS_KEY);
  const session = createWriterDocumentSession();
  const workbench = render(<WriterWorkbench isActive view={session.view} />);

  try {
    fireEvent.keyDown(window, { key: "h", ctrlKey: true });
    const parent = screen.getByRole("dialog", { name: "Find and Replace" });
    const dialog = within(parent);
    fireEvent.click(dialog.getByText("Other options"));
    const search = dialog.getByLabelText("Find");
    const replace = dialog.getByLabelText("Replace with");
    fireEvent.click(dialog.getByRole("button", { name: "Format…" }));

    const modal = screen.getByRole("dialog", { name: "Search" });
    expect(modal).toHaveAttribute("open");
    expect(parent).toHaveAttribute("inert");
    const format = within(modal);
    const tabs = within(format.getByRole("tablist", { name: "Search" }));
    const font = tabs.getByRole("tab", { name: "Font" });
    const highlighting = tabs.getByRole("tab", { name: "Highlighting" });
    expect(font).toHaveFocus();
    expect(highlighting).toHaveAttribute("tabindex", "-1");

    fireEvent.keyDown(font, { key: "ArrowLeft" });
    expect(highlighting).toHaveFocus();
    expect(highlighting).toHaveAttribute("aria-selected", "true");
    expect(highlighting).toHaveAttribute("tabindex", "0");
    const highlightingPanel = format.getByRole("tabpanel", { name: "Highlighting" });
    expect(highlighting).toHaveAttribute("aria-controls", highlightingPanel.id);

    fireEvent.keyDown(highlighting, { key: "PageDown", ctrlKey: true });
    expect(font).toHaveFocus();
    expect(font).toHaveAttribute("aria-selected", "true");
    const fontPanel = format.getByRole("tabpanel", { name: "Font" });
    fireEvent.keyDown(fontPanel, { key: "Tab", ctrlKey: true });
    expect(tabs.getByRole("tab", { name: "Font Effects" })).toHaveFocus();
    fireEvent.keyDown(document.activeElement as HTMLElement, { key: "Escape" });
    expect(screen.queryByRole("dialog", { name: "Search" })).toBeNull();
    await waitFor(
      /** Confirms queued focus once the parent is active. @returns Assertion. */ () =>
        expect(search).toHaveFocus(),
    );

    fireEvent.focus(replace);
    fireEvent.click(dialog.getByRole("button", { name: "Format…" }));
    const replacement = within(screen.getByRole("dialog", { name: "Replace" }));
    fireEvent.click(replacement.getByRole("button", { name: "OK" }));
    await waitFor(
      /** Confirms acceptance returns to Replace. @returns Assertion. */ () =>
        expect(replace).toHaveFocus(),
    );

    fireEvent.focus(search);
    fireEvent.click(dialog.getByRole("button", { name: "Attributes…" }));
    const attributes = screen.getByRole("dialog", { name: "Attributes" });
    expect(attributes).toHaveAttribute("open");
    expect(within(attributes).getAllByRole("checkbox")[0]).toHaveFocus();
    fireEvent.keyDown(document.activeElement as HTMLElement, { key: "Escape" });
    await waitFor(
      /** Confirms checklist dismissal returns to Find. @returns Assertion. */ () =>
        expect(search).toHaveFocus(),
    );
  } finally {
    workbench.unmount();
    session.view.Close();
  }
});

it("returns from Sounds without dispatching unchanged or private transliteration edits", /** Exercises the single-tab result and modeless save boundary. @returns Completion. */ async () => {
  localStorage.removeItem(SEARCH_OPTIONS_KEY);
  const session = createWriterDocumentSession();
  const dispatch = vi.spyOn(session.view, "Execute");
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    fireEvent.keyDown(window, { key: "h", ctrlKey: true });
    const dialog = within(screen.getByRole("dialog", { name: "Find and Replace" }));
    fireEvent.click(dialog.getByText("Other options"));
    fireEvent.click(dialog.getByRole("checkbox", { name: "Sounds like (Japanese)" }));
    const sounds = dialog.getByRole("button", { name: "Sounds…" });
    const flag = TransliterationFlags.ignoreBaFa_ja_JP;
    fireEvent.click(sounds);
    let modal = screen.getByRole("dialog", { name: "Japanese Search Options" });
    expect(modal).toHaveAttribute("open");
    expect(within(modal).getByRole("checkbox", { name: "uppercase/lowercase" })).toHaveFocus();
    const toggle = within(modal).getByRole("checkbox", { name: "ba/va, ha/fa" });
    const initialBaFa = (toggle as HTMLInputElement).checked;
    dispatch.mockClear();
    fireEvent.click(within(modal).getByRole("button", { name: "OK" }));
    expect(dispatch).not.toHaveBeenCalled();
    await waitFor(
      /** Waits for modal cleanup. @returns Focus assertion. */ () => expect(sounds).toHaveFocus(),
    );

    fireEvent.click(sounds);
    modal = screen.getByRole("dialog", { name: "Japanese Search Options" });
    fireEvent.click(within(modal).getByRole("checkbox", { name: "ba/va, ha/fa" }));
    fireEvent.click(within(modal).getByRole("button", { name: "OK" }));
    expect(dispatch).not.toHaveBeenCalled();
    fireEvent.click(dialog.getByRole("button", { name: "Close" }));
    const searchOff = dispatch.mock.calls.find(
      /** Identifies native SearchOff after applying the private dialog draft. @param call - Writer dispatch. @returns Whether closing. */ (
        call,
      ) => call[0] === WRITER_COMMAND_IDS.searchOff,
    );
    expect(searchOff?.[1]).toMatchObject({ SearchItem: { japaneseFlags: expect.any(Number) } });
    expect((session.view.GetSearch().GetSearchItem().japaneseFlags & flag) !== 0).toBe(
      !initialBaFa,
    );
  } finally {
    dispatch.mockRestore();
    workbench.unmount();
    session.view.Close();
  }
});

it("reopens all three accepted similarity limits and returns focus to Similarities", /** Ports the reopened spin values from the pinned findSimilarity.py test. @returns Completion. */ async () => {
  localStorage.removeItem(SEARCH_OPTIONS_KEY);
  const session = createWriterDocumentSession();
  const dispatch = vi.spyOn(session.view, "Execute");
  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    fireEvent.keyDown(window, { key: "h", ctrlKey: true });
    const dialog = within(screen.getByRole("dialog", { name: "Find and Replace" }));
    fireEvent.click(dialog.getByText("Other options"));
    fireEvent.click(dialog.getByRole("checkbox", { name: "Similarity search" }));
    const settings = dialog.getByRole("button", { name: "Similarities…" });
    fireEvent.click(settings);
    const surface = screen.getByRole("dialog", { name: "Similarity Search" });
    expect(surface).toHaveAttribute("open");
    let modal = within(surface);
    expect(modal.getByRole("spinbutton", { name: "Exchange characters" })).toHaveFocus();
    const fields = ["Exchange characters", "Add characters", "Remove characters"];
    for (const name of fields) {
      const field = modal.getByRole("spinbutton", { name });
      expect(field).toHaveValue(2);
      fireEvent.change(field, { target: { value: "1" } });
    }
    dispatch.mockClear();
    fireEvent.click(modal.getByRole("button", { name: "OK" }));
    expect(dispatch).toHaveBeenCalledWith(
      WRITER_COMMAND_IDS.searchProperties,
      expect.objectContaining({
        similarity: expect.objectContaining({ changedChars: 1, deletedChars: 1, insertedChars: 1 }),
      }),
    );
    await waitFor(
      /** Waits for modal cleanup. @returns Focus assertion. */ () =>
        expect(settings).toHaveFocus(),
    );
    fireEvent.click(settings);
    modal = within(screen.getByRole("dialog", { name: "Similarity Search" }));
    for (const name of fields) expect(modal.getByRole("spinbutton", { name })).toHaveValue(1);
    fireEvent.keyDown(modal.getByRole("spinbutton", { name: "Exchange characters" }), {
      key: "Escape",
    });
    await waitFor(
      /** Confirms Escape returns to the invoker. @returns Focus assertion. */ () =>
        expect(settings).toHaveFocus(),
    );
  } finally {
    dispatch.mockRestore();
    workbench.unmount();
    session.view.Close();
  }
});
