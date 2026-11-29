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
import type { SwFlyFrameFormat, SwFrameFormat } from "../../core/layout/atrfrm";
import type { SwWrtShell } from "../wrtsh/wrtsh1";
import type { WriterDialogController } from "../dialog/writer-dialog-controller";
import { GetUnfloatFlySource } from "../../core/undo/undobj1";
import { SwUndoUnfloatFly } from "../../core/undo/undel";
import { CreateFramePageInput } from "../../ui/frmdlg/frmpage";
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

/** Resolves the selected frame's original physical page context. @param shell - Editing shell. @param format - Selected original format. @returns Anchor page descriptor. */
function getFramePage(shell: SwWrtShell, format: SwFlyFrameFormat) {
  const document = format.GetDoc();
  const visited = new Set<SwFrameFormat>();
  for (let owner: SwFrameFormat | undefined = format; owner && !visited.has(owner);) {
    visited.add(owner);
    const anchor = owner.GetAnchor();
    const target = anchor.GetAnchorNode();
    const text = target?.GetTextNode();
    const name =
      text && shell.GetLayout().FindPageDescriptorAt(text, anchor.GetAnchorContentOffset());
    const descriptor = name ? document.FindPageDesc(name) : undefined;
    if (descriptor) return descriptor.GetValue();
    owner = target?.GetFlyFormat();
  }
  return document.GetPageDesc().GetValue();
}

/** Resolves the writable selected object, including its native parent protection. @param shell - Editing shell. @returns Eligible original fly. */
function getWritableFrame(shell: SwWrtShell): SwFlyFrameFormat | undefined {
  const format = shell.GetSelectedFlyFrame();
  if (!format || shell.GetViewOptions().IsReadonly()) return undefined;
  const visited = new Set<SwFrameFormat>();
  for (let anchor = format.GetAnchor().GetAnchorNode(); anchor;) {
    const parent = anchor.GetFlyFormat();
    if (isInProtectedTable(anchor) || parent?.GetProtect().IsContentProtected()) return undefined;
    if (!parent) break;
    if (visited.has(parent)) return undefined;
    visited.add(parent);
    anchor = parent.GetAnchor().GetAnchorNode();
  }
  return format;
}

/** Binds the native selected text frame Properties command. @param shell - Editing shell. @param dialogs - View-owned request lifecycle. @returns Original frame slot. */
export function createFramePropertiesSlot(
  shell: SwWrtShell,
  dialogs: WriterDialogController,
): WriterSlotHandler<unknown> {
  return {
    id: ids.frameDialog,
    capabilityId: "CAP-0112",
    /** Publishes selection admission for Properties. @returns Whether the original frame can be edited. */
    isEnabled: () => getWritableFrame(shell) !== undefined,
    /** Applies all pages of the dialog to the original format as one undo action. @returns Whether the frame changed. */
    execute: async () => {
      const format = getWritableFrame(shell);
      if (!format) return false;
      const input = CreateFramePageInput(
        format,
        getFramePage(shell, format),
        shell.IsFlyInFly() !== undefined,
      );
      try {
        const result = await dialogs.RequestFramePropertiesDialog(input);
        if (!result) return false;
        try {
          if (getWritableFrame(shell) !== format) return false;
          if (result.anchor !== input.anchor) {
            const anchor = shell.CreateFlyFrameAnchor(result.anchor);
            if (!anchor) return false;
            try {
              result.attributes.Put(anchor);
            } finally {
              anchor.Dispose();
            }
          }
          return result.attributes.Count() > 0 && shell.SetFlyFrameAttr(result.attributes);
        } finally {
          result.attributes.Dispose();
        }
      } finally {
        input.attributes.Dispose();
        input.wrap.attributes.Dispose();
      }
    },
  };
}

/** Binds the native selected-frame UnfloatFrame slot. @param shell - Active Writer editing shell. @returns FrameShell command. */
export function createUnfloatFrameSlot(shell: SwWrtShell): WriterSlotHandler<unknown> {
  /** Resolves writable native frame content and its anchor boundary. @returns A complete move source or absence. */
  function getSource() {
    const format = getWritableFrame(shell);
    if (!format || format.GetProtect().IsContentProtected()) return undefined;
    const source = GetUnfloatFlySource(format);
    if (!source || isInProtectedTable(source.destination)) return undefined;
    return { format, ...source };
  }
  return {
    id: ids.unfloatFrame,
    capabilityId: "CAP-0112",
    /** Publishes whether the selected native section can be moved. @returns Slot availability. */
    isEnabled: () => getSource() !== undefined,
    /** Moves the original contents and removes their frame as one action. @returns Whether unfloated. */
    execute: () => {
      const source = getSource();
      if (!source) return false;
      const before = shell.CaptureCursorState();
      try {
        return shell.ApplyAction(
          new SwUndoUnfloatFly(source.format, source.first, source.destination, before),
        );
      } finally {
        before.pendingCharacterItems.Dispose();
      }
    },
  };
}

/** Supplies the original FrameShell or GraphicShell TextWrap route. @param shell - Active editing shell. @param popup - Selected object's dialog family. @param dialogs - View-owned request lifecycle. @returns Native Wrap page slot. */
export function createFrameWrapSlot(
  shell: SwWrtShell,
  popup: "frame" | "graphic",
  dialogs: WriterDialogController,
): WriterSlotHandler<unknown> {
  return {
    id: ids.textWrap,
    capabilityId: "CAP-0112",
    /** Opens the original Wrap page and applies its output to the retained format. @returns Whether accepted items changed the document. */
    execute: async () => {
      const format = getWritableFrame(shell);
      if (!format) return false;
      const input = CreateWrapPageInput(format, popup === "graphic", getFramePage(shell, format));
      let output: SfxItemSet | undefined;
      try {
        output = await dialogs.RequestFrameWrapDialog(input);
        return (
          !!output?.Count() && getWritableFrame(shell) === format && shell.SetFlyFrameAttr(output)
        );
      } finally {
        output?.Dispose();
        input.attributes.Dispose();
      }
    },
    /** Publishes native object admission. @returns Whether the Wrap page is available. */
    isEnabled: () => getWritableFrame(shell) !== undefined,
  };
}
