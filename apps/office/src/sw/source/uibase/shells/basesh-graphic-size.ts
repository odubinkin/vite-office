/** @fileoverview Selected Writer BaseShell resolution check and its original graphic navigation. */
import type { WriterSlotHandler, WriterViewCommandTarget } from "../../../sdi/swriter";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { CheckGraphicSize } from "../../core/graphic/GraphicSizeCheck";

/** Registers the native Graphic Size Check slot in the shared Writer view interface. @param target - Active Writer view. @returns Graphic resolution slot. */
export function createGraphicSizeCheckSlot(
  target: WriterViewCommandTarget,
): WriterSlotHandler<WriterViewCommandTarget> {
  const shell = target.GetWrtShell();
  return {
    id: WRITER_COMMAND_IDS.graphicSizeCheck,
    capabilityId: "CAP-0112",
    /** Publishes native DPI admission even for readonly documents. @returns Whether the check is enabled. */
    isEnabled: () => shell.GetDoc().GetDocumentSettingManager().getImagePreferredDPI() > 0,
    /** Shows a stable check result while the selected graphic properties are opened on demand. @returns Whether the check was displayed. */
    execute: async () => {
      const doc = shell.GetDoc();
      const view = shell.GetView();
      const violations = CheckGraphicSize(doc);
      /** Resolves a dialog row to its original frame and selects it for Mark or Properties. @param row - Original check row. @returns Whether the frame was selected. */
      function mark(row: number): boolean {
        const violation = violations[row];
        return shell.GetDoc() === doc && !!violation && shell.GotoFly(violation.format);
      }
      const entries = violations.map(
        /** Projects one warning for the native dialog list. @param violation - Source graphic check. @returns Warning and selection target. */
        ({ format, dpiX, dpiY, low }) => ({ name: format.GetName(), dpiX, dpiY, low }),
      );
      while (shell.GetDoc() === doc) {
        const properties = await target
          .GetDialogController()
          .RequestGraphicSizeCheck(entries, mark);
        if (properties === undefined || !mark(properties)) break;
        const result = view.Execute(WRITER_COMMAND_IDS.graphicDialog);
        if (result.status === "executed") await result.value;
      }
      return true;
    },
  };
}
