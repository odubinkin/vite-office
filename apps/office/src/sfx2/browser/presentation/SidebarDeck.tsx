/** @fileoverview Projects the existing sidebar deck's native close and activation lifecycle. */
import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type KeyboardEvent,
} from "react";
import { flushSync } from "react-dom";
import closeImage from "../../../icon-themes/colibre_svg/vcl/res/closedoc.svg";
import propertiesImage from "../../../icon-themes/colibre_svg/cmd/lc_configuredialog.svg";
import stylesImage from "../../../icon-themes/colibre_svg/cmd/lc_designerdialog.svg";
import { SidebarFocusContext, SidebarFocusManager } from "./SidebarFocusManager";
import { SidebarDockingWindow } from "./SidebarDockingWindow";

/** View-owned activation state shared by the deck rail and original menu commands. */
export interface SidebarDeckState {
  readonly styles: boolean;
  readonly open: boolean;
}

/** Additional deck mounted in the shared activation rail. */
interface SidebarAlternateDeck {
  readonly title: string;
  readonly ariaLabel: string;
  readonly children: ReactNode;
  readonly icon?: string;
  readonly retain?: boolean;
}

/** Supplies one implemented sidebar deck and its owning document client. */
export interface SidebarDeckProps {
  readonly ariaLabel: string;
  readonly children: ReactNode;
  readonly title: string;
  readonly focusDocument?: () => void;
  readonly closeLabel?: string;
  readonly selectionLabel?: string;
  readonly initiallyOpen?: boolean;
  readonly activation?: {
    readonly state: SidebarDeckState;
    readonly change: (state: SidebarDeckState) => void;
  };
  readonly stylesDeck?: SidebarAlternateDeck;
  readonly alternateDeck?: SidebarAlternateDeck;
}

/** Renders a deck title and activation rail independently of whole-sidebar visibility.
 * @param props - Existing deck content and document ownership.
 * @param props.ariaLabel - Sidebar accessible name.
 * @param props.children - Mounted deck content retained across collapse.
 * @param props.title - Localized deck title and activation label.
 * @param props.focusDocument - Returns focus to the owning client without dispatch.
 * @param props.closeLabel - Localized deck close label.
 * @param props.selectionLabel - Localized activation rail label.
 * @param props.initiallyOpen - Native module startup deck state.
 * @param props.activation - Optional state controlled by the view and its bindings.
 * @param props.stylesDeck - Optional original Styles deck on the same tab bar.
 * @param props.alternateDeck - Optional module-specific second deck.
 * @returns Sidebar deck chrome and its activation rail.
 */
