/** @fileoverview Presents generated popup resources through the same original bindings clients as the menubar. */
import { isMnemonicKey, menuMnemonicMatch } from "./menu-mnemonics";
import { useMenuDragRelease } from "./use-menu-drag-release";
import { useCallback, useId, useLayoutEffect, useRef, useState } from "react";
import {
  popupKeyTarget,
  popupDestination,
  focusPopupEntry,
  popupEntries,
} from "./menu-popup-navigation";
import { flushSync } from "react-dom";
import {
  BindingsMenuCommand,
  CommandMenuPopup,
  type CommandMenuBarProps,
  type CommandMenuItemPlacement,
} from "./CommandMenuBar";
import { useBrowserCommandState, type BrowserCommandSurfaceProps } from "./command-surface";
/** A native popup can invoke either a slot or a local menu handler. */
export type PopupMenuItemPlacement =
  | Exclude<CommandMenuItemPlacement, { kind: "submenu" }>
  | Readonly<{
      kind: "submenu";
      commandId?: string;
      id: string;
      label: string;
      mnemonic?: string | undefined;
      items: readonly PopupMenuItemPlacement[];
    }>
  | Readonly<{
      kind: "local";
      id: string;
      label: string;
      mnemonic?: string | undefined;
      semantics: "action" | "radio" | "check";
      checked?: boolean;
      disabled?: boolean;
      activate: () => void;
    }>;

