/** @fileoverview Native Writer view command for inserting an embedded image from view2.cxx. */
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { RES_ANCHOR } from "../../../inc/hintids";
import type { Graphic } from "../../../../vcl/source/gdi/graph";
import { SwGetPoolIdFromName } from "../../../inc/SwGetPoolIdFromName";
import { SwPoolFormatId } from "../../../inc/poolfmt";
import type { WriterSlotHandler, WriterViewCommandTarget } from "../../../sdi/swriter";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { SetFrameFormatToFly } from "../../core/doc/docfly";
import { SwStyleNameMapper } from "../../core/doc/SwStyleNameMapper";
import { SwUndoInsGraphic } from "../../core/undo/unins";
import {
  GetGraphicReplacementTarget,
  ReReadGraphic,
  SetGraphicDefaultSize,
} from "../wrtsh/wrtsh1-graphic";
import type { SwGrfNode } from "../../core/graphic/ndgrf";
import type { SwWrtShell } from "../wrtsh/wrtsh1";
import { AutoCaption } from "./viewdlg2";

/** Original image dialog's available named frame styles and preselection. */
export interface SwInsertGraphicInput {
  readonly styles: readonly string[];
  readonly defaultStyle: string;
}

/** Decoded graphic and its selected native frame style. */
export interface SwInsertGraphicResult {
  readonly graphic: Graphic;
  readonly frameStyle: string;
}

/** Checks the original writable text position for a new image. @param shell - Current editing shell. @returns Whether a graphic can be inserted. */
function CanInsertGraphic(shell: SwWrtShell): boolean {
  return (
    !shell.GetViewOptions().IsReadonly() &&
    !shell.HasReadonlySel() &&
    !shell.GetSelectedFlyFrame() &&
    !shell.IsTableMode() &&
    shell.GetCursor().GetPoint().GetNode().IsTextNode() &&
    !shell.GetDoc().GetDocumentSettingManager().get("HTML_MODE")
  );
}

/** Registers the native Insert Image slot over the existing writer dialog controller. @param target - Owning Writer view. @returns Image insertion slot. */
export function createInsertGraphicSlot(
  target: WriterViewCommandTarget,
): WriterSlotHandler<WriterViewCommandTarget> {
  const shell = target.GetWrtShell();
  return {
    id: WRITER_COMMAND_IDS.insertGraphic,
    capabilityId: "CAP-0112",
    /** Checks whether the current view admits a new image. @returns Command state. */
    isEnabled: () => CanInsertGraphic(shell),
    /** Runs the native image dialog and inserts the accepted embedded image and optional caption. @returns Whether a new image was inserted. */
    execute: () => InsertGraphicDlg(target),
  };
}

/** Runs the shared Writer image picker for an insertion or a retained graphic selection. @param target - Original view. @param replacement - Captured graphic node for reread. @returns Whether applied. */
export async function InsertGraphicDlg(
  target: WriterViewCommandTarget,
  replacement?: Readonly<{ node: SwGrfNode; protectContents: boolean }>,
): Promise<boolean> {
  const shell = target.GetWrtShell();
  /** Revalidates the original action target after the asynchronous picker. @returns Whether the same operation is still admitted. */
  function canApply(): boolean {
    return replacement
      ? GetGraphicReplacementTarget(shell, replacement.protectContents) === replacement.node
      : CanInsertGraphic(shell);
  }
  if (!canApply()) return false;
  const doc = shell.GetDoc();
  const styles = new Set(SwStyleNameMapper.GetFrameFormatUINameArray());
  for (const format of doc.GetFrameFormats())
    if (!format.IsDefault() && !format.IsAuto()) styles.add(format.GetName());
  const defaultStyle = SwStyleNameMapper.GetUIName(SwPoolFormatId.FRM_GRAPHIC, "Graphics");
  const result = await target.GetDialogController().RequestInsertGraphic({
    styles: Array.from(styles).sort(),
    defaultStyle,
  });
  if (!result || shell.GetDoc() !== doc || !canApply()) return false;

  const undo = doc.GetUndoManager();
  undo.StartUndo(replacement ? "Replace Image" : "Insert Image");
  try {
    return doc.RunModelTransaction(
      /** Applies the accepted raster and optional caption in a single publication. @returns Whether changed. */
      () => {
        if (replacement) {
          if (!ReReadGraphic(shell, replacement.node, result.graphic)) return false;
          AutoCaption(shell.GetView(), "Graphic");
          return true;
        }
        if (shell.GetCursor().HasMark()) shell.DeleteSelection();
        const before = shell.CaptureCursorState();
        const tracked = doc.GetIDocumentRedlineAccess().IsRedlineOn();
        const items = tracked
          ? new SfxItemSet(doc.GetAttrPool(), [[RES_ANCHOR, RES_ANCHOR]])
          : undefined;
        try {
          items?.Put(new SwFormatAnchor(RndStdIds.FLY_AS_CHAR), true);
          const action = new SwUndoInsGraphic(
            before,
            tracked,
            /** Inserts the decoded native image using the original tracked anchor choice. @param range - Captured Writer position. @returns Connected graphic frame. */
            (range) =>
              doc.GetDocumentContentOperationsManager().InsertGraphic(range, result.graphic, items),
          );
          const format = action.GetFormat();
          undo.AddUndoAction(action);
          SetGraphicDefaultSize(shell, format, result.graphic);
          const id = SwStyleNameMapper.GetPoolIdFromUIName(
            result.frameStyle,
            SwGetPoolIdFromName.FrmFmt,
          );
          const style =
            doc.FindFrameFormatByName(result.frameStyle) ??
            (id !== SwPoolFormatId.UNKNOWN
              ? doc.getIDocumentStylePoolAccess().GetFrameFormatFromPool(id)
              : undefined);
          if (style && format.DerivedFrom() !== style)
            SetFrameFormatToFly(format, style, undefined);
          shell.SelectFlyFrame(format);
          AutoCaption(shell.GetView(), "Graphic");
          doc.GetDocumentStateManager().SetModified();
          return true;
        } finally {
          items?.Dispose();
          before.pendingCharacterItems.Dispose();
        }
      },
    );
  } finally {
    undo.EndUndo();
  }
}
