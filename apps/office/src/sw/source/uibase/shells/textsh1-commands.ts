/** @fileoverview Keeps native textsh1 command registration under the mandatory source-size limit. */
import { createInsertFrameSlot, createInsertFrameInteractSlot } from "../frmdlg/frmmgr";
import { LANGUAGE_HUNGARIAN } from "../../../../i18nlangtag/inc/lang";
import { NfIndexTableOffset, SvNumFormatType } from "../../../../svl/inc/zforlist";
import { SwDateTimeSubType } from "../../../inc/fldbas";
import { SwPoolFormatId } from "../../../inc/poolfmt";
import { SwFormatPageDesc } from "../../core/attr/fmtpdsc";
import { UseOnPage } from "../../core/layout/pagedesc";
import { FindPageDescByName, GetPageStyleNames } from "../../core/doc/poolfmt-page";
import type { SwDoc } from "../../core/doc/doc";
import { SwStartNodeType } from "../../../inc/ndtyp";
import { SwChapterField } from "../../core/fields/chpfld";
import { SvxBreak, SvxNumType } from "../../../../editeng/inc/svxenum";
import { SwDocInfoSubType, SwDocStatSubType, SwPostItField } from "../../core/fields/docufld";
import { SwJumpEditField } from "../../core/fields/docufld.jumpedit";
import { SwPageNumberField } from "../../core/fields/docufld.pagenumber";
import { SwGetExpField, SwSetExpField } from "../../core/fields/expfld";
import { SwGetRefField } from "../../core/fields/reffld";
import { InsertFieldFromData, SwFieldTypesEnum } from "../fldui/fldmgr";
import { createEditRegionSlots, createInsertRegionSlot } from "../dialog/regionsw";
import { DeleteSections } from "../wrtsh/wrtsh-section";
import { UpdateOneField } from "../../core/edit/edfld";
import { IsProtectedRange } from "../../core/crsr/trvltbl";
import { createWriterHistorySlots } from "./basesh";
import { SfxBoolItem } from "../../../../svl/inc/eitem";
import { SwNumRuleItem } from "../../core/para/paratr";
import { GetNumRuleFromPool, GetParagraphListStyleNames } from "../../core/doc/poolfmt-num";
import { editListStyle } from "../app/docst";
import { putParagraphStyleChanges } from "./txtattr-paragraph";
import { createWriterParagraphDialogInput } from "./textsh1-tabs";
import { createWriterEscapementCommands } from "./txtattr";

import { SfxInt16Item, SfxUInt16Item } from "../../../../svl/source/items/intitem";
import { SfxStringItem } from "../../../../svl/source/items/stritem";
import { FN_NUMBER_NEWSTART, FN_NUMBER_NEWSTART_AT, FN_PARAM_1 } from "../../../inc/cmdid";
import { SwPaM } from "../../core/crsr/pam";
import type { SwTextNode } from "../../core/txtnode/ndtxt";
import {
  SwUndoDeleteBookmark,
  SwUndoInsBookmark,
  SwUndoRenameBookmark,
} from "../../core/undo/unbkmk";
import { ConvertAttrCharToGen, ConvertAttrGenToChar } from "../utlui/uitool";
import {
  SvxBoxInfoItem,
  SvxBoxInfoItemValidFlags,
} from "../../../../editeng/source/items/frmitems";
import { SID_ATTR_BORDER_INNER } from "../../../../svx/inc/svxids";
import { SvxCrossedOutItem } from "../../../../editeng/inc/crossedoutitem";
import {
  RES_BREAK,
  RES_CHRATR_CROSSEDOUT,
  RES_PARATR_NUMRULE,
  WRITER_CHARACTER_WHICH_RANGES,
} from "../../../inc/hintids";
import { SfxItemSet, SfxItemState } from "../../../../svl/inc/itemset";
import { createAttributeToggleItem } from "../../../../sfx2/source/control/bindings";

import type { SfxInterface } from "../../../../sfx2/source/control/objface";
import {
  createWriterInterface,
  getWriterCommandArguments,
  type WriterCharacterCommandArguments,
  type WriterHyperlinkCommandArguments,
  type WriterSlotHandler,
} from "../../../sdi/swriter";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import type { SwTextShell, SwTextShellTarget, WriterParagraphFormatValue } from "./textsh1";
import type {
  WriterDialogController,
  WriterBookmarkDialogResult,
  WriterBreakDialogResult,
  WriterBreakPageStyle,
  WriterPageBreakOptions,
} from "../dialog/writer-dialog-controller";
import type { WriterCharacterFormat } from "../../core/txtnode/ndtxt";
import type { WriterHyperlink } from "../../core/txtnode/fmtatr2";
import { SvxLineSpacingItem } from "../../../../editeng/inc/lspcitem";

import { SvxLRSpaceItem } from "../../../../editeng/inc/lrspitem";
import {
  SID_ATTR_CHAR_FONT,
  SID_ATTR_CHAR_FONTHEIGHT,
  SID_ATTR_CHAR_WIDTH_FIT_TO_LINE,
  SID_ATTR_PARA_LINESPACE,
  SID_ATTR_PARA_LRSPACE,
} from "../../../../editeng/inc/editids";

