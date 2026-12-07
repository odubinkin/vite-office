/** @fileoverview Writer caption dialog admission and native InsertCaption routing. */
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SvxNumType } from "../../../../editeng/inc/svxenum";
import { GetCaptionFlyMarker } from "../../core/doc/doclay-caption";
import { SwGetSetExpType } from "../../core/fields/expfld";
import { InsertLabel, type SwLabelTarget } from "../../core/frmedt/fews";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import type { WriterSlotHandler, WriterViewCommandTarget } from "../../../sdi/swriter";
import {
  ApplySequenceOptions,
  DrawChapterSample,
  GetCaptionCharacterStyles,
  GetSequenceOptions,
  type SwCaptionOptions,
} from "../../ui/frmdlg/cption";
import type { SwCapObjType } from "../config/caption";
import type { SwView } from "./view";
import type { SwWrtShell } from "../wrtsh/wrtsh1";

const categories = new WeakMap<SwWrtShell, { table?: string; frame?: string; graphic?: string }>();
let separator = ": ";

/** Captures the actual table or text frame whose label will be inserted. @param shell - Current editing shell. @returns Native caption owner. */
function GetCaptionTarget(shell: SwWrtShell): SwLabelTarget | undefined {
  if (shell.GetViewOptions().IsReadonly() || shell.HasReadonlySel() || shell.IsTableMode())
    return undefined;
  const node = shell.GetCursor().GetPoint().GetNode();
  const selected = shell.GetSelectedFlyFrame();
  const table = selected ? undefined : shell.IsCursorInTable();
  if (table) return shell.HasReadonlyTableSelection() ? undefined : { start: table, table };
  const frame = selected ?? node.GetFlyFormat();
  const start = frame?.GetContent().GetContentIdx()?.GetNode();
  if (!frame || !start || frame.GetProtect().IsContentProtected()) return undefined;
  const first = start.GetNodes().at(start.GetIndex() + 1);
  if (selected && first.GetGrfNode()) {
    if (
      selected.GetAnchor().GetAnchorId() === RndStdIds.FLY_AS_CHAR &&
      !GetCaptionFlyMarker(selected)
    )
      return undefined;
    return { start, graphic: selected };
  }
  return first.IsTextNode() || first.FindTableNode() === first ? { start } : undefined;
}

/** Connects the original caption slot to the modal controller and view. @param target - Original view owner. @returns Native command handler. */
export function createCaptionSlot(
  target: WriterViewCommandTarget,
): WriterSlotHandler<WriterViewCommandTarget> {
  const shell = target.GetWrtShell();
  return {
    id: WRITER_COMMAND_IDS.insertCaptionDialog,
    capabilityId: "CAP-0137",
    /** Checks native target and protection. @returns Whether available. */
    isEnabled: () => GetCaptionTarget(shell) !== undefined,
    /** Opens the original caption request over the captured object. @returns Whether a caption was inserted. */
    execute: async () => {
      const owner = GetCaptionTarget(shell);
      if (!owner) return false;
      const doc = shell.GetDoc();
      const config = shell.GetView().GetModule().GetInsertConfig();
      const key = owner.table ? "table" : owner.graphic ? "graphic" : "frame";
      const saved = categories.get(shell) ?? {};
      const fields = doc.getIDocumentFieldsAccess();
      const category =
        saved[key] ||
        (owner.table
          ? "Table"
          : owner.graphic
            ? fields.FindSetExpFieldType("Illustration")?.IsUsed()
              ? "Illustration"
              : "Figure"
            : "Text");
      const result = await target.GetDialogController().RequestCaption({
        initial: {
          category,
          caption: "",
          separator,
          numberingFirst: config.IsCaptionOrderNumberingFirst(),
          numberSeparator: ". ",
          characterStyle: "",
          copyAttributes: owner.graphic !== undefined,
          before: owner.table !== undefined,
          numbering:
            fields.FindSetExpFieldType(category)?.GetSeqFormat() ?? SvxNumType.SVX_NUM_ARABIC,
        },
        aboveBelow: owner.table !== undefined || owner.graphic !== undefined,
        characterStyles: GetCaptionCharacterStyles(doc),
        /** Reads the sample from the current native sequence. @param name - Category. @returns Chapter sample. */
        chapterSample: (name) => DrawChapterSample(doc, name),
        /** Reads the sequence options on child dialog opening. @param name - Category. @returns Original settings. */
        getSequenceOptions: (name) => GetSequenceOptions(doc, name),
        /** Accepts the native child dialog even if its parent will later be cancelled. @param name - Category. @param options - Accepted child draft. @returns Nothing. */
        applySequenceOptions: (name, options) => {
          if (shell.GetDoc() !== doc || GetCaptionTarget(shell)?.start !== owner.start) return;
          ApplySequenceOptions(doc, name, options);
          config.SetCaptionOrderNumberingFirst(options.numberingFirst);
        },
        categories: Array.from(
          fields.GetSetExpFieldTypes(),
          /** Projects original category names and sequence status to the dialog. @param type - Native expression master. @returns Dialog entry. */
          (type) => ({
            name: type.GetName(),
            valid: type.GetType() === SwGetSetExpType.Sequence,
            format: type.GetSeqFormat(),
          }),
        ),
      });
      if (
        !result ||
        shell.GetDoc() !== doc ||
        doc.GetNodes().indexOfOrUndefined(owner.start) === undefined
      )
        return false;
      const active = GetCaptionTarget(shell);
      if (active?.start !== owner.start) return false;
      InsertCaption(shell, owner, {
        ...result,
        numberingFirst: config.IsCaptionOrderNumberingFirst(),
      });
      saved[key] = result.category;
      categories.set(shell, saved);
      separator = result.separator;
      return true;
    },
  };
}

/** Applies a caption through the native shell and updates its document sequence. @param shell - Active Writer shell. @param owner - Captured label owner. @param options - Accepted caption. @returns Nothing. */
function InsertCaption(shell: SwWrtShell, owner: SwLabelTarget, options: SwCaptionOptions): void {
  const doc = shell.GetDoc();
  const fields = doc.getIDocumentFieldsAccess();
  doc.RunModelTransaction(
    /** Inserts the native label and refreshes the original sequence fields. @returns Nothing. */
    () => {
      InsertLabel(shell, owner, options);
      fields.FindSetExpFieldType(options.category)?.SetSeqFormat(options.numbering);
      fields.UpdateRefFields();
    },
  );
}

/** Applies the profile's original automatic caption contract after a Writer insertion. @param view - Inserting Writer view. @param type - Inserted object. @returns Whether the object received a caption. */
export function AutoCaption(view: SwView, type: SwCapObjType): boolean {
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const config = view.GetModule().GetInsertConfig();
  if (!config.IsInsWithCaption(doc.GetDocumentSettingManager().get("HTML_MODE"))) return false;
  const options = config.GetCapOption(type);
  if (!options.enabled) return false;
  const owner = GetCaptionTarget(shell);
  if (!owner || (owner.table ? "Table" : owner.graphic ? "Graphic" : "Frame") !== type)
    return false;
  const fields = doc.getIDocumentFieldsAccess();
  if (options.category) {
    const sequence = fields.GetSequenceFieldType(options.category);
    if (sequence.GetType() !== SwGetSetExpType.Sequence) return false;
    sequence.SetOutlineLvl(options.level);
    sequence.SetDelimiter(options.delimiter);
  }
  InsertCaption(shell, owner, {
    ...options,
    before: options.position === 0,
    numberingFirst: config.IsCaptionOrderNumberingFirst(),
    separator: "",
  });
  return true;
}
