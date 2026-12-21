/** @fileoverview Browser ScTabControl presenter over actual document sheet names and view-owned active/selected sheets. */
import {
  useLayoutEffect,
  useEffectEvent,
  useState,
  useRef,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import lockImage from "../../../icon-themes/colibre_svg/cmd/sc_lock.svg";
import { officeToolbarButtonClassName } from "../../../framework/browser/presentation/office-control-styles";
import type { ScViewData } from "../../source/ui/inc/viewdata";
import { OUString } from "../../../sal/inc/rtl/ustring";
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { browserColor } from "../../../vcl/browser/color";
import { COL_AUTO } from "../../../tools/inc/color";
/** Sheet-tab controller bindings; the presenter never inserts or changes a sheet itself. */
export interface ScTabControlProps {
  readonly viewData: ScViewData;
  readonly canInsert: boolean;
  readonly onContextPopup: (
    tab: number | undefined,
    position: Readonly<{ x: number; y: number }>,
    owner: HTMLButtonElement,
  ) => void;
  readonly onSelect: (tab: number, event: MouseEvent<HTMLButtonElement>) => void;
  readonly onDeselect?: () => void;
  readonly onInsert: () => void;
  readonly onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void;
  readonly onRename?: (tab: number) => void;
  readonly onScroll?: (direction: "first" | "previous" | "next" | "last") => void;
}
// TabBar::ImplGetLastFirstPos leaves ADDNEWPAGE_AREAWIDTH at the trailing edge.
const trailingSpace = 10;
/** Allows the final fully visible group to start at a tab boundary. @param list - Sheet strip. @returns Nothing. */
function measureTail(list: HTMLDivElement): void {
  const width = list.getBoundingClientRect().width;
  let used = 0;
  for (let tab = list.lastElementChild; tab; tab = tab.previousElementSibling) {
    const next = used + tab.getBoundingClientRect().width;
    if (used && next > width - trailingSpace) break;
    used = next;
  }
  list.style.setProperty("--sc-tab-tail", `${Math.max(0, width - used)}px`);
}
/** Scrolls only the sheet strip. @param list - Visible strip. @param rtl - Mirrored layout. @param direction - Button action or tab to reveal. @returns Nothing. */
function moveStrip(
  list: HTMLDivElement,
  rtl: boolean,
  direction: "first" | "previous" | "next" | "last" | HTMLElement,
): void {
  const sign = rtl ? -1 : 1;
  const viewport = list.getBoundingClientRect();
  /** Logical leading distance from the viewport. @param tab - Sheet tab. @returns Signed distance in CSS pixels. */
  function start(tab: Element): number {
    const rect = tab.getBoundingClientRect();
    return rtl ? viewport.right - rect.right : rect.left - viewport.left;
  }
  if (direction === "first") list.scrollLeft = 0;
  else if (direction === "last") list.scrollLeft = sign * list.scrollWidth;
  else if (typeof direction === "string") {
    const items = Array.from(list.children);
    if (direction === "previous") items.reverse();
    for (const item of items) {
      const distance = start(item);
      if (direction === "previous" ? distance < -0.5 : distance > 0.5) {
        list.scrollLeft += sign * distance;
        break;
      }
    }
  } else {
    const left = start(direction),
      right = left + direction.getBoundingClientRect().width;
    if (left < -0.5 || right > viewport.width - trailingSpace + 0.5) {
      let first: Element = direction;
      while (
        left >= -0.5 &&
        first.previousElementSibling &&
        right - start(first.previousElementSibling) <= viewport.width - trailingSpace
      )
        first = first.previousElementSibling;
      list.scrollLeft += sign * start(first);
    }
  }
}
/** Renders the native tab strip, navigation and insert-sheet control. @param props - Canonical sheet/view owner and action bindings. @returns Sheet tab bar. */
export function ScTabControl(props: ScTabControlProps): React.JSX.Element {
  const strip = useRef<HTMLDivElement>(null);
  const rtl = props.viewData.GetDocument().IsLayoutRTL(props.viewData.GetTabNumber());
  const [edges, setEdges] = useState({ start: true, end: true });
  const repeat = useRef<number | undefined>(undefined);
  /** Stops pointer repetition on release or teardown. @returns Nothing. */
  function stop(): void {
    window.clearTimeout(repeat.current);
    repeat.current = undefined;
  }
  /** Updates button sensitivity after wheel movement or layout changes. @returns Nothing. */
  function update(): void {
    const list = strip.current;
    if (!list) return;
    const offset = Math.abs(list.scrollLeft);
    const start = offset < 0.5,
      end = offset >= list.scrollWidth - list.clientWidth - 0.5;
    setEdges(
      /** Avoids rendering for intermediate pixel changes. @param old - Prior limits. @returns Current limits. */ (
        old,
      ) => (old.start === start && old.end === end ? old : { start, end }),
    );
  }
  /** Moves by measured tab boundaries without scrolling a parent. @param direction - Button or tab to reveal. @returns Nothing. */
  function scroll(direction: "first" | "previous" | "next" | "last" | HTMLElement): void {
    if (typeof direction === "string") props.onScroll?.(direction);
    const list = strip.current;
    if (!list) return;
    moveStrip(list, rtl, direction);
    update();
  }
  const document = props.viewData.GetDocument(),
    name = new OUString();
  const tabs: {
    tab: number;
    name: string;
    current: boolean;
    selected: boolean;
    protected: boolean;
    appearance: string;
    style: CSSProperties | undefined;
  }[] = [];
  for (let tab = 0; tab < document.GetTableCount(); ++tab)
    if (document.IsVisible(tab)) {
      document.GetName(tab, name);
      const color = document.GetTabBgColor(tab);
      const custom = !color.equals(COL_AUTO);
      const current = props.viewData.GetTabNumber() === tab;
      const selected = props.viewData.GetMarkData().GetTableSelect(tab);
      const appearance = current
        ? "border-indigo-700 bg-indigo-50 font-semibold text-indigo-800"
        : selected
          ? "border-indigo-400 bg-indigo-50 text-indigo-800"
          : custom
            ? "border-slate-300 bg-[var(--sc-tab-color)] text-[color:var(--sc-tab-text-color)]"
            : "border-slate-300 bg-white hover:border-indigo-400 hover:text-indigo-800";
      const line =
        custom && (selected || current)
          ? " [box-shadow:inset_0_-3px_var(--sc-tab-color)] forced-colors:[box-shadow:none]"
          : "";
      tabs.push({
        tab,
        name: text(name),
        current,
        selected,
        protected: document.IsTabProtected(tab),
        appearance: appearance + line,
        style: custom
          ? ({
              "--sc-tab-color": browserColor(color),
              "--sc-tab-text-color": color.GetLuminance() <= 128 ? "white" : "black",
            } as CSSProperties)
          : undefined,
      });
    }
  name.dispose();
  const active = props.viewData.GetTabNumber();
  const blankPress = useRef(false);
  const wheel = useEffectEvent(
    /** Mirrors TabBar::PreNotify over both tabs and controls. @param event - Wheel motion. @returns Nothing. */
    (event: WheelEvent) => {
      const delta = event.deltaY || event.deltaX;
      if (!delta) return;
      event.preventDefault();
      scroll(delta > 0 ? "next" : "previous");
    },
  );
  useLayoutEffect(
    /** Keeps scroll limits synchronized with resized and renamed tabs. @returns Listener cleanup. */ () => {
      const list = strip.current;
      if (!list) return;
      const controls = list.parentElement;
      /** Forwards non-passive wheel events. @param event - Wheel motion. @returns Nothing. */
      function handleWheel(event: WheelEvent): void {
        wheel(event);
      }
      controls?.addEventListener("wheel", handleWheel, { passive: false });
      /** Recalculates scroll range after layout. @returns Nothing. */
      function resize(): void {
        if (!list) return;
        measureTail(list);
        update();
      }
      resize();
      const observer =
        typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(resize);
      observer?.observe(list);
      for (const item of list.children) observer?.observe(item);
      return /** Disconnects the old strip. @returns Nothing. */ () => {
        controls?.removeEventListener("wheel", handleWheel);
        observer?.disconnect();
        stop();
      };
    },
    [tabs.length, rtl],
  );
  useLayoutEffect(
    /** Mirrors SetCurPageId only on page changes. @returns Nothing. */ () => {
      const current = strip.current?.querySelector<HTMLElement>('[aria-current="page"]');
      if (current && strip.current) {
        measureTail(strip.current);
        moveStrip(strip.current, rtl, current);
        update();
      }
    },
    [active, rtl, props.viewData],
  );

  return (
    <div
      role="group"
      dir={rtl ? "rtl" : "ltr"}
      aria-label="Sheet controls"
      onContextMenu={
        /** Native page-id zero keeps selection when the pointer is over the strip rather than a tab. @param event - Background context request. @returns Nothing. */ (
          event,
        ) => {
          if (event.defaultPrevented) return;
          event.preventDefault();
          const owner = event.currentTarget.querySelector<HTMLButtonElement>(
            '[aria-current="page"]',
          ) as HTMLButtonElement;
          props.onContextPopup(undefined, { x: event.clientX, y: event.clientY }, owner);
        }
      }
      className="flex min-h-10 shrink-0 items-stretch gap-1 border-t border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-700"
    >
      {(
        [
          ["first", "First sheet", "M4 1h1v14H4z M12 1 5 8l7 7z"],
          ["previous", "Previous sheet", "M11 1 4 8l7 7z"],
          ["next", "Next sheet", "M5 1l7 7-7 7z"],
          ["last", "Last sheet", "M11 1h1v14h-1z M4 1l7 7-7 7z"],
        ] as const
      ).map(
        /** Renders the tab-strip scrolling commands. @param control - Direction,label,icon. @returns Control. */ ([
          direction,
          label,
          path,
        ]) => (
          <button
            key={direction}
            type="button"
            aria-label={label}
            disabled={direction === "first" || direction === "previous" ? edges.start : edges.end}
            onPointerDown={
              /** Starts the native previous/next repeater. @param event - Press. @returns Nothing. */ (
                event,
              ) => {
                if (event.button !== 0) return;
                // Suppress focus transfer before a synchronous scroll can disable the button.
                event.preventDefault();
                if (direction !== "previous" && direction !== "next") return;
                const button = event.currentTarget;
                button.setPointerCapture(event.pointerId);
                const action =
                  event.ctrlKey || event.metaKey
                    ? direction === "previous"
                      ? "first"
                      : "last"
                    : direction;
                stop();
                scroll(action);
                /** Repeats until release or the strip limit. @returns Nothing. */
                function tick(): void {
                  if (button.disabled || !button.hasPointerCapture(event.pointerId)) return;
                  scroll(action);
                  repeat.current = window.setTimeout(tick, 90);
                }
                repeat.current = window.setTimeout(tick, 370);
              }
            }
            onLostPointerCapture={stop}
            onPointerCancel={stop}
            onPointerUp={stop}
            onClick={
              /** Handles endpoint buttons and keyboard activation. @param event - Activation. @returns Nothing. */ (
                event,
              ) => {
                if (event.detail === 0 || direction === "first" || direction === "last")
                  scroll(direction);
              }
            }
            className={officeToolbarButtonClassName}
          >
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              fill="currentColor"
              className={rtl ? "-scale-x-100" : undefined}
            >
              <path d={path} />
            </svg>
          </button>
        ),
      )}
      <button
        type="button"
        aria-label="Insert Sheet"
        disabled={!props.canInsert}
        onClick={props.onInsert}
        className={officeToolbarButtonClassName}
      >
        <svg aria-hidden="true" width="16" height="16" fill="currentColor">
          <path d="M7 1h2v6h6v2H9v6H7V9H1V7h6z" />
        </svg>
      </button>
      <div
        ref={strip}
        onScroll={update}
        onMouseDown={
          /** Records where the gesture began. @param event - Press. @returns Nothing. */
          (event) => {
            blankPress.current =
              event.target === event.currentTarget &&
              event.button === 0 &&
              !event.shiftKey &&
              !event.ctrlKey &&
              !event.metaKey &&
              !event.altKey;
          }
        }
        onClick={
          /** Mirrors empty-space deselection. @param event - Click. @returns Nothing. */ (
            event,
          ) => {
            if (
              event.target === event.currentTarget &&
              (event.detail === 0 || blankPress.current) &&
              !event.shiftKey &&
              !event.ctrlKey &&
              !event.metaKey &&
              !event.altKey
            )
              props.onDeselect?.();
            blankPress.current = false;
          }
        }
        role="tablist"
        onKeyDown={props.onKeyDown}
        aria-label="Sheets"
        aria-multiselectable="true"
        className="flex min-w-0 flex-1 overflow-x-hidden after:shrink-0 after:w-[var(--sc-tab-tail)]"
      >
        {tabs.map(
          /** Renders one native sheet identity, preserving separate active and selected markers. @param entry - Actual sheet name/index. @returns Sheet tab. */ ({
            tab,
            name: label,
            current,
            selected,
            protected: locked,
            appearance,
            style,
          }) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-description={locked ? "Protected sheet" : undefined}
              aria-current={current ? "page" : undefined}
              tabIndex={current ? 0 : -1}
              style={style}
              onContextMenu={
                /** Suppresses browser chrome and forwards the original sheet pointer target. @param event - Actual context event. @returns Nothing. */ (
                  event,
                ) => {
                  event.preventDefault();
                  props.onContextPopup(
                    tab,
                    { x: event.clientX, y: event.clientY },
                    event.currentTarget,
                  );
                }
              }
              onKeyDown={
                /** Forwards native keyboard popup requests from the actual focused tab. @param event - Keyboard event. @returns Nothing. */ (
                  event,
                ) => {
                  if (
                    event.nativeEvent.isComposing ||
                    event.ctrlKey ||
                    event.metaKey ||
                    event.altKey
                  )
                    return;
                  if (
                    (event.key === "ContextMenu" && !event.shiftKey) ||
                    (event.key === "F10" && event.shiftKey)
                  ) {
                    event.preventDefault();
                    event.stopPropagation();
                    const rect = event.currentTarget.getBoundingClientRect();
                    props.onContextPopup(
                      tab,
                      { x: rect.left, y: rect.bottom },
                      event.currentTarget,
                    );
                  }
                }
              }
              onMouseDown={
                /** Activates the sheet on press while preserving grid focus. @param event - Press. @returns Nothing. */
                (event) => {
                  if (event.button !== 0) return;
                  event.preventDefault();
                  if (event.detail === 2) return;
                  scroll(event.currentTarget);
                  props.onSelect(tab, event);
                }
              }
              onClick={
                /** Forwards sheet selection with source modifier intent intact. @param event - Platform click. @returns Nothing. */ (
                  event,
                ) => {
                  if (event.detail !== 0) return;
                  scroll(event.currentTarget);
                  props.onSelect(tab, event);
                }
              }
              onDoubleClick={
                /** Opens the rename dialog for an ordinary left double-click. @param event - Tab double-click. @returns Nothing. */ (
                  event,
                ) => {
                  if (
                    !event.altKey &&
                    !event.ctrlKey &&
                    !event.metaKey &&
                    !event.shiftKey &&
                    event.button === 0
                  )
                    props.onRename?.(tab);
                }
              }
              className={`shrink-0 whitespace-nowrap rounded-md border px-4 ${appearance}`}
            >
              {locked && (
                <img
                  src={lockImage}
                  alt=""
                  className="me-1 inline align-text-bottom"
                  width={16}
                  height={16}
                />
              )}
              {label}
            </button>
          ),
        )}
      </div>
    </div>
  );
}
