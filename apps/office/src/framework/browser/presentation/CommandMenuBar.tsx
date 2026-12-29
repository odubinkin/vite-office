/** @fileoverview Renders generated menu resources through one reusable command-driven state machine. */
import {
  cloneElement,
  type ButtonHTMLAttributes,
  type ReactElement,
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useMenuDragRelease } from "./use-menu-drag-release";
import { shortcutLabel } from "../accelerators/keymapping";
import { menuMnemonicMatch } from "./menu-mnemonics";
import {
  popupEntries,
  popupKeyTarget,
  popupDestination,
  focusPopupEntry,
} from "./menu-popup-navigation";
import { flushSync } from "react-dom";
import {
  MenuPopupPointer,
  markMenuItem,
  selectedMenuItem,
  type MenuPopupPointerOwner,
} from "./menu-popup-pointer";
import { MenuBarOverflow, MENUBAR_OVERFLOW_ID, menuBarTriggerClassName } from "./menubar-overflow";

import {
  type BrowserCommandSurfaceProps,
  useBrowserCommandPresentation,
  useBrowserCommandState,
} from "./command-surface";

/** Command resource fields consumed by an accessible menu item. */
export interface MenuCommandResource {
  readonly label: string;
  readonly tooltipLabel?: string;
  readonly semantics: "action" | "check" | "radio";
  readonly shortcuts: readonly string[];
}

/** Generic recursive generated menu placement. */
export type CommandMenuItemPlacement =
  | Readonly<{
      commandId: string;
      readonly mnemonic?: string | undefined;
      kind: "command";
      label?: string | undefined;
      showsDialog?: boolean;
    }>
  | Readonly<{ kind: "separator" }>
  | Readonly<{
      id: string;
      readonly mnemonic?: string | undefined;
      items: readonly CommandMenuItemPlacement[];
      kind: "submenu";
      commandId?: string;
      label: string;
    }>;

/** Generic generated top-level menu placement. */
export interface CommandMenuPlacement {
  readonly mnemonic?: string | undefined;
  readonly id: string;
  readonly items: readonly CommandMenuItemPlacement[];
  readonly label: string;
}

/** Inputs for one shared generated-resource menubar presenter. */
export interface CommandMenuBarProps extends BrowserCommandSurfaceProps {
  readonly ariaLabel: string;
  readonly focusDocument?: () => void;
  readonly getCommandResource: (commandUrl: string) => MenuCommandResource;
  readonly getMenuLabel?: (id: string, fallback: string) => string;
  readonly idPrefix: string;
  readonly isInputEnabled?: boolean;
  readonly menus: readonly CommandMenuPlacement[];
}

/** Finds an owned popup by literal source identity,without turning UNO punctuation into CSS selector syntax. @param root - Mounted menubar. @param attribute - Original identity attribute. @param value - Original identity. @returns Popup if mounted. */
function findOwnedPopup(
  root: HTMLElement,
  attribute: "id" | "data-submenu",
  value: string,
): HTMLElement | undefined {
  return [...root.querySelectorAll<HTMLElement>('[role="menu"]')].find(
    /** Matches literal IDs,including dots,colons and quoted/parameterized resource identities. @param popup - Owned popup. @returns Matching. */
    (popup) => popup.getAttribute(attribute) === value,
  );
}
/** Returns a generated fallback menu label unchanged. @param _id - Stable menu identity. @param fallback - Generated label. @returns Generated label. */
function useFallbackMenuLabel(_id: string, fallback: string): string {
  return fallback;
}

