/** @fileoverview Native hdrcont resize arithmetic over shared VCL browser tracking; only temporary drag painting lives here. Dimensions and history stay in actual header/view owners. */
import { useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { createPortal } from "react-dom";
import { FieldUnit } from "../../../tools/inc/fldunit";
import { ConvertValue } from "../../../vcl/source/control/field";
import { getSystemDecimalSeparator } from "../../../unotools/source/misc/syslocale";
import { ScOptionsUtil } from "../../source/core/tool/optutil";
import type { ScViewData } from "../../source/ui/inc/viewdata";
import { useWindowTracking } from "../../../vcl/browser/use-window-tracking";
import { browserPointerStyle } from "../../../vcl/browser/pointer";
import { HDR_SIZE_OPTIMUM } from "../../source/ui/inc/hdrcont";
import { PointerStyle } from "../../../vcl/ptrstyle";

/** Original header geometry operations supplied by the document controller. */
export interface ScHeaderSizing {
  readonly GetEntrySize: (width: boolean, index: number) => number;
  readonly SetEntrySize: (width: boolean, index: number, pixels: number) => void;
  readonly HideEntries: (width: boolean, first: number, last: number) => void;
}
/** One boundary of a real visible header and its native view lifetime. */
interface Props {
  readonly width: boolean;
  readonly index: number;
  readonly label: string;
  readonly disabled: boolean;
  readonly owner: Pick<ScViewData, "GetZoomedPixelsPerTwip">;
  readonly sizing: ScHeaderSizing;
  readonly trailingEntry?: (width: boolean, index: number) => number | undefined;
}
/** Formats the same two-decimal measurement as colrowba.cxx lcl_MetricString.
 * @param width - Column axis.
 * @param pixels - Current native extent.
 * @param scale - Zoomed pixels per twip.
 * @returns Drag help in the current Calc measurement system.
 */
function dragHelp(width: boolean, pixels: number, scale: number): string {
  const twips = Math.trunc(pixels / scale);
  if (twips <= 0) return "Hide";
  const metric = ScOptionsUtil.IsMetricSystem();
  const value = ConvertValue(
    BigInt(twips) * 100n,
    1n,
    2,
    FieldUnit.TWIP,
    metric ? FieldUnit.CM : FieldUnit.INCH,
  );
  const label = (Number(value) / 100).toFixed(2).replace(".", getSystemDecimalSeparator());
  return (width ? "Width: " : "Height: ") + label + (metric ? " cm" : ' "');
}

/** Projects native header tracking through the same VCL window tracking used by Writer rulers. @param props - Real header and native geometry operations. @returns Boundary target and temporary guide. */
export function ScHeaderResizeHandle({
  width,
  index,
  label,
  disabled,
  owner,
  sizing,
  trailingEntry,
}: Props): React.JSX.Element {
  const mouseId = useRef<number | undefined>(undefined);
  const tracking = useWindowTracking(!disabled, owner),
    [guide, setGuide] = useState<{
      position: number;
      bounds: DOMRect;
      help?: string;
      entry: DOMRect;
    }>();
  /** Uses native integer pointer coordinates. @param event - Browser pointer. @returns Header-axis pixel. */
  function coordinate(event: Pick<PointerEvent, "clientX" | "clientY">): number {
    return Math.trunc(width ? event.clientX : event.clientY);
  }
  /** Starts only admitted native single-button tracking; actual geometry is committed solely on accepted termination. @param event - Boundary press. @param pointerId - Pointer captured until termination. @returns Nothing. */
  function start(event: ReactMouseEvent<HTMLButtonElement>, pointerId?: number): void {
    if (disabled || event.button !== 0) return;
    const target = event.currentTarget,
      grid = target.closest('[role="grid"]') as HTMLElement,
      startPosition = coordinate(event);
    const rtl = width && grid.dir === "rtl";
    const bounds = (target.parentElement as HTMLElement).getBoundingClientRect();
    const beyond = rtl
      ? startPosition < Math.trunc(bounds.left)
      : startPosition >= Math.trunc(width ? bounds.right : bounds.bottom);
    const hit = beyond && trailingEntry ? trailingEntry(width, index) : index;
    if (hit === undefined) {
      event.preventDefault();
      return;
    }
    // MouseButtonDown fits on every even press, before a drag or a help timer can start.
    if (event.detail > 0 && event.detail % 2 === 0) {
      event.preventDefault();
      sizing.SetEntrySize(width, hit, HDR_SIZE_OPTIMUM);
      return;
    }
    let position = startPosition,
      moved = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    /** Converts an exclusive DOM right edge to the inclusive RTL origin used by GetScrPos. @param entry - Header bounds. @param edge - Drag position. @returns Native pixel size. */
    function extent(entry: DOMRect, edge: number): number {
      if (rtl) return Math.trunc(hit === index ? entry.right : entry.left) - edge;
      const origin = width
        ? hit === index
          ? entry.left
          : entry.right
        : hit === index
          ? entry.top
          : entry.bottom;
      return edge + 2 - Math.trunc(origin);
    }
    /** Shows the measured size on movement or after the double-click interval. @returns Nothing. */
    function showHelp(): void {
      clearTimeout(timer);
      const entry = (target.parentElement as HTMLElement).getBoundingClientRect();
      setGuide({
        position,
        bounds: grid.getBoundingClientRect(),
        entry,
        help: dragHelp(width, extent(entry, position), owner.GetZoomedPixelsPerTwip()),
      });
    }
    tracking.StartTracking(event, {
      allowRepeatedPress: true,
      onStart:
        /** Draws the original initial tracking guide without changing the source dimensions. @returns Nothing. */ () => {
          if (pointerId !== undefined) target.setPointerCapture?.(pointerId);
          setGuide({
            position,
            bounds: grid.getBoundingClientRect(),
            entry: (target.parentElement as HTMLElement).getBoundingClientRect(),
          });
          timer = setTimeout(showHelp, 500);
        },
      onMove:
        /** Retains the original two-pixel moved flag even after returning to the start. @param pointer - Tracked input. @returns Nothing. */ (
          pointer,
        ) => {
          const next = coordinate(pointer);
          if (next === position) return;
          position = next;
          if (position <= startPosition - 2 || position >= startPosition + 2) moved = true;
          showHelp();
        },
      onEnd:
        /** Clears transient paint before source operations can remove a header. @param cancelled - Tracking cancellation. @param pointer - Final pointer or keyboard termination. @returns Nothing. */ (
          cancelled,
          pointer,
        ) => {
          clearTimeout(timer);
          if (pointerId !== undefined && target.hasPointerCapture?.(pointerId))
            target.releasePointerCapture(pointerId);
          setGuide(undefined);
          grid.focus();
          if (cancelled || !moved) return;
          const entry = (target.parentElement as HTMLElement).getBoundingClientRect();
          const edge = pointer === undefined ? position : coordinate(pointer);
          let size = extent(entry, edge),
            current = hit;
          if (size < 0) {
            let first = 0;
            while (size < 0) {
              first = current;
              if (current > 0) {
                current--;
                size += sizing.GetEntrySize(width, current);
              } else size = 0;
            }
            sizing.HideEntries(width, first, hit);
          } else sizing.SetEntrySize(width, hit, size & 0xffff);
        },
    });
  }
  return (
    <>
      <button
        type="button"
        aria-label={`Resize ${label}`}
        disabled={disabled}
        tabIndex={-1}
        className={
          width
            ? "absolute -end-[6px] top-0 z-[5] h-full w-[11px] touch-none disabled:pointer-events-none"
            : "pointer-events-auto absolute -bottom-[6px] left-0 z-[5] h-[11px] w-full touch-none disabled:pointer-events-none"
        }
        style={{
          cursor: browserPointerStyle(width ? PointerStyle.HSizeBar : PointerStyle.VSizeBar),
        }}
        onPointerDown={
          /** Mouse click counts arrive on mousedown. Touch and pen track directly. @param event - Pointer press. @returns Nothing. */
          (event) => {
            if (event.pointerType === "mouse") mouseId.current = event.pointerId;
            else start(event, event.pointerId);
          }
        }
        onMouseDown={
          /** Uses the platform click count and retains pointer capture for dragging. @param event - Mouse press. @returns Nothing. */
          (event) => {
            const pointerId = mouseId.current;
            mouseId.current = undefined;
            start(event, pointerId);
          }
        }
        onClick={
          /** A resize target never changes the source selection. @param event - Synthesized click. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            event.stopPropagation();
          }
        }
      />
      {guide &&
        createPortal(
          <>
            <div
              aria-hidden="true"
              data-calc-resize-guide="true"
              className="pointer-events-none fixed z-50 bg-indigo-600"
              style={
                width
                  ? {
                      left: guide.position,
                      top: guide.bounds.top,
                      width: 1,
                      height: guide.bounds.height,
                    }
                  : {
                      left: guide.bounds.left,
                      top: guide.position,
                      width: guide.bounds.width,
                      height: 1,
                    }
              }
            />
            {guide.help && (
              <div
                role="tooltip"
                className="pointer-events-none fixed z-[51] whitespace-nowrap rounded-sm border border-slate-400 bg-amber-50 px-2 py-1 text-xs text-slate-950 shadow-sm"
                ref={
                  /** Keeps the measured help within the browser even at a mirrored row header. @param tip - Mounted help. @returns Nothing. */ (
                    tip,
                  ) => {
                    if (!tip) return;
                    const viewport = tip.ownerDocument.documentElement;
                    const x = width
                      ? guide.position - tip.offsetWidth / 2
                      : guide.entry.right + 8 + tip.offsetWidth <= viewport.clientWidth
                        ? guide.entry.right + 8
                        : guide.entry.left - 8 - tip.offsetWidth;
                    const y = (width ? guide.entry.top - 4 : guide.position - 2) - tip.offsetHeight;
                    tip.style.left =
                      Math.max(0, Math.min(x, viewport.clientWidth - tip.offsetWidth)) + "px";
                    tip.style.top =
                      Math.max(0, Math.min(y, viewport.clientHeight - tip.offsetHeight)) + "px";
                  }
                }
              >
                {guide.help}
              </div>
            )}
          </>,
          document.body,
        )}
    </>
  );
}
