/** @fileoverview Verifies that one popup consumes each nested keyboard event once. */
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { BrowserCommandSource } from "./command-surface";
import { menuMnemonics, menuMnemonicMatch } from "./menu-mnemonics";
import { CommandMenuBar, type MenuCommandResource } from "./CommandMenuBar";

/** Renders app-owned commands with distinct labels and a disabled sibling. @param semantics - Command presentation kind. @returns Mounted fixture and dispatch spy. */
function renderOwnedMenu(semantics: MenuCommandResource["semantics"] = "action") {
  const arguments_ = { selection: "owned-selection" };
  const execute = vi.fn(
    /** Records dispatch without mutating fixture state. @param commandId - Command identity. @returns Dispatch result. */ (
      commandId: string,
    ) => ({ commandId, status: "executed" as const, value: undefined }),
  );
  const source: BrowserCommandSource = {
    CreateControllerItem:
      /** Creates a stable app-owned bindings snapshot. @param id - Command identity. @returns Controller item. */ (
        id,
      ) => {
        const state = {
          enabled: id !== "disabled",
          ...(semantics === "action" ? {} : { checked: false }),
        };
        return {
          Dispose: /** Releases no fixture resources. @returns Nothing. */ () => undefined,
          GetState: /** Returns the stable snapshot. @returns State. */ () => state,
          Subscribe: /** Registers no fixture invalidation. @returns Cleanup. */ () =>
            /** Releases no subscription. @returns Nothing. */ () =>
              undefined,
        };
      },
    Execute: execute,
    QueryCommand:
      /** Resolves one owned command. @param id - Command identity. @returns Descriptor. */ (
        id,
      ) => ({
        id,
        label: id,
        execute: /** Performs no fixture action. @returns Nothing. */ () => undefined,
      }),
  };
  const mounted = render(
    <CommandMenuBar
      ariaLabel="Owned menus"
      commandSource={source}
      getCommandResource={
        /** Supplies distinct owned labels. @param id - Command identity. @returns Menu resource. */ (
          id,
        ) => ({
          label: id === "beta" ? "Beta" : id === "bravo" ? "Bravo" : id,
          semantics,
          shortcuts: [],
        })
      }
      idPrefix="owned"
      menus={[
        {
          id: "format",
          label: "Format",
          items: [
            { kind: "command", commandId: "root" },
            {
              id: "nested",
              kind: "submenu",
              label: "Nested",
              items: [
                { kind: "command", commandId: "beta", mnemonic: "a" },
                { kind: "command", commandId: "disabled" },
                { kind: "command", commandId: "bravo", mnemonic: "a" },
              ],
            },
          ],
        },
      ]}
      resolveArguments={
        /** Supplies the exact owned payload. @returns Dispatch arguments. */ () => arguments_
      }
    />,
  );
  fireEvent.click(screen.getByRole("menuitem", { name: "Format" }));
  return { ...mounted, execute, arguments_ };
}

/** Opens the existing nested popup by keyboard. @returns Nothing. */
function openNestedMenu(): void {
  const trigger = screen.getByRole("menuitem", { name: "Nested" });
  trigger.focus();
  fireEvent.keyDown(trigger, { key: "ArrowRight" });
}