/** Original resource and final device position selected by the owning native frame. */
export interface CommandPopupMenuProps extends BrowserCommandSurfaceProps {
  readonly ariaLabel: string;
  readonly getMenuLabel?: CommandMenuBarProps["getMenuLabel"];
  readonly items: readonly PopupMenuItemPlacement[];
  readonly position: Readonly<{ x: number; y: number; trigger?: HTMLButtonElement }>;
  readonly getCommandResource: CommandMenuBarProps["getCommandResource"];
  readonly onClose: () => void;
}
/** Presents native resource order without inferring command admission or document selection. @param props - Actual frame resource and bindings. @returns Focus-owning popup. */
export function CommandPopupMenu({
  ariaLabel,
  getMenuLabel,
  items,
  position,
  commandSource,
  getCommandResource,
  resolveArguments,
  onClose,
}: CommandPopupMenuProps): React.JSX.Element {
  const root = useRef<HTMLDivElement>(null),
    savedFocus = useRef<HTMLElement | undefined>(undefined);
  const [openPath, setOpenPath] = useState<readonly string[]>([]);
  const activePath = useRef<readonly string[]>([]);
  /** Updates native active-window ownership before publishing the browser view. @param path - Original active popup chain. @returns Nothing. */ function setPath(
    path: readonly string[],
  ): void {
    activePath.current = path;
    setOpenPath(path);
  }
  const highlighted = useRef(new WeakMap<HTMLElement, HTMLElement>());
  const highlightTimers = useRef(new Map<number, ReturnType<typeof setTimeout>>());
  const closeTimers = useRef(new Map<number, ReturnType<typeof setTimeout>>());
  const cancelTimers = useCallback(
    /** Stops timer work for a popup and all descendants. @param depth - First affected popup. @returns Nothing. */ (
      depth = 0,
    ): void => {
      for (const timers of [highlightTimers.current, closeTimers.current])
        for (const owner of timers.keys()) if (owner >= depth) stopTimer(timers, owner);
    },
    [],
  );
  const entryId = useId();
  const mark = useCallback(
    /** Records native selection independently of DOM focus. @param menu - Actual popup owner. @param item - Selected native entry. @returns Nothing. */ (
      menu: HTMLElement,
      item: HTMLElement,
    ): void => {
      /** Paints one actual native highlighted entry without transferring focus. @param owner - Native popup. @param entry - Original placement. @returns Nothing. */ function record(
        owner: HTMLElement,
        entry: HTMLElement,
      ): void {
        highlighted.current.get(owner)?.removeAttribute("data-popup-highlighted");
        highlighted.current.set(owner, entry);
        entry.dataset.popupHighlighted = "true";
        if (entry.id === "") entry.id = `${owner.id}-item-${popupEntries(owner).indexOf(entry)}`;
        owner.setAttribute("aria-activedescendant", entry.id);
      }
      stopTimer(closeTimers.current, Number(menu.dataset.popupDepth));
      record(menu, item);
      const parent = menu.previousElementSibling as HTMLElement | null;
      if (parent !== null)
        record(parent.closest<HTMLElement>('[role="menu"]') as HTMLElement, parent);
    },
    [],
  );
  const highlight = useCallback(
    /** Keeps popup focus for disabled selection while retaining the enabled browser focus convention. @param menu - Original popup. @param item - Native highlighted entry. @returns Nothing. */ (
      menu: HTMLElement,
      item: HTMLElement,
    ): void => {
      mark(menu, item);
      focusPopupEntry(menu, item);
    },
    [mark],
  );
  const pendingChildFocus = useRef(false);
  const preselect = useRef(false);
  const closeMenu = useCallback(
    /** Dismisses before restoring the connected previous owner; outside focus retains its new owner. @param restore - Whether to restore menu-owned focus. @returns Nothing. */ (
      restore = true,
    ) => {
      cancelTimers();
      onClose();
      if (restore && savedFocus.current?.isConnected)
        savedFocus.current.focus({ preventScroll: true });
    },
    [onClose, cancelTimers],
  );
  const beginPress = useMenuDragRelease(root, true, closeMenu, position.trigger);
  useLayoutEffect(
    /** Owns native timer shutdown across window/resource lifetimes. @returns Cleanup. */ () =>
      /** Prevents obsolete callbacks after unmount or resource replacement. @returns Nothing. */ () =>
        cancelTimers(),
    [items, cancelTimers],
  );
  useLayoutEffect(
    /** Grabs popup focus without preselecting an entry, as native standalone PopupMenu::Execute. @returns Nothing. */ () => {
      if (document.activeElement instanceof HTMLElement)
        savedFocus.current = document.activeElement;
      ((root.current as HTMLDivElement).firstElementChild as HTMLElement).focus();
    },
    [],
  );
  useLayoutEffect(
    /** Cancels when pointer or focus leaves the owned popup tree. @returns Listener cleanup. */ () => {
      /** Retains the newly selected outside focus owner. @param event - Actual pointer or focus transfer. @returns Nothing. */ function outside(
        event: Event,
      ): void {
        const target = event.target as Node;
        if (root.current?.contains(target)) return;
        const repeatPress = event.type === "mousedown" && !!position.trigger?.contains(target);
        if (repeatPress) event.preventDefault();
        closeMenu(repeatPress);
      }
      document.addEventListener("mousedown", outside, !!position.trigger);
      document.addEventListener("focusin", outside);
      return /** Releases popup ownership listeners. @returns Nothing. */ () => {
        document.removeEventListener("mousedown", outside, !!position.trigger);
        document.removeEventListener("focusin", outside);
      };
    },
    [closeMenu, position.trigger],
  );
  useLayoutEffect(
    /** Selects the first selectable child with native SkipDisabledInMenus=false. @returns Nothing. */ () => {
      if (pendingChildFocus.current) {
        pendingChildFocus.current = false;
        const menu = (root.current as HTMLDivElement).querySelector<HTMLElement>(
          `[data-popup-depth="${openPath.length}"]`,
        );
        menu?.focus();
        const first = menu ? popupEntries(menu)[0] : undefined;
        if (preselect.current && menu !== null && first !== undefined) highlight(menu, first);
        preselect.current = false;
      }
    },
    [openPath, highlight],
  );
  /** Applies native HighlightChanged admission before creating a child window. @param item - Actual child resource. @param depth - Parent depth. @param trigger - Original parent entry. @param keyboard - Whether to select first child. @returns Nothing. */ function open(
    item: Extract<PopupMenuItemPlacement, { kind: "submenu" }>,
    depth: number,
    trigger: HTMLElement,
    keyboard = false,
  ): void {
    if (trigger.hasAttribute("disabled")) return;
    mark(trigger.closest<HTMLElement>('[role="menu"]') as HTMLElement, trigger);
    if (activePath.current[depth] === item.id) return;
    cancelTimers(depth + 1);
    if (item.items.length === 0) {
      pendingChildFocus.current = false;
      preselect.current = false;
      setPath(activePath.current.slice(0, depth));
      trigger.focus();
      return;
    }
    pendingChildFocus.current = true;
    preselect.current = keyboard;
    setPath([...activePath.current.slice(0, depth), item.id]);
  }
  /** Returns focus from a closing child to its surviving popup, as in FloatingWindow::ImplEndPopupMode. @param menu - Parent popup. @param depth - Parent depth. @returns Nothing. */
  function closePointerChild(menu: HTMLElement, depth: number): void {
    if (activePath.current.length <= depth) return;
    cancelTimers(depth + 1);
    const focused = menu.ownerDocument.activeElement?.closest('[role="menu"]');
    if (focused && focused !== menu && menu.contains(focused)) menu.focus({ preventScroll: true });
    setPath(activePath.current.slice(0, depth));
  }
  /** Queues native HighlightChanged for the current selection after150ms. @param values - Actual popup resources. @param depth - Current menu depth. @param trigger - Actual pointer entry. @returns Nothing. */ function pointerSelect(
    values: readonly PopupMenuItemPlacement[],
    depth: number,
    trigger: HTMLElement,
  ): void {
    stopTimer(highlightTimers.current, depth);
    const menu = trigger.closest<HTMLElement>('[role="menu"]') as HTMLElement;
    mark(menu, trigger);
    if (
      trigger.dataset.popupTrigger !== undefined &&
      activePath.current[depth] === trigger.dataset.popupTrigger
    )
      return;
    highlightTimers.current.set(
      depth,
      setTimeout(
        /** Applies current native pointer admission after its delay. @returns Nothing. */ () => {
          highlightTimers.current.delete(depth);
          const selected = highlighted.current.get(menu);
          if (selected === undefined) return;
          const id = selected.hasAttribute("disabled") ? undefined : selected.dataset.popupTrigger;
          if (id === undefined) {
            closePointerChild(menu, depth);
          } else {
            const item = childResource(values, id);
            if (item !== undefined) open(item, depth, selected);
          }
        },
        150,
      ),
    );
  }
  /** Cancels unaccepted entry work; active child remains while its owning parent stays highlighted. @param depth - Current popup depth. @param trigger - Actual parent entry. @returns Nothing. */ function pointerLeave(
    depth: number,
    trigger: HTMLElement,
  ): void {
    const menu = trigger.closest<HTMLElement>('[role="menu"]') as HTMLElement;
    const selected = highlighted.current.get(menu);
    const ownsChild =
      activePath.current[depth] !== undefined &&
      selected?.dataset.popupTrigger === activePath.current[depth];
    if (activePath.current[depth] !== undefined && selected !== undefined && !ownsChild) {
      stopTimer(closeTimers.current, depth + 1);
      closeTimers.current.set(
        depth + 1,
        setTimeout(
          /** Closes a child whose parent highlight belongs elsewhere. @returns Nothing. */ () => {
            closeTimers.current.delete(depth + 1);
            closePointerChild(menu, depth);
          },
          150,
        ),
      );
    }
    if (!ownsChild) {
      selected?.removeAttribute("data-popup-highlighted");
      highlighted.current.delete(menu);
      menu.removeAttribute("aria-activedescendant");
    }
  }
  /** Returns focus to the actual parent trigger while closing descendants. @param depth - Child depth. @param trigger - Actual owning parent button. @returns Nothing. */ function closeChild(
    depth: number,
    trigger: HTMLElement,
  ): void {
    cancelTimers(depth);
    setPath(activePath.current.slice(0, depth - 1));
    trigger.focus();
  }
  /** Routes menu input without invoking document shortcuts. @param event - Current menu keyboard input. @param depth - Native popup depth. @param values - Current native resource entries. @returns Nothing. */ function key(
    event: React.KeyboardEvent<HTMLDivElement>,
    depth: number,
    values: readonly PopupMenuItemPlacement[],
  ): void {
    event.stopPropagation();
    const target = event.target as HTMLElement,
      menu = event.currentTarget,
      selected = popupKeyTarget(menu, target, highlighted.current.get(menu));
    const match = isMnemonicKey(event.nativeEvent)
      ? menuMnemonicMatch(popupEntries(menu), event.key, selected, event.code)
      : undefined;
    if (event.key === "Escape" || (event.key === "F6" && event.ctrlKey)) {
      event.preventDefault();
      if (depth === 0) closeMenu();
      else closeChild(depth, event.currentTarget.previousElementSibling as HTMLElement);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      if (depth > 0) closeChild(depth, event.currentTarget.previousElementSibling as HTMLElement);
    } else if (event.key === "ArrowRight" || event.key === "Enter" || match) {
      event.preventDefault();
      const entry = match?.entry ?? selected;
      const id = entry?.hasAttribute("disabled") ? undefined : entry?.dataset.popupTrigger;
      if (match) {
        cancelTimers(depth);
        if (!match.unique || id !== undefined) highlight(menu, match.entry);
        if (!match.unique && id === undefined) {
          closePointerChild(menu, depth);
          return;
        }
      }
      if (id !== undefined) {
        const item = childResource(values, id);
        if (item !== undefined)
          flushSync(
            /** Applies original child admission before its keyboard preselection. @returns Nothing. */ () =>
              open(item, depth, entry as HTMLElement, true),
          );
      } else if (event.key === "Enter" || match) {
        if (entry === undefined || entry.hasAttribute("disabled")) {
          if (depth === 0) closeMenu();
          else closeChild(depth, event.currentTarget.previousElementSibling as HTMLElement);
        } else entry.click();
      }
    } else if (event.key === " ") {
      event.preventDefault();
    } else if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      const item = popupDestination(menu, event.key, selected);
      if (item !== undefined) highlight(menu, item);
    }
  }
  /** Renders original recursive resource placements using shared command controller items. @param values - Native placements. @param depth - Popup depth. @returns Menu items. */ function renderItems(
    values: readonly PopupMenuItemPlacement[],
    depth: number,
  ): React.ReactNode {
    return values.map(
      /** Renders one native placement. @param item - Resource entry. @param index - Original index. @returns Entry. */ (
        item,
        index,
      ) => {
        if (item.kind === "separator")
          return (
            <div
              aria-hidden="true"
              className="my-1 border-t border-slate-200"
              key={`separator-${index}`}
            />
          );
        if (item.kind !== "submenu")
          return (
            <div
              key={item.kind === "command" ? item.commandId : item.id}
              onAuxClick={
                /** Reuses original binding activation for browser-native nonprimary clicks. @param event - Actual auxiliary click. @returns Nothing. */ (
                  event,
                ) => {
                  event.preventDefault();
                  event.stopPropagation();
                  (event.currentTarget.firstElementChild as HTMLElement).click();
                }
              }
              onMouseEnter={
                /** Updates actual pointer selection without executing the command. @param event - Original command region. @returns Nothing. */ (
                  event,
                ) =>
                  pointerSelect(values, depth, event.currentTarget.firstElementChild as HTMLElement)
              }
              onMouseLeave={
                /** Releases actual command-region selection. @param event - Original region. @returns Nothing. */ (
                  event,
                ) => pointerLeave(depth, event.currentTarget.firstElementChild as HTMLElement)
              }
            >
              {item.kind === "command" ? (
                <BindingsMenuCommand
                  closeMenu={closeMenu}
                  commandSource={commandSource}
                  getCommandResource={getCommandResource}
                  item={item}
                  resolveArguments={resolveArguments}
                />
              ) : (
                <button
                  data-menu-label={item.label}
                  data-mnemonic={item.mnemonic}
                  aria-checked={item.checked}
                  className="flex w-full items-center rounded-md py-2 pr-2 pl-1 text-left text-sm text-slate-700 disabled:cursor-not-allowed disabled:opacity-45"
                  disabled={item.disabled}
                  onClick={
                    /** Dismisses the shared popup before calling the local handler. @returns Nothing. */ () => {
                      flushSync(closeMenu);
                      item.activate();
                    }
                  }
                  role={
                    item.semantics === "action"
                      ? "menuitem"
                      : item.semantics === "radio"
                        ? "menuitemradio"
                        : "menuitemcheckbox"
                  }
                  tabIndex={-1}
                  type="button"
                >
                  <span aria-hidden="true" className="w-4 shrink-0 text-xs font-semibold">
                    {item.checked ? "✓" : null}
                  </span>
                  <span>{item.label}</span>
                </button>
              )}
            </div>
          );
        const expanded = openPath[depth] === item.id,
          label = getMenuLabel?.(item.id, item.label) ?? item.label;
        return (
          <div
            className="relative"
            key={item.id}
            onMouseEnter={
              /** Applies original child admission for pointer entry. @param event - Native parent region. @returns Nothing. */ (
                event,
              ) =>
                pointerSelect(values, depth, event.currentTarget.firstElementChild as HTMLElement)
            }
            onMouseLeave={
              /** Releases this child's pointer ownership. @param event - Actual parent popup region. @returns Nothing. */ (
                event,
              ) => {
                pointerLeave(depth, event.currentTarget.firstElementChild as HTMLElement);
              }
            }
          >
            <PopupSubmenuTrigger
              commandSource={commandSource}
              commandId={item.commandId}
              expanded={expanded}
              id={item.id}
              label={label}
              mnemonic={item.mnemonic}
              open={
                /** Bypasses delay and preselects the first native child. @param target - Actual parent button. @returns Nothing. */
                (target) => open(item, depth, target, true)
              }
            />
            {expanded ? (
              <CommandMenuPopup
                aria-label={`${label} menu`}
                data-popup-depth={depth + 1}
                id={`${entryId}-${depth + 1}`}
                onKeyDown={
                  /** Routes child keyboard input. @param event - Keyboard input. @returns Nothing. */ (
                    event,
                  ) => key(event, depth + 1, item.items)
                }
                role="menu"
                submenu
              >
                {renderItems(item.items, depth + 1)}
              </CommandMenuPopup>
            ) : null}
          </div>
        );
      },
    );
  }
  return (
    <div
      className="relative z-[60] [&_[data-popup-highlighted]]:bg-slate-100"
      onContextMenu={
        /** Keeps browser context handling within the original popup resource. @param event - Browser context event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          event.stopPropagation();
        }
      }
      onFocusCapture={
        /** Synchronizes browser focus with the owning native popup highlight. @param event - Actual focus event. @returns Nothing. */ (
          event,
        ) => {
          const target = event.target,
            menu = target.closest<HTMLElement>('[role="menu"]');
          if (menu !== null && target.matches('[role^="menuitem"]')) mark(menu, target);
        }
      }
      onMouseDownCapture={beginPress}
      ref={root}
    >
      <CommandMenuPopup
        anchorPoint={position}
        aria-label={ariaLabel}
        data-popup-depth={0}
        id={`${entryId}-0`}
        onKeyDown={
          /** Routes root keyboard input. @param event - Keyboard input. @returns Nothing. */ (
            event,
          ) => key(event, 0, items)
        }
        role="menu"
      >
        {renderItems(items, 0)}
      </CommandMenuPopup>
    </div>
  );
}
/** Stops only the timer owned by one native popup. @param timers - Native timer category. @param owner - Popup depth. @returns Nothing. */
function stopTimer(timers: Map<number, ReturnType<typeof setTimeout>>, owner: number): void {
  clearTimeout(timers.get(owner));
  timers.delete(owner);
}
/** Resolves a child from the actual resource list shared by key and timer input. @param values - Current menu resources. @param id - Actual selected entry identity. @returns Original child, if present. */
function childResource(
  values: readonly PopupMenuItemPlacement[],
  id: string,
): Extract<PopupMenuItemPlacement, { kind: "submenu" }> | undefined {
  return values.find(
    /** Retains original native placement ownership. @param value - Resource entry. @returns Whether it owns the selected child. */ (
      value,
    ): value is Extract<PopupMenuItemPlacement, { kind: "submenu" }> =>
      value.kind === "submenu" && value.id === id,
  );
}

