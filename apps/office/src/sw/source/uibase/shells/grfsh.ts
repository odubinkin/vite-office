/** @fileoverview Original selected graphic shell's image insertion, replacement and properties slots. */
import { MirrorGraph, SwMirrorGrf } from "../../core/graphic/grfatr";
import { ApplyGraphicMirror, SetGraphicRotation } from "../../core/graphic/ndgrf-attr";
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
  const flipSlots = [
    [WRITER_COMMAND_IDS.flipHorizontal, MirrorGraph.Vertical],
    [WRITER_COMMAND_IDS.flipVertical, MirrorGraph.Horizontal],
  ] as const;
  const rotationSlots = [
    [WRITER_COMMAND_IDS.rotateLeft, 900],
    [WRITER_COMMAND_IDS.rotateRight, 2700],
    [WRITER_COMMAND_IDS.rotate180, 1800],
    [WRITER_COMMAND_IDS.rotateReset, 0],
  ] as const;
  return [
    ...insertionSlots,
    {
      id: WRITER_COMMAND_IDS.cropImage,
      capabilityId: "CAP-0112",
      /** Admits a selected, nonempty native graphic with writable content. @returns Whether Crop is available. */
      isEnabled: () => {
        const node = GetGraphicReplacementTarget(shell, true);
        return node !== undefined && !node.GetGraphic().IsNone();
      },
      /** Enters the original drawing crop mode. @returns Whether the mode changed. */
      execute: () => {
        const node = GetGraphicReplacementTarget(shell, true);
        return node !== undefined && !node.GetGraphic().IsNone() && shell.StartCropImage();
      },
    },
    ...rotationSlots.map(
      /** Binds one original graphic rotation command. @param entry - Slot and angle increment. @returns Native rotation handler. */
      ([id, increment]): WriterSlotHandler<unknown> => {
        /** Resolves the admitted node, including the original Reset state override. @returns Selected graphic if enabled. */
        function targetNode() {
          const node = GetGraphicReplacementTarget(shell, increment !== 0);
          return increment !== 0 || node?.GetRotationGrf().GetValue() ? node : undefined;
        }
        return {
          id,
          capabilityId: "CAP-0112",
          /** Publishes the graphic rotation state. @returns Whether enabled. */
          isEnabled: () => targetNode() !== undefined,
          /** Adds an original rotation increment or resets to zero. @returns Whether changed. */
          execute: () => {
            const node = targetNode();
            if (!node) return false;
            const angle = increment ? (node.GetRotationGrf().GetValue() + increment) % 3600 : 0;
            return node.GetDoc().RunModelTransaction(
              /** Updates the native graphic item. @returns Whether changed. */
              () => SetGraphicRotation(node, angle),
            );
          },
        };
      },
    ),
    ...flipSlots.map(
      /** Binds the same native graphic item to either original axis command. @param entry - Slot and native axis. @returns Flip command. */
      ([id, axis]): WriterSlotHandler<unknown> => ({
        id,
        capabilityId: "CAP-0112",
        /** Reports the original graphic content protection admission. @returns Whether enabled. */
        isEnabled: () => GetGraphicReplacementTarget(shell, true) !== undefined,
        /** Returns the stored native mirror axis independently of the current page. @returns Whether the axis is selected. */
        isChecked: () =>
          Boolean(
            (GetGraphicReplacementTarget(shell, true)?.GetMirrorGrf().GetValue() ?? 0) & axis,
          ),
        /** Toggles the original axis while retaining the alternating flag. @returns Whether the item changed. */
        execute: () => {
          const node = GetGraphicReplacementTarget(shell, true);
          if (!node) return false;
          const old = node.GetMirrorGrf();
          const item = new SwMirrorGrf(old.GetValue() ^ axis, old.IsGrfToggle());
          try {
            return node.GetDoc().RunModelTransaction(
              /** Publishes one graphic formatting delta. @returns Whether changed. */
              () => ApplyGraphicMirror(node, item),
            );
          } finally {
            item.Dispose();
          }
        },
      }),
    ),
    createFramePropertiesSlot(
      shell,
      target.GetDialogController(),
      WRITER_COMMAND_IDS.graphicDialog,
    ),
  ];
}
