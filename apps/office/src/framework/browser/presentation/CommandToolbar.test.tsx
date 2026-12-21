/** @fileoverview Verifies generic resource-driven toolbar projection. */

import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { BrowserCommandSource } from "./command-surface";
import { CommandButton, CommandToolbarItems, type CommandIcon } from "./CommandToolbar";
import { OfficeToolbar } from "./OfficeToolbar";

const definition = {
  execute: /** Implements the inert descriptor. @returns Undefined. */ () => undefined,
  id: ".uno:Known",
  label: "Known",
} as const;

/** Creates a deterministic Sfx-shaped command source. @returns Mock command source. */
function createCommandSource(): BrowserCommandSource {
  const controllerState = { checked: true, enabled: true };
  const unavailableState = { enabled: false };
  return {
    CreateControllerItem:
      /** Creates a bindings item including native unavailable state. @param commandId - Source command. @returns Controller item. */ (
        commandId,
      ) => ({
        Dispose: /** Releases no test resources. @returns Nothing. */ () => undefined,
        GetState: /** Returns checked enabled state. @returns Command state. */ () =>
          commandId === definition.id ? controllerState : unavailableState,
        Subscribe: /** Registers no invalidation in a static fixture. @returns Cleanup. */ () =>
          /** Cleans up no test resources. @returns Nothing. */ () =>
            undefined,
      }),
    Execute: vi.fn(
      /** Returns deterministic dispatch. @param commandId - Command identity. @returns Executed result. */ (
        commandId,
      ) => ({
        commandId,
        status: "executed" as const,
        value: undefined,
      }),
    ),
    QueryCommand: vi.fn(
      /** Resolves only the known descriptor. @param commandId - Command identity. @returns Descriptor or undefined. */ (
        commandId,
      ) => (commandId === definition.id ? definition : undefined),
    ),
  };
}

/** Minimal icon used to cover framework-owned icon projection. @returns Icon element. */
const TestIcon: CommandIcon =
  /** Renders the test icon. @param props - Icon attributes. @returns SVG icon. */ (props) => (
    <svg data-testid="command-icon" {...props} />
  );

describe("CommandToolbar", /** Groups generic toolbar behavior. @returns Nothing. */ function defineCommandToolbarTests(): void {
  it("retains unresolved source commands disabled and dispatches a resolved label button", /** Verifies resolution and dispatch. @returns Nothing. */ function dispatchesResolvedButton(): void {
    const commandSource = createCommandSource();
    const { rerender } = render(
      <CommandButton
        commandId=".uno:Missing"
        commandSource={commandSource}
        getCommandResource={
          /** Returns missing resource metadata. @returns Command resource. */ () => ({
            label: "Missing",
            semantics: "action",
          })
        }
        resolveArguments={/** Resolves no arguments. @returns Undefined. */ () => undefined}
      />,
    );
    expect(screen.getByRole("button", { name: "Missing" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Missing" }));
    expect(commandSource.Execute).not.toHaveBeenCalled();

    rerender(
      <CommandButton
        commandId={definition.id}
        commandSource={commandSource}
        getCommandResource={
          /** Returns checked resource metadata. @returns Command resource. */ () => ({
            label: "Known",
            semantics: "check",
          })
        }
        resolveArguments={
          /** Resolves deterministic toolbar arguments. @returns Dispatch arguments. */ () => ({
            source: "toolbar",
          })
        }
      />,
    );
    const button = screen.getByRole("button", { name: "Known" });
    expect(button).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(button);
    expect(commandSource.Execute).toHaveBeenCalledWith(definition.id, { source: "toolbar" });
  });

  it("renders separators, icons, content, and delegated select placements", /** Verifies all generic placement projections. @returns Nothing. */ function rendersToolbarPlacements(): void {
    const commandSource = createCommandSource();
    const { rerender } = render(
      <CommandToolbarItems
        commandSource={commandSource}
        getButtonContent={
          /** Returns deterministic text content. @returns Button content. */ () => "Content"
        }
        getCommandResource={
          /** Returns action resource metadata. @returns Command resource. */ () => ({
            label: "Known",
            semantics: "action",
          })
        }
        icons={new Map([[definition.id, TestIcon]])}
        items={[
          { kind: "separator" },
          { commandId: definition.id, kind: "command" },
          { kind: "font-select" },
        ]}
        renderSpecialItem={
          /** Renders one delegated selector. @param _item - Special placement. @param index - Resource index. @returns Selector marker. */ (
            _item,
            index,
          ) => <span key={index}>Special {index}</span>
        }
        resolveArguments={/** Resolves no arguments. @returns Undefined. */ () => undefined}
      />,
    );
    expect(screen.getByText("Content")).toBeVisible();
    expect(screen.queryByTestId("command-icon")).not.toBeInTheDocument();
    expect(screen.getByText("Special 2")).toBeVisible();

    rerender(
      <CommandToolbarItems
        commandSource={commandSource}
        getCommandResource={
          /** Returns action resource metadata. @returns Command resource. */ () => ({
            label: "Known",
            semantics: "action",
          })
        }
        icons={new Map([[definition.id, TestIcon]])}
        items={[{ commandId: definition.id, kind: "command" }, { kind: "command-select" }]}
        resolveArguments={/** Resolves no arguments. @returns Undefined. */ () => undefined}
      />,
    );
    expect(screen.getByTestId("command-icon")).toBeInTheDocument();
    expect(screen.queryByText("Special 1")).not.toBeInTheDocument();
  });
});

it("retains editor focus only on primary presses over docked tools", /** Checks cancellation of the browser focus transfer, including icon hit targets. @returns Nothing. */ () => {
  const { unmount } = render(
    <>
      <input aria-label="Editor" data-office-retain-editor-focus="" />
      <OfficeToolbar label="Tools" className="">
        <button type="button">
          <svg data-testid="primary-tool" />
        </button>
        <button type="button" aria-haspopup="menu">
          Popup
        </button>
        <input aria-label="Font" role="combobox" aria-expanded="false" />
      </OfficeToolbar>
    </>,
  );
  const icon = screen.getByTestId("primary-tool"),
    font = screen.getByLabelText("Font");
  screen.getByLabelText("Editor").focus();
  expect(fireEvent.mouseDown(icon, { button: 0 })).toBe(false);
  expect(fireEvent.mouseDown(icon, { button: 2 })).toBe(true);
  expect(fireEvent.mouseDown(screen.getByText("Popup"))).toBe(true);
  expect(fireEvent.mouseDown(font)).toBe(true);
  font.focus();
  expect(fireEvent.mouseDown(icon, { button: 0 })).toBe(true);
  unmount();
});
