/** @fileoverview Shared office header retains optional formatting-region visibility independent of suite composition. */
import { fireEvent, cleanup, render, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { OfficeWorkspaceHeader } from "./OfficeWorkspaceHeader";
import { OfficeToolbar } from "./OfficeToolbar";
it("omits an absent formatting region and mounts the owning view's supplied controls", /** Verifies the header's public optional-region contract when both current applications normally supply it. @returns Nothing. */ () => {
  const common = {
    documentTitle: "Shared document",
    onDocumentTitleChange: vi.fn(),
    titleLabel: "Document title",
    editTitleLabel: "Edit document title",
    subtitle: "Office workspace",
    standardToolbarLabel: "Standard controls",
    formattingToolbarLabel: "Formatting controls",
    menuBar: <nav aria-label="Office menus" />,
    toolbar: <button type="button">Open document</button>,
  };
  const mounted = render(<OfficeWorkspaceHeader {...common} />);
  expect(screen.getByRole("button", { name: "Shared document" })).toHaveAccessibleDescription(
    "Edit document title",
  );
  expect(screen.getByRole("toolbar", { name: "Standard controls" })).toBeVisible();
  expect(screen.queryByRole("toolbar", { name: "Formatting controls" })).not.toBeInTheDocument();
  mounted.rerender(
    <OfficeWorkspaceHeader
      {...common}
      formattingToolbar={<button type="button">Format selection</button>}
    />,
  );
  expect(
    within(screen.getByRole("toolbar", { name: "Formatting controls" })).getByRole("button", {
      name: "Format selection",
    }),
  ).toBeVisible();
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Shared document");
  cleanup();
});

it("traverses only live toolbox items and respects editor and popup key ownership", /** Exercises VCL highlight cycling over an interleaved toolbar. @returns Nothing. */ () => {
  const focusDocument = vi.fn(),
    command = vi.fn();
  const { unmount } = render(
    <OfficeToolbar label="Travel" className="" focusDocument={focusDocument}>
      <button type="button">First</button>
      <button type="button" disabled>
        Disabled
      </button>
      <div hidden>
        <button type="button">Invisible</button>
      </div>
      <button type="button" aria-disabled="true">
        Unavailable
      </button>
      <span role="separator" />
      <button type="button" tabIndex={-1}>
        Secondary
      </button>
      <button type="button" onClick={command} aria-expanded={false}>
        Menu
      </button>
      <div role="dialog" aria-label="Popup">
        <button type="button">Inside</button>
      </div>
      <input role="combobox" aria-label="Value" aria-expanded={false} aria-controls="values" />
      <button type="button">Last</button>
    </OfficeToolbar>,
  );
  try {
    const first = screen.getByText("First"),
      last = screen.getByText("Last"),
      menu = screen.getByText("Menu"),
      input = screen.getByRole("combobox"),
      inside = screen.getByText("Inside");
    first.focus();
    fireEvent.keyDown(first, { key: "ArrowRight", shiftKey: true });
    fireEvent.keyDown(first, { key: "ArrowRight", isComposing: true });
    expect(first).toHaveFocus();
    fireEvent.keyDown(first, { key: "ArrowRight" });
    expect(menu).toHaveFocus();
    fireEvent.keyDown(menu, { key: "ArrowDown" });
    expect(command).toHaveBeenCalledOnce();
    for (const modifier of ["shiftKey", "ctrlKey", "altKey", "metaKey"]) {
      expect(fireEvent.keyDown(menu, { key: " ", [modifier]: true })).toBe(false);
      for (const key of ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "PageUp", "PageDown"])
        expect(fireEvent.keyDown(menu, { key, [modifier]: true })).toBe(false);
      fireEvent.keyDown(menu, { key: "End", [modifier]: true });
      expect(last).toHaveFocus();
      fireEvent.keyDown(last, { key: "Home", [modifier]: true });
      expect(first).toHaveFocus();
      expect(fireEvent.keyDown(first, { key: " ", [modifier]: true })).toBe(false);
      expect(fireEvent.keyDown(input, { key: " ", [modifier]: true })).toBe(true);
      expect(fireEvent.keyDown(inside, { key: " ", [modifier]: true })).toBe(true);
      menu.focus();
    }
    expect(command).toHaveBeenCalledTimes(5);
    fireEvent.keyDown(menu, { key: "ArrowRight" });
    expect(input).toHaveFocus();
    fireEvent.keyDown(input, { key: "Home" });
    expect(input).toHaveFocus();
    fireEvent.keyDown(input, { key: "Tab" });
    expect(last).toHaveFocus();
    fireEvent.keyDown(last, { key: "ArrowRight" });
    expect(first).toHaveFocus();
    inside.focus();
    fireEvent.keyDown(inside, { key: "ArrowRight" });
    fireEvent.keyDown(inside, { key: "Escape" });
    expect(inside).toHaveFocus();
    expect(focusDocument).not.toHaveBeenCalled();
    first.focus();
    fireEvent.keyDown(first, { key: "Escape" });
    expect(focusDocument).toHaveBeenCalledOnce();
    for (const key of ["PageUp", "PageDown"]) expect(fireEvent.keyDown(first, { key })).toBe(false);
    for (const modifier of ["shiftKey", "ctrlKey", "altKey", "metaKey"]) {
      expect(fireEvent.keyDown(input, { key: "Escape", [modifier]: true })).toBe(true);
      expect(fireEvent.keyDown(inside, { key: "Escape", [modifier]: true })).toBe(true);
      expect(fireEvent.keyDown(first, { key: "Escape", [modifier]: true })).toBe(false);
    }
    expect(focusDocument).toHaveBeenCalledTimes(5);
  } finally {
    unmount();
  }
});
