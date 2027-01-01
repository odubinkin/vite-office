/** @fileoverview Shared Writer/SVX actual popup lifecycle:lazy content,viewport placement,outside-pointer dismissal and native owner focus on Escape. */
import { useToolbarHold } from "../../../framework/browser/presentation/use-toolbar-hold";
import {
  activeToolbarEditor,
  ownsToolbarItem,
} from "../../../framework/browser/presentation/toolbar-focus";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
  type MouseEvent as ReactMouseEvent,
} from "react";
/** Browser window ports for the real native toolbox popup lifecycle. */
interface ToolboxPopup {
  readonly ref: RefObject<HTMLDetailsElement | null>;
  readonly open: boolean;
  readonly openOnArrow: (event: ReactKeyboardEvent<HTMLElement>) => void;
  readonly toggle: () => void;
  readonly close: (restore?: boolean, fallback?: HTMLElement | null) => void;
}
/** Accepts unmodified vertical arrows and Space on a horizontal ToolBox. @param event - Toolbar key. @returns Whether the dropdown owns this event. */
function consumeDropdownArrow(event: ReactKeyboardEvent<HTMLElement>): boolean {
  if (event.defaultPrevented || event.nativeEvent.isComposing) return false;
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== " ") return false;
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
    // Dialog and sidebar controls share this helper but are not docked ToolBox items.
    const bar = event.currentTarget.closest<HTMLElement>('[role="toolbar"]');
    if (event.key !== " " || !bar || !ownsToolbarItem(event.currentTarget, bar)) return false;
  }
  event.preventDefault();
  event.stopPropagation();
  return true;
}
/** Opens a standalone dropdown using its ordinary toolbar activation path. @param event - Toolbar key. @returns Nothing. */
export function openToolbarDropdown(event: ReactKeyboardEvent<HTMLButtonElement>): void {
  if (consumeDropdownArrow(event) && event.currentTarget.getAttribute("aria-expanded") === "false")
    event.currentTarget.click();
}
/** Moves a VCL IconView or ValueSet cursor without activating the entry. @param event - Platform key. @param columns - Popup column count. @param view - Upstream grid control. @returns Nothing. */
export function movePopupFocus(
  event: ReactKeyboardEvent<HTMLDivElement>,
  columns: number,
  view: "IconView" | "ValueSet" = "ValueSet",
): void {
  const grid = event.currentTarget;
  const items = Array.from(grid.querySelectorAll<HTMLButtonElement>("button"));
  const index = items.indexOf(event.target as HTMLButtonElement);
  if (index < 0) return;
  const last = items.length - 1;
  let next = index;
  switch (event.key) {
    case "ArrowRight":
      next++;
      break;
    case "ArrowLeft":
      next--;
      break;
    case "Home":
      next = 0;
      break;
    case "End":
      next = last;
      break;
    case "ArrowUp":
    case "ArrowDown":
    case "PageUp":
    case "PageDown": {
      let rows = 1;
      if (event.key.startsWith("Page")) {
        if (
          event.ctrlKey ||
          event.metaKey ||
          (view === "ValueSet" && (event.shiftKey || event.altKey))
        )
          return;
        const pitch = (items[columns]?.offsetTop ?? 0) - (items[0]?.offsetTop ?? 0);
        const viewport = grid.closest<HTMLElement>("[data-office-palette]") ?? grid;
        rows =
          pitch > 0
            ? Math.max(1, Math.floor(viewport.clientHeight / pitch))
            : Math.ceil(items.length / columns);
      }
      const down = event.key.endsWith("Down");
      if (view === "IconView") {
        // IconViewImpl::GoToNextRow/GoToPrevRow clamp the row before resolving the column.
        const row = Math.floor(index / columns) + (down ? rows : -rows);
        const targetRow = Math.min(Math.floor(last / columns), Math.max(0, row));
        next = Math.min(last, targetRow * columns + (index % columns));
      } else {
        // ValueSet::KeyInput clamps the item itself on the way down.
        const step = rows * columns;
        if (down) next = Math.min(last, index + step);
        else if (index >= step) next = index - step;
        else if (index > columns) next = index % columns;
      }
      break;
    }
    default:
      return;
  }
  event.preventDefault();
  event.stopPropagation();
  const target = items[next];
  if (!target) return;
  for (const item of items) if (item.tabIndex === 0) item.tabIndex = -1;
  target.tabIndex = 0;
  target.focus({ preventScroll: true });
  target.scrollIntoView?.({ block: "nearest", inline: "nearest" });
}
/** Uses Writer's bounded viewport geometry and above/below space selection for the actual popup. @param details - Real popup element. @returns Nothing. */
function position(details: HTMLDetailsElement | null): void {
  if (!details?.open) return;
  const anchor = details.firstElementChild as HTMLElement | null,
    panel = details.lastElementChild as HTMLElement | null;
  if (!anchor || !panel || anchor === panel) return;
  const split =
    anchor.hasAttribute("data-office-split-arrow") && anchor.closest('[role="toolbar"]');
  positionToolboxPanel(split && details.parentElement ? details.parentElement : anchor, panel);
}
/** Places a toolbox popup inside the viewport even on a horizontally scrolled toolbar. @param anchor - Trigger. @param panel - Popup. @returns Nothing. */
export function positionToolboxPanel(anchor: HTMLElement, panel: HTMLElement): void {
  const rect = anchor.getBoundingClientRect(),
    margin = 8,
    gap = 4;
  panel.style.position = "fixed";
  panel.style.maxWidth = `${Math.max(0, window.innerWidth - 2 * margin)}px`;
  const below = window.innerHeight - rect.bottom - gap - margin,
    above = rect.top - gap - margin,
    placeAbove = panel.scrollHeight > below && above > below,
    maxHeight = Math.max(0, placeAbove ? above : below),
    height = Math.min(panel.scrollHeight + 2, maxHeight);
  panel.style.left = `${Math.max(margin, Math.min(rect.left, window.innerWidth - margin - panel.offsetWidth))}px`;
  panel.style.top = `${placeAbove ? rect.top - gap - height : rect.bottom + gap}px`;
  panel.style.maxHeight = `${maxHeight}px`;
  panel.style.overflowY = "auto";
}
/** Owns the actual details window;React only projects its open state so native popup contents are created on demand. @param focusSelector - Initial choice in a keyboard grid. @returns Real popup ref and window actions. */
export function useToolboxPopup(focusSelector?: string): ToolboxPopup {
  const ref = useRef<HTMLDetailsElement>(null),
    [open, setOpen] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  /** Opens the dropdown of a horizontal ToolBox item via Space or an unmodified vertical arrow. @param event - Toolbar key. @returns Nothing. */
  function openOnArrow(event: ReactKeyboardEvent<HTMLElement>): void {
    const details = ref.current,
      summary = details?.querySelector("summary");
    if (
      !details ||
      !summary ||
      summary.getAttribute("aria-disabled") === "true" ||
      !consumeDropdownArrow(event)
    )
      return;
    opener.current = event.currentTarget;
    if (!details.open) summary.click();
  }
  const close = useCallback(
    /** Ends the actual popup before restoring its connected toolbar owner. @param restore - Return native popup focus. @param fallback - Primary tool when there is no saved focus. @returns Nothing. */ (
      restore = false,
      fallback?: HTMLElement | null,
    ) => {
      const details = ref.current;
      if (!details) return;
      const wasOpen = details.open;
      details.open = false;
      setOpen(false);
      if (restore && wasOpen) {
        const target = opener.current?.isConnected
          ? opener.current
          : (fallback ?? details.querySelector("summary"));
        target?.focus({ preventScroll: true });
      }
      opener.current = null;
    },
    [],
  );
  const toggle = useCallback(
    /** Toggles the actual window and publishes its resulting display state. @returns Nothing. */ () => {
      const details = ref.current;
      if (!details) return;
      if (details.open) {
        close(opener.current !== null);
        return;
      }
      if (details.closest('[role="toolbar"]')) {
        const primary = details.previousElementSibling;
        opener.current ??=
          primary instanceof HTMLButtonElement && primary === details.ownerDocument.activeElement
            ? primary
            : activeToolbarEditor(details.ownerDocument);
      }
      details.open = true;
      setOpen(true);
    },
    [close],
  );
  useLayoutEffect(
    /** Places newly created or changed popup contents before browser paint. @returns Nothing. */ () => {
      position(ref.current);
    },
  );
  useLayoutEffect(
    /** Enters the selected item after positioning the newly mounted popup. @returns Nothing. */ () => {
      if (!open || !focusSelector) return;
      const item = ref.current?.querySelector<HTMLElement>(focusSelector);
      item?.focus({ preventScroll: true });
      item?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
    },
    [open, focusSelector],
  );
  useEffect(
    /** Borrows actual native popup events and shared Writer dismissal rules. @returns Cleanup. */ () => {
      const details = ref.current;
      /** Synchronizes the actual details event owner without introducing document state. @param event - Native toggle event from the attached details. @returns Nothing. */
      function changed(event: Event): void {
        const expanded = (event.currentTarget as HTMLDetailsElement).open;
        if (!expanded) opener.current = null;
        setOpen(expanded);
      }
      /** Tracks real viewport and ancestor scroll geometry. @returns Nothing. */
      function updatePosition(): void {
        position(details);
      }
      /** Leaves outside focus with its new owner. @param event - Actual pointer. @returns Nothing. */
      function dismiss(event: PointerEvent): void {
        if (!details?.contains(event.target as Node)) close();
      }
      /** Native Escape restores focus only while the popup owns it. @param event - Actual key. @returns Nothing. */
      function dismissOnEscape(event: KeyboardEvent): void {
        if (event.key === "Escape" && details?.open)
          close(details.contains(document.activeElement));
      }
      details?.addEventListener("toggle", changed);
      window.addEventListener("resize", updatePosition);
      document.addEventListener("scroll", updatePosition, true);
      document.addEventListener("pointerdown", dismiss);
      document.addEventListener("keydown", dismissOnEscape);
      return /** Releases listeners with the actual window lifecycle. @returns Nothing. */ () => {
        details?.removeEventListener("toggle", changed);
        window.removeEventListener("resize", updatePosition);
        document.removeEventListener("scroll", updatePosition, true);
        document.removeEventListener("pointerdown", dismiss);
        document.removeEventListener("keydown", dismissOnEscape);
      };
    },
    [close],
  );
  return { ref, open, toggle, close, openOnArrow };
}

