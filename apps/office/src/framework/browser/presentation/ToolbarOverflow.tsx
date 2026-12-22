/** @fileoverview VCL ToolBox::UpdateCustomMenu for mounted horizontal command rows. */
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useMenuDragRelease } from "./use-menu-drag-release";
import { CommandMenuPopup } from "./CommandMenuBar";
import { focusPopupEntry, popupDestination } from "./menu-popup-navigation";
import { clipped, toolbarPlacement, toolbarCommands, fitToolbarEdges } from "./toolbar-clipping";

const indicator =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="m3 4 4 4-4 4m6-8 4 4-4 4" stroke="#334155" stroke-width="2" fill="none"/></svg>',
  );

/** Projects clipped command buttons in placement order. @param props - Mounted controls. @param props.children - Source row. @returns Scroll port and native More indicator. */
export function ToolbarOverflow({ children }: { children: ReactNode }): React.JSX.Element {
  const host = useRef<HTMLDivElement>(null),
    row = useRef<HTMLDivElement>(null),
    more = useRef<HTMLButtonElement>(null);
  const [overflow, setOverflow] = useState(false);
  const menuRef = useRef<HTMLElement | null>(null);
  const [popup, setPopup] = useState<{
    items: HTMLElement[];
    trigger: HTMLButtonElement | undefined;
  }>();
  const open = popup !== undefined;
  /** Closes the current clipped command list. @returns Nothing. */
  function close(): void {
    setPopup(undefined);
  }
  const beginPress = useMenuDragRelease(menuRef, open, close, popup?.trigger);
  /** Opens on press like ToolBox::MouseButtonDown. @param trigger - Held mouse button, absent for keyboard activation. @returns Nothing. */
  function toggle(trigger?: HTMLButtonElement): void {
    if (open) return close();
    const items = toolbarCommands(row.current as HTMLDivElement).filter(clipped);
    if (items.length) setPopup({ items, trigger });
  }
  useLayoutEffect(
    /** Measures the unshortened row independently of the indicator. @returns Observer cleanup. */ () => {
      const frame = host.current as HTMLDivElement,
        commands = row.current as HTMLDivElement;
      /** Rebuilds the list on the next opening after geometry changes. @returns Nothing. */
      function measure(): void {
        fitToolbarEdges(commands);
        setOverflow(commands.getBoundingClientRect().width > frame.getBoundingClientRect().width);
        close();
      }
      measure();
      const observer =
        typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(measure);
      observer?.observe(frame);
      observer?.observe(commands.parentElement?.parentElement as HTMLElement);
      observer?.observe(commands);
      return () => observer?.disconnect();
    },
    [],
  );
  useLayoutEffect(
    /** Dismisses on outside focus or pointer transfer without taking focus back. @returns Listener cleanup. */ () => {
      if (!open) return;
      const trigger = more.current as HTMLButtonElement,
        menu = trigger.nextElementSibling as HTMLElement;
      menuRef.current = menu;
      menu.focus({ preventScroll: true });
      /** Retains ownership only for the popup and its trigger. @param event - Focus or pointer event. @returns Nothing. */
      function outside(event: Event): void {
        if (!menu.contains(event.target as Node) && !trigger.contains(event.target as Node))
          close();
      }
      document.addEventListener("pointerdown", outside, true);
      document.addEventListener("focusin", outside, true);
      return () => {
        menuRef.current = null;
        document.removeEventListener("pointerdown", outside, true);
        document.removeEventListener("focusin", outside, true);
      };
    },
    [open],
  );
  return (
    <div ref={host} className="flex w-full min-w-0 items-center [gap:inherit]">
      <div className="min-w-0 flex-1 [gap:inherit]">
        <div
          data-toolbar-strip=""
          className="overflow-x-auto [gap:inherit] [scrollbar-width:none]"
          onScroll={() => {
            fitToolbarEdges(row.current as HTMLDivElement);
            if (open) close();
          }}
        >
          <div ref={row} className="flex w-max items-center [gap:inherit]">
            {children}
          </div>
        </div>
      </div>
      {overflow && (
        <button
          ref={more}
          type="button"
          aria-label="More Commands"
          aria-haspopup="menu"
          aria-expanded={open}
          className="grid size-7 shrink-0 place-items-center rounded hover:bg-indigo-50"
          onMouseDown={(event) => {
            if (event.button !== 0) return;
            event.preventDefault();
            toggle(event.currentTarget);
          }}
          onClick={(event) => {
            if (event.detail === 0) toggle();
          }}
        >
          <svg width="16" height="16" aria-hidden="true">
            <image width="16" height="16" href={indicator} />
          </svg>
        </button>
      )}
      {overflow && open && (
        <CommandMenuPopup
          role="menu"
          aria-label="More Commands"
          onMouseDown={beginPress}
          onContextMenu={(event) => event.preventDefault()}
          onMouseLeave={(event) => {
            const menu = event.currentTarget;
            if (menu.contains(document.activeElement)) menu.focus({ preventScroll: true });
          }}
          onKeyDown={(event) => {
            const menu = event.currentTarget;
            if (event.key === " " && event.target === menu) event.preventDefault();
            if (["Home", "End", "ArrowUp", "ArrowDown"].includes(event.key)) {
              event.preventDefault();
              const next = popupDestination(
                menu,
                event.key,
                menu.querySelector<HTMLElement>(":focus") ?? undefined,
              );
              if (next) focusPopupEntry(menu, next);
            } else if (
              event.key === "Escape" ||
              event.key === "Tab" ||
              (event.key === "Enter" &&
                (event.target === menu ||
                  (event.target as HTMLElement).matches("[aria-disabled=true]")))
            ) {
              event.preventDefault();
              close();
              more.current?.focus({ preventScroll: true });
            }
          }}
        >
          {popup.items.map((item, index) => {
            const checked = item.getAttribute("aria-pressed"),
              icon = item.querySelector("svg image")?.getAttribute("href");
            return (
              <button
                type="button"
                key={index}
                role={checked === null ? "menuitem" : "menuitemcheckbox"}
                aria-checked={checked === null ? undefined : checked === "true"}
                aria-disabled={item.matches(":disabled,[aria-disabled=true]")}
                onAuxClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  event.currentTarget.click();
                }}
                onPointerMove={(event) => {
                  if (event.pointerType === "mouse" && (event.movementX || event.movementY))
                    event.currentTarget.focus({ preventScroll: true });
                }}
                tabIndex={-1}
                className="flex w-full items-center gap-2 rounded px-2 py-1 text-left text-sm hover:bg-indigo-50 focus:bg-indigo-100 aria-disabled:opacity-50"
                onClick={() => {
                  if (item.matches(":disabled,[aria-disabled=true]") || !item.isConnected) return;
                  close();
                  if (item.hasAttribute("aria-expanded") || item.tagName === "SUMMARY") {
                    toolbarPlacement(item).scrollIntoView({ block: "nearest", inline: "nearest" });
                    item.focus({ preventScroll: true });
                  }
                  item.click();
                }}
              >
                <span className="size-4 shrink-0">
                  {icon && <img src={icon} alt="" width="16" height="16" />}
                </span>
                {item.getAttribute("aria-label")}
                {checked === "true" && (
                  <span aria-hidden="true" className="ml-auto">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </CommandMenuPopup>
      )}
    </div>
  );
}