/** Renders the supported menu resource. @param props - Shared command surface. @returns Accessible menu bar. */
export function CommandMenuBar(props: CommandMenuBarProps): React.JSX.Element {
  return (
    <MenuBarOverflow menus={props.menus} getMenuLabel={props.getMenuLabel ?? useFallbackMenuLabel}>
      {
        /** Keeps the existing menu state machine over the measured native root projection. @param menus - Visible roots and hidden-suffix parent. @returns Original renderer. */
        (menus) => (
          <CommandMenuBarContent
            {...props}
            menus={menus}
            key={menus
              .map(
                /** Keys the active native root projection. @param menu - Visible root. @returns Identity. */ (
                  menu,
                ) => menu.id,
              )
              .join("|")}
          />
        )
      }
    </MenuBarOverflow>
  );
}
/** Owns the original native popup/focus state machine independently of measured root visibility. @param props - Current projected roots and original execution ports. @returns Menubar. */
function CommandMenuBarContent({
  ariaLabel,
  commandSource,
  focusDocument,
  getCommandResource,
  getMenuLabel = useFallbackMenuLabel,
  idPrefix,
  isInputEnabled = false,
  menus,
  resolveArguments,
}: CommandMenuBarProps): React.JSX.Element {
  const [openMenuIndex, setOpenMenuIndex] = useState<number>();
  const [openSubmenuPath, setOpenSubmenuPath] = useState<readonly string[]>([]);
  const [activeTriggerIndex, setActiveTriggerIndex] = useState(0);
  const [rolloverIndex, setRolloverIndex] = useState<number>();
  const [highlightedIndex, setHighlightedIndex] = useState<number>();
  const ignoreFirstMove = useRef(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const pendingMenuPreselection = useRef<boolean | undefined>(undefined);
  const pendingSubmenuFocus = useRef<Readonly<{ id: string; preSelectFirst: boolean }> | undefined>(
    undefined,
  );
  const savedFocus = useRef<HTMLElement | undefined>(undefined);
  const menuActive = useRef(false);

  useLayoutEffect(
    /** Returns an owned popup's saved focus before measured root replacement removes its DOM. @returns Teardown. */
    function retainOwnerAcrossLayout(): () => void {
      const root = rootRef.current;
      return /** Restores only a connected owner while focus still belongs to this menu. @returns Nothing. */ () => {
        if (savedFocus.current?.isConnected === true && root?.contains(document.activeElement))
          savedFocus.current.focus({ preventScroll: true });
      };
    },
    [],
  );

  /** Retains one external owner for the active menu cycle. @param target - Previous focus target. @returns Nothing. */
  function saveFocus(target: EventTarget | null): void {
    if (
      savedFocus.current === undefined &&
      target instanceof HTMLElement &&
      target !== document.body &&
      target.isConnected &&
      rootRef.current?.contains(target) !== true
    )
      savedFocus.current = target;
  }

  /** Closes all popups before restoring the saved owner. @param restoreFocus - Whether focus still belongs to this menu cycle. @param defaultToDocument - Whether menubar deactivation permits frame-client fallback. @returns Nothing. */
  function closeMenu(restoreFocus = true, defaultToDocument = false): void {
    const index = openMenuIndex;
    const previousFocus = savedFocus.current;
    savedFocus.current = undefined;
    menuActive.current = false;
    pendingMenuPreselection.current = undefined;
    pendingSubmenuFocus.current = undefined;
    setOpenSubmenuPath([]);
    setOpenMenuIndex(undefined);
    setHighlightedIndex(undefined);
    if (restoreFocus) {
      if (previousFocus?.isConnected === true) previousFocus.focus({ preventScroll: true });
      else if (defaultToDocument && focusDocument !== undefined) focusDocument();
      else if (index !== undefined) triggerRefs.current[index]?.focus();
    }
  }

  /** Borrows an original nonempty child resource at its owning popup depth. @param item - Current native placement. @param preSelectFirst - Whether keyboard opening requests its first item. @param trigger - Original parent entry. @param depth - Owning parent popup depth. @returns Nothing. */
  function openSubmenu(
    item: Extract<CommandMenuItemPlacement, { kind: "submenu" }>,
    preSelectFirst: boolean,
    trigger: HTMLElement,
    depth: number,
  ): void {
    if (trigger.hasAttribute("disabled") || openSubmenuPath[depth] === item.id) return;
    pendingSubmenuFocus.current =
      item.items.length === 0 ? undefined : { id: item.id, preSelectFirst };
    setOpenSubmenuPath([
      ...openSubmenuPath.slice(0, depth),
      ...(item.items.length === 0 ? [] : [item.id]),
    ]);
    if (item.items.length === 0) trigger.focus();
  }

  /** Closes the current popup and restores its parent focus. @param menu - Current popup. @param selectParent - Keyboard closure retains the parent entry;pointer closure restores the parent window with its existing highlight. @returns Nothing. */
  function closePopup(menu: HTMLElement, selectParent = true): void {
    if (menu.dataset.submenu !== undefined) {
      pendingSubmenuFocus.current = undefined;
      setOpenSubmenuPath(openSubmenuPath.slice(0, Number(menu.dataset.menuDepth) - 1));
      if (selectParent)
        menu.parentElement?.querySelector<HTMLElement>('[aria-haspopup="menu"]')?.focus();
      else ((menu.parentElement as HTMLElement).closest('[role="menu"]') as HTMLElement).focus();
    } else closeMenu(true);
  }

  const beginPress = useMenuDragRelease(rootRef, openMenuIndex !== undefined, closeMenu);

  /** Toggles the pressed root once per activation. @param index - Root entry. @returns Nothing. */
  function toggleMenu(index: number): void {
    if (openMenuIndex === index) closeMenu();
    else openMenu(index);
  }

  /** Opens one popup with origin-specific preselection. @param index - Menu index. @param preSelectFirst - Whether keyboard opening requests its first item. @returns Nothing. */
  function openMenu(index: number, preSelectFirst = false): void {
    if (openMenuIndex === index) return;
    ignoreFirstMove.current = true;
    saveFocus(document.activeElement);
    menuActive.current = true;
    setActiveTriggerIndex(index);
    setHighlightedIndex(index);
    pendingSubmenuFocus.current = undefined;
    setOpenSubmenuPath([]);
    pendingMenuPreselection.current = preSelectFirst;
    setOpenMenuIndex(index);
  }

  useEffect(
    /** Applies the requested initial focus after React mounts a popup. @returns Nothing. */
    function restoreRequestedMenuFocus(): void {
      if (openMenuIndex === undefined || pendingMenuPreselection.current === undefined) return;
      const menu = findOwnedPopup(
        rootRef.current as HTMLElement,
        "id",
        `${idPrefix}-${menus[openMenuIndex]?.id}-menu`,
      );
      if (menu != null) {
        if (pendingMenuPreselection.current) focusMenuItem(menu, "Home");
        else menu.focus();
      }
      pendingMenuPreselection.current = undefined;
    },
    [idPrefix, menus, openMenuIndex],
  );

  useEffect(
    /** Focuses a mounted popup and preselects its first item only for keyboard opening. @returns Nothing. */
    function focusOpenedSubmenu(): void {
      const request = pendingSubmenuFocus.current;
      if (request === undefined) return;
      pendingSubmenuFocus.current = undefined;
      const submenu = findOwnedPopup(rootRef.current as HTMLElement, "data-submenu", request.id);
      if (submenu != null) {
        if (request.preSelectFirst) focusMenuItem(submenu, "Home");
        else submenu.focus();
      }
    },
    [openSubmenuPath],
  );

  /** Opens a mounted menu by its access key, retaining the original focus owner. @param event - Character input. @param current - Existing root highlight. @returns Whether a root accepted the key. */
  function openRootMnemonic(event: KeyboardEvent, current?: HTMLButtonElement): boolean {
    const entries = triggerRefs.current.filter(
      /** Excludes the synthetic overflow button. @param entry - Mounted trigger. @param index - Menu position. @returns Whether this is a native root. */
      (entry, index): entry is HTMLButtonElement =>
        entry !== null && menus[index]?.id !== MENUBAR_OVERFLOW_ID,
    );
    const match = menuMnemonicMatch(entries, event.key, current, event.code);
    if (!match) return false;
    openMenu(triggerRefs.current.indexOf(match.entry as HTMLButtonElement), true);
    return true;
  }

  useEffect(
    /** Routes menu keys only for an eligible frame. @returns Listener cleanup. */
    function installMenuKey(): () => void {
      /** Handles unclaimed Alt mnemonics and F10 activation. @param event - Browser key. @returns Nothing. */
      function handleMenuKey(event: KeyboardEvent): void {
        if (
          !isInputEnabled ||
          event.defaultPrevented ||
          event.ctrlKey ||
          event.metaKey ||
          event.isComposing
        )
          return;
        if (event.altKey) {
          if (!isMnemonicKey(event) || event.getModifierState("AltGraph")) return;
          if (
            event.target instanceof Element &&
            (event.target.closest('dialog,[role="dialog"],[role="alertdialog"]') ||
              (event.target.closest('[role="menu"],[role="listbox"]') &&
                !rootRef.current?.contains(event.target)))
          )
            return;
          const current =
            highlightedIndex === undefined ? undefined : triggerRefs.current[highlightedIndex];
          if (openRootMnemonic(event, current ?? undefined)) event.preventDefault();
          return;
        }
        if (event.key !== "F10" || event.shiftKey) return;
        const first = triggerRefs.current[0];
        if (!first) return;
        event.preventDefault();
        if (menuActive.current) closeMenu(true, openMenuIndex === undefined);
        else {
          saveFocus(document.activeElement);
          menuActive.current = true;
          setActiveTriggerIndex(0);
          setHighlightedIndex(0);
          first.focus();
        }
      }
      window.addEventListener("keydown", handleMenuKey);
      return /** Removes this frame's menu-key route. @returns Nothing. */ () =>
        window.removeEventListener("keydown", handleMenuKey);
    },
  );

  useEffect(
    /** Installs document-level outside-pointer dismissal. @returns Listener cleanup. */ function installOutsideDismissal(): () => void {
      /** Handles an outside pointer action. @param event - Document event. @returns Nothing. */
      function dismiss(event: PointerEvent): void {
        if (rootRef.current?.contains(event.target as Node) !== true)
          closeMenu(rootRef.current?.contains(document.activeElement) === true);
      }
      document.addEventListener("pointerdown", dismiss);
      return /** Removes the outside-pointer listener. @returns Nothing. */ () =>
        document.removeEventListener("pointerdown", dismiss);
    },
  );

  /** Applies menubar keyboard navigation. @param event - Trigger event. @param index - Trigger index. @returns Nothing. */
  function handleTriggerKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ): void {
    if (
      event.key === "ArrowRight" ||
      event.key === "ArrowLeft" ||
      event.key === "Home" ||
      event.key === "End"
    ) {
      event.preventDefault();
      menuActive.current = true;
      const next =
        event.key === "Home"
          ? 0
          : event.key === "End"
            ? menus.length - 1
            : (index + (event.key === "ArrowRight" ? 1 : -1) + menus.length) % menus.length;
      setActiveTriggerIndex(next);
      setHighlightedIndex(next);
      triggerRefs.current[next]?.focus();
      if (openMenuIndex !== undefined) openMenu(next, true);
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      openMenu(index, true);
    } else if (event.key === " ") {
      event.preventDefault();
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (openMenuIndex === index) closeMenu(true);
      else openMenu(index, true);
    } else if (event.key === "Escape" || (event.key === "F6" && event.ctrlKey)) {
      event.preventDefault();
      closeMenu(true, openMenuIndex === undefined);
      if (event.key === "F6") focusDocument?.();
    } else if (isMnemonicKey(event.nativeEvent)) {
      if (openRootMnemonic(event.nativeEvent, event.currentTarget)) event.preventDefault();
    }
  }

  /** Applies popup keyboard navigation over its original resources. @param event - Menu event. @param menuIndex - Owning menu index. @param items - Current direct native placements. @returns Nothing. */
  function handleMenuKeyDown(
    event: React.KeyboardEvent<HTMLElement>,
    menuIndex: number,
    items: readonly CommandMenuItemPlacement[],
  ): void {
    const eventTarget = event.target as HTMLElement;
    const menu = eventTarget.closest<HTMLElement>('[role="menu"]');
    /* istanbul ignore next -- This handler is installed only on elements inside a rendered menu. */
    if (menu === null) return;
    if (menu !== event.currentTarget) return;
    const target = popupKeyTarget(menu, eventTarget, selectedMenuItem(menu)) ?? menu;
    const child = items.find(
      /** Resolves only this popup's original child resource. @param item - Actual placement. @returns Whether it is the selected native child. */
      (item): item is Extract<CommandMenuItemPlacement, { kind: "submenu" }> =>
        item.kind === "submenu" && item.id === target.dataset.submenuTrigger,
    );
    if (event.key === " ") {
      event.preventDefault();
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (target === menu || target.hasAttribute("disabled")) {
        closePopup(menu);
      } else if (target.getAttribute("aria-haspopup") === "menu") {
        if (child !== undefined) openSubmenu(child, true, target, Number(menu.dataset.menuDepth));
      } else target.click();
    } else if (
      event.key === "ArrowDown" ||
      event.key === "ArrowUp" ||
      event.key === "Home" ||
      event.key === "End"
    ) {
      event.preventDefault();
      focusMenuItem(menu, event.key, target);
    } else if (event.key === "Escape" || (event.key === "F6" && event.ctrlKey)) {
      event.preventDefault();
      closePopup(menu);
      if (event.key === "F6" && menu.dataset.submenu === undefined) focusDocument?.();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      if (target.getAttribute("aria-haspopup") === "menu") {
        if (child !== undefined) openSubmenu(child, true, target, Number(menu.dataset.menuDepth));
      } else openMenu((menuIndex + 1) % menus.length, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      if (menu.dataset.submenu !== undefined) closePopup(menu);
      else openMenu((menuIndex - 1 + menus.length) % menus.length, true);
    } else if (isMnemonicKey(event.nativeEvent)) {
      const match = menuMnemonicMatch(popupEntries(menu), event.key, target, event.code);
      if (!match) return;
      event.preventDefault();
      const entry = match.entry;
      if (match.unique && !entry.dataset.submenuTrigger) {
        entry.click();
        return;
      }
      markMenuItem(menu, entry);
      focusPopupEntry(menu, entry);
      const submenu = items.find(
        /** Resolves the matching submenu at this depth only. @param item - Resource. @returns Match. */
        (item) => item.kind === "submenu" && item.id === entry.dataset.submenuTrigger,
      );
      if (submenu?.kind === "submenu")
        openSubmenu(submenu, true, entry, Number(menu.dataset.menuDepth));
    }
  }

  /** Executes HighlightChanged over the same actual resource and popup depth used by keyboard admission. @param entry - Highlighted original entry. @param items - Original direct popup placements. @param depth - Popup depth. @returns Nothing. */
  function commitPointerHighlight(
    entry: HTMLElement,
    items: readonly CommandMenuItemPlacement[],
    depth: number,
  ): void {
    const child = items.find(
      /** Resolves the original child submenu without synthesizing a command. @param item - Actual placement. @returns Whether it owns the entry. */
      (item): item is Extract<CommandMenuItemPlacement, { kind: "submenu" }> =>
        item.kind === "submenu" && item.id === entry.dataset.submenuTrigger,
    );
    if (child !== undefined) openSubmenu(child, false, entry, depth);
    else {
      const popup = entry.closest<HTMLElement>('[role="menu"]') as HTMLElement;
      pendingSubmenuFocus.current = undefined;
      setOpenSubmenuPath(openSubmenuPath.slice(0, depth));
      if (popup.contains(document.activeElement)) popup.focus();
    }
  }

  /** Renders resource items recursively in their original owning popup. @param items - Resource items. @param menuIndex - Owning menu index. @param depth - Current parent popup depth. @returns Rendered items. */
  function renderItems(
    items: readonly CommandMenuItemPlacement[],
    menuIndex: number,
    depth = 0,
  ): React.ReactNode {
    return items.map(
      /** Renders one recursive menu resource item. @param item - Resource item. @param index - Stable resource index. @returns Menu element or null. */ (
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
        if (item.kind === "submenu") {
          const isOpen = openSubmenuPath[depth] === item.id;
          const label = getMenuLabel(item.id, item.label);
          const trigger = (
            <button
              aria-expanded={isOpen}
              aria-haspopup="menu"
              className="flex w-full items-center rounded-md px-2 py-2 text-left text-sm text-slate-700 data-[popup-highlighted]:bg-slate-100 disabled:opacity-45"
              data-submenu-trigger={item.id}
              data-menu-label={label}
              data-mnemonic={item.mnemonic}
              onMouseDown={
                /** Opens the submenu on press, before a drag into its children. @param event - Trigger press. @returns Nothing. */
                (event) => {
                  event.preventDefault();
                  markMenuItem(
                    event.currentTarget.closest('[role="menu"]') as HTMLElement,
                    event.currentTarget,
                  );
                  openSubmenu(item, true, event.currentTarget, depth);
                }
              }
              onClick={
                /** Opens the current original child on native browser activation. @param event - Original button activation. @returns Nothing. */ (
                  event,
                ) => openSubmenu(item, false, event.currentTarget, depth)
              }
              role="menuitem"
              tabIndex={-1}
              type="button"
            >
              <span aria-hidden="true" className="w-3 shrink-0" />
              <span>{label}</span>
              <span aria-hidden="true" className="ml-auto">
                ›
              </span>
            </button>
          );
          return (
            <div className="relative" key={item.id}>
              {item.commandId === undefined ? (
                trigger
              ) : (
                <BoundMenuSubmenu commandId={item.commandId} source={commandSource}>
                  {trigger}
                </BoundMenuSubmenu>
              )}
              {isOpen ? (
                <CommandMenuPopup
                  aria-label={`${label} menu`}
                  data-submenu={item.id}
                  data-menu-depth={depth + 1}
                  pointerOwner={{
                    commit:
                      /** Admits the original highlighted resource after native hover delay. @param entry - Actual child popup entry. @returns Nothing. */
                      (entry) => commitPointerHighlight(entry, item.items, depth + 1),
                    close:
                      /** Removes only this active child after native parent-leave delay. @param popup - Mounted child popup. @returns Nothing. */
                      (popup) => closePopup(popup, false),
                  }}
                  id={`${idPrefix}-${item.id}-menu`}
                  onKeyDown={
                    /** Routes submenu keyboard input. @param event - Menu keyboard event. @returns Nothing. */ (
                      event,
                    ) => handleMenuKeyDown(event, menuIndex, item.items)
                  }
                  role="menu"
                  submenu
                >
                  {renderItems(item.items, menuIndex, depth + 1)}
                </CommandMenuPopup>
              ) : null}
            </div>
          );
        }
        return (
          <BindingsMenuCommand
            closeMenu={closeMenu}
            commandSource={commandSource}
            getCommandResource={getCommandResource}
            item={item}
            key={item.commandId}
            resolveArguments={resolveArguments}
          />
        );
      },
    );
  }

  return (
    <div
      aria-label={ariaLabel}
      className="flex items-center gap-1 [&_[data-popup-highlighted]]:bg-slate-100"
      onMouseDownCapture={beginPress}
      onAuxClick={
        /** Reuses original button activation for native nonprimary mouse completion. @param event - Browser auxiliary click. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          const button = (event.target as HTMLElement).closest("button");
          // Physical triggers already toggle on press. Standalone activation has no click count.
          if (event.detail === 0 || !button?.hasAttribute("aria-haspopup")) button?.click();
        }
      }
      onContextMenu={
        /** Keeps native menu ownership instead of opening the browser context surface. @param event - Browser context request. @returns Nothing. */ (
          event,
        ) => event.preventDefault()
      }
      onBlurCapture={
        /** Cancels a cycle after focus transfers outside without restoring it. @param event - Focus transfer. @returns Nothing. */ (
          event,
        ) => {
          if (!event.currentTarget.contains(event.relatedTarget)) closeMenu(false);
        }
      }
      onFocusCapture={
        /** Saves the external owner before trigger focus activates the menubar. @param event - Focus entry. @returns Nothing. */ (
          event,
        ) => {
          saveFocus(event.relatedTarget);
          const target = event.target,
            menu = target.closest<HTMLElement>('[role="menu"]');
          if (menu !== null && target.matches('[role^="menuitem"]')) markMenuItem(menu, target);
          if (!event.currentTarget.contains(event.relatedTarget)) menuActive.current = true;
        }
      }
      onMouseMove={
        /** Applies MenuBarWindow motion admission independently of its floating popup windows. @param event - Actual menubar motion. @returns Nothing. */ (
          event,
        ) => {
          const target = event.target as HTMLElement;
          if (target.closest('[role="menu"]') !== null) return;
          const index = triggerRefs.current.indexOf(target.closest('[role="menuitem"]'));
          setRolloverIndex(index < 0 ? undefined : index);
          if (highlightedIndex === undefined) return;
          if (ignoreFirstMove.current) {
            ignoreFirstMove.current = false;
            return;
          }
          if (index >= 0 && index !== highlightedIndex) {
            if (openMenuIndex === undefined) {
              setHighlightedIndex(index);
              setActiveTriggerIndex(index);
              (triggerRefs.current[index] as HTMLButtonElement).focus();
            } else openMenu(index);
          }
        }
      }
      onMouseOut={
        /** Clears rollover only when leaving the native menubar window,including entry into a floating popup. @param event - Pointer window transition. @returns Nothing. */ (
          event,
        ) => {
          if ((event.target as HTMLElement).closest('[role="menu"]') !== null) return;
          const next = event.relatedTarget;
          if (
            next instanceof Element &&
            event.currentTarget.contains(next) &&
            next.closest('[role="menu"]') === null
          )
            return;
          setRolloverIndex(undefined);
        }
      }
      ref={rootRef}
      role="menubar"
    >
      {menus.map(
        /** Renders one top-level menu resource. @param menu - Menu placement. @param index - Menu index. @returns Menubar entry. */ (
          menu,
          index,
        ) => {
          const label = getMenuLabel(menu.id, menu.label);
          return (
            <div className="relative" key={menu.id}>
              <button
                role="menuitem"
                aria-controls={`${idPrefix}-${menu.id}-menu`}
                aria-expanded={openMenuIndex === index}
                aria-haspopup="menu"
                className={menuBarTriggerClassName}
                data-menubar-rollover={rolloverIndex === index ? "true" : undefined}
                data-menubar-highlighted={
                  (
                    highlightedIndex === undefined
                      ? rolloverIndex === index
                      : highlightedIndex === index
                  )
                    ? "true"
                    : undefined
                }
                aria-label={label}
                data-menu-label={label}
                data-mnemonic={menu.mnemonic}
                onMouseDown={
                  /** MenuBarWindow toggles the popup before mouse release. @param event - Root press. @returns Nothing. */
                  (event) => {
                    event.preventDefault();
                    toggleMenu(index);
                  }
                }
                onClick={
                  /** Retains non-pointer activation without toggling again on release. @param event - Browser activation. @returns Nothing. */
                  (event) => {
                    if (event.detail !== 0) return;
                    toggleMenu(index);
                  }
                }
                onFocus={
                  /** Activates this trigger for roving tabindex and native focus highlight. @returns Nothing. */ () => {
                    setActiveTriggerIndex(index);
                    setHighlightedIndex(index);
                  }
                }
                onKeyDown={
                  /** Routes top-level keyboard input. @param event - Trigger keyboard event. @returns Nothing. */ (
                    event,
                  ) => handleTriggerKeyDown(event, index)
                }
                ref={
                  /** Retains a trigger for focus movement. @param element - Mounted trigger or null. @returns Nothing. */ (
                    element,
                  ) => {
                    triggerRefs.current[index] = element;
                  }
                }
                tabIndex={index === activeTriggerIndex ? 0 : -1}
                type="button"
              >
                {menu.id === MENUBAR_OVERFLOW_ID ? <span aria-hidden="true">»</span> : label}
              </button>
              {openMenuIndex === index ? (
                <CommandMenuPopup
                  aria-label={`${label} menu`}
                  data-menu-depth={0}
                  pointerOwner={{
                    commit:
                      /** Admits the original root-popup resource after native hover delay. @param entry - Actual entry. @returns Nothing. */
                      (entry) => commitPointerHighlight(entry, menu.items, 0),
                    close:
                      /** Restores the original popup owner when closed. @param popup - Mounted popup. @returns Nothing. */
                      (popup) => closePopup(popup, false),
                  }}
                  id={`${idPrefix}-${menu.id}-menu`}
                  onKeyDown={
                    /** Routes popup keyboard input. @param event - Menu keyboard event. @returns Nothing. */ (
                      event,
                    ) => handleMenuKeyDown(event, index, menu.items)
                  }
                  role="menu"
                >
                  {renderItems(menu.items, index)}
                </CommandMenuPopup>
              ) : null}
            </div>
          );
        },
      )}
    </div>
  );
}

/** Keeps an owned popup anchored and scrollable within the available viewport. @param props - Menu attributes and placement direction. @returns Floating menu. */
export function CommandMenuPopup({
  submenu = false,
  anchorPoint,
  pointerOwner,
  ...props
}: Readonly<
  React.HTMLAttributes<HTMLDivElement> & {
    submenu?: boolean;
    anchorPoint?: Readonly<{ x: number; y: number }>;
    pointerOwner?: MenuPopupPointerOwner;
  }
>): React.JSX.Element {
  const popupRef = useRef<HTMLDivElement>(null);
  const pointerNavigation = pointerOwner !== undefined;
  const commitPointer = useEffectEvent(
    /** Uses the current resource/focus closures when the original timer expires. @param entry - Actual highlighted entry. @returns Nothing. */
    (entry: HTMLElement) => (pointerOwner as MenuPopupPointerOwner).commit(entry),
  );
  const closePointer = useEffectEvent(
    /** Uses the current popup close owner. @param popup - Active original popup. @returns Nothing. */
    (popup: HTMLElement) => (pointerOwner as MenuPopupPointerOwner).close(popup),
  );
  useLayoutEffect(
    /** Owns pointer timers exactly for this mounted popup lifetime. @returns Timer/listener cleanup when pointer navigation is enabled. */
    () => {
      if (!pointerNavigation) return;
      const pointer = new MenuPopupPointer(
        popupRef.current as HTMLDivElement,
        commitPointer,
        closePointer,
      );
      return /** Stops pending original popup work before its DOM is removed. @returns Nothing. */ () =>
        pointer.dispose();
    },
    [pointerNavigation],
  );
  useLayoutEffect(
    /** Tracks viewport and ancestor scrolling while the popup is mounted. @returns Listener cleanup. */ () => {
      const popup = popupRef.current as HTMLDivElement;
      /** Places the popup without scrolling or resizing the document. @returns Nothing. */
      function updatePosition(): void {
        const rect =
          anchorPoint === undefined
            ? (popup.previousElementSibling as HTMLElement).getBoundingClientRect()
            : {
                top: anchorPoint.y,
                bottom: anchorPoint.y,
                left: anchorPoint.x,
                right: anchorPoint.x,
              };
        const margin = 8;
        const gap = anchorPoint === undefined ? 4 : 0;
        popup.style.maxWidth = `${Math.max(0, window.innerWidth - 2 * margin)}px`;
        const below = window.innerHeight - rect.bottom - gap - margin;
        const above = rect.top - gap - margin;
        const placeAbove = !submenu && popup.scrollHeight > below && above > below;
        const maxHeight = Math.max(
          0,
          submenu ? window.innerHeight - 2 * margin : placeAbove ? above : below,
        );
        const height = Math.min(popup.scrollHeight + 2, maxHeight);
        const top = submenu
          ? Math.max(margin, Math.min(rect.top, window.innerHeight - margin - height))
          : placeAbove
            ? rect.top - gap - height
            : rect.bottom + gap;
        let left = submenu ? rect.right + gap : rect.left;
        if (submenu && left + popup.offsetWidth > window.innerWidth - margin)
          left = rect.left - gap - popup.offsetWidth;
        popup.style.left = `${Math.max(margin, Math.min(left, window.innerWidth - margin - popup.offsetWidth))}px`;
        popup.style.top = `${top}px`;
        popup.style.maxHeight = `${maxHeight}px`;
      }
      updatePosition();
      window.addEventListener("resize", updatePosition);
      document.addEventListener("scroll", updatePosition, true);
      return /** Releases geometry listeners after dismissal. @returns Nothing. */ () => {
        window.removeEventListener("resize", updatePosition);
        document.removeEventListener("scroll", updatePosition, true);
      };
    },
    [submenu, anchorPoint],
  );
  return (
    <div
      {...props}
      className={`fixed ${submenu ? "z-30" : "z-20"} w-56 overscroll-contain overflow-auto rounded-lg border border-slate-200 bg-white p-1 shadow-lg`}
      ref={popupRef}
      tabIndex={-1}
    />
  );
}

/** Binds the native admission of a menubar popup controller. @param props - Native menu button and dispatcher source. @returns Bound submenu trigger. */
function BoundMenuSubmenu({
  children,
  commandId,
  source,
}: Readonly<{
  children: ReactElement<ButtonHTMLAttributes<HTMLButtonElement>>;
  commandId: string;
  source: BrowserCommandSurfaceProps["commandSource"];
}>): React.JSX.Element {
  const state = useBrowserCommandState(source, commandId);
  return cloneElement(children, { disabled: !state.enabled || state.pending === true });
}

/** Renders one menu command through a persistent slot controller item. @param props - Command/menu inputs. @returns Bindings-backed menu item. */
export function BindingsMenuCommand({
  closeMenu,
  commandSource,
  getCommandResource,
  item,
  resolveArguments,
}: Readonly<{
  closeMenu: () => void;
  commandSource: BrowserCommandSurfaceProps["commandSource"];
  getCommandResource: CommandMenuBarProps["getCommandResource"];
  item: Extract<CommandMenuItemPlacement, { kind: "command" }>;
  resolveArguments: BrowserCommandSurfaceProps["resolveArguments"];
}>): React.JSX.Element {
  const presentation = useBrowserCommandPresentation(
    commandSource,
    item.commandId,
    getCommandResource,
  );
  const resource = presentation.resource;
  const role =
    resource.semantics === "radio"
      ? "menuitemradio"
      : presentation.checkable
        ? "menuitemcheckbox"
        : "menuitem";
  const isCheckable = role !== "menuitem";
  const isChecked = presentation.checked;
  const label = `${presentation.label ?? item.label ?? resource.label}${item.showsDialog === true ? "…" : ""}`;
  return (
    <button
      aria-checked={isCheckable ? isChecked : undefined}
      data-menu-label={label}
      data-mnemonic={item.mnemonic}
      aria-description={presentation.historyComment}
      aria-label={presentation.historyComment ? resource.label : undefined}
      aria-keyshortcuts={resource.shortcuts[0]}
      className="flex w-full items-center rounded-md py-2 pr-2 pl-1 text-left text-sm text-slate-700 data-[popup-highlighted]:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45"
      disabled={!presentation.enabled}
      onClick={
        /** Forwards activation modifiers, then restores document focus before dispatch. @param event - Menu activation. @returns Nothing. */ (
          event,
        ) => {
          const arguments_ = resolveArguments(item.commandId, event);
          flushSync(closeMenu);
          commandSource.Execute(item.commandId, arguments_);
        }
      }
      role={role}
      tabIndex={-1}
      title={presentation.error}
      type="button"
    >
      <span
        aria-hidden="true"
        className="w-4 shrink-0 text-xs font-semibold"
        data-menu-checkmark="true"
      >
        {isCheckable && isChecked ? "✓" : null}
      </span>
      <span>{label}</span>
      {resource.shortcuts[0] === undefined ? null : (
        <span aria-hidden="true" className="ml-auto pl-4 text-xs text-slate-500">
          {shortcutLabel(resource.shortcuts[0])}
        </span>
      )}
    </button>
  );
}

/** Selects direct children with native SkipDisabledInMenus=false. @param container - Active menu. @param direction - Requested move. @param current - Current item. @returns Nothing. */
function focusMenuItem(container: HTMLElement, direction: string, current?: HTMLElement): void {
  const item = popupDestination(container, direction, current);
  if (!item) return;
  markMenuItem(container, item);
  focusPopupEntry(container, item);
}

/** Excludes shortcuts and composition from character selection. @param event - Menu input. @returns Whether a letter can select an entry. */
function isMnemonicKey(event: KeyboardEvent): boolean {
  return (
    event.key.length === 1 &&
    /\S/.test(event.key) &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.isComposing
  );
}
