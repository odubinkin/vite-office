/** @fileoverview Real border toolbox keyboard, modifier, focus, disabled and line-style selection contracts. */
import { render, screen, fireEvent, act, cleanup } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { BorderSelect, BorderLineStyleSelect } from "./BorderSelect";
import { useToolboxPopup } from "./use-toolbox-popup";
import { SvxLineItem } from "../../../editeng/inc/lineitem";
import { SvxBorderLine, SvxBorderLineStyle } from "../../../editeng/source/items/borderline";
afterEach(cleanup);
const common = { enabled: true, label: "Borders", className: "size-8", icon: <span>icon</span> };
it("navigates actual preset buttons and returns focus on Escape and selection", /** navigates actual preset buttons and returns focus on Escape and selection. @returns Observed test result. */ () => {
  const dispatch = vi.fn();
  const r = render(<BorderSelect {...common} dispatch={dispatch} />);
  const main = screen.getByRole("button", { name: "Borders" });
  fireEvent.click(main);
  const group = screen.getByRole("group", { name: /Borders/ }),
    buttons = group.querySelectorAll("button");
  fireEvent.keyDown(group, { key: "ArrowRight" });
  const keys = ["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End", "x"];
  for (const key of keys) {
    required(buttons[0]).focus();
    fireEvent.keyDown(required(buttons[0]), { key });
    expect(group.contains(document.activeElement)).toBe(true);
  }
  fireEvent.keyDown(required(buttons[0]), { key: "Escape" });
  expect(main).toHaveFocus();
  expect(document.querySelector("[role=group]")).toBeNull();
  for (const modifiers of [
    { shiftKey: true },
    { shiftKey: true, ctrlKey: true },
    { altKey: true },
    { metaKey: true },
    {},
  ]) {
    fireEvent.click(screen.getByLabelText("Borders presets", { selector: "summary" }));
    fireEvent.click(screen.getByRole("button", { name: "Outer Border" }), modifiers);
    expect(dispatch.mock.lastCall?.[0]).toBe(".uno:SetBorderStyle");
    expect(main).toHaveFocus();
  }
  fireEvent.click(main);
  expect(document.querySelector("[role=group]")).toBeNull();
  r.rerender(<BorderSelect {...common} enabled={false} dispatch={dispatch} />);
  fireEvent.click(screen.getByLabelText("Borders presets", { selector: "summary" }));
  expect(document.querySelector("[role=group]")).toBeNull();
});
it("uses actual style items, native None, and external dismissal", /** uses actual style items, native None, and external dismissal. @returns Observed test result. */ () => {
  const onSelect = vi.fn(),
    value = new SvxLineItem(10201);
  value.SetLine(new SvxBorderLine(null, 20, SvxBorderLineStyle.DASHED));
  const r = render(<BorderLineStyleSelect {...common} value={value} onSelect={onSelect} />);
  const anchor = screen.getByLabelText("Borders options", { selector: "summary" });
  fireEvent.click(anchor);
  expect(screen.getByRole("button", { name: "Dashed" })).toHaveAttribute("aria-pressed", "true");
  const dotted = screen.getByRole("button", { name: "Dotted" });
  fireEvent.pointerDown(dotted);
  expect(screen.getByRole("button", { name: "Dotted" })).toBeVisible();
  fireEvent.keyDown(dotted, { key: "ArrowDown" });
  fireEvent.click(dotted);
  expect((onSelect.mock.lastCall?.[0] as SvxLineItem).GetLine()?.GetWidth()).toBe(15);
  expect(anchor).toHaveFocus();
  fireEvent.click(anchor);
  fireEvent.click(screen.getByRole("button", { name: "None" }));
  expect((onSelect.mock.lastCall?.[0] as SvxLineItem).GetLine()).toBeNull();
  fireEvent.click(anchor);
  fireEvent.pointerDown(document.body);
  expect(document.querySelector("[role=group]")).toBeNull();
  fireEvent.click(anchor);
  anchor.focus();
  fireEvent.keyDown(document, { key: "Escape" });
  expect(anchor).toHaveFocus();
  fireEvent.click(anchor);
  fireEvent.keyDown(document, { key: "a" });
  fireEvent.resize(window);
  fireEvent.scroll(document);
  expect(screen.getByRole("group", { name: /Borders/ })).toBeVisible();
  act(
    /** Checks the native boundary contract against actual owners. @returns Observed test result. */ () => {
      (anchor.parentElement as HTMLDetailsElement).open = false;
      fireEvent(required(anchor.parentElement), new Event("toggle"));
    },
  );
  expect(document.querySelector("[role=group]")).toBeNull();
  r.rerender(
    <BorderLineStyleSelect {...common} enabled={false} value={null} onSelect={onSelect} />,
  );
  fireEvent.click(anchor);
  expect(document.querySelector("[role=group]")).toBeNull();
});
/** Exercises real optional-ref lifecycle before host attachment and externally populated geometry. @param props - Attachment mode. @returns Mounted probe. */
function Probe({ mode }: { mode: string }) {
  const { ref, open, toggle, close } = useToolboxPopup();
  return (
    <>
      <button
        onClick={
          /** Checks the native boundary contract against actual owners. @returns Observed test result. */ () => {
            toggle();
            close(true);
          }
        }
      >
        toggle
      </button>
      {mode !== "none" && (
        <details ref={ref}>
          <summary
            onClick={
              /** Checks the native boundary contract against actual owners. @param e - Actual test input. @returns Observed test result. */ (
                e,
              ) => {
                e.preventDefault();
                toggle();
              }
            }
          >
            probe
          </summary>
          {mode === "full" && open && <div>content</div>}
        </details>
      )}
    </>
  );
}
it("handles unattached and single-child popups and bounded above/below geometry", /** handles unattached and single-child popups and bounded above/below geometry. @returns Observed test result. */ () => {
  const r = render(<Probe mode="none" />);
  fireEvent.click(screen.getByRole("button"));
  fireEvent.keyDown(document, { key: "Escape" });
  r.unmount();
  const attached = render(<Probe mode="empty" />);
  fireEvent.click(screen.getByText("probe"));
  fireEvent.resize(window);
  attached.rerender(<Probe mode="full" />);
  if (!(screen.getByText("probe").parentElement as HTMLDetailsElement).open)
    fireEvent.click(screen.getByText("probe"));
  const anchor = screen.getByText("probe"),
    details = required(anchor.parentElement);
  const panel = details.lastElementChild as HTMLElement;
  vi.spyOn(anchor, "getBoundingClientRect").mockReturnValue({
    top: 700,
    bottom: 730,
    left: 900,
    right: 920,
    width: 20,
    height: 30,
    x: 900,
    y: 700,
    /** Checks the native boundary contract against actual owners. @returns Observed test result. */ toJSON() {},
  });
  Object.defineProperty(panel, "scrollHeight", { value: 500, configurable: true });
  fireEvent.resize(window);
  expect(panel.style.top).toBe("194px");
  document.body.focus();
  fireEvent.keyDown(document, { key: "Escape" });
  expect((details as HTMLDetailsElement).open).toBe(false);
});

