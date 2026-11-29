/** @fileoverview Selected Writer fly alignment and Wrap dialog branches of SwFrameShell::Execute and GetState. */
import { HoriOrientation as H } from "../../../../offapi/com/sun/star/text/HoriOrientation";
import { VertOrientation as V } from "../../../../offapi/com/sun/star/text/VertOrientation";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SwFrameSize } from "../../../inc/fmtfsize";
import type { WriterSlotHandler } from "../../../sdi/swriter";
import { WRITER_COMMAND_IDS as ids } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { getWriterCommandResource } from "../../../uiconfig/swriter/writer-command-resources";
import { isInProtectedTable } from "../../core/crsr/trvltbl";
import type { SwFlyFrameFormat } from "../../core/layout/atrfrm";
import type { SwWrtShell } from "../wrtsh/wrtsh1";
import type { WriterDialogController } from "../dialog/writer-dialog-controller";
import { CreateWrapPageInput } from "../../ui/frmdlg/wrap";

const horizontal = [
  [ids.objectAlignLeft, H.LEFT, true],
  [ids.objectAlignCenter, H.CENTER, true],
  [ids.objectAlignRight, H.RIGHT, true],
  [ids.frameAlignLeft, H.LEFT, false],
  [ids.frameAlignCenter, H.CENTER, false],
  [ids.frameAlignRight, H.RIGHT, false],
] as const;

const vertical = [
  [ids.objectAlignTop, V.TOP, ids.frameAlignTop],
  [ids.objectAlignMiddle, V.CENTER, ids.frameAlignMiddle],
  [ids.objectAlignBottom, V.BOTTOM, ids.frameAlignBottom],
  [ids.frameAlignTop, V.TOP, ids.frameAlignTop],
  [ids.frameAlignMiddle, V.CENTER, ids.frameAlignMiddle],
  [ids.frameAlignBottom, V.BOTTOM, ids.frameAlignBottom],
  [ids.frameAlignCharTop, V.CHAR_TOP, undefined],
  [ids.frameAlignCharCenter, V.CHAR_CENTER, undefined],
  [ids.frameAlignCharBottom, V.CHAR_BOTTOM, undefined],
  [ids.frameAlignRowTop, V.LINE_TOP, undefined],
  [ids.frameAlignRowCenter, V.LINE_CENTER, undefined],
  [ids.frameAlignRowBottom, V.LINE_BOTTOM, undefined],
] as const;

