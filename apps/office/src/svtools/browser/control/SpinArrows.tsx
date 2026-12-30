/** @fileoverview Browser projection of VCL SpinField button capture, repeat and SPIN_UP/DOWN drawing. */
import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type RefObject,
  type PointerEvent,
} from "react";

/** Field state and native action shared by both buttons. */
interface SpinArrowsProps {
  readonly input: RefObject<HTMLInputElement | null>;
  readonly label: string;
  readonly disableUp: boolean;
  readonly disableDown: boolean;
  readonly step: (direction: 1 | -1) => void;
}

// MouseSettings defaults in vcl/source/app/settings.cxx.
const startRepeat = 370;
const buttonRepeat = 90;

/** Tests the original button even when capture delivers motion over the other arrow. @param event - Captured pointer. @returns Whether inside the starting region. */
function inside(event: PointerEvent<HTMLButtonElement>): boolean {
  const bounds = event.currentTarget.getBoundingClientRect();
  return (
    event.clientX >= bounds.left &&
    event.clientX < bounds.right &&
    event.clientY >= bounds.top &&
    event.clientY < bounds.bottom
  );
}

/** Renders a pair of arrows without adding focus stops to the entry. @param props - Mounted numeric entry and its native step operation. @returns Spin buttons. */
export function SpinArrows(props: SpinArrowsProps) {
  const [pressed, setPressed] = useState<1 | -1>();
  const active = useRef<{ id: number; direction: 1 | -1; repeating: boolean } | undefined>(
    undefined,
  );
  const repeat = useEffectEvent((direction: 1 | -1) => props.step(direction));
  const wheel = useEffectEvent((event: WheelEvent) => {
    const input = props.input.current;
    if (
      !input ||
      input.disabled ||
      input.readOnly ||
      input.ownerDocument.activeElement !== input ||
      !event.deltaY ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.shiftKey
    )
      return;
    event.preventDefault();
    if (event.deltaY < 0 ? !props.disableUp : !props.disableDown)
      props.step(event.deltaY < 0 ? 1 : -1);
  });
  useEffect(
    /** Handles the VCL FocusOnly wheel mode on both the entry and its arrows. @returns Listener cleanup. */
    () => {
      const field = props.input.current?.parentElement;
      if (!field) return;
      const onWheel =
        /** Forwards a cancelable wheel event. @param event - Device input. @returns Nothing. */ (
          event: WheelEvent,
        ) => wheel(event);
      field.addEventListener("wheel", onWheel, { passive: false });
      return /** Detaches the field listener. @returns Nothing. */ () =>
        field.removeEventListener("wheel", onWheel);
    },
    [props.input],
  );
  const disabled = pressed === 1 ? props.disableUp : pressed === -1 && props.disableDown;
  /** Cancels capture state without applying a release step. @returns Nothing. */
  function cancel(): void {
    active.current = undefined;
    setPressed(undefined);
  }
  useEffect(
    /** Starts the native timer only while the captured pointer remains inside. @returns Timer cleanup. */
    () => {
      if (pressed === undefined || disabled) return;
      const press = active.current;
      if (!press) return;
      // SpinField::ImplTimeout changes the timer period on the first expiry.
      let timer = window.setTimeout(
        function tick() {
          if (press !== active.current) return;
          if (press.repeating) repeat(press.direction);
          press.repeating = true;
          timer = window.setTimeout(tick, buttonRepeat);
        },
        press.repeating ? buttonRepeat : startRepeat,
      );
      window.addEventListener("blur", cancel);
      return /** Stops repeating when leaving the button or unmounting the control. @returns Nothing. */ () => {
        window.clearTimeout(timer);
        window.removeEventListener("blur", cancel);
      };
    },
    [pressed, disabled],
  );
  return (
    <span className="grid shrink-0 grid-rows-2">
      {([1, -1] as const).map(
        /** Presents one native arrow. @param direction - Step direction. @returns Capturing button. */
        (direction) => (
          <button
            type="button"
            key={direction}
            tabIndex={-1}
            disabled={direction === 1 ? props.disableUp : props.disableDown}
            aria-label={(direction === 1 ? "Increase " : "Decrease ") + props.label}
            className={`grid w-4 touch-none select-none place-items-center border border-slate-300 disabled:text-slate-300 ${pressed === direction ? "bg-slate-200" : "hover:bg-slate-100"}`}
            onMouseDown={
              /** Keeps focus on the entry. @param event - Compatibility mouse event. @returns Nothing. */ (
                event,
              ) => event.preventDefault()
            }
            onPointerDown={
              /** Grabs entry focus and captures the initiating pointer. @param event - Button press. @returns Nothing. */ (
                event,
              ) => {
                if (event.button !== 0 || active.current) return;
                event.preventDefault();
                props.input.current?.focus();
                event.currentTarget.setPointerCapture(event.pointerId);
                active.current = { id: event.pointerId, direction, repeating: false };
                setPressed(direction);
              }
            }
            onPointerMove={
              /** Pauses outside and resumes over the original region. @param event - Captured motion. @returns Nothing. */ (
                event,
              ) => {
                if (active.current?.id === event.pointerId)
                  setPressed(inside(event) ? direction : undefined);
              }
            }
            onPointerUp={
              /** Applies the final native release step. @param event - Button release. @returns Nothing. */ (
                event,
              ) => {
                if (active.current?.id !== event.pointerId) return;
                cancel();
                if (inside(event) && !event.currentTarget.disabled) props.step(direction);
              }
            }
            onLostPointerCapture={cancel}
            onPointerCancel={cancel}
            onClick={
              /** Supports accessibility activation without duplicating pointer releases. @param event - Synthesized click. @returns Nothing. */ (
                event,
              ) => {
                if (event.detail !== 0) return;
                props.input.current?.focus();
                props.step(direction);
              }
            }
          >
            <svg aria-hidden="true" width="8" height="4" viewBox="0 0 8 4" fill="currentColor">
              <path d={direction === 1 ? "M0 4 4 0 8 4Z" : "M0 0 4 4 8 0Z"} />
            </svg>
          </button>
        ),
      )}
    </span>
  );
}
