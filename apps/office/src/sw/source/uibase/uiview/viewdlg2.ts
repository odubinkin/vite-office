/** @fileoverview Writer caption dialog admission and native InsertCaption routing. */
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SvxNumType } from "../../../../editeng/inc/svxenum";
import { RES_KEEP } from "../../../inc/hintids";
import { InsertLabel } from "../../core/doc/doclay";
import type { SwNode, SwTableNode } from "../../core/docnode/node";
import { SwGetSetExpType } from "../../core/fields/expfld";
import { SwUndoInsertLabel } from "../../core/undo/unins";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import type { WriterSlotHandler, WriterViewCommandTarget } from "../../../sdi/swriter";
import {
  ApplySequenceOptions,
  DrawChapterSample,
  GetCaptionCharacterStyles,
  GetSequenceOptions,
  type SwCaptionOptions,
} from "../../ui/frmdlg/cption";
import type { SwWrtShell } from "../wrtsh/wrtsh1";

/** Native section boundary of the active table or text frame. */
type CaptionTarget = Readonly<{ start: SwNode; table?: SwTableNode }>;
const categories = new WeakMap<SwWrtShell, { table?: string; frame?: string }>();
let separator = ": ";
let numberingFirst = false;

/** Captures the actual table or text frame whose label will be inserted. @param shell - Current editing shell. @returns Native caption owner. */
function GetCaptionTarget(shell: SwWrtShell): CaptionTarget | undefined {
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
      const key = owner.table ? "table" : "frame";
      const saved = categories.get(shell) ?? {};
      const category = saved[key] || (owner.table ? "Table" : "Text");
      const fields = doc.getIDocumentFieldsAccess();
      const result = await target.GetDialogController().RequestCaption({
        initial: {
          category,
          caption: "",
          separator,
          numberingFirst,
          numberSeparator: ". ",
          characterStyle: "",
          before: owner.table !== undefined,
          numbering:
            fields.FindSetExpFieldType(category)?.GetSeqFormat() ?? SvxNumType.SVX_NUM_ARABIC,
        },
        table: owner.table !== undefined,
        characterStyles: GetCaptionCharacterStyles(doc),
        /** Reads the sample from the current native sequence. @param name - Category. @returns Chapter sample. */
        chapterSample: (name) => DrawChapterSample(doc, name),
        /** Reads the sequence options on child dialog opening. @param name - Category. @returns Original settings. */
        getSequenceOptions: (name) => GetSequenceOptions(doc, name),
        /** Accepts the native child dialog even if its parent will later be cancelled. @param name - Category. @param options - Accepted child draft. @returns Nothing. */
        applySequenceOptions: (name, options) => {
          if (shell.GetDoc() !== doc || GetCaptionTarget(shell)?.start !== owner.start) return;
          ApplySequenceOptions(doc, name, options);
          numberingFirst = options.numberingFirst;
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
      InsertCaption(shell, owner, result);
      saved[key] = result.category;
      categories.set(shell, saved);
      separator = result.separator;
      return true;
    },
  };
}

/** Applies a Table/Fly caption as one original label history operation. @param shell - Editing shell. @param owner - Captured native target. @param options - Accepted caption. @returns Nothing. */
function InsertCaption(shell: SwWrtShell, owner: CaptionTarget, options: SwCaptionOptions): void {
  const doc = shell.GetDoc();
  const nodes = doc.GetNodes();
  const start = owner.start;
  const boundary = nodes.at(
    options.before
      ? start.GetIndex() + (owner.table ? 0 : 1)
      : start.EndOfSectionIndex() + (owner.table ? 1 : 0),
  );
  const table = options.before ? undefined : owner.table;
  const tableFormat = table?.GetTable().GetFrameFormat();
  const keep = tableFormat?.GetAttrSet().Get(RES_KEEP);
  const changesKeep = keep instanceof SfxBoolItem && !keep.GetValue();
  const afterTable = changesKeep ? table : undefined;
  const format = changesKeep ? tableFormat : undefined;
  const before = shell.CaptureCursorState();
  try {
    doc.RunModelTransaction(
      /** Publishes the new paragraph, field, keep item and repaint together. @returns Nothing. */
      () => {
        const label = InsertLabel(doc, boundary, options, Boolean(owner.table && options.before));
        const undo = doc.GetUndoManager();
        if (undo.DoesUndo())
          undo.AddUndoAction(
            new SwUndoInsertLabel(
              label,
              boundary,
              before,
              afterTable,
              format?.GetAttrSet().GetItemIfSet(RES_KEEP, false)?.Clone() ?? undefined,
            ),
          );
        format?.SetFormatAttr(new SfxBoolItem(RES_KEEP, true));
        doc
          .getIDocumentFieldsAccess()
          .FindSetExpFieldType(options.category)
          ?.SetSeqFormat(options.numbering);
        doc.getIDocumentFieldsAccess().UpdateRefFields();
      },
    );
  } finally {
    before.pendingCharacterItems.Dispose();
  }
}
