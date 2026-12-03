/** @fileoverview Calc portable Browser Clipboard and session transfer identity. */
import { copyPlainText } from "../../../vcl/browser/browser-clipboard";

export const calcType = "application/x-vite-office-calc-clipboard";
const webCalcType = "web " + calcType;
export const plainType = "text/plain";
/** Portable clipboard text with an optional browser-owned native transfer identity. */
export interface Transfer {
  readonly plainText: string;
  readonly token: string;
}

/** Writes the native owned identity when the browser exposes its custom clipboard format. @param transfer - Rendered data and native identity. @returns Completion of the browser write. */
export async function WriteSystemTransfer(transfer: Transfer): Promise<void> {
  const clipboard = globalThis.navigator.clipboard;
  if (clipboard?.write && globalThis.ClipboardItem) {
    try {
      await clipboard.write([
        new ClipboardItem({
          [plainType]: new Blob([transfer.plainText], { type: plainType }),
          [webCalcType]: new Blob([transfer.token], { type: calcType }),
        }),
      ]);
      return;
    } catch {
      // Use the browser portable text lane if custom clipboard MIME is unavailable.
    }
  }
  await copyPlainText(transfer.plainText);
}

/** Reads clipboard text and, if present, the corresponding custom transfer identity. @returns Browser transfer. */
export async function ReadSystemTransfer(): Promise<Transfer> {
  const clipboard = globalThis.navigator.clipboard;
  if (clipboard?.read) {
    try {
      for (const entry of await clipboard.read()) {
        if (!entry.types.includes(plainType)) continue;
        const plainText = await (await entry.getType(plainType)).text();
        const token = entry.types.includes(webCalcType)
          ? await (await entry.getType(webCalcType)).text()
          : "";
        return { plainText, token };
      }
    } catch {
      // The browser can permit readText even when item access is unavailable.
    }
  }
  return { plainText: await clipboard.readText(), token: "" };
}