/** Routes split ToolBox input without changing ordinary details controls in dialogs.
 * @param disabled - Command admission.
 * @param toggle - Toggle the popup including any lazy preparation.
 * @param apply - Command used on a short main-button click.
 * @returns Handlers for the two tool regions.
 */
export function usePaletteButtons(disabled: boolean, toggle: () => void, apply: () => void) {
  const primary = useToolbarHold(disabled, toggle, apply);
  return {
    main: {
      onClick: primary.onClick,
      /** Limits timer tracking to a toolbar. @param event - Button press. @returns Nothing. */
      onMouseDown(event: ReactMouseEvent<HTMLButtonElement>) {
        if (event.currentTarget.closest('[role="toolbar"]')) primary.onMouseDown(event);
      },
    },
    arrow: {
      /** Opens on mouse down before native focus changes. @param event - Arrow press. @returns Nothing. */
      onMouseDown(event: ReactMouseEvent<HTMLElement>) {
        if (event.button !== 0 || !event.currentTarget.closest('[role="toolbar"]')) return;
        event.preventDefault();
        if (!disabled) toggle();
      },
      /** Suppresses native details toggling on release and handles non-pointer activation. @param event - Summary click. @returns Nothing. */
      onClick(event: ReactMouseEvent<HTMLElement>) {
        event.preventDefault();
        if (!disabled && (event.detail === 0 || !event.currentTarget.closest('[role="toolbar"]')))
          toggle();
      },
    },
  };
}
