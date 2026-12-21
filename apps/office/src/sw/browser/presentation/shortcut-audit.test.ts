/** @fileoverview Checks generated accelerator bindings against the live Writer frame. */
import { expect, it } from "vitest";
import { createWriterDocumentSession } from "../composition/writer-module";
import data from "../../uiconfig/swriter/writer-ui.generated.json";
import { normalizeCommandShortcut } from "../../../framework/browser/accelerators/keymapping";
it("resolves every configured shortcut on the initial Writer command stack", /** Checks shell precedence and normalized key names. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const d = session.frame.GetDispatcher();
  try {
    let n = 0;
    for (const [url, cmd] of Object.entries(data.commands)) {
      if (!cmd.shortcuts.length || !d.QueryDispatch(url)) continue;
      n++;
      for (const raw of cmd.shortcuts) {
        const found = d.FindCommandByShortcut(normalizeCommandShortcut(raw))?.command.id;
        expect(found, raw).toBe(url);
      }
    }
    expect(n).toBeGreaterThanOrEqual(44);
  } finally {
    session.view.Close();
  }
});
