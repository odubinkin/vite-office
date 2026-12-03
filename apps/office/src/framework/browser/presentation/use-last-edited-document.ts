/** @fileoverview Restores editor startup from the last edited primary browser document. */
import { useEffect, useState } from "react";

import type { SfxObjectShell } from "../../../sfx2/source/doc/objsh";
import type { BrowserDocumentStore } from "../storage/document-store";

/** Document state and notifications shared by the Writer and Calc shells. */
type RestorableShell = Pick<
  SfxObjectShell,
  "GetContentGeneration" | "GetDocumentState" | "GetMedium"
> & {
  Subscribe(listener: () => void): () => void;
};

/** Reads an optional preference even when browser storage is blocked. @param key - Suite-specific preference. @returns Saved document identity. */
function readLastEditedDocument(key: string): string | null {
  try {
    return globalThis.localStorage?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

/**
 * Tracks substantive edits to an existing browser document and confirmed writes that adopt a new
 * browser identity, then restores through the normal open workflow on the next mount.
 * @param shell - Editor document shell.
 * @param store - The suite's primary document store.
 * @param open - The suite's existing browser-document open workflow.
 * @returns Whether the workspace should wait for startup restoration.
 */
export function useLastEditedDocument<Shell extends RestorableShell>(
  shell: Shell,
  store: BrowserDocumentStore | undefined,
  open: (shell: Shell, store: BrowserDocumentStore, id: string) => Promise<boolean>,
): boolean {
  const key = `vite-office:${shell.GetDocumentState().suiteId}:last-edited-document`;
  const [initialId] = useState(
    /** Reads the startup preference once per workspace. @returns Document to restore, if any. */ () =>
      store === undefined ? null : readLastEditedDocument(key),
  );
  const [restoring, setRestoring] = useState(initialId !== null);
  useEffect(
    /** Tracks the mounted shell and finishes startup before enabling editing. @returns Subscription cleanup. */ () => {
      if (store === undefined) return;
      let previousMedium = shell.GetMedium();
      let previousOperation = previousMedium.lastOperation;
      let previousGeneration = shell.GetContentGeneration();
      const unsubscribe = shell.Subscribe(
        /** Remembers edits without letting a later autosave or a read-only open change recency. @returns Nothing. */ () => {
          const medium = shell.GetMedium();
          const operation = medium.lastOperation;
          const generation = shell.GetContentGeneration();
          const edited = medium === previousMedium && generation !== previousGeneration;
          const savedAs =
            operation !== previousOperation &&
            operation.operation === "save-as" &&
            operation.state === "succeeded";
          previousMedium = medium;
          previousOperation = operation;
          previousGeneration = generation;
          if (medium.destination.kind !== "storage" || (!edited && !savedAs)) return;
          try {
            globalThis.localStorage?.setItem(key, medium.destination.key);
          } catch {
            // The editor still works when the browser blocks this preference.
          }
        },
      );
      if (initialId === null) return unsubscribe;

      let active = true;
      const ready =
        /** Releases the workspace once startup restoration settles. @returns Nothing. */ () => {
          if (active) setRestoring(false);
        };
      void open(shell, store, initialId).then(ready, ready);
      return /** Stops tracking and ignores completion after unmount. @returns Nothing. */ () => {
        active = false;
        unsubscribe();
      };
    },
    [initialId, key, open, shell, store],
  );
  return restoring;
}