/** Inserts a native page break and its preceding split as one history group. @param target - Active Writer editing shell. @param shell - Text shell attribute owner. @param result - Accepted optional page style and offset. @returns Whether a page break was inserted. */
export function InsertPageBreak(
  target: SwTextShellTarget,
  shell: Pick<SwTextShell, "CanFormatCharacters" | "SetParagraphItem">,
  result?: WriterPageBreakOptions,
): boolean {
  if (!shell.CanFormatCharacters() || target.GetSelectedFlyFrame()) return false;
  const doc = target.GetDoc();
  const name = result?.pageStyleName;
  const style = name ? FindPageDescByName(doc, name) : undefined;
  const number = result?.pageNumber;
  if (number !== undefined && (!Number.isInteger(number) || number < 0 || number > 65535))
    return false;
  return doc.RunModelTransaction(
    /** Groups the native split and page assignment in one action. @returns Whether a break was inserted. */
    () => {
      const cursor = target.GetCursor();
      const undo = doc.GetUndoManager();
      undo.StartUndo("Insert Page Break");
      try {
        const table = cursor.GetPoint().GetNode().FindTableNode();
        const split = table === null;
        if (split) {
          if (
            cursor.HasMark() &&
            cursor.Start().compare(cursor.End()) !== 0 &&
            !target.DeleteSelection()
          )
            return false;
          if (!target.SplitNode()) return false;
          const state = target.CaptureCursorState();
          try {
            doc.ClearLineNumAttrs(target.GetCursor().GetPoint(), state);
          } finally {
            state.pendingCharacterItems.Dispose();
          }
        }
        const descriptor =
          typeof style === "number"
            ? doc.getIDocumentStylePoolAccess().GetPageDescFromPool(style)
            : style;
        const item = descriptor
          ? new SwFormatPageDesc(descriptor.GetName(), number)
          : new SfxInt16Item(RES_BREAK, SvxBreak.PageBefore);
        try {
          if (!table) return shell.SetParagraphItem(item) || split;
          let outer = table;
          for (
            let parent = outer.StartOfSectionNode().FindTableNode();
            parent;
            parent = outer.StartOfSectionNode().FindTableNode()
          )
            outer = parent;
          const items = new SfxItemSet(doc.GetAttrPool(), [[item.Which(), item.Which()]]);
          try {
            items.Put(item);
            return target.SetTableAttr(items, outer.GetTable());
          } finally {
            items.Dispose();
          }
        } finally {
          item.Dispose();
        }
      } finally {
        undo.EndUndo();
      }
    },
  );
}

/** Lists owned and available pool page styles for Insert Break without creating descriptors. @param doc - Active document. @returns Sorted style options and page-number rules. */
function GetBreakPageStyles(doc: SwDoc): readonly WriterBreakPageStyle[] {
  return [...GetPageStyleNames(doc)]
    .sort(
      /** Sorts style names for selection. @param a - First display name. @param b - Second display name. @returns Locale sort order. */
      (a, b) => a.localeCompare(b),
    )
    .map(
      /** Resolves the native left/right condition without materializing a built-in style. @param name - Style display name. @returns Dialog choice. */
      (name) => {
        const style = FindPageDescByName(doc, name);
        const useOn =
          typeof style !== "number"
            ? (style?.GetUseOn() ?? UseOnPage.All)
            : style === SwPoolFormatId.PAGE_LEFT
              ? UseOnPage.Left
              : style === SwPoolFormatId.PAGE_RIGHT
                ? UseOnPage.Right
                : UseOnPage.All;
        return { name, useOn };
      },
    );
}

/** Applies a bookmark operation using the native mark and history owners. @param target - Active Writer text shell primitives. @param result - Selected bookmark operation. @returns Whether the operation changed Writer. */
export function applyBookmarkOperation(
  target: SwTextShellTarget,
  result: WriterBookmarkDialogResult,
): boolean {
  const document = target.GetDoc();
  const marks = document.GetIDocumentMarkAccess();
  if (result.action === "create")
    return document.RunModelTransaction(
      /** Records the actual generated name and range on the inserted mark. @returns True after insertion. */
      () => {
        const mark = marks.MakeBookmark(target.GetCursor(), result.name);
        document.GetUndoManager().AddUndoAction(new SwUndoInsBookmark(mark));
        document.NotifyModelChange({ kind: "document-modified", modified: true });
        return true;
      },
    );
  const mark = marks.FindMark(result.name);
  if (!mark) return false;
  if (result.action === "remove") return target.ApplyAction(new SwUndoDeleteBookmark(mark));
  if (result.action === "rename")
    return (
      result.name !== result.newName &&
      target.ApplyAction(new SwUndoRenameBookmark(result.name, result.newName))
    );
  const [start, end] = mark.GetMarkStartEnd();
  return target.SetPaM(start, mark.IsExpanded() ? end : undefined);
}

/** Resolves the field allowed by FN_CONVERT_SEL_FIELD GetState. @param shell - Active text-shell target. @returns The attached supported field. */
function getConvertibleField(shell: SwTextShellTarget) {
  if (shell.GetViewOptions().IsReadonly() || IsProtectedRange(shell.GetCursor())) return undefined;
  const hint = shell.GetView().GetWrtShell().GetTextFieldAtCursor();
  const node = hint?.GetTextNode();
  if (!hint || !node) return undefined;
  const field = hint.GetAttr().GetField();
  if (
    field instanceof SwPostItField ||
    field instanceof SwSetExpField ||
    field instanceof SwJumpEditField
  )
    return undefined;
  const headerFooter =
    node.FindStartNodeByType(SwStartNodeType.SwHeaderStartNode) !== null ||
    node.FindStartNodeByType(SwStartNodeType.SwFooterStartNode) !== null;
  return headerFooter &&
    (field instanceof SwPageNumberField ||
      field instanceof SwChapterField ||
      field instanceof SwGetExpField ||
      field instanceof SwGetRefField)
    ? undefined
    : hint;
}

/** Reads the edit-shell language used to choose a new field's standard format. @param node - Current text node. @param cursor - Original edit cursor. @returns Effective language. */
function GetFieldCursorLanguage(node: SwTextNode, cursor: SwPaM): number {
  const offset = cursor.GetPoint().GetContentIndex();
  return node.GetLang(offset > 0 && !cursor.HasMark() ? offset - 1 : offset);
}

/** Inserts a current page number or one of the two page count fields. @param target - Active text shell. @param subtype - Count subtype, absent for the page number. @returns Whether inserted. */
function InsertPageField(target: SwTextShellTarget, subtype?: SwDocStatSubType): boolean {
  const shell = target.GetView().GetWrtShell();
  return InsertFieldFromData(shell, {
    type: subtype === undefined ? SwFieldTypesEnum.PageNumber : SwFieldTypesEnum.DocumentStatistics,
    ...(subtype === undefined ? {} : { subtype }),
    format: SvxNumType.SVX_NUM_PAGEDESC,
  });
}