export function SidebarDeck({
  ariaLabel,
  children,
  title,
  focusDocument,
  closeLabel = "Close Sidebar Deck",
  selectionLabel = "Sidebar deck selection",
  initiallyOpen = true,
  stylesDeck,
  alternateDeck,
  activation,
}: SidebarDeckProps): React.JSX.Element {
  const [localState, setLocalState] = useState({ styles: false, open: initiallyOpen });
  const { styles: showStyles, open: isOpen } = activation?.state ?? localState;
  const setDeck = activation?.change ?? setLocalState;
  const secondaryDeck = alternateDeck ?? stylesDeck;
  const activeStyles = showStyles ? secondaryDeck : undefined;
  const contentId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const activationRef = useRef<HTMLButtonElement>(null);
  const propertiesRef = useRef<HTMLButtonElement>(null);
  const stylesRef = useRef<HTMLButtonElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [focusManager] = useState(
    /** Creates focus ownership for this deck's mounted lifetime. @returns Owned manager. */ () =>
      new SidebarFocusManager(),
  );
  /** Projects Deck ShowPanel adjustment for the existing browser scrollport.
   * @param panel - Expanded panel whose title has received focus.
   * @returns Nothing.
   */
  function showPanel(panel: HTMLElement): void {
    const viewport = viewportRef.current as HTMLDivElement;
    if (viewport.scrollHeight <= viewport.clientHeight) return;
    const extent = panel.getBoundingClientRect();
    const panelTop =
      extent.top - viewport.getBoundingClientRect().top - viewport.clientTop + viewport.scrollTop;
    // Native Rectangle Bottom is closed; ShowPanel subtracts one further pixel.
    const panelBottom = panelTop + Math.max(0, extent.height - 1) - 1;
    let position = viewport.scrollTop;
    if (panelBottom >= position + viewport.clientHeight)
      position = panelBottom - viewport.clientHeight;
    if (panelTop < position) position = panelTop;
    viewport.scrollTop = position;
  }

  useLayoutEffect(
    /** Binds mounted controls after commit rather than reading refs during render. @returns Nothing. */ () => {
      focusManager.SetDeck(
        /** Focuses the deck toolbox without opening or activating it. @returns Nothing. */ () =>
          (closeRef.current as HTMLButtonElement).focus(),
        /** Focuses the existing activation button without toggling. @returns Nothing. */ () =>
          (activationRef.current as HTMLButtonElement).focus(),
        /** Projects SidebarController ShowPanel before browser focus. @returns Nothing. */ () => {
          flushSync(
            /** Opens the retained deck for panel entry. @returns Nothing. */ () =>
              setDeck({ styles: showStyles, open: true }),
          );
        },
        showPanel,
      );
    },
    [focusManager, setDeck, showStyles],
  );

  /** Handles native deck-toolbox and tab-bar cancellation without closing the deck.
   * @param event - Control key event.
   * @returns Nothing.
   */
  function returnToDocument(event: KeyboardEvent<HTMLButtonElement>): void {
    if (event.key !== "Escape") return;
    event.preventDefault();
    focusDocument?.();
  }

  /** Handles native deck toolbox Tab and cancellation.
   * @param event - Toolbox key input.
   * @returns Nothing.
   */
  function handleDeckKey(event: KeyboardEvent<HTMLButtonElement>): void {
    if (event.defaultPrevented) return;
    if (event.key === "Tab") {
      event.preventDefault();
      focusManager.FocusButton();
    } else returnToDocument(event);
  }

  /** Handles activation-rail traversal without activating the deck.
   * @param event - Activation key input.
   * @returns Nothing.
   */
  function handleActivationKey(event: KeyboardEvent<HTMLButtonElement>): void {
    if (event.defaultPrevented) return;
    if (event.key === "Tab") {
      event.preventDefault();
      if (event.shiftKey) focusManager.FocusDeckTitle();
      else focusManager.FocusPanel(0, true);
    } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      const next = event.currentTarget === propertiesRef.current ? stylesRef : propertiesRef;
      (secondaryDeck ? next.current : activationRef.current)?.focus();
    } else returnToDocument(event);
  }

  /** Activates the requested deck and matches the native toggle for the already selected deck. @param styles - Whether the Styles deck was requested. @returns Nothing. */
  function activate(styles: boolean): void {
    focusDocument?.();
    setDeck({ styles, open: styles === showStyles ? !isOpen : true });
  }

  return (
    <SidebarDockingWindow
      ariaLabel={activeStyles?.ariaLabel ?? ariaLabel}
      className={`flex min-h-0 max-h-[40vh] min-w-0 border-t border-slate-200 bg-white lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-h-none lg:border-l lg:border-t-0 ${isOpen ? "lg:w-60" : "lg:w-9"}`}
    >
      <div className="min-w-0 flex-1" hidden={!isOpen} id={contentId}>
        <header className="flex items-center justify-between gap-2 border-b border-slate-200 px-3 py-1">
          <h2 className="truncate text-sm font-bold text-slate-950">
            {activeStyles?.title ?? title}
          </h2>
          <button
            aria-label={closeLabel}
            title={closeLabel}
            className="grid size-7 shrink-0 place-items-center rounded hover:bg-slate-100"
            onClick={
              /** Requests a closed deck while retaining the tab bar and children. @returns Nothing. */ () =>
                setDeck({ styles: showStyles, open: false })
            }
            onKeyDown={handleDeckKey}
            ref={closeRef}
            type="button"
          >
            <img alt="" src={closeImage} width={8} height={8} draggable={false} />
          </button>
        </header>
        <div
          className="max-h-[32vh] overflow-auto px-2 lg:h-[calc(100%_-_2.5rem)] lg:max-h-none"
          ref={viewportRef}
        >
          {secondaryDeck?.retain ? (
            <>
              <div hidden={!!activeStyles}>
                <SidebarFocusContext.Provider value={activeStyles ? undefined : focusManager}>
                  {children}
                </SidebarFocusContext.Provider>
              </div>
              <div hidden={!activeStyles}>
                <SidebarFocusContext.Provider value={activeStyles ? focusManager : undefined}>
                  {secondaryDeck.children}
                </SidebarFocusContext.Provider>
              </div>
            </>
          ) : (
            <SidebarFocusContext.Provider value={focusManager}>
              {activeStyles ? activeStyles.children : children}
            </SidebarFocusContext.Provider>
          )}
        </div>
      </div>
      <div
        aria-label={selectionLabel}
        className="flex w-9 shrink-0 flex-col items-center border-l border-slate-200 bg-slate-50 py-1"
        role="toolbar"
      >
        {([false, ...(secondaryDeck ? [true] : [])] as const).map(
          /** Renders each original deck tab in rail order. @param styles - Whether this is the Styles tab. @returns Native deck button. */
          (styles) => {
            const active = styles === Boolean(activeStyles);
            const image = styles ? (secondaryDeck?.icon ?? stylesImage) : propertiesImage;
            const ref = styles ? stylesRef : propertiesRef;
            return (
              <button
                key={String(styles)}
                aria-controls={contentId}
                aria-label={styles ? secondaryDeck?.title : title}
                title={styles ? secondaryDeck?.title : title}
                aria-pressed={active && isOpen}
                className={`grid size-7 place-items-center rounded ${active && isOpen ? "bg-indigo-100 text-indigo-800" : "hover:bg-slate-100"}`}
                onClick={
                  /** Activates the requested native deck. @returns Nothing. */ () =>
                    activate(styles)
                }
                onKeyDown={handleActivationKey}
                ref={
                  /** Keeps the deck toolbox linked to the currently selected tab. @param button - Mounted button. @returns Nothing. */
                  (button) => {
                    ref.current = button;
                    if (active) activationRef.current = button;
                  }
                }
                type="button"
              >
                <img alt="" src={image} width={24} height={24} draggable={false} />
              </button>
            );
          },
        )}
      </div>
    </SidebarDockingWindow>
  );
}
