/** @fileoverview Verifies mounted break choice focus,default form acceptance and original cancellation paths. */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { WriterInsertBreakDialog } from "./WriterInsertBreakDialog";
afterEach(cleanup);
it("focuses the actual choice and retains native form/cancel keyboard ownership", /** No document mutation occurs before the original request completes. @returns Nothing. */ () => {
  const cancel = vi.fn(),
    submit = vi.fn();
  render(<WriterInsertBreakDialog pageStyles={[]} onCancel={cancel} onSubmit={submit} />);
  const choice = screen.getByRole("radio", { name: "Page break" });
  expect(choice).toHaveFocus();
  fireEvent.keyDown(choice, { key: "ArrowDown" });
  fireEvent.submit(choice.closest("form") as HTMLFormElement);
  expect(submit).toHaveBeenCalledExactlyOnceWith({ breakKind: "page" });
  fireEvent.keyDown(choice, { key: "Escape" });
  expect(cancel).toHaveBeenCalledOnce();
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  expect(cancel).toHaveBeenCalledTimes(2);
});
it("keeps backdrop pointer presses from stealing the mounted break choice", /** The same guard permits actual widget presses and never accepts or cancels a request. @returns Nothing. */ () => {
  const cancel = vi.fn(),
    submit = vi.fn();
  render(<WriterInsertBreakDialog pageStyles={[]} onCancel={cancel} onSubmit={submit} />);
  const choice = screen.getByRole("radio", { name: "Page break" });
  expect(fireEvent.mouseDown(screen.getByRole("dialog"))).toBe(false);
  expect(fireEvent.mouseDown(choice)).toBe(true);
  expect(choice).toHaveFocus();
  expect(cancel).not.toHaveBeenCalled();
  expect(submit).not.toHaveBeenCalled();
});
