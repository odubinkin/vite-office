/** @fileoverview Native owned clipboard paste admission and asynchronous browser confirmation. */
import type { ScDocument } from "../../inc/document";
import { scPasteResourcesEnglish } from "../../inc/globstr";
import { InsertDeleteFlags, InsCellCmd, ScPasteFunc } from "../../inc/global";
import { ScRangeList } from "../../inc/rangelst";
import type { PasteCellShift } from "../../source/ui/miscdlgs/inscodlg";
import { HasOccupiedDestination } from "../../source/ui/view/cliputil.ranges";
import { GetMultiRangePasteTargets } from "../../source/ui/view/viewfun3.multirange";
import { GetMultiSourcePasteTarget } from "../../source/ui/view/viewfun3.multisource";
import { GetSingleRangePasteTarget } from "../../source/ui/view/viewfun3.target";
import { calcCellClipboardFlags } from "../../source/ui/view/viewfun3.transfer";
import type { CalcViewController } from "../controller/calc-view-controller";
import type { PasteConfirmation } from "./calc-clipboard-workflow";

/** Options for the native clip-only commands in the Paste Special menu. */
export interface OwnedPasteOptions {
  readonly flags?: InsertDeleteFlags;
  readonly transpose?: boolean;
  readonly asLink?: boolean;
  readonly operation?: ScPasteFunc;
  readonly skipEmpty?: boolean;
  readonly move?: PasteCellShift;
}

/** Routes admitted clipboard phases after resolving the appropriate native warning. @param controller - Active worksheet. @param confirm - Existing browser warning handler. @param clip - In-workbook clipboard. @param doc - Active document. @param current - Revalidates the initiating view after a modal. @param native - Native clip-only options. @returns Whether pasted. */
export async function PasteOwned(
  controller: CalcViewController,
  confirm: (kind: PasteConfirmation) => Promise<boolean>,
  clip: ScDocument,
  doc: ScDocument,
  current: () => boolean,
  native: OwnedPasteOptions = {},
): Promise<boolean> {
  const {
    flags = calcCellClipboardFlags,
    transpose = false,
    asLink = false,
    operation = ScPasteFunc.NONE,
    move = InsCellCmd.INS_NONE,
  } = native;
  if (flags === InsertDeleteFlags.NONE) return false;
  const data = controller.viewData;
  const options = { ...native, flags };
  if (clip.GetClipParam().isMultiRange()) {
    const target = GetMultiSourcePasteTarget(controller.GetViewShell(), clip, transpose);
    if (!target) return false;
    if (
      operation === ScPasteFunc.NONE &&
      flags & InsertDeleteFlags.CONTENTS &&
      HasOccupiedDestination(doc, target.marks, new ScRangeList(target.range), flags) &&
      (!(await confirm("replace")) || !current())
    )
      return false;
    return PasteDocument(controller, clip, options);
  }
  if (data.GetMarkData().IsMultiMarked()) {
    if (move !== InsCellCmd.INS_NONE) return PasteDocument(controller, clip, options);
    const targets = GetMultiRangePasteTargets(controller.GetViewShell(), clip, transpose);
    if (!targets) return false;
    if (
      operation === ScPasteFunc.NONE &&
      flags & InsertDeleteFlags.CONTENTS &&
      HasOccupiedDestination(doc, targets.marks, targets.ranges, flags) &&
      (!(await confirm("replace")) || !current())
    )
      return false;
    return PasteDocument(controller, clip, options);
  }
  if (data.SelectionForbidsPaste(clip)) return false;
  const target = GetSingleRangePasteTarget(data, clip, transpose, asLink, move);
  if (!target) return false;
  if (target.needsConfirmation && (!(await confirm("larger")) || !current())) return false;
  if (target.error) {
    controller.shell.ErrorMessage(target.error);
    return false;
  }
  if (
    move === InsCellCmd.INS_NONE &&
    operation === ScPasteFunc.NONE &&
    flags & InsertDeleteFlags.CONTENTS &&
    HasOccupiedDestination(doc, target.marks, new ScRangeList(target.range), flags) &&
    (!(await confirm("replace")) || !current())
  )
    return false;
  return PasteDocument(controller, clip, options, target.needsConfirmation);
}

/** Pastes a native clip and publishes the resulting selection. @param controller - Active worksheet. @param clip - Actual clipboard document. @param options - Native paste options. @param largerConfirmed - Whether the larger selection question was accepted. @returns Whether applied. */
function PasteDocument(
  controller: CalcViewController,
  clip: ScDocument,
  options: OwnedPasteOptions,
  largerConfirmed = false,
): boolean {
  const { shell } = controller;
  const generation = shell.GetContentGeneration();
  const ok = controller
    .GetViewShell()
    .PasteFromClip(
      options.flags ?? calcCellClipboardFlags,
      clip,
      options.operation,
      options.skipEmpty,
      options.transpose,
      options.asLink,
      options.move,
      InsertDeleteFlags.NONE,
      false,
      largerConfirmed,
    );
  const applied = ok || generation !== shell.GetContentGeneration();
  if (applied) controller.SyncSheetView();
  return applied;
}

/** Applies the original brush without using or changing the system clipboard. @param controller - Active Calc view. @param confirm - Host paste confirmation. @returns Whether attributes were pasted. */
export async function ApplyFormatPaintbrush(
  controller: CalcViewController,
  confirm: (kind: PasteConfirmation) => Promise<boolean>,
): Promise<boolean> {
  const view = controller.GetViewShell();
  const clip = view.GetBrushDocument();
  if (!clip || controller.GetFormatPaintbrushState() === undefined) return false;
  const doc = controller.viewData.GetDocument();
  const locked = view.IsPaintBrushLocked();
  /** Revalidates the source brush after a modal confirmation. @returns Whether it is still the original brush. */
  function current(): boolean {
    return controller.GetViewShell() === view && view.GetBrushDocument() === clip;
  }
  try {
    return await PasteOwned(controller, confirm, clip, doc, current, {
      flags: InsertDeleteFlags.ATTRIB,
    });
  } catch (error) {
    if (current())
      controller.shell.ErrorMessage(
        error instanceof Error ? error.message : scPasteResourcesEnglish.STR_PASTE_ERROR,
      );
    return false;
  } finally {
    if (!locked && current()) controller.CancelFormatPaintbrush();
  }
}