/** Inserts one live document information field from the standard Field menu. @param target - Active text shell. @param subtype - Original DocInfo subtype and flags. @returns Whether inserted. */
function InsertDocInfoField(target: SwTextShellTarget, subtype: SwDocInfoSubType): boolean {
  const shell = target.GetView().GetWrtShell();
  const cursor = shell.GetCursor();
  const node = cursor.GetPoint().GetNode().GetTextNode();
  if (!node) return false;
  const doc = shell.GetDoc();
  const language = GetFieldCursorLanguage(node, cursor);
  const format = doc.GetNumberFormatter().GetStandardFormat(SvNumFormatType.TEXT, language);
  return InsertFieldFromData(shell, { type: SwFieldTypesEnum.DocumentInfo, subtype, format });
}

/** Inserts an original fixed or live calendar/clock field through the current selection. @param target - Active text shell target. @param subtype - Original date/time flags. @returns Whether the field was inserted. */
function InsertDateTimeField(target: SwTextShellTarget, subtype: SwDateTimeSubType): boolean {
  const shell = target.GetView().GetWrtShell();
  const cursor = shell.GetCursor();
  const point = cursor.GetPoint();
  const node = point.GetNode().GetTextNode();
  if (!node) return false;
  const offset = point.GetContentIndex();
  const document = shell.GetDoc();
  const isDate = (subtype & SwDateTimeSubType.Date) !== 0;
  const formatter = document.GetNumberFormatter();
  const language = node.GetLang(offset);
  const format =
    isDate && language === LANGUAGE_HUNGARIAN
      ? formatter.GetFormatIndex(NfIndexTableOffset.NF_DATE_SYSTEM_LONG, language)
      : formatter.GetStandardFormat(
          isDate ? SvNumFormatType.DATE : SvNumFormatType.TIME,
          GetFieldCursorLanguage(node, cursor),
        );
  return InsertFieldFromData(shell, {
    type: isDate ? SwFieldTypesEnum.Date : SwFieldTypesEnum.Time,
    subtype: subtype & SwDateTimeSubType.Fixed ? 0 : 1,
    format,
  });
}