/** Requires an actual test fixture owner and fails at its missing boundary. @param value - Actual fixture value. @returns Present fixture. */
function required<T>(value: T | null | undefined): T {
  if (value === null || value === undefined) throw new Error("Missing actual fixture owner");
  return value;
}
it("opens from the split button and respects ValueSet boundaries", /** Checks navigation without dispatch. @returns Nothing. */ () => {
  const dispatch = vi.fn();
  render(<BorderSelect {...common} dispatch={dispatch} />);
  const main = screen.getByRole("button", { name: "Borders" });
  fireEvent.keyDown(main, { key: "ArrowUp", shiftKey: true });
  expect(screen.queryByRole("group", { name: "Borders presets" })).toBeNull();
  fireEvent.keyDown(main, { key: "ArrowDown" });
  const first = screen.getByRole("button", { name: "No Borders" });
  expect(first).toHaveFocus();
  for (const key of ["ArrowLeft", "ArrowUp"]) {
    fireEvent.keyDown(first, { key });
    expect(first).toHaveFocus();
  }
  fireEvent.keyDown(first, { key: "ArrowDown" });
  const left = screen.getByRole("button", { name: "Left Border" });
  expect(left).toHaveFocus();
  fireEvent.keyDown(left, { key: "End" });
  const last = screen.getByRole("button", { name: "Left and Right Borders" });
  fireEvent.keyDown(last, { key: "ArrowRight" });
  expect(last).toHaveFocus();
  fireEvent.keyDown(last, { key: "PageUp", shiftKey: true });
  expect(last).toHaveFocus();
  fireEvent.keyDown(last, { key: "PageUp" });
  const fourth = screen.getByRole("button", { name: "Criss-Cross Border" });
  expect(fourth).toHaveFocus();
  fireEvent.keyDown(fourth, { key: "PageDown" });
  expect(last).toHaveFocus();
  fireEvent.keyDown(last, { key: "Escape" });
  expect(main).toHaveFocus();
  expect(dispatch).not.toHaveBeenCalled();
});

