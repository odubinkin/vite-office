/** @fileoverview VCL accelerator cues for explicitly assigned dialog mnemonics. */
import { useEffect, useState, type KeyboardEvent } from "react";

/** Shows resource mnemonics for the duration of a Mod2 press. @returns Caption renderer and modifier handlers. */
export function useDialogMnemonics() {
  const [showKeys, setShowKeys] = useState(false);
  useEffect(
    /** Clear accelerator cues if the window loses the modifier release. @returns Listener cleanup. */ () => {
      if (!showKeys) return;
      /** Hides the mnemonic letters. @returns Nothing. */
      function hide(): void {
        setShowKeys(false);
      }
      window.addEventListener("blur", hide);
      return /** Detaches the listener. @returns Nothing. */ () =>
        window.removeEventListener("blur", hide);
    },
    [showKeys],
  );

  /** Underlines the resource mnemonic without splitting the label into flex items. @param text - Visible caption. @param key - Shortcut letter. @returns Caption. */
  function caption(text: string, key: string): React.JSX.Element {
    const index = text.toUpperCase().indexOf(key);
    return (
      <span>
        {showKeys && index >= 0 ? (
          <>
            {text.slice(0, index)}
            <u>{text[index]}</u>
            {text.slice(index + 1)}
          </>
        ) : (
          text
        )}
      </span>
    );
  }

  return {
    caption,
    /** Displays accelerators while Alt is down. @param event - Modifier press. @returns Nothing. */
    onKeyDown(event: KeyboardEvent<HTMLFormElement>) {
      if (event.key === "Alt" && !event.getModifierState("AltGraph")) setShowKeys(true);
    },
    /** Restores plain labels after releasing Alt. @param event - Modifier release. @returns Nothing. */
    onKeyUp(event: KeyboardEvent<HTMLFormElement>) {
      if (event.key === "Alt") setShowKeys(false);
    },
  };
}
