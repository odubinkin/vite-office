/** @fileoverview Supplies the new text fly attributes and InsertFrame text-shell command. */
import { Length, toTwips } from "../../../../o3tl/inc/unit_conversion";
import { HoriOrientation } from "../../../../offapi/com/sun/star/text/HoriOrientation";
import { RelOrientation } from "../../../../offapi/com/sun/star/text/RelOrientation";
import { VertOrientation } from "../../../../offapi/com/sun/star/text/VertOrientation";
import { SfxItemSet } from "../../../../svl/inc/itemset";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SwFormatAnchor } from "../../../inc/fmtanchr";
import { SwFormatFrameSize, SwFrameSize } from "../../../inc/fmtfsize";
import { SwFormatHoriOrient, SwFormatVertOrient } from "../../../inc/fmtornt";
import { SwPoolFormatId } from "../../../inc/poolfmt";
import { MINFLY } from "../../../inc/swtypes";
import { getWriterCommandArguments, type WriterSlotHandler } from "../../../sdi/swriter";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import type { SwPosition } from "../../core/crsr/pam";
import { isInProtectedTable } from "../../core/crsr/trvltbl";
import type { SwTextNode } from "../../core/txtnode/ndtxt";
import { SwUndoInsLayFormat } from "../../core/undo/unins";
import { CreateFramePageInputFromSet } from "../../ui/frmdlg/frmpage";
import type { WriterDialogController } from "../dialog/writer-dialog-controller";
import type { SwTextShellTarget } from "../shells/textsh1";

/** Editing-shell surface used by the original new-frame command. */
type FrameShell = Pick<
  SwTextShellTarget,
  | "ApplyAction"
  | "CaptureCursorState"
  | "GetCursor"
  | "GetDoc"
  | "GetDocShell"
  | "GetLayout"
  | "GetViewOptions"
  | "IsTableMode"
>;

/** Same-node range admitted by native Writer text transfer. */
interface FrameSelection {
  readonly node: SwTextNode;
  readonly start: number;
  readonly end: number;
}

/** Typed arguments from the original FN_INSERT_FRAME slot. */
interface FrameArguments {
  readonly AnchorType?: RndStdIds;
  readonly Pos?: { readonly X: number; readonly Y: number };
  readonly Size?: { readonly Width: number; readonly Height: number };
}

/** Limits placement to writable text and transfers only ranges supported by native MoveRange. @param shell - Active text shell. @returns The original text and ordered offsets. */
function getFrameSelection(shell: FrameShell): FrameSelection | undefined {
  if (shell.GetViewOptions().IsReadonly() || shell.IsTableMode()) return undefined;
  const cursor = shell.GetCursor();
  const node = cursor.Start().GetNode().GetTextNode();
  if (!node || cursor.GetNext() !== cursor || cursor.End().GetNode() !== node) return undefined;
  if (isInProtectedTable(node) || node.GetFlyFormat()?.GetProtect().IsContentProtected())
    return undefined;
  const start = cursor.Start().GetContentIndex();
  const end = cursor.End().GetContentIndex();
  if (start !== end) {
    if (node.GetpSwpHints()?.HasFlyContent(start, end)) return undefined;
    const doc = shell.GetDoc();
    const touchesRange =
      /** Tests endpoints whose mark affinity cannot be preserved by MoveRange. @param point - Native mark endpoint. @returns Whether it touches the cut. */
      (point: SwPosition): boolean =>
        point.GetNode() === node &&
        start <= point.GetContentIndex() &&
        point.GetContentIndex() <= end;
    for (const mark of doc.GetIDocumentMarkAccess().GetAllMarks())
      if (touchesRange(mark.GetMarkStart()) || touchesRange(mark.GetMarkEnd())) return undefined;
    for (const format of doc.GetSpzFrameFormats()) {
      const anchor = format.GetAnchor();
      if (
        anchor.GetAnchorId() === RndStdIds.FLY_AT_CHAR &&
        anchor.GetAnchorNode() === node &&
        start <= anchor.GetAnchorContentOffset() &&
        anchor.GetAnchorContentOffset() <= end
      )
        return undefined;
    }
  }
  return { node, start, end };
}