describe("popup keyboard ownership", /** Groups event ownership regressions. @returns Nothing. */ function defineOwnershipTests(): void {
  for (const semantics of ["action", "check", "radio"] as const) {
    it(`executes a nested ${semantics} once with Enter after ignoring Space`, /** Verifies one dispatch with the exact command and arguments. @returns Nothing. */ function activatesNestedOnce(): void {
      const fixture = renderOwnedMenu(semantics);
      openNestedMenu();
      const role =
        semantics === "action"
          ? "menuitem"
          : semantics === "check"
            ? "menuitemcheckbox"
            : "menuitemradio";
      const command = screen.getByRole(role, { name: "Beta" });
      command.focus();
      expect(fireEvent.keyDown(command, { key: " " })).toBe(false);
      expect(command).toHaveFocus();
      expect(fixture.execute).not.toHaveBeenCalled();
      fireEvent.keyDown(command, { key: "Enter" });
      expect(fixture.execute).toHaveBeenCalledTimes(1);
      expect(fixture.execute).toHaveBeenCalledWith("beta", fixture.arguments_);
      expect(screen.queryAllByRole("menu")).toHaveLength(0);
    });
  }

  it("keeps top-level and pointer activation single", /** Verifies ancestor-owned keyboard and direct click controls. @returns Nothing. */ function retainsDirectActivation(): void {
    const fixture = renderOwnedMenu();
    fireEvent.keyDown(screen.getByRole("menuitem", { name: "root" }), { key: "Enter" });
    expect(fixture.execute).toHaveBeenCalledTimes(1);
    expect(fixture.execute).toHaveBeenLastCalledWith("root", fixture.arguments_);
    fireEvent.click(screen.getByRole("menuitem", { name: "Format" }));
    openNestedMenu();
    fireEvent.click(screen.getByRole("menuitem", { name: "Beta" }));
    expect(fixture.execute).toHaveBeenCalledTimes(2);
    expect(fixture.execute).toHaveBeenLastCalledWith("beta", fixture.arguments_);
  });

  it("includes disabled siblings and advances one item per arrow", /** Verifies nested traversal and disabled activation. @returns Nothing. */ function advancesNestedOnce(): void {
    const fixture = renderOwnedMenu();
    openNestedMenu();
    const beta = screen.getByRole("menuitem", { name: "Beta" });
    beta.focus();
    fireEvent.keyDown(beta, { key: "ArrowDown" });
    expect(screen.getByRole("menuitem", { name: "disabled" })).toHaveAttribute(
      "data-popup-highlighted",
      "true",
    );
    expect(screen.getByRole("menu", { name: "Nested menu" })).toHaveFocus();
    fireEvent.keyDown(screen.getByRole("menu", { name: "Nested menu" }), { key: "ArrowDown" });
    expect(screen.getByRole("menuitem", { name: "Bravo" })).toHaveFocus();
    fireEvent.keyDown(screen.getByRole("menuitem", { name: "disabled" }), { key: "Enter" });
    expect(screen.queryByRole("menu", { name: "Nested menu" })).not.toBeInTheDocument();
    expect(screen.getByRole("menu", { name: "Format menu" })).toBeVisible();
    expect(fixture.execute).not.toHaveBeenCalled();
  });

  it("wraps short child menus and continues from the pointer highlight before its timer fires", /** Uses a real nested popup with disabled entries and independent focus. @returns Nothing. */ () => {
    const fixture = renderOwnedMenu();
    openNestedMenu();
    const beta = screen.getByRole("menuitem", { name: "Beta" });
    const bravo = screen.getByRole("menuitem", { name: "Bravo" });
    const disabled = screen.getByRole("menuitem", { name: "disabled" });
    expect(beta).toHaveFocus();
    fireEvent.keyDown(beta, { key: "ArrowUp" });
    expect(bravo).toHaveFocus();
    fireEvent.keyDown(bravo, { key: "ArrowDown" });
    expect(beta).toHaveFocus();
    fireEvent.mouseMove(disabled);
    fireEvent.mouseMove(disabled);
    expect(disabled).toHaveAttribute("data-popup-highlighted", "true");
    expect(beta).toHaveFocus();
    fireEvent.keyDown(beta, { key: "ArrowDown" });
    expect(bravo).toHaveFocus();
    expect(fixture.execute).not.toHaveBeenCalled();
  });

  it("cycles duplicate mnemonic matches in the owning popup", /** Checks wraparound and the absence of dispatch. @returns Nothing. */ function cyclesMatches(): void {
    const fixture = renderOwnedMenu();
    openNestedMenu();
    const beta = screen.getByRole("menuitem", { name: "Beta" });
    const bravo = screen.getByRole("menuitem", { name: "Bravo" });
    fireEvent.keyDown(beta, { key: "A" });
    expect(bravo).toHaveFocus();
    fireEvent.keyDown(bravo, { key: "a" });
    expect(beta).toHaveFocus();
    fireEvent.keyDown(beta, { key: "d" });
    expect(beta).toHaveFocus();
    expect(fixture.execute).not.toHaveBeenCalled();
  });

  it("opens a submenu and executes a unique access key only in that popup", /** Exercises generated keys and nested dispatch. @returns Nothing. */ function dispatchesOnce(): void {
    const fixture = renderOwnedMenu();
    const popup = screen.getByRole("menu", { name: "Format menu" });
    fireEvent.keyDown(popup, { key: "n" });
    const beta = screen.getByRole("menuitem", { name: "Beta" });
    expect(beta).toHaveFocus();
    fireEvent.keyDown(beta, { key: "r" });
    expect(fixture.execute).not.toHaveBeenCalled();
    fireEvent.keyDown(beta, { key: "Escape" });
    fireEvent.keyDown(screen.getByRole("menuitem", { name: "Nested" }), { key: "r" });
    expect(fixture.execute).toHaveBeenCalledExactlyOnceWith("root", fixture.arguments_);
  });
});

it("reserves explicit keys before trying word initials and rare letters", /** Compares the two VCL allocation passes with disabled and duplicate entries. @returns Nothing. */ function assignsKeys(): void {
  /** Creates one rendered row. @param label - Menu text. @param key - Explicit mnemonic. @param disabled - Availability. @returns Button. */
  function row(label: string, key?: string, disabled = false): HTMLButtonElement {
    const button = document.createElement("button");
    button.dataset.menuLabel = label;
    if (key) button.dataset.mnemonic = key;
    button.disabled = disabled;
    return button;
  }
  const saveAs = row("Save As"),
    select = row("Select", "e");
  const entries = [
    saveAs,
    row("Search"),
    row("Settings", "S", true),
    select,
    row("Send", "e", true),
    row("Record"),
  ];
  expect(menuMnemonics(entries)).toEqual(["a", "h", "s", "e", "e", "r"]);
  expect(menuMnemonicMatch(entries, "S", saveAs)).toBeUndefined();
  expect(menuMnemonicMatch(entries, "E", saveAs)).toEqual({ entry: select, unique: true });
});
