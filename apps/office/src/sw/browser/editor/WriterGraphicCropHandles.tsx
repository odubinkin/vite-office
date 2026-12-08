/** @fileoverview Browser crop grips on the Writer drawing selection. */
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import {
  GetFlyCropRect,
  type SwFlyCropDrag,
  type SwFlyCropRect,
} from "../../source/core/draw/dflyobj";

const handles = [
  ["Upper left", -1, -1, "nwse-resize"],
  ["Upper", 0, -1, "ns-resize"],
  ["Upper right", 1, -1, "nesw-resize"],
  ["Left", -1, 0, "ew-resize"],
  ["Right", 1, 0, "ew-resize"],
  ["Lower left", -1, 1, "nesw-resize"],
  ["Lower", 0, 1, "ns-resize"],
  ["Lower right", 1, 1, "nwse-resize"],
] as const;

/** One retained pointer gesture that may be canceled before modifying the document. */
interface CropPointer {
  readonly id: number;
  readonly clientX: number;
  readonly clientY: number;
  readonly scale: number;
  readonly base: SwFlyCropDrag;
}

/** Renders the original eight crop grips and previews a drag before commit. @param props - Crop-facing device frame and command destination. @returns Active browser crop surface. */
export function WriterGraphicCropHandles({
  style,
  angle,
  rightPage,
  sizeProtected,
  apply,
  paint,
}: Readonly<{
  style: CSSProperties;
  angle: number;
  rightPage: boolean;
  sizeProtected: boolean;
  apply: (drag: SwFlyCropDrag) => boolean;
  paint: (rect: SwFlyCropRect) => React.ReactNode;
}>): React.JSX.Element {
  const surface = useRef<HTMLSpanElement>(null);
  const pointer = useRef<CropPointer | undefined>(undefined);
  const [drag, setDrag] = useState<SwFlyCropDrag>();
  const width = Math.round(Number(style.width) * 15),
    height = Math.round(Number(style.height) * 15);
  const rect = drag ? GetFlyCropRect(drag) : { left: 0, top: 0, width, height };

  /** Converts browser pointer motion to unrotated frame twips. @param gesture - Captured starting position. @param event - Updated pointer. @returns Original crop input. */
  function translate(gesture: CropPointer, event: PointerEvent): SwFlyCropDrag {
    const radians = (angle * Math.PI) / 1800;
    const x = (event.clientX - gesture.clientX) * gesture.scale;
    const y = (event.clientY - gesture.clientY) * gesture.scale;
    return {
      ...gesture.base,
      dx: Math.cos(radians) * x - Math.sin(radians) * y,
      dy: Math.sin(radians) * x + Math.cos(radians) * y,
    };
  }

  /** Discards a pending pointer gesture without changing the document. @returns Nothing. */
  function cancel(): void {
    pointer.current = undefined;
    setDrag(undefined);
  }

  return (
    <span
      ref={surface}
      data-writer-crop-surface=""
      style={{
        position: "relative",
        ...style,
        overflow: "visible",
        transform: angle ? `rotate(${-angle / 10}deg)` : undefined,
      }}
      onMouseDown={
        /** Keeps grip input out of Writer's mouse selection. @param event - Compatibility mouse event. @returns Nothing. */
        (event) => {
          if (event.target instanceof HTMLButtonElement) event.stopPropagation();
        }
      }
    >
      {paint(rect)}
      {handles.map(
        /** Projects one native handle into the active crop rectangle. @param handle - Position and device cursor. @returns Crop grip. */
        ([label, x, y, cursor]) => (
          <button
            key={label}
            type="button"
            disabled={sizeProtected}
            aria-label={`Crop ${label.toLowerCase()}`}
            data-writer-crop-handle=""
            className="absolute z-10 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 border border-white bg-slate-950"
            style={{
              left: (rect.left + (rect.width * (x + 1)) / 2) / 15,
              top: (rect.top + (rect.height * (y + 1)) / 2) / 15,
              cursor: sizeProtected ? "default" : cursor,
              touchAction: "none",
              pointerEvents: "auto",
            }}
            onClick={
              /** Consumes the crop grip click. @param event - Browser click. @returns Nothing. */ (
                event,
              ) => event.stopPropagation()
            }
            onPointerDown={
              /** Captures one original grip without editing the image. @param event - Device pointer. @returns Nothing. */
              (event) => {
                if (event.button !== 0 || pointer.current) return;
                event.preventDefault();
                event.stopPropagation();
                const radians = (angle * Math.PI) / 1800;
                const cssWidth =
                  Math.abs(Math.cos(radians)) * width + Math.abs(Math.sin(radians)) * height;
                const measured = surface.current?.getBoundingClientRect().width;
                const scale = measured ? cssWidth / measured : 15;
                pointer.current = {
                  id: event.pointerId,
                  clientX: event.clientX,
                  clientY: event.clientY,
                  scale,
                  base: { width, height, x, y, dx: 0, dy: 0, rightPage },
                };
                event.currentTarget.setPointerCapture?.(event.pointerId);
              }
            }
            onPointerMove={
              /** Updates only the temporary crop preview. @param event - Device pointer. @returns Nothing. */
              (event) => {
                const gesture = pointer.current;
                if (gesture?.id === event.pointerId) setDrag(translate(gesture, event));
              }
            }
            onPointerUp={
              /** Commits the captured crop operation on release. @param event - Device pointer. @returns Nothing. */
              (event) => {
                const gesture = pointer.current;
                if (!gesture || gesture.id !== event.pointerId) return;
                cancel();
                apply(translate(gesture, event));
              }
            }
            onPointerCancel={cancel}
            onLostPointerCapture={cancel}
          />
        ),
      )}
    </span>
  );
}