/** Original submenu geometry, label, and optional command binding. */
interface PopupSubmenuTriggerProps {
  readonly commandId?: string | undefined;
  readonly commandSource: BrowserCommandSurfaceProps["commandSource"];
  readonly expanded: boolean;
  readonly id: string;
  readonly label: string;
  readonly mnemonic?: string | undefined;
  readonly open: (target: HTMLButtonElement) => void;
}

/** Connects a native submenu slot when the source menu declares one. @param props - Parent entry and optional owning slot. @returns Parent menu control. */
function PopupSubmenuTrigger(props: PopupSubmenuTriggerProps): React.JSX.Element {
  return props.commandId === undefined ? (
    <SubmenuButton {...props} />
  ) : (
    <BoundSubmenuButton {...props} commandId={props.commandId} />
  );
}

/** Reads admission from the selected shell through the ordinary binding subscription. @param props - Parent entry with an original slot. @returns Bound menu control. */
function BoundSubmenuButton(
  props: PopupSubmenuTriggerProps & { readonly commandId: string },
): React.JSX.Element {
  const state = useBrowserCommandState(props.commandSource, props.commandId);
  return <SubmenuButton {...props} disabled={!state.enabled || state.pending === true} />;
}

/** Renders a native submenu trigger. @param props - Parent entry and live admission. @returns Parent button. */
function SubmenuButton({
  disabled,
  expanded,
  id,
  label,
  mnemonic,
  open,
}: PopupSubmenuTriggerProps & { readonly disabled?: boolean }): React.JSX.Element {
  return (
    <button
      aria-expanded={expanded && !disabled}
      aria-haspopup="menu"
      className="flex w-full items-center rounded-md py-2 pr-2 pl-5 text-left text-sm hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45"
      data-popup-trigger={id}
      data-menu-label={label}
      data-mnemonic={mnemonic}
      disabled={disabled}
      role="menuitem"
      onMouseDown={
        /** Opens an admitted submenu through its native parent. @param event - Actual button input. @returns Nothing. */
        (event) => {
          event.preventDefault();
          if (!disabled) open(event.currentTarget);
        }
      }
      tabIndex={-1}
      type="button"
    >
      <span>{label}</span>
      <span aria-hidden="true" className="ml-auto">
        ›
      </span>
    </button>
  );
}
