/** @fileoverview VCL ToolBox::UpdateCustomMenu for mounted horizontal command rows. */
import { ToolboxColorImage } from "../../../vcl/browser/ToolboxColorImage";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useMenuDragRelease } from "./use-menu-drag-release";
import { CommandMenuPopup } from "./CommandMenuBar";
import type { ToolbarDocumentFocus } from "./OfficeToolbar";
import { isMnemonicKey, menuMnemonicMatch } from "./menu-mnemonics";
import { focusPopupEntry, popupDestination, popupEntries } from "./menu-popup-navigation";
import { clipped, toolbarPlacement, toolbarCommands, fitToolbarEdges } from "./toolbar-clipping";

import indicator from "../../../icon-themes/colibre_svg/sfx2/res/chevron.svg";
import { toolbarControls, validToolbarItem } from "./toolbar-focus";
import { glyph } from "./colibre-icon";

const MoreIndicator = glyph(indicator);

/** Projects clipped command buttons in placement order. @param props - Mounted controls. @param props.children - Source row. @param props.focusDocument - Restore the editor for direct commands. @returns Scroll port and native More indicator. */
export function ToolbarOverflow({
  children,
  focusDocument,
}: {
  children: ReactNode;
  focusDocument?: ToolbarDocumentFocus | undefined;
}): React.JSX.Element {
  const host = useRef<HTMLDivElement>(null),
    row = useRef<HTMLDivElement>(null),
    more = useRef<HTMLButtonElement>(null);
  const [overflow, setOverflow] = useState(false);
  const menuRef = useRef<HTMLElement | null>(null);
  const [popup, setPopup] = useState<{
    items: HTMLElement[];
    previousFocus: Element | null;
    trigger: HTMLButtonElement | undefined;
  }>();
  const open = popup !== undefined;
  /** Closes the current clipped command list. @returns Nothing. */
  function close(): void {
    setPopup(undefined);
  }
  /** Mirrors MenuFloatingWindow::End while the popup still owns focus. @returns Nothing. */
  function cancel(): void {
    const menu = menuRef.current;
    const previous = popup?.previousFocus;
    close();
    if (!menu?.contains(menu.ownerDocument.activeElement)) return;
    if (previous instanceof HTMLElement && previous.isConnected)
      previous.focus({ preventScroll: true });
    // A control can disappear or become disabled while the popup is open.
    if (menu.contains(menu.ownerDocument.activeElement))
      more.current?.focus({ preventScroll: true });
  }
  const beginPress = useMenuDragRelease(menuRef, open, cancel, popup?.trigger);
  /** Opens on press like ToolBox::MouseButtonDown. @param trigger - Held mouse button, absent for keyboard activation. @returns Nothing. */
  function toggle(trigger?: HTMLButtonElement): void {
    if (open) return cancel();
    if (!row.current) return;
    const items = toolbarCommands(row.current).filter(clipped);
    if (items.length)
      setPopup({ items, trigger, previousFocus: row.current.ownerDocument.activeElement });
  }
  useLayoutEffect(
    /** Measures the unshortened row independently of the indicator. @returns Observer cleanup. */ () => {
      const frame = host.current as HTMLDivElement,
        commands = row.current as HTMLDivElement;
      /** Rebuilds the list on the next opening after geometry changes. @returns Nothing. */
      function measure(): void {
        const editor = commands.querySelector<HTMLElement>('input[role="combobox"]:focus');
        fitToolbarEdges(commands, editor ?? undefined);
        const needed = commands.getBoundingClientRect().width > frame.getBoundingClientRect().width;
        const trigger = more.current;
        const active = frame.ownerDocument.activeElement;
        const bar = frame.closest<HTMLElement>('[role="toolbar"]');
        if (trigger && bar && active instanceof HTMLElement) {
          const inPopup = menuRef.current?.contains(active);
          if (!needed && (inPopup || active === trigger)) {
            // Once More disappears, its preceding keyboard stop is the last enabled placement.
            const last = Array.from(commands.querySelectorAll<HTMLElement>(toolbarControls))
              .reverse()
              .find(
                /** Shares the enabled command order with End. @param item - Candidate stop. @returns Whether to restore focus here. */
                (item) => validToolbarItem(item, bar),
              );
            last?.focus({ preventScroll: true });
          } else if (
            needed &&
            (inPopup ||
              (active !== editor &&
                commands.contains(active) &&
                validToolbarItem(active, bar) &&
                clipped(active)))
          ) {
            trigger.focus({ preventScroll: true });
          }
        }
        setOverflow(needed);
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
          onScroll={(event) => {
            fitToolbarEdges(row.current as HTMLDivElement);
            if (open) {
              if (menuRef.current?.contains(event.currentTarget.ownerDocument.activeElement))
                more.current?.focus({ preventScroll: true });
              close();
            }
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
          <MoreIndicator aria-hidden size={16} />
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
            if (event.defaultPrevented || event.nativeEvent.isComposing) return;
            const current = menu.querySelector<HTMLElement>(":focus") ?? undefined;
            if (isMnemonicKey(event.nativeEvent)) {
              const match = menuMnemonicMatch(popupEntries(menu), event.key, current, event.code);
              if (!match) return;
              event.preventDefault();
              event.stopPropagation();
              if (match.unique) match.entry.click();
              else focusPopupEntry(menu, match.entry);
              return;
            }
            if (event.key === " ") event.preventDefault();
            if (["Home", "End", "ArrowUp", "ArrowDown"].includes(event.key)) {
              event.preventDefault();
              const next = popupDestination(menu, event.key, current);
              if (next) focusPopupEntry(menu, next);
            } else if (
              event.key === "Escape" ||
              (event.key === "F6" && event.ctrlKey) ||
              event.key === "Tab" ||
              (event.key === "Enter" &&
                (event.target === menu ||
                  (event.target as HTMLElement).matches("[aria-disabled=true]")))
            ) {
              event.preventDefault();
              cancel();
            }
          }}
        >
          {popup.items.map((item, index) => {
            const checked = item.getAttribute("aria-pressed"),
              color = item.querySelector<HTMLElement>("[data-office-color]")?.dataset.officeColor,
              icon =
                item.dataset.officeCommandImage ??
                item.querySelector("svg image")?.getAttribute("href");
            const image = icon && <img src={icon} alt="" width="16" height="16" />;
            return (
              <button
                type="button"
                key={index}
                role={checked === null ? "menuitem" : "menuitemcheckbox"}
                data-menu-label={item.getAttribute("aria-label")}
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
                  } else {
                    // Restore the client before dispatch so a newly opened dialog owns focus.
                    focusDocument?.("command");
                  }
                  item.click();
                }}
              >
                {/* VCL Menu paints the image over the check background in the same gutter. */}
                <span
                  aria-hidden="true"
                  className={
                    "flex size-5 shrink-0 flex-col items-center justify-center rounded " +
                    (checked === "true" ? "bg-indigo-100 ring-1 ring-inset ring-indigo-500" : "")
                  }
                >
                  {image && color ? (
                    <ToolboxColorImage color={color}>{image}</ToolboxColorImage>
                  ) : (
                    image || (checked === "true" ? "✓" : null)
                  )}
                </span>
                {item.getAttribute("aria-label")}
              </button>
            );
          })}
        </CommandMenuPopup>
      )}
    </div>
  );
}