it("restores the previous editor for a pointer preset and keeps an outside focus transfer", /** Checks that keyboard and pointer openers do not leak into subsequent popups. @returns Nothing. */ () => {
  render(
    <>
      <input aria-label="Cell" data-office-retain-editor-focus="" />
      <div role="toolbar" aria-label="Formatting">
        <BorderSelect {...common} dispatch={vi.fn()} />
      </div>
      <input aria-label="Other" />
    </>,
  );
  const cell = screen.getByLabelText("Cell"),
    main = screen.getByRole("button", { name: "Borders" }),
    arrow = screen.getByLabelText("Borders presets", { selector: "summary" });
  cell.focus();
  fireEvent.click(arrow);
  fireEvent.click(screen.getByRole("button", { name: "Outer Border" }));
  expect(cell).toHaveFocus();
  fireEvent.click(arrow);
  const other = screen.getByLabelText("Other");
  other.focus();
  fireEvent.pointerDown(other);
  expect(other).toHaveFocus();
  expect(screen.queryByRole("group", { name: "Borders presets" })).toBeNull();
  main.focus();
  fireEvent.keyDown(main, { key: "ArrowDown" });
  fireEvent.keyDown(screen.getByRole("button", { name: "No Borders" }), { key: "Escape" });
  expect(main).toHaveFocus();
});

it("retains the primary keyboard owner when Enter opens the line-style popup", /** Checks native ToolBox return focus and flat ValueSet mouse release. @returns Nothing. */ () => {
  const onSelect = vi.fn();
  render(
    <div role="toolbar">
      <BorderLineStyleSelect {...common} value={null} onSelect={onSelect} />
    </div>,
  );
  const main = screen.getByRole("button", { name: "Borders" });
  main.focus();
  fireEvent.click(main, { detail: 0 });
  const dotted = screen.getByRole("button", { name: "Dotted" });
  fireEvent.mouseUp(dotted, { button: 2 });
  fireEvent.mouseUp(dotted, { button: 0, altKey: true });
  expect(onSelect).not.toHaveBeenCalled();
  fireEvent.mouseUp(dotted, { button: 0 });
  expect(onSelect).toHaveBeenCalledTimes(1);
  expect(main).toHaveFocus();
});

it("keeps a held preset separate from applying the previous border", /** Verifies timer cancellation and release without dispatch. @returns Nothing. */ () => {
  vi.useFakeTimers();
  try {
    const dispatch = vi.fn();
    const view = render(
      <div role="toolbar">
        <BorderSelect {...common} dispatch={dispatch} />
      </div>,
    );
    const main = screen.getByRole("button", { name: "Borders" });
    fireEvent.click(main);
    fireEvent.click(screen.getByRole("button", { name: "Outer Border" }));
    expect(dispatch).toHaveBeenCalledTimes(1);
    fireEvent.mouseDown(main, { button: 0 });
    act(/** Fires the long press. @returns Nothing. */ () => vi.advanceTimersByTime(250));
    fireEvent.mouseUp(main, { button: 0 });
    fireEvent.click(main, { detail: 1 });
    expect(dispatch).toHaveBeenCalledTimes(1);
    const item = screen.getByRole("button", { name: "Outer Border" });
    fireEvent.keyDown(item, { key: "Escape" });
    fireEvent.mouseDown(main, { button: 0 });
    fireEvent.pointerCancel(window);
    act(/** Passes the cancelled deadline. @returns Nothing. */ () => vi.advanceTimersByTime(250));
    expect(screen.queryByRole("group", { name: "Borders presets" })).toBeNull();
    fireEvent.mouseDown(main, { button: 0 });
    view.rerender(
      <div role="toolbar">
        <BorderSelect {...common} dispatch={dispatch} enabled={false} />
      </div>,
    );
    act(/** Passes the disabled deadline. @returns Nothing. */ () => vi.advanceTimersByTime(250));
    expect(screen.queryByRole("group", { name: "Borders presets" })).toBeNull();
  } finally {
    vi.useRealTimers();
  }
});

it("enters the first row without claiming a match for dialog-only styles", /** Checks native cursor fallback, travel and cancel. @returns Nothing. */ () => {
  const value = new SvxLineItem(10201),
    onSelect = vi.fn();
  value.SetLine(new SvxBorderLine(null, 25, SvxBorderLineStyle.DOUBLE_THIN));
  render(<BorderLineStyleSelect {...common} value={value} onSelect={onSelect} />);
  const anchor = screen.getByLabelText("Borders options", { selector: "summary" });
  fireEvent.click(anchor);
  const first = screen.getByRole("button", { name: "None" });
  expect(first).toHaveFocus();
  expect(screen.queryByRole("button", { pressed: true })).toBeNull();
  fireEvent.keyDown(first, { key: "ArrowDown" });
  expect(screen.getByRole("button", { name: "Solid" })).toHaveFocus();
  fireEvent.keyDown(document, { key: "Escape" });
  expect(onSelect).not.toHaveBeenCalled();
  expect(anchor).toHaveFocus();
});
