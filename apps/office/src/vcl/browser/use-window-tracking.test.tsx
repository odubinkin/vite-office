/** @fileoverview Common VCL tracking accepts the legacy browser mouse domain while isolating touch/pen pointers. */
import { expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import {
  cancelWindowTrackingWithin,
  useWindowTracking,
  type WindowTrackingCallbacks,
} from "./use-window-tracking";
/** Mounts the actual common mouse-entry boundary. @param props - Observed tracking callbacks. @returns Mouse handle. */
function MouseOwner({
  callbacks,
}: {
  readonly callbacks: WindowTrackingCallbacks;
}): React.JSX.Element {
  const tracking = useWindowTracking();
  return (
    <button
      type="button"
      onMouseDown={
        /** Admits the genuine React mouse event without inventing a pointer id. @param event - Mouse press. @returns Nothing. */ (
          event,
        ) => {
          tracking.StartTracking(event, callbacks);
        }
      }
    >
      Legacy mouse
    </button>
  );
}
it("retains the legacy mouse domain and ignores touch or pen during mouse tracking", /** Checks native mouse fallback independently of pointer-id tracking. @returns Nothing. */ () => {
  const callbacks = { onStart: vi.fn(), onMove: vi.fn(), onEnd: vi.fn() };
  render(<MouseOwner callbacks={callbacks} />);
  fireEvent.mouseDown(screen.getByRole("button", { name: "Legacy mouse" }), { button: 0 });
  expect(callbacks.onStart).toHaveBeenCalledOnce();
  fireEvent.pointerMove(window, { pointerId: 1, pointerType: "touch", clientX: 10 });
  fireEvent.pointerMove(window, { pointerId: 2, pointerType: "pen", clientX: 11 });
  expect(callbacks.onMove).not.toHaveBeenCalled();
  fireEvent.pointerMove(window, { pointerId: 3, pointerType: "mouse", clientX: 12 });
  fireEvent(window, new MouseEvent("pointermove", { clientX: 13, bubbles: true }));
  expect(callbacks.onMove).toHaveBeenCalledTimes(2);
  fireEvent.pointerUp(window, { pointerId: 3, pointerType: "mouse", clientX: 14 });
  expect(callbacks.onEnd).toHaveBeenCalledExactlyOnceWith(
    false,
    expect.objectContaining({ clientX: 14 }),
  );
});

it("cancels once when a tracked mouse returns without its primary button", /** Checks device isolation and a late release. @returns Nothing. */ () => {
  const callbacks = { onStart: vi.fn(), onMove: vi.fn(), onEnd: vi.fn() };
  render(<MouseOwner callbacks={callbacks} />);
  const handle = screen.getByRole("button", { name: "Legacy mouse" });
  fireEvent.mouseDown(handle, { button: 0, buttons: 1 });
  fireEvent.pointerMove(window, { pointerType: "pen", buttons: 0 });
  fireEvent.pointerMove(window, { pointerType: "mouse", buttons: 1 });
  expect(callbacks.onEnd).not.toHaveBeenCalled();
  fireEvent.pointerMove(window, { pointerType: "mouse", buttons: 0 });
  expect(callbacks.onMove).toHaveBeenCalledOnce();
  expect(callbacks.onEnd).toHaveBeenCalledExactlyOnceWith(true, undefined);
  fireEvent.pointerUp(window, { pointerType: "mouse" });
  expect(callbacks.onEnd).toHaveBeenCalledOnce();
  fireEvent.mouseDown(handle, { button: 0, buttons: 1 });
  fireEvent.pointerUp(window, { pointerType: "mouse" });
  expect(callbacks.onEnd).toHaveBeenLastCalledWith(false, expect.anything());
});

it("only cancels tracking inside the requesting workspace", /** Checks containment and single termination. @returns Nothing. */ () => {
  const callbacks = { onStart: vi.fn(), onMove: vi.fn(), onEnd: vi.fn() };
  const { container } = render(
    <>
      <MouseOwner callbacks={callbacks} />
      <aside />
    </>,
  );
  fireEvent.mouseDown(screen.getByRole("button"), { button: 0, buttons: 1 });
  cancelWindowTrackingWithin(screen.getByRole("complementary"));
  expect(callbacks.onEnd).not.toHaveBeenCalled();
  cancelWindowTrackingWithin(container);
  fireEvent.pointerUp(window, { pointerType: "mouse" });
  expect(callbacks.onEnd).toHaveBeenCalledExactlyOnceWith(true, undefined);
});
