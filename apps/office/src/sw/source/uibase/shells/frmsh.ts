/** @fileoverview Selected Writer fly alignment and Wrap dialog branches of SwFrameShell::Execute and GetState. */
import {
  ApplyGraphicCrop,
  ApplyGraphicMirror,
  SetGraphicRotation,
} from "../../core/graphic/ndgrf-attr";
import { GetGraphicReplacementTarget } from "../wrtsh/wrtsh1-graphic";
import { HoriOrientation as H } from "../../../../offapi/com/sun/star/text/HoriOrientation";
import { VertOrientation as V } from "../../../../offapi/com/sun/star/text/VertOrientation";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { RES_ANCHOR, RES_CHAIN, RES_CNTNT, RES_FRM_SIZE, RES_SURROUND } from "../../../inc/hintids";
import { SwFormatFrameSize, SwFrameSize } from "../../../inc/fmtfsize";
import type { WriterSlotHandler } from "../../../sdi/swriter";
import { WRITER_COMMAND_IDS as ids } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { getWriterCommandResource } from "../../../uiconfig/swriter/writer-command-resources";
import { isInProtectedTable } from "../../core/crsr/trvltbl";
import type { SwFlyFrameFormat, SwFrameFormat } from "../../core/layout/atrfrm";
import type { SwWrtShell } from "../wrtsh/wrtsh1";
import type { WriterDialogController } from "../dialog/writer-dialog-controller";
import { GetUnfloatFlySource } from "../../core/undo/undobj1";
import { SwUndoUnfloatFly } from "../../core/undo/undel";
import { SetFlyName } from "../../core/doc/docfly";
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
  return (
    shell.GetLayout().GetFormattedPages()[shell.GetPhyPageNum() - 1]?.descriptor ??
    format.GetDoc().GetPageDesc().GetValue()
  );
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

/** Applies the frame dialog exchange using the original automatic frame-style update when enabled. @param shell - Current writer shell. @param format - Selected fly retained by the dialog. @param items - Accepted native item set. @returns Whether formatting changed. */
function applyFrameDialogAttributes(
  shell: SwWrtShell,
  format: SwFlyFrameFormat,
  items: SfxItemSet,
): boolean {
  if (!items.Count()) return false;
  const doc = format.GetDoc();
  const style = format.DerivedFrom();
  if (!style || style === doc.GetDfltFrameFormat() || !style.IsAutoUpdateOnDirectFormat())
    return shell.SetFlyFrameAttr(items);
  const styleItems = new SfxItemSet(items.GetPool(), style.GetAttrSet().GetRanges());
  const objectItems = new SfxItemSet(items.GetPool(), items.GetRanges());
  styleItems.PutSet(items);
  styleItems.ClearItem(RES_CNTNT);
  styleItems.ClearItem(RES_CHAIN);
  for (const which of [RES_FRM_SIZE, RES_SURROUND, RES_ANCHOR]) {
    const item = items.GetItemIfSet(which, false);
    if (item) objectItems.Put(item);
  }
  const anchor = styleItems.GetItemIfSet(RES_ANCHOR, false);
  if (anchor instanceof SwFormatAnchor) {
    if (anchor.GetAnchorId() === RndStdIds.FLY_AT_FLY) styleItems.ClearItem(RES_ANCHOR);
    else styleItems.Put(new SwFormatAnchor(anchor.GetAnchorId(), anchor.GetPageNum()), true);
  }
  try {
    return doc.RunModelTransaction(
      /** Publishes the source auto-update and any retained fly-specific attributes. @returns Whether changed. */
      () => {
        let changed = false;
        for (const item of styleItems.entries()) {
          if (item.Which() !== RES_ANCHOR)
            changed = format.ResetFormatAttr(item.Which()) || changed;
        }
        changed = style.SetFormatAttrSet(styleItems) || changed;
        if (changed) doc.GetDocumentStateManager().SetModified();
        return shell.SetFlyFrameAttr(objectItems) || changed;
      },
    );
  } finally {
    styleItems.Dispose();
    objectItems.Dispose();
  }
}

