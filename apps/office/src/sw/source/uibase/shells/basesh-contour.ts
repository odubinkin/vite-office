/** @fileoverview Writer BaseShell contour dialog selection and Apply dispatch. */
import { convert, Length } from "../../../../o3tl/inc/unit_conversion";
import { WrapTextMode } from "../../../../offapi/com/sun/star/text/WrapTextMode";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import type { SvxContourTarget } from "../../../../svx/source/dialog/contdlg";
import { RES_SURROUND } from "../../../inc/hintids";
import type { WriterSlotHandler, WriterViewCommandTarget } from "../../../sdi/swriter";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { isInProtectedTable } from "../../core/crsr/trvltbl";
import type { SwGrfNode } from "../../core/graphic/ndgrf";
import type { SwWrtShell } from "../wrtsh/wrtsh1";
import { GetGraphicReplacementTarget, ReReadGraphic } from "../wrtsh/wrtsh1-graphic";

/** Reads the native graphic and converts its stored contour to the editing pixel grid. @param shell - Selected Writer editing object. @returns Contour editor target. */
export function GetContourTarget(shell: SwWrtShell): SvxContourTarget<SwGrfNode> | undefined {
  const node = GetGraphicReplacementTarget(shell, true);
  const graphic = node?.GetGraphic();
  if (!node || !graphic || graphic.IsNone()) return undefined;
  const contour = node.GetContourAPI();
  const size = graphic.GetSizePixel();
  const preferred = graphic.GetPrefSize();
  const sx = (size.Width() || preferred.Width() / 15) / (preferred.Width() || 1);
  const sy = (size.Height() || preferred.Height() / 15) / (preferred.Height() || 1);
  return {
    editingObject: node,
    graphic,
    polygons: contour?.pixel
      ? contour.polygons
      : (contour?.polygons.map(
          /** Converts the original physical coordinates. @param ring - Source contour. @returns Device vertices. */
          (ring) =>
            ring.map(
              /** Resolves the preferred graphic metric in pixels. @param point - Original vertex. @returns Pixel vertex. */
              ([x, y]) =>
                [
                  Math.round(convert(x, Length.mm100, Length.twip) * sx),
                  Math.round(convert(y, Length.mm100, Length.twip) * sy),
                ] as const,
            ),
        ) ?? []),
  };
}

/** Routes the original modeless toggle and Apply slots. @returns BaseShell contour slots. */
export function createContourSlots(): readonly WriterSlotHandler<WriterViewCommandTarget>[] {
  return [
    {
      id: WRITER_COMMAND_IDS.contourDialog,
      capabilityId: "CAP-0112",
      /** Allows opening for a graphic and closing from the current text selection. @param view - Active Writer view. @returns Whether available. */
      isEnabled: (view) => {
        const shell = view.GetWrtShell();
        const format = shell.GetSelectedFlyFrame();
        const anchor = format?.GetAnchor().GetAnchorNode();
        if (
          shell.GetViewOptions().IsReadonly() ||
          format?.GetProtect().IsContentProtected() ||
          (anchor &&
            (isInProtectedTable(anchor) ||
              anchor.GetFlyFormat()?.GetProtect().IsContentProtected()))
        )
          return false;
        const selected = GetGraphicReplacementTarget(shell, true);
        return selected ? !selected.GetGraphic().IsNone() : view.GetContourDialog().IsOpen();
      },
      /** Reads modeless-child visibility. @param view - Active Writer view. @returns Checked state. */
      isChecked: (view) => view.GetContourDialog().IsOpen(),
      /** Toggles the modeless child. @param view - Active Writer view. @returns Whether toggled. */
      execute: (view) => view.GetContourDialog().Toggle(GetContourTarget(view.GetWrtShell())),
    },
    {
      id: WRITER_COMMAND_IDS.contourExecute,
      capabilityId: "CAP-0112",
      /** Admits only the object currently being edited. @param view - Active Writer view. @returns Whether Apply is available. */
      isEnabled: (view) => CanApplyContour(view),
      /** Applies geometry through the original surround and selected graphic owners. @param view - Active Writer view. @returns Whether applied. */
      execute: (view) => {
        const shell = view.GetWrtShell();
        const format = shell.GetSelectedFlyFrame();
        const editor = view.GetContourDialog();
        const draft = editor.GetDraft();
        if (!format || !draft || !CanApplyContour(view)) return false;
        const node = draft.editingObject;
        const doc = node.GetDoc();
        const applied = doc.RunModelTransaction(
          /** Enables contour wrapping, writes the authored path and applies a pipette bitmap when present. @returns Whether applied. */
          () => {
            const old = format.GetSurround();
            if (!old.IsContour()) {
              const item = old.Clone();
              const items = new SfxItemSet(doc.GetAttrPool(), [[RES_SURROUND, RES_SURROUND]]);
              try {
                item.SetContour(true);
                if (item.GetSurround() === WrapTextMode.NONE)
                  item.SetSurround(WrapTextMode.PARALLEL);
                items.Put(item);
                if (!shell.SetFlyFrameAttr(items)) return false;
              } finally {
                items.Dispose();
                item.Dispose();
              }
            }
            node.SetContourAPI({ pixel: true, automatic: false, polygons: draft.polygons });
            if (draft.graphicChanges > 0) ReReadGraphic(shell, node, draft.graphic);
            return true;
          },
        );
        if (applied) editor.Applied(draft);
        return applied;
      },
    },
  ];
}

/** Checks the current Writer selection against the child's original editing object. @param view - Active Writer view. @returns Whether the current draft can be applied. */
function CanApplyContour(view: WriterViewCommandTarget): boolean {
  const draft = view.GetContourDialog().GetDraft();
  return (
    !!draft?.changed &&
    GetGraphicReplacementTarget(view.GetWrtShell(), true) === draft.editingObject
  );
}