/** Creates the active SwWrtShell command registry. @param target - Persistent Writer editing shell. @param dialogController - Writer-owned dialog lifecycle. @param annotation - Original annotation slots. @param editShell - Native selection measurement. @returns Validated immutable descriptors. */
export function createWriterTextCommandRegistry(
  target: SwTextShell,
  dialogController: WriterDialogController,
  annotation: readonly WriterSlotHandler<SwTextShell>[],
  editShell: SwTextShellTarget,
): SfxInterface<SwTextShell> {
  const fieldDialog =
    /** Resolves the Fields child after the view creates its editing shell. @returns Fields child. */ () =>
      editShell.GetView().GetFieldDialog();
  const canToggleFields =
    /** Protects the modeless child while a modal request is active. @returns Whether enabled. */ () =>
      dialogController.GetSnapshot() === undefined && fieldDialog().CanInsert();

  /** Binds a field slot to its native factory and protected-cursor state. @param id - Original command URL. @param insert - Field insertion handler. @param subtype - Field subtype. @returns Descriptor. */
  function fieldSlot<Subtype>(
    id: string,
    insert: (target: SwTextShellTarget, subtype: Subtype) => boolean,
    subtype: Subtype,
  ): WriterSlotHandler<SwTextShell> {
    return {
      id,
      capabilityId: "CAP-0111",
      /** Inserts the requested native field. @returns Whether inserted. */
      execute: () => insert(editShell, subtype),
      /** Restricts field insertion to writable text. @returns Whether enabled. */
      isEnabled: () =>
        !editShell.GetViewOptions().IsReadonly() && !IsProtectedRange(editShell.GetCursor()),
    };
  }
  const active =
    /** Reads the currently targeted paragraph. @returns Active paragraph projection. */ (): ReturnType<
      SwTextShell["GetActiveParagraph"]
    > => target.GetActiveParagraph();
  /** Mirrors SwOnProtectedCursor for text slots in _textsh.sdi. @returns Whether editing is available. */
  const canEditText = () => target.CanFormatCharacters();
  const characterCommand =
    /** Creates one direct-character command descriptor. @param id - Stable ID. @param format - Character attribute. @returns Command descriptor. */
    (id: string, format: WriterCharacterFormat) => ({
      capabilityId: "CAP-0109" as const,
      isEnabled: canEditText,
      /** Toggles direct formatting through the editing shell. @returns Whether content changed. */
      execute: (): boolean => target.ToggleCharacterFormat(format),
      id,
      /** Reads the selection-aware toggle value. @returns Current checked state. */
      isChecked: (): boolean => target.GetCharacterFormatState(format) === "on",
      /** Reports a mixed direct-format selection. @returns True when selected text has both values. */
      isMixed: (): boolean => target.GetCharacterFormatState(format) === "mixed",
    });
  /** Opens Execute's paragraph dialog branch for the original requesting slot. @param commandId - Native originating slot. @returns Whether accepted formatting changed. */
  function openParagraphDialog(commandId: string): Promise<boolean> {
    const active = target.GetActiveParagraph();
    const doc = active.GetDoc();
    const initial = target.GetParagraphFormat();
    return dialogController
      .RequestParagraphDialog(
        commandId,
        initial,
        target.IsPaintLineNumbers(),
        target.GetPageStyleNames(),
        createWriterParagraphDialogInput(target),
        GetParagraphListStyleNames(doc),
        active.GetTextFormatColl().IsAssignedToListLevelOfOutlineStyle(),
        /** Opens the selected named style through the document style command owner. @param name - Style UI name. @returns Nested template request. */
        (name) => editListStyle(doc, name),
      )
      .then(
        /** Applies accepted dialog data through Writer owners. @param result - Accepted value or cancellation. @returns Whether changed. */
        (result) => {
          if (result === undefined) return false;
          const output = result.pageItems?.Clone();
          const restartItem = output?.GetItemIfSet(FN_NUMBER_NEWSTART, false);
          const startItem = output?.GetItemIfSet(FN_NUMBER_NEWSTART_AT, false);
          const restart = restartItem instanceof SfxBoolItem ? restartItem.GetValue() : undefined;
          const start = startItem instanceof SfxUInt16Item ? startItem.GetValue() : undefined;
          output?.ClearItem(FN_NUMBER_NEWSTART);
          output?.ClearItem(FN_NUMBER_NEWSTART_AT);
          const rule = output?.GetItemIfSet(RES_PARATR_NUMRULE, false);
          const undo = doc.GetUndoManager();
          const current = target.GetActiveParagraph();
          const autoStyle = current.GetTextFormatColl();
          const automatic = autoStyle.IsAutoUpdateOnDirectFormat()
            ? new SfxItemSet(doc.GetAttrPool(), autoStyle.GetAttrSet().GetRanges())
            : undefined;
          undo.StartUndo("Paragraph Formatting");
          try {
            let changed = false;
            if (rule instanceof SwNumRuleItem) {
              const name = rule.GetValue();
              if (name === "") changed = editShell.DelNumRules();
              else if (!GetNumRuleFromPool(doc, name)) output?.ClearItem(RES_PARATR_NUMRULE);
            }
            if (automatic) {
              if (output) automatic.PutSet(output);
              putParagraphStyleChanges(
                current.GetSwAttrSet(),
                initial,
                result.paragraphFormat,
                automatic,
              );
            }
            const formatted =
              result.paragraphFormatChanged === false
                ? target.SetParagraphItems(output?.entries() ?? [])
                : target.ApplyParagraphFormat(result.paragraphFormat, output);
            changed = formatted || changed;
            if (automatic) changed = target.AutoUpdatePara(automatic) || changed;
            if (!(rule instanceof SwNumRuleItem && rule.GetValue() === "")) {
              if (restart !== undefined) {
                changed = editShell.SetNumRuleStart(restart) || changed;
                changed = editShell.SetNodeNumStart(start ?? 0xffff) || changed;
              } else if (start !== undefined) {
                changed = editShell.SetNodeNumStart(start) || changed;
                changed = editShell.SetNumRuleStart(false) || changed;
              }
            }
            return target.SetPaintLineNumbers(result.paintLineNumbers) || changed;
          } finally {
            undo.EndUndo();
            output?.Dispose();
            automatic?.Dispose();
          }
        },
      );
  }
  /** Opens the original standard Character dialog over Writer's current selection. @param command - Original slot. @param initialPage - Original notebook page. @returns Whether selected text changed. */
  async function openCharacterDialog(command: string, initialPage?: string): Promise<boolean> {
    const document = target.GetActiveParagraph().GetDoc();
    const input = new SfxItemSet(document.GetAttrPool(), [
      ...WRITER_CHARACTER_WHICH_RANGES,
      [SID_ATTR_BORDER_INNER, SID_ATTR_BORDER_INNER],
      [SID_ATTR_CHAR_WIDTH_FIT_TO_LINE, SID_ATTR_CHAR_WIDTH_FIT_TO_LINE],
    ]);
    target.GetTextCtrlState(input);
    const fit = editShell.GetScalingOfSelectedText();
    if (fit !== undefined) input.Put(new SfxUInt16Item(SID_ATTR_CHAR_WIDTH_FIT_TO_LINE, fit), true);
    ConvertAttrCharToGen(input);
    const border = new SvxBoxInfoItem(SID_ATTR_BORDER_INNER);
    border.SetDist(true);
    border.SetMinDist(true);
    border.SetDefDist(28);
    border.SetValid(SvxBoxInfoItemValidFlags.DISABLE);
    input.Put(border, true);
    const selection: SwPaM[] = [];
    for (const range of target.GetCharacterDialogSelection().GetRingContainer()) {
      const copy = new SwPaM(
        range.GetPoint(),
        range.HasMark() ? range.GetMark() : undefined,
        selection[0],
      );
      selection.push(copy);
    }
    try {
      const output = await dialogController.RequestCharacterDialog(
        command,
        input,
        "standard",
        initialPage,
      );
      if (!output) return false;
      try {
        if (
          !output.Count() ||
          target.GetActiveParagraph().GetDoc() !== document ||
          !target.CanFormatCharacters()
        )
          return false;
        output.ClearItem(SID_ATTR_BORDER_INNER);
        if (!output.Count()) return false;
        ConvertAttrGenToChar(output, input);
        return target.ExecTextCtrl(output, selection[0]);
      } finally {
        output.Dispose();
      }
    } finally {
      input.Dispose();
      for (const range of selection) range.Dispose();
    }
  }

  /** Reads original complete strikeout item state through the native UI/core boundary. @returns Independent item set. */
  function strikeoutState(): SfxItemSet {
    const state = new SfxItemSet(target.GetActiveParagraph().GetDoc().GetAttrPool(), [
      [RES_CHRATR_CROSSEDOUT, RES_CHRATR_CROSSEDOUT],
    ]);
    target.GetTextCtrlState(state);
    return state;
  }
  return createWriterInterface([
    ...createEditRegionSlots(editShell, dialogController),
    createInsertRegionSlot(editShell, dialogController),
    {
      id: WRITER_COMMAND_IDS.deleteSections,
      capabilityId: "CAP-0123",
      /** Applies the native prefix argument to section-format deletion. @param _context - Active text shell. @param args - Original request arguments. @returns Whether any section was removed. */
      execute: (_context, args) => {
        const item = args.find(
          /** Finds the native SectionNamePrefix argument. @param candidate - Request pool item. @returns Whether it holds the prefix. */
          (candidate): candidate is SfxStringItem =>
            candidate instanceof SfxStringItem && candidate.Which() === FN_PARAM_1,
        );
        return DeleteSections(editShell, item?.GetValue() ?? "");
      },
      /** Checks the document editability for section-format changes. @returns Whether the command can be dispatched. */
      isEnabled: () => !editShell.GetViewOptions().IsReadonly(),
    },
    {
      id: WRITER_COMMAND_IDS.insertFormula,
      capabilityId: "CAP-0137",
      /** Toggles the child bar or applies the native Formula string. @param _context - Text shell. @param items - Original request items. @returns Whether handled. */
      execute: (_context, items) => editShell.GetView().GetInputWindow().Execute(items),
      /** Admits writable text and table contexts. @returns Whether available. */
      isEnabled: () => {
        const input = editShell.GetView().GetInputWindow();
        return input.GetSnapshot() !== undefined || input.CanInsert();
      },
    },
    ...annotation,
    ...createWriterEscapementCommands(target),
    ...(
      [
        [WRITER_COMMAND_IDS.fontDialog, undefined],
        [WRITER_COMMAND_IDS.fontEffectsDialog, "fonteffects"],
        [WRITER_COMMAND_IDS.fontPositionDialog, "position"],
      ] as const
    ).map<WriterSlotHandler<SwTextShell>>(
      /** Routes the three body Character slots through the native text shell. @param entry - Original slot and page override. @returns Slot handler. */
      ([id, fixedPage]) => ({
        id,
        /** Opens the requested standard Character page. @param _context - Bound text shell. @param args - Optional Page item. @returns Whether changed. */
        execute: (_context, args) => {
          const page = args.find(
            /** Finds the original Page parameter. @param item - Request item. @returns Whether it selects a page. */
            (item): item is SfxStringItem =>
              item instanceof SfxStringItem && item.Which() === FN_PARAM_1,
          );
          return openCharacterDialog(id, fixedPage ?? page?.GetValue());
        },
        /** Observes native text editability. @returns Whether enabled. */
        isEnabled: canEditText,
      }),
    ),
    ...([true, false] as const).map(
      /** Original distinct Grow/Shrink slots share native execute/state logic. @param grow - Native grow direction. @returns Original handler. */ (
        grow,
      ) => ({
        capabilityId: "CAP-0109" as const,
        id: grow ? ".uno:Grow" : ".uno:Shrink",
        /** Executes actual shell range processing. @returns Whether changed. */ execute: () =>
          target.ChangeFontSize(grow),
        /** Retains native exact-bound disabling. @returns Enabled. */ isEnabled: () =>
          canEditText() && target.CanChangeFontSize(grow),
      }),
    ),
    {
      capabilityId: "CAP-0125",
      id: WRITER_COMMAND_IDS.paragraphMargins,
      /** Executes the native typed item path without opening a dialog. @param context - Bound text shell. @param args - Actual request items. @returns Whether changed. */
      execute: (context, args): boolean | Promise<boolean> => {
        const item = args.find(
          /** Resolves the native indent argument. @param item - Actual request item. @returns Whether this slot. */
          (item) => item.Which() === SID_ATTR_PARA_LRSPACE,
        );
        return item instanceof SvxLRSpaceItem
          ? context.ApplyParagraphLRSpace(item)
          : openParagraphDialog(WRITER_COMMAND_IDS.paragraphMargins);
      },
      /** Reads uniform native indent state. @returns Independent slot item or mixed state. */
      getStateValue: () => target.GetParagraphLRSpace(),
      /** Reports invalid aggregate state. @returns Whether the selection differs. */
      isMixed: () => target.GetParagraphLRSpace() === undefined,
    },
    ...(["bullet", "numbered", "none"] as const).map(
      /** Creates one list-kind command owned by listsh. @param kind - Requested list kind. @returns Descriptor. */ (
        kind,
      ) => {
        const id = {
          bullet: WRITER_COMMAND_IDS.unorderedList,
          none: WRITER_COMMAND_IDS.removeBullets,
          numbered: WRITER_COMMAND_IDS.orderedList,
        }[kind];
        return {
          capabilityId: "CAP-0105" as const,
          isEnabled: canEditText,
          execute:
            /** Applies or toggles the captured list kind. @returns Whether changed. */ (): boolean =>
              target.SetParagraphListKind(
                kind !== "none" && target.GetListKind() === kind ? "none" : kind,
              ),
          id,
          isChecked: /** Reads active list kind. @returns Checked state. */ (): boolean =>
            target.GetListKind() === kind,
        };
      },
    ),
    {
      capabilityId: "CAP-0105" as const,
      execute:
        /** Joins the selected list to the nearest earlier one. @returns Whether changed. */ () =>
          target.ContinueNumbering(),
      id: WRITER_COMMAND_IDS.continueNumbering,
      isEnabled:
        /** Reads native preceding-list search availability. @returns Whether eligible. */ () =>
          target.CanContinueNumbering(),
    },
    {
      id: WRITER_COMMAND_IDS.updateSelectedField,
      capabilityId: "CAP-0111",
      /** Updates the active field through the original edit shell. @returns Whether a field was updated. */
      execute: () => UpdateOneField(editShell.GetView().GetWrtShell()),
      /** Admits a writable single field at the shell cursor. @returns Whether enabled. */
      isEnabled: () =>
        !editShell.GetViewOptions().IsReadonly() &&
        !IsProtectedRange(editShell.GetCursor()) &&
        editShell.GetView().GetWrtShell().GetTextFieldAtCursor() !== undefined,
    },
    {
      id: WRITER_COMMAND_IDS.convertSelectedField,
      capabilityId: "CAP-0111",
      /** Converts the live field through the original document command. @returns Whether converted. */
      execute: () => {
        const hint = getConvertibleField(editShell);
        const shell = editShell.GetView().GetWrtShell();
        if (!hint) return false;
        return shell.RunNotificationTransaction(
          /** Groups the model and shell cursor notifications for the field conversion. @returns Whether converted. */ () => {
            const changed = shell
              .GetDoc()
              .ConvertFieldToText(
                hint,
                /** Reads the active registered cursor for the undo boundary. @returns Current cursor. */ () =>
                  shell.CaptureCursorState(),
              );
            if (changed) shell.NotifySelectionChanged();
            return changed;
          },
        );
      },
      /** Reads the native selected field kind and section restrictions. @returns Whether enabled. */
      isEnabled: () => getConvertibleField(editShell) !== undefined,
    },
    ...[WRITER_COMMAND_IDS.insertField, WRITER_COMMAND_IDS.insertFieldCtrl].map(
      /** Binds the native menu and toolbox slots to the same modeless child. @param id - Original slot URL. @returns Slot descriptor. */ (
        id,
      ): WriterSlotHandler<SwTextShell> => ({
        id,
        capabilityId: "CAP-0111",
        execute: /** Toggles the Fields child. @returns Whether handled. */ () =>
          fieldDialog().Toggle(),
        isEnabled: canToggleFields,
        isChecked: /** Reads the modeless child state. @returns Whether open. */ () =>
          fieldDialog().IsOpen(),
      }),
    ),
    {
      id: WRITER_COMMAND_IDS.insertReferenceField,
      capabilityId: "CAP-0111",
      execute:
        /** Shows the Cross-references page in the native Fields child. @returns Whether shown. */ () =>
          fieldDialog().ShowReferencePage(),
      isEnabled: /** Admits the reference notebook in text mode. @returns Whether enabled. */ () =>
        canToggleFields() && fieldDialog().HasFunctionsPage(),
    },
    {
      id: WRITER_COMMAND_IDS.editField,
      capabilityId: "CAP-0111",
      execute: /** Opens the selected field's editor. @returns Whether the field changed. */ () =>
        fieldDialog().Edit(dialogController),
      isEnabled:
        /** Admits a writable supported field at the cursor. @returns Whether enabled. */ () =>
          canToggleFields() && fieldDialog().CanEdit(),
    },
    fieldSlot(WRITER_COMMAND_IDS.insertPageNumberField, InsertPageField, undefined),
    fieldSlot(WRITER_COMMAND_IDS.insertPageCountField, InsertPageField, SwDocStatSubType.Page),
    fieldSlot(
      WRITER_COMMAND_IDS.insertPageCountInRangeField,
      InsertPageField,
      SwDocStatSubType.PageRange,
    ),
    fieldSlot(
      WRITER_COMMAND_IDS.insertDateField,
      InsertDateTimeField,
      SwDateTimeSubType.Date | SwDateTimeSubType.Fixed,
    ),
    fieldSlot(WRITER_COMMAND_IDS.insertDateFieldVar, InsertDateTimeField, SwDateTimeSubType.Date),
    fieldSlot(
      WRITER_COMMAND_IDS.insertTimeField,
      InsertDateTimeField,
      SwDateTimeSubType.Time | SwDateTimeSubType.Fixed,
    ),
    fieldSlot(WRITER_COMMAND_IDS.insertTimeFieldVar, InsertDateTimeField, SwDateTimeSubType.Time),
    fieldSlot(WRITER_COMMAND_IDS.insertTitleField, InsertDocInfoField, SwDocInfoSubType.Title),
    fieldSlot(
      WRITER_COMMAND_IDS.insertAuthorField,
      InsertDocInfoField,
      SwDocInfoSubType.Create | SwDocInfoSubType.SubAuthor,
    ),
    fieldSlot(WRITER_COMMAND_IDS.insertTopicField, InsertDocInfoField, SwDocInfoSubType.Subject),
    ...createWriterHistorySlots(target),
    {
      id: WRITER_COMMAND_IDS.strikeout,
      capabilityId: "CAP-0109",
      isEnabled: canEditText,
      /** Uses the original enum-bool toggle preparation and complete typed request. @param context - Native shell. @param args - Request items. @returns Whether selected text changed. */
      execute: (context, args) => {
        const supplied = args.find(
          /** Resolves the original character item. @param item - Request item. @returns Match. */
          (item) => item.Which() === RES_CHRATR_CROSSEDOUT,
        );
        const item =
          supplied ??
          createAttributeToggleItem(
            strikeoutState(),
            RES_CHRATR_CROSSEDOUT,
            SvxCrossedOutItem.CreateDefault,
          );
        if (!(item instanceof SvxCrossedOutItem)) return false;
        const items = new SfxItemSet(strikeoutState().GetPool(), [
          [RES_CHRATR_CROSSEDOUT, RES_CHRATR_CROSSEDOUT],
        ]);
        items.Put(item);
        return context.ExecTextCtrl(items);
      },
      /** Publishes the original complete enum item. @returns Independent item or mixed state. */
      getStateValue: () => strikeoutState().GetItemIfSet(RES_CHRATR_CROSSEDOUT, false),
      /** Reads the native bool interface without collapsing mixed enums. @returns Checked state. */
      isChecked: () =>
        (
          strikeoutState().GetItemIfSet(RES_CHRATR_CROSSEDOUT, false) as
            SvxCrossedOutItem | undefined
        )?.GetBoolValue() ?? false,
      /** Reports exact enum disagreement. @returns Whether mixed. */
      isMixed: () =>
        strikeoutState().GetItemState(RES_CHRATR_CROSSEDOUT, false) === SfxItemState.INVALID,
    },
    characterCommand(WRITER_COMMAND_IDS.bold, "bold"),
    characterCommand(WRITER_COMMAND_IDS.italic, "italic"),
    characterCommand(WRITER_COMMAND_IDS.underline, "underline"),
    characterCommand(WRITER_COMMAND_IDS.underlineSingle, "underline"),
    {
      capabilityId: "CAP-0135",
      /** Applies dialog hyperlink data to the current selection or caret. @param _context - Bound shell. @param arguments_ - Dialog payload. @returns Whether content changed. */
      execute: (_context, arguments_: unknown): boolean | Promise<boolean> => {
        const args = getWriterCommandArguments<WriterHyperlinkCommandArguments>(arguments_);
        if (args?.hyperlink !== undefined) return target.SetHyperlink(args.hyperlink, args.text);
        const initialHyperlink = target.GetHyperlinkAtCursor();
        return dialogController
          .RequestHyperlinkDialog(WRITER_COMMAND_IDS.hyperlinkDialog, initialHyperlink)
          .then(
            /** Applies only an accepted controller result. @param result - Typed dialog fields or cancellation. @returns Whether Writer changed. */ (
              result,
            ) =>
              result === undefined
                ? false
                : target.SetHyperlink(
                    result.hyperlink,
                    initialHyperlink === undefined ? result.text : undefined,
                  ),
          );
      },
      /** Exposes current hyperlink metadata to the dialog presenter. @returns Hyperlink or undefined. */
      getStateValue: (): WriterHyperlink | undefined => target.GetHyperlinkAtCursor(),
      id: WRITER_COMMAND_IDS.hyperlinkDialog,
    },
    {
      capabilityId: "CAP-0135",
      /** Replaces the current hyperlink using dialog data. @param _context - Bound shell. @param arguments_ - Dialog payload. @returns Whether changed. */
      execute: (_context, arguments_: unknown): boolean | Promise<boolean> => {
        if (!target.PrepareEditHyperlink()) return false;
        const args = getWriterCommandArguments<WriterHyperlinkCommandArguments>(arguments_);
        if (args?.hyperlink !== undefined) return target.SetHyperlink(args.hyperlink);
        return dialogController
          .RequestHyperlinkDialog(WRITER_COMMAND_IDS.editHyperlink, target.GetHyperlinkAtCursor())
          .then(
            /** Applies only an accepted controller result. @param result - Typed dialog fields or cancellation. @returns Whether Writer changed. */ (
              result,
            ) => (result === undefined ? false : target.SetHyperlink(result.hyperlink)),
          );
      },
      /** Reads current hyperlink metadata for dialog initialization. @returns Hyperlink or undefined. */
      getStateValue: (): WriterHyperlink | undefined => target.GetHyperlinkAtCursor(),
      id: WRITER_COMMAND_IDS.editHyperlink,
      /** Uses native current SET or beginning-of-link Default lookup. @returns Whether enabled. */
      isEnabled: (): boolean => target.CanEditHyperlink(),
    },
    ...[WRITER_COMMAND_IDS.insertBookmark, WRITER_COMMAND_IDS.editBookmark].map(
      /** Maps the two original bookmark slots onto the shared dialog. @param id - Native command URL. @returns Text-shell command handler. */
      (id): WriterSlotHandler<SwTextShell> => ({
        capabilityId: "CAP-0113",
        /** Opens the native bookmark dialog or applies the admitted typed operation. @param _context - Bound shell. @param arguments_ - Native initial bookmark name or direct operation. @returns Operation result. */
        execute: (_context, arguments_: unknown): boolean | Promise<boolean> => {
          const args = getWriterCommandArguments<{
            Bookmark?: string;
            bookmark?: WriterBookmarkDialogResult;
          }>(arguments_);
          if (args?.bookmark !== undefined) return target.ApplyBookmarkOperation(args.bookmark);
          const names = target.GetBookmarkNames();
          const selected =
            id === WRITER_COMMAND_IDS.editBookmark ? args?.Bookmark : target.GetBookmarkAtCursor();
          return dialogController
            .RequestBookmarkDialog(
              id,
              names,
              selected !== undefined && names.includes(selected) ? selected : undefined,
            )
            .then(
              /** Applies an accepted bookmark action. @param result - Dialog result. @returns Whether changed. */
              (result) => (result === undefined ? false : target.ApplyBookmarkOperation(result)),
            );
        },
        id,
      }),
    ),
    {
      capabilityId: "CAP-0112",
      /** Opens Insert Break and inserts a hard page break after acceptance. @param _context - Bound shell. @param arguments_ - Optional direct break kind. @returns Operation result. */
      execute: (_context, arguments_: unknown): boolean | Promise<boolean> => {
        const args = getWriterCommandArguments<WriterBreakDialogResult>(arguments_);
        if (args?.breakKind === "page") return target.InsertHardPageBreak(args);
        if (args?.breakKind === "line") return editShell.InsertLineBreak();
        const document = editShell.GetDoc();
        return dialogController
          .RequestBreakDialog(WRITER_COMMAND_IDS.insertBreak, GetBreakPageStyles(document))
          .then(
            /** Applies the accepted break to the same document. @param result - Dialog result. @returns Whether changed. */
            (result) => {
              if (!result || editShell.GetDoc() !== document || !canEditText()) return false;
              return result.breakKind === "line"
                ? editShell.InsertLineBreak()
                : target.InsertHardPageBreak(result);
            },
          );
      },
      id: WRITER_COMMAND_IDS.insertBreak,
      isEnabled: canEditText,
    },
    {
      capabilityId: "CAP-0112",
      /** Inserts a line break directly from More Breaks. @returns Whether inserted. */
      execute: (): boolean => editShell.InsertLineBreak(),
      id: WRITER_COMMAND_IDS.insertLineBreak,
      isEnabled: canEditText,
    },
    createInsertFrameSlot(editShell, dialogController),
    createInsertFrameInteractSlot(editShell),
    {
      capabilityId: "CAP-0112",
      /** Inserts the upstream direct page break without opening the break dialog. @returns Whether inserted. */
      execute: (): boolean => target.InsertHardPageBreak(),
      id: WRITER_COMMAND_IDS.insertPageBreak,
      isEnabled: canEditText,
    },
    {
      capabilityId: "CAP-0135",
      /** Removes hyperlink metadata from the current selected link. @returns Whether changed. */
      execute: (): boolean => target.RemoveHyperlink(),
      id: WRITER_COMMAND_IDS.removeHyperlink,
      /** Enables removal only for a uniform selected or caret link. @returns Whether enabled. */
      isEnabled: (): boolean => target.CanRemoveHyperlink(),
    },
    {
      capabilityId: "CAP-0109",
      /** Applies a selected font. @param _context - Bound shell. @param arguments_ - Font arguments. @returns Whether changed. */
      execute: (_context, arguments_: unknown): boolean => {
        const args = getWriterCommandArguments<WriterCharacterCommandArguments>(arguments_);
        return args?.fontFamily === undefined ? false : target.SetFontFamily(args.fontFamily);
      },
      /** Reads the uniform selection value. @returns Display value or undefined for mixed formatting. */
      getStateValue: () => target.GetTextFontCtrlState(SID_ATTR_CHAR_FONT),
      isEnabled: canEditText,
      id: WRITER_COMMAND_IDS.fontName,
    },
    {
      capabilityId: "CAP-0109",
      /** Applies a selected font height. @param _context - Bound shell. @param arguments_ - Font arguments. @returns Whether changed. */
      execute: (_context, arguments_: unknown): boolean => {
        const args = getWriterCommandArguments<WriterCharacterCommandArguments>(arguments_);
        return args?.fontSizePt === undefined ? false : target.SetFontSize(args.fontSizePt);
      },
      /** Reads the uniform selection value. @returns Display value or undefined for mixed formatting. */
      getStateValue: () => target.GetTextFontCtrlState(SID_ATTR_CHAR_FONTHEIGHT),
      isEnabled: canEditText,
      id: WRITER_COMMAND_IDS.fontHeight,
    },
    ...(["color", "highlight"] as const).map(
      /** Creates one character color slot. @param property - Foreground or highlight. @returns Slot descriptor. */
      (property) => ({
        capabilityId: "CAP-0109" as const,
        /** Applies the requested color through SwTextShell. @param _context - Bound shell. @param arguments_ - Color argument. @returns Whether changed. */
        execute: (_context: SwTextShell, arguments_: unknown): boolean => {
          const color = getWriterCommandArguments<Readonly<{ color?: string }>>(arguments_)?.color;
          return color === undefined ? false : target.SetCharacterColor(property, color);
        },
        /** Reads the current color slot value. @returns Color or automatic marker. */
        getStateValue: (): string => target.GetCharacterColor(property),
        isEnabled: canEditText,
        id: property === "color" ? WRITER_COMMAND_IDS.color : WRITER_COMMAND_IDS.charBackColor,
      }),
    ),
    {
      capabilityId: "CAP-0125",
      /** Original typed line-spacing request copies the complete native item. Legacy percent requests retain their existing adapter. @param _context - Bound shell. @param arguments_ - Actual request items. @returns Whether changed. */
      execute: (_context, arguments_): boolean => {
        const item = arguments_.find(
          /** Finds the native line-spacing slot. @param candidate - Request item. @returns Whether mapped. */
          (candidate) =>
            active().GetDoc().GetAttrPool().GetWhichIDFromSlotID(candidate.Which()) ===
            active().GetDoc().GetAttrPool().GetWhichIDFromSlotID(SID_ATTR_PARA_LINESPACE),
        );
        if (item instanceof SvxLineSpacingItem) return target.ApplyLineSpacing(item);
        const percent =
          getWriterCommandArguments<Readonly<{ percent?: number }>>(arguments_)?.percent;
        return percent === undefined ? false : target.SetLineSpacingPercent(percent);
      },
      /** Reads native item state without discarding nonproportional modes. @returns Complete item or mixed. */
      getStateValue: () => target.GetLineSpacing(),
      /** Original invalid aggregate has no uniform item. @returns Whether mixed. */
      isMixed: () => target.GetLineSpacing() === undefined,
      isEnabled: canEditText,
      id: WRITER_COMMAND_IDS.lineSpacing,
    },
    {
      capabilityId: "CAP-0125",
      /** Opens the native paragraph dialog. @returns Whether accepted formatting changed. */
      execute: () => openParagraphDialog(WRITER_COMMAND_IDS.paragraphDialog),
      /** Exposes current paragraph values to bindings. @returns Current format. */
      getStateValue: (): WriterParagraphFormatValue => target.GetParagraphFormat(),
      isEnabled: canEditText,
      id: WRITER_COMMAND_IDS.paragraphDialog,
    },
    ...(["left", "center", "right", "justify"] as const).map(
      /** Creates one paragraph-alignment descriptor. @param alignment - Supported alignment. @returns Command descriptor. */
      (alignment) => ({
        capabilityId: "CAP-0112" as const,
        isEnabled: canEditText,
        /** Applies the captured alignment. @returns Whether content changed. */
        execute: (): boolean => target.SetParagraphAlignment(alignment),
        id: {
          center: WRITER_COMMAND_IDS.alignCenter,
          justify: WRITER_COMMAND_IDS.alignJustify,
          left: WRITER_COMMAND_IDS.alignLeft,
          right: WRITER_COMMAND_IDS.alignRight,
        }[alignment],
        /** Compares the uniform alignment with this command. @returns Checked state. */
        isChecked: (): boolean => target.IsParagraphAlignment(alignment) === true,
        /** Reports the invalid adjustment state for a heterogeneous selection. @returns Whether mixed. */
        isMixed: (): boolean => target.IsParagraphAlignment(alignment) === undefined,
      }),
    ),
    ...([true, false] as const).map(
      /** Creates one context-sensitive text-shell indent descriptor. @param increase - Whether indentation increases. @returns Command descriptor. */ (
        increase,
      ) => ({
        capabilityId: "CAP-0107" as const,
        /** Routes list paragraphs to NumUpDown and ordinary paragraphs to MoveLeftMargin semantics. @returns Whether content changed. */
        execute: (): boolean => target.ChangeParagraphIndent(increase),
        id: increase ? WRITER_COMMAND_IDS.increaseIndent : WRITER_COMMAND_IDS.decreaseIndent,
        /** Mirrors the upstream text-shell availability query for the active paragraph context. @returns Whether enabled. */
        isEnabled: (): boolean => canEditText() && target.CanChangeParagraphIndent(increase),
      }),
    ),
  ]);
}