/** Binds a selected fly's native Properties command. @param shell - Editing shell. @param dialogs - View-owned request lifecycle. @param command - Whether the active selection is a graphic or a text frame. @returns Original properties slot. */
export function createFramePropertiesSlot(
  shell: SwWrtShell,
  dialogs: WriterDialogController,
  command: typeof ids.frameDialog | typeof ids.graphicDialog = ids.frameDialog,
): WriterSlotHandler<unknown> {
  const graphic = command === ids.graphicDialog;
  /** Reads the native editable fly for these property pages. @returns Writable frame or absence. */
  function getFormat(): SwFlyFrameFormat | undefined {
    const format = getWritableFrame(shell);
    return graphic && format?.GetProtect().IsContentProtected() ? undefined : format;
  }
  return {
    id: command,
    capabilityId: "CAP-0112",
    /** Publishes selection admission for Properties. @returns Whether the original frame can be edited. */
    isEnabled: () => getFormat() !== undefined,
    /** Applies all pages of the dialog to the original format as one undo action. @returns Whether the frame changed. */
    execute: async () => {
      const format = getFormat();
      if (!format) return false;
      const input = CreateFramePageInput(
        format,
        getFramePage(shell, format),
        shell.IsFlyInFly() !== undefined,
        graphic,
        shell.GetViewOptions().IsGrfKeepZoom(),
      );
      try {
        const result = await dialogs.RequestFramePropertiesDialog(input, command);
        if (!result) return false;
        try {
          if (getFormat() !== format) return false;
          if (result.anchor !== input.anchor) {
            const anchor = shell.CreateFlyFrameAnchor(result.anchor);
            if (!anchor) return false;
            try {
              result.attributes.Put(anchor);
            } finally {
              anchor.Dispose();
            }
          }
          if (result.graphicFrameSize) {
            const {
              size: [width, height],
              relative,
            } = result.graphicFrameSize;
            const size = new SwFormatFrameSize(SwFrameSize.Variable, width, height);
            if (relative) {
              const reference = result.attributes.GetItemIfSet(RES_FRM_SIZE, false) as
                SwFormatFrameSize | undefined;
              const relation = reference ?? format.GetFrameSize();
              size.SetWidthPercent(relative[0]);
              size.SetHeightPercent(relative[1]);
              size.SetWidthPercentRelation(relation.GetWidthPercentRelation());
              size.SetHeightPercentRelation(relation.GetHeightPercentRelation());
            }
            result.attributes.Put(size, true);
          }
          return shell.RunNotificationTransaction(
            /** Applies the pooled changes before the native fly name. @returns Whether anything changed. */
            () => {
              const doc = format.GetDoc();
              const undo = doc.GetUndoManager();
              const imageChange =
                result.graphicMirror !== undefined ||
                result.graphicRotation !== undefined ||
                result.graphicCrop !== undefined;
              if (result.graphicKeepZoom !== undefined)
                shell.GetViewOptions().SetGrfKeepZoom(result.graphicKeepZoom);
              if (imageChange) undo.StartUndo("Image Properties");
              try {
                return doc.RunModelTransaction(
                  /** Applies the original graphic and frame attribute groups together. @returns Whether changed. */
                  () => {
                    const node = imageChange && GetGraphicReplacementTarget(shell, true);
                    const cropped =
                      node && result.graphicCrop
                        ? ApplyGraphicCrop(node, result.graphicCrop)
                        : false;
                    const rotated =
                      node && result.graphicRotation !== undefined
                        ? SetGraphicRotation(node, result.graphicRotation)
                        : false;
                    const flipped =
                      node && result.graphicMirror
                        ? ApplyGraphicMirror(node, result.graphicMirror)
                        : false;
                    const changed = applyFrameDialogAttributes(shell, format, result.attributes);
                    const renamed =
                      result.frameName !== undefined && SetFlyName(format, result.frameName);
                    return cropped || rotated || flipped || changed || renamed;
                  },
                );
              } finally {
                if (imageChange) undo.EndUndo();
              }
            },
          );
        } finally {
          result.attributes.Dispose();
          result.graphicCrop?.Dispose();
          result.graphicMirror?.Dispose();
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
          !!output &&
          getWritableFrame(shell) === format &&
          applyFrameDialogAttributes(shell, format, output)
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