/** Binds the native frame alignment commands for both frame and graphic shell stacks. @param shell - Active editing shell. @returns Original slot handlers. */
export function createFrameAlignmentSlots(
  shell: SwWrtShell,
): readonly WriterSlotHandler<unknown>[] {
  /** Resolves native selected-object position and parent protection. @returns Writable selection, if any. */
  function getFormat(): SwFlyFrameFormat | undefined {
    const format = shell.GetSelectedFlyFrame();
    if (!format || shell.GetViewOptions().IsReadonly() || format.GetProtect().IsPosProtected())
      return undefined;
    const anchor = format.GetAnchor().GetAnchorNode();
    if (
      anchor &&
      (isInProtectedTable(anchor) || anchor.GetFlyFormat()?.GetProtect().IsContentProtected())
    )
      return undefined;
    return format;
  }

  /** An as-character object occupies a text portion and has no separate horizontal position. @returns Horizontally alignable selection. */
  function getHorizontalFormat(): SwFlyFrameFormat | undefined {
    const format = getFormat();
    return format?.GetAnchor().GetAnchorId() === RndStdIds.FLY_AS_CHAR ? undefined : format;
  }

  /** Resolves the source inline-only and variable-height enclosing frame restrictions. @param orientation - Requested vertical orientation. @param base - Whether this is a base alignment slot. @returns Vertically alignable selection. */
  function getVerticalFormat(orientation: V, base: boolean): SwFlyFrameFormat | undefined {
    const format = getFormat();
    if (!format) return undefined;
    const anchor = format.GetAnchor();
    if (!base && anchor.GetAnchorId() !== RndStdIds.FLY_AS_CHAR) return undefined;
    if (orientation !== V.TOP && anchor.GetAnchorId() === RndStdIds.FLY_AT_FLY) {
      const parent = anchor.GetAnchorNode()?.GetFlyFormat();
      if (parent && parent.GetFrameSize().GetHeightSizeType() !== SwFrameSize.Fixed)
        return undefined;
    }
    return format;
  }

  /** Applies the original SwFlyFrameAttrMgr orientation clone through frame attribute history. @param format - Admitted selected format. @param axis - Orientation family. @param orientation - Native orientation ID. @returns Whether the format changed. */
  function setOrientation(
    format: SwFlyFrameFormat,
    axis: "horizontal" | "vertical",
    orientation: number,
  ): boolean {
    const old = axis === "horizontal" ? format.GetHoriOrient() : format.GetVertOrient();
    const item = old.Clone();
    const document = format.GetDoc();
    const items = new SfxItemSet(document.GetAttrPool(), [[item.Which(), item.Which()]]);
    try {
      if ("SetHoriOrient" in item) item.SetHoriOrient(orientation);
      else item.SetVertOrient(orientation);
      if (old.equals(item)) return false;
      items.Put(item);
      return shell.SetFlyFrameAttr(items);
    } finally {
      items.Dispose();
      item.Dispose();
    }
  }

  return [
    {
      id: ids.objectAlign,
      capabilityId: "CAP-0112",
      /** The original popup command publishes position admission without executing an edit. @returns Whether available. */
      isEnabled: () => getFormat() !== undefined,
    },
    ...horizontal.map(
      /** Binds one horizontal slot, preserving Boolean state only for the shared object aliases. @param command - Native mapping. @returns Slot handler. */
      ([id, orientation, checked]): WriterSlotHandler<unknown> => ({
        id,
        capabilityId: "CAP-0112",
        /** Sets horizontal alignment on the writable selected fly. @returns Whether changed. */
        execute: () => {
          const format = getHorizontalFormat();
          return format !== undefined && setOrientation(format, "horizontal", orientation);
        },
        /** Reports horizontal slot admission. @returns Whether enabled. */
        isEnabled: () => getHorizontalFormat() !== undefined,
        ...(checked
          ? {
              /** Publishes the native Boolean orientation match. @returns Whether checked. */
              isChecked: () =>
                getHorizontalFormat()?.GetHoriOrient().GetHoriOrient() === orientation,
            }
          : {}),
      }),
    ),
    ...vertical.map(
      /** Binds one vertical slot and its native context label, when supplied. @param command - Native mapping. @returns Slot handler. */
      ([id, orientation, base]): WriterSlotHandler<unknown> => ({
        id,
        capabilityId: "CAP-0112",
        /** Sets vertical alignment on the writable selected fly. @returns Whether changed. */
        execute: () => {
          const format = getVerticalFormat(orientation, base !== undefined);
          return format !== undefined && setOrientation(format, "vertical", orientation);
        },
        /** Reports vertical slot admission. @returns Whether enabled. */
        isEnabled: () => getVerticalFormat(orientation, base !== undefined) !== undefined,
        ...(base === undefined
          ? {}
          : {
              /** Resolves the native baseline or anchored-object label. @returns Current slot label. */
              getStateValue: () => {
                const format = getVerticalFormat(orientation, true);
                if (!format) return undefined;
                const resource = getWriterCommandResource(base);
                return format.GetAnchor().GetAnchorId() === RndStdIds.FLY_AS_CHAR
                  ? resource.inlineLabel
                  : resource.label;
              },
            }),
      }),
    ),
  ];
}

/** Supplies the original FrameShell or GraphicShell TextWrap route. @param shell - Active editing shell. @param popup - Selected object's dialog family. @param dialogs - View-owned request lifecycle. @returns Native Wrap page slot. */
export function createFrameWrapSlot(
  shell: SwWrtShell,
  popup: "frame" | "graphic",
  dialogs: WriterDialogController,
): WriterSlotHandler<unknown> {
  /** Resolves the writable selected object. @returns Current eligible fly. */
  function getFormat(): SwFlyFrameFormat | undefined {
    const format = shell.GetSelectedFlyFrame();
    if (!format || shell.GetViewOptions().IsReadonly()) return undefined;
    const anchor = format.GetAnchor().GetAnchorNode();
    return anchor &&
      (isInProtectedTable(anchor) || anchor.GetFlyFormat()?.GetProtect().IsContentProtected())
      ? undefined
      : format;
  }

  return {
    id: ids.textWrap,
    capabilityId: "CAP-0112",
    /** Opens the original Wrap page and applies its output to the retained format. @returns Whether accepted items changed the document. */
    execute: async () => {
      const format = getFormat();
      if (!format) return false;
      const document = format.GetDoc();
      const anchor = format.GetAnchor();
      const text = anchor.GetAnchorNode()?.GetTextNode();
      const page =
        text && shell.GetLayout().FindPageDescriptorAt(text, anchor.GetAnchorContentOffset());
      const descriptor = (page && document.FindPageDesc(page)) || document.GetPageDesc();
      const input = CreateWrapPageInput(format, popup === "graphic", descriptor.GetValue());
      let output: SfxItemSet | undefined;
      try {
        output = await dialogs.RequestFrameWrapDialog(input);
        return !!output?.Count() && getFormat() === format && shell.SetFlyFrameAttr(output);
      } finally {
        output?.Dispose();
        input.attributes.Dispose();
      }
    },
    /** Publishes native object admission. @returns Whether the Wrap page is available. */
    isEnabled: () => getFormat() !== undefined,
  };
}
