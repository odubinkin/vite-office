/** @fileoverview Original selected graphic shell's image insertion, replacement and properties slots. */
import type { WriterSlotHandler, WriterViewCommandTarget } from "../../../sdi/swriter";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { createFramePropertiesSlot } from "./frmsh";
import { InsertGraphicDlg } from "../uiview/view2";
import { GetGraphicReplacementTarget } from "../wrtsh/wrtsh1-graphic";

/** Registers selected graphic commands on the native GraphicShell. @param target - Active Writer view. @returns Graphical content slots. */
export function createGraphicSlots(
  target: WriterViewCommandTarget,
): readonly WriterSlotHandler<unknown>[] {
  const shell = target.GetWrtShell();
  const insertionSlots = [WRITER_COMMAND_IDS.changePicture, WRITER_COMMAND_IDS.insertGraphic].map<
    WriterSlotHandler<unknown>
  >(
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
  return [
    ...insertionSlots,
    createFramePropertiesSlot(
      shell,
      target.GetDialogController(),
      WRITER_COMMAND_IDS.graphicDialog,
    ),
  ];
}
