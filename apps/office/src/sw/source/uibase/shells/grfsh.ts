/** @fileoverview Original selected graphic shell's Replace Image and Insert Image slots. */
import type { WriterSlotHandler, WriterViewCommandTarget } from "../../../sdi/swriter";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { InsertGraphicDlg } from "../uiview/view2";
import { GetGraphicReplacementTarget } from "../wrtsh/wrtsh1-graphic";

/** Dispatches both original graphic-shell command URLs to the view's image dialog. @param target - Active Writer view. @returns Graphical content slots. */
export function createGraphicSlots(
  target: WriterViewCommandTarget,
): readonly WriterSlotHandler<unknown>[] {
  const shell = target.GetWrtShell();
  return [WRITER_COMMAND_IDS.changePicture, WRITER_COMMAND_IDS.insertGraphic].map(
    /** Binds one original command identity. @param id - Graphic insertion or replacement URL. @returns Slot handler. */
    (id) => {
      // GetAttrState checks protection for SID_INSERT_GRAPHIC. SID_CHANGE_PICTURE
      // follows the original default branch without the object protection flag.
      const protectContents = id === WRITER_COMMAND_IDS.insertGraphic;
      return {
        id,
        capabilityId: "CAP-0112",
        /** Reports whether the selected graphic can be reread. @returns Command state. */
        isEnabled: () => GetGraphicReplacementTarget(shell, protectContents) !== undefined,
        /** Captures the selected native graphic before opening the picker. @returns Whether applied. */
        execute: () => {
          const node = GetGraphicReplacementTarget(shell, protectContents);
          return node ? InsertGraphicDlg(target, { node, protectContents }) : false;
        },
      };
    },
  );
}