/** Registers the normal dialog branch and the typed argument branch of InsertFrame. @param shell - Writer editing shell. @param dialogs - View-owned dialog controller. @returns Text-shell slot. */
export function createInsertFrameSlot(
  shell: FrameShell,
  dialogs: WriterDialogController,
): WriterSlotHandler<unknown> {
  return {
    capabilityId: "CAP-0112",
    id: WRITER_COMMAND_IDS.insertFrame,
    /** Checks whether the selection can be inserted into a new frame. @returns Whether insertion is admitted. */
    isEnabled: () => getFrameSelection(shell) !== undefined,
    /** Applies the initial native items and accepted delta through Writer history. @param _context - Bound slot shell. @param request - Original typed request items. @returns Whether inserted. */
    execute: async (_context, request) => {
      const selection = getFrameSelection(shell);
      if (!selection) return false;
      const { node, start } = selection;
      const doc = shell.GetDoc();
      const pageName = shell.GetLayout().FindPageDescriptorAt(node, start);
      const page = (
        (pageName ? doc.FindPageDesc(pageName) : undefined) ?? doc.GetPageDesc()
      ).GetValue();
      const htmlMode = doc.GetDocumentSettingManager().get("HTML_MODE");
      const parent = doc
        .getIDocumentStylePoolAccess()
        .GetFrameFormatFromPool(SwPoolFormatId.FRM_FRAME);
      if (!parent) return false;
      const style = parent.GetAttrSet();
      const attributes = new SfxItemSet(doc.GetAttrPool(), style.GetRanges(), style);
      const size = new SwFormatFrameSize(
        SwFrameSize.Minimum,
        Number(toTwips(20n, Length.mm)),
        Number(toTwips(5n, Length.mm)),
      );
      const canAnchorToFrame = node.FindFlyStartNode() !== undefined;
      try {
        const args = getWriterCommandArguments<FrameArguments>(request);
        if (args !== undefined) {
          size.SetWidth(
            Math.max(MINFLY, args.Size?.Width ?? page.width - page.leftMargin - page.rightMargin),
          );
          size.SetHeight(Math.max(MINFLY, args.Size?.Height ?? size.GetHeight()));
          const relation =
            args.AnchorType === RndStdIds.FLY_AS_CHAR
              ? parent.GetVertOrient().GetRelationOrient()
              : RelOrientation.FRAME;
          attributes.Put(
            new SwFormatHoriOrient(
              args.Pos?.X ?? parent.GetHoriOrient().GetPos(),
              HoriOrientation.NONE,
              relation,
            ),
            true,
          );
          attributes.Put(
            new SwFormatVertOrient(
              args.Pos?.Y ?? parent.GetVertOrient().GetPos(),
              VertOrientation.NONE,
              relation,
            ),
            true,
          );
          attributes.Put(size);
          return insertFrame(
            shell,
            selection,
            attributes,
            args.AnchorType ?? RndStdIds.FLY_AT_PARA,
          );
        }
        attributes.Put(size);
        if (htmlMode)
          attributes.Put(
            new SwFormatHoriOrient(0, HoriOrientation.LEFT, RelOrientation.PRINT_AREA),
            true,
          );
        const input = CreateFramePageInputFromSet(
          attributes,
          RndStdIds.FLY_AT_CHAR,
          page,
          canAnchorToFrame,
          htmlMode,
        );
        const generation = shell.GetDocShell().GetContentGeneration();
        try {
          const result = await dialogs.RequestFramePropertiesDialog(
            input,
            WRITER_COMMAND_IDS.insertFrame,
          );
          if (!result) return false;
          try {
            const current = getFrameSelection(shell);
            if (
              current?.node !== node ||
              current.start !== start ||
              current.end !== selection.end ||
              shell.GetDocShell().GetContentGeneration() !== generation
            )
              return false;
            attributes.PutSet(result.attributes);
            return insertFrame(shell, current, attributes, result.anchor);
          } finally {
            result.attributes.Dispose();
          }
        } finally {
          input.wrap.attributes.Dispose();
          input.attributes.Dispose();
        }
      } finally {
        size.Dispose();
        attributes.Dispose();
      }
    },
  };
}

/** Commits one new fly and its optional moved contents. @param shell - Editing shell. @param selection - Admitted source text. @param attributes - New frame's direct items. @param type - Requested anchor. @returns Whether inserted. */
function insertFrame(
  shell: FrameShell,
  selection: FrameSelection,
  attributes: SfxItemSet,
  type: RndStdIds,
): boolean {
  switch (type) {
    case RndStdIds.FLY_AT_PARA:
    case RndStdIds.FLY_AT_CHAR:
      break;
    case RndStdIds.FLY_AS_CHAR:
      if (!selection.node.GetSpaceLeft()) return false;
      break;
    case RndStdIds.FLY_AT_FLY:
      if (!selection.node.FindFlyStartNode()) return false;
      break;
    default:
      return false;
  }
  attributes.Put(new SwFormatAnchor(type), true);
  const action = new SwUndoInsLayFormat(
    selection.node,
    selection.start,
    selection.end - selection.start,
    type,
    shell.CaptureCursorState(),
  );
  return shell.ApplyAction(
    action,
    false,
    /** Executes new-frame allocation within the ordinary Writer mutation transaction. @param context - Native history context. @returns Nothing. */
    (context) => action.Insert(context, attributes),
  );
}
