/** @fileoverview Exercises the nested Writer search dialog keyboard and focus contracts. */
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { expect, it } from "vitest";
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
