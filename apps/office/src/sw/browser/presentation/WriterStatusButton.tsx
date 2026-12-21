/** @fileoverview Common input handling for the connected Writer status fields. */
import type { ReactNode } from "react";

/** Dispatches status commands on press as in StatusBar::MouseButtonDown. @param props - Field state and command handlers. @returns Status field. */
export function WriterStatusButton({
  disabled,
  title,
  children,
  activate,
  showMenu,
  menuOpen,
}: Readonly<{
  disabled: boolean;
  title: string | undefined;
  children: ReactNode;
  activate: () => void;
  showMenu?: (x: number, y: number) => void;
  menuOpen?: boolean;
}>): React.JSX.Element {
  return (
    <button
      aria-haspopup={menuOpen ? "menu" : "dialog"}
      className="rounded px-1 text-left hover:bg-white/10 focus-visible:outline"
      disabled={disabled}
      title={title}
      type="button"
      onMouseDown={
        /** Keeps document focus until a command takes it. @param event - Mouse press. @returns Nothing. */
        (event) => {
          event.preventDefault();
          if (event.button === 0 && event.detail !== 2) activate();
        }
      }
      onClick={
        /** Accepts keyboard and assistive activation exactly once. @param event - Click. @returns Nothing. */
        (event) => {
          if (event.detail === 0) activate();
        }
      }
      onContextMenu={
        /** Suppresses the browser menu even without bookmarks. @param event - Context request. @returns Nothing. */
        (event) => {
          event.preventDefault();
          showMenu?.(event.clientX, event.clientY);
        }
      }
      onKeyDown={
        /** Anchors a keyboard popup to its field. @param event - Keyboard input. @returns Nothing. */
        (event) => {
          if (
            !showMenu ||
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
            showMenu(rect.left, rect.top);
          }
        }
      }
    >
      {children}
    </button>
  );
}
