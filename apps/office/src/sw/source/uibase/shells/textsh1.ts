/** @fileoverview Owns the supported SwTextShell execute/state handlers from textsh1.cxx. */
import { paragraphFormattingItemEquals } from "../../core/attr/paragraph-fill";
import * as ParaItems from "../../../../editeng/source/items/paraitem.controls";
import { SwBaseShell } from "./basesh";
import { canChangeWriterFontSize, changeWriterFontSize } from "./txtattr-fontsize";
import {
  createCharacterFormatItems,
  createFontHeightItems,
  createCharacterColorItems,
} from "../../core/txtnode/ndhints-font";
import { SvxFontItem } from "../../../../editeng/inc/fontitem";
import { SvxFontHeightItem } from "../../../../editeng/inc/fhgtitem";
import { MID_FONTHEIGHT } from "../../../../editeng/inc/memberids";
import { CONVERT_TWIPS } from "../../../../svl/inc/poolitem";
import { ToggleCharBackground } from "../utlui/uitool";
import { Any } from "../../../../cppu/inc/com/sun/star/uno/Any";
import type { SvxBrushItem } from "../../../../editeng/inc/brushitem";
import type { SvxColorItem } from "../../../../editeng/inc/colritem";
import { writerHighlightColorValue, writerTextColorValue } from "../../core/attr/swatrset";
import {
  RES_CHRATR_COLOR,
  RES_CHRATR_BACKGROUND,
  RES_CHRATR_HIGHLIGHT,
  RES_CHRATR_FONT,
  RES_CHRATR_CJK_FONT,
  RES_CHRATR_CTL_FONT,
} from "../../../inc/hintids";
import { SID_ATTR_PARA_LINESPACE } from "../../../../editeng/inc/editids";
import { SvxAdjust, SvxLineSpaceRule } from "../../../../editeng/inc/svxenum";
import { createSfxShell, type SfxShell } from "../../../../sfx2/source/control/shell";
import { SfxListUndoAction, type SfxUndoAction } from "../../../../svl/source/undo/undo";
import { SfxItemSet, SfxItemState } from "../../../../svl/source/items/itemset";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SfxInt16Item } from "../../../../svl/source/items/intitem";
import { type SfxPoolItem } from "../../../../svl/source/items/poolitem";
import { SvxTabStopItem, SvxTabStop, SvxTabAdjust } from "../../../../editeng/inc/tstpitem";
import { SvxLineSpacingItem } from "../../../../editeng/inc/lspcitem";
import {
  SvxIndentValue,
  SvxFirstLineIndentItem,
  SvxTextLeftMarginItem,
  SvxRightMarginItem,
  SvxLRSpaceItem,
} from "../../../../editeng/inc/lrspitem";
import {
  createParagraphLineCountItem,
  createParagraphPageDescItems,
  createSwParagraphLRSpaceItem,
  readWriterParagraphFormat,
  type WriterParagraphFormatValue,
} from "./txtattr-paragraph";
import { SvxULSpaceItem } from "../../../../editeng/source/items/frmitems";
import {
  WRITER_CHARACTER_WHICH_RANGES,
  RES_KEEP,
  RES_TXTATR_INETFMT,
  RES_MARGIN_FIRSTLINE,
  RES_MARGIN_TEXTLEFT,
  RES_MARGIN_RIGHT,
  RES_BREAK,
  RES_PARATR_ADJUST,
  RES_PARATR_SPLIT,
  RES_PARATR_ORPHANS,
  RES_PARATR_WIDOWS,
  RES_PARATR_LINESPACING,
  RES_PARATR_TABSTOP,
  RES_UL_SPACE,
} from "../../../inc/hintids";
import { SvxAdjustItem } from "../../../../editeng/inc/adjustitem";
import { GetMarkedCharacterRanges } from "../../core/edit/edatmisc";
import { SwPosition, getWriterSelectedTextRange, type WriterTextRange } from "../../core/crsr/pam";
import type { WriterCharacterFormat, WriterParagraphAlignment } from "../../core/txtnode/ndtxt";
import {
  projectWriterCharacterAttributes,
  type WriterCharacterAttributes,
} from "../../core/txtnode/txatbase";
import { GetTextAttrMode } from "../../../inc/swtypes";
import type { SwFormatINetFormat, WriterHyperlink } from "../../core/txtnode/fmtatr2";
import type { SwLineNumberInfo } from "../../../inc/lineinfo";
import {
  CreateWriterFontSizeUndo,
  CreateWriterFontUndo,
  MakeCharacterFormattingUndo,
  SwUndoAttr,
  SwUndoParagraphItem,
} from "../../core/undo/unattr";
import { SwUndoDelete } from "../../core/undo/undel";
import type { SwUndoCursorState, SwUndoRedoContext } from "../../core/undo/undobj";
import type { WriterDialogController } from "../dialog/writer-dialog-controller";
import type {
  WriterBookmarkDialogResult,
  WriterPageBreakOptions,
} from "../dialog/writer-dialog-controller";
import { getWriterINetFormatStateAtCursor } from "../../core/edit/edattr";
import { getParagraphAttributeNodes } from "../../core/edit/edattr-paragraph";
import { createWriterHyperlinkAction, getWriterHyperlinkAtCursor } from "../../core/edit/editsh";
import { getWriterSelectedTextRanges } from "../../core/crsr/pam";
import type { WriterSlotHandler } from "../../../sdi/swriter";
import {
  applyBookmarkOperation,
  createWriterTextCommandRegistry,
  InsertPageBreak,
} from "./textsh1-commands";
import { SwTextNode } from "../../core/txtnode/ndtxt";
import { SwPaM } from "../../core/crsr/pam";
import { isWriterParagraphListKind, type WriterParagraphListKind } from "../../core/doc/list";
import type { SwEditShell } from "../../core/edit/edattr";
import type { SwFEShell } from "../../core/frmedt/fetab";
export type { WriterParagraphFormatValue } from "./txtattr-paragraph";
/** Cursor/model primitives consumed by the text shell without importing SwWrtShell. */
export interface SwTextShellTarget extends Pick<
  SwEditShell,
  | "HasReadonlySel"
  | "GetScalingOfSelectedText"
  | "SetCurNumRule"
  | "DelNumRules"
  | "SetInFrontOfLabel"
  | "GetLayout"
  | "GetTableSel"
  | "SelectionHasNumber"
  | "SelectionHasBullet"
  | "SearchNumRule"
  | "IsNumRuleStart"
  | "SetNumRuleStart"
  | "SetNodeNumStart"
> {
  readonly ApplyAction: (
    action: SfxUndoAction<SwUndoRedoContext>,
    tryMerge?: boolean,
    execute?: (context: SwUndoRedoContext) => void,
  ) => boolean;
  readonly CaptureCursorState: () => SwUndoCursorState;
  readonly GetActiveParagraph: () => SwTextNode;
  readonly GetCursor: () => import("../../core/crsr/pam").SwPaM;
  readonly GetView: () => import("../uiview/view").SwView;
  readonly GetViewOptions: () => import("../../../inc/viewopt").SwViewOption;
  readonly IsTableMode: () => boolean;
  readonly SetTableAttr: SwFEShell["SetTableAttr"];
  readonly GetDefaultFontFamily: () => string;
  readonly GetDefaultFontSizePt: () => number;
  readonly GetSelectedFlyFrame: () =>
    import("../../core/layout/atrfrm").SwFlyFrameFormat | undefined;
  readonly GetPhyPageNum: () => number;
  readonly GetDoc: () => import("../../core/doc/doc").SwDoc;
  readonly GetLineNumberInfo: () => SwLineNumberInfo;
  readonly GetDocShell: () => Readonly<{
    GetContentGeneration(): number;
    GetUndoManager(): Readonly<{
      BreakUndoGrouping(): void;
      GetRedoActionCount(): number;
      GetUndoActionCount(): number;
    }>;
  }>;
  readonly GetCurAttr: (state: SfxItemSet) => boolean;
  readonly SetAttrSet: (
    items: SfxItemSet,
    mode?: import("../../../inc/swtypes").SetAttrMode,
    pam?: SwPaM,
  ) => boolean;
  readonly GetPaMAttr: (pam: SwPaM, items: SfxItemSet) => boolean;
  readonly GetScriptType: () => import("../../../../svl/inc/languageoptions").SvtScriptType;
  readonly GetItemWithPaM: (
    which: number,
  ) => import("../../core/edit/edattr-items").SwItemWithPaM[];
  readonly GetPendingCharacterItems: () => SfxItemSet;
  readonly IsMoveLeftMargin: (right: boolean, modulus?: boolean) => boolean;
  readonly MoveLeftMargin: (right: boolean, modulus?: boolean) => boolean;
  readonly NotifySelectionChanged: () => void;
  readonly NumUpDown: (down: boolean) => boolean;
  readonly CanNumUpDown: (down: boolean) => boolean;
  readonly Redo: () => boolean;
  readonly SetPaM: (point: SwPosition, mark?: SwPosition) => boolean;
  readonly SplitNode: () => boolean;
  readonly InsertLineBreak: () => boolean;
  readonly DeleteSelection: () => boolean;
  readonly SetPaintLineNumbers: (paint: boolean) => boolean;
  readonly SetPendingCharacterItems: (items: SfxItemSet) => void;
  readonly Undo: () => boolean;
}
// The connected StartPara and EndPara commands use logical paragraph edges.
const paragraphAdjustments = {
  left: SvxAdjust.ParaStart,
  right: SvxAdjust.ParaEnd,
  center: SvxAdjust.Center,
  justify: SvxAdjust.Block,
} as const;

/** Dedicated text context shell owning its execute/state registration. */
export class SwTextShell extends SwBaseShell {
  /** Applies a single native character request to the current cursor or selection ring. @param items - Requested attributes only. @returns Whether existing text changed. */
  private ApplyCharacterItems(items: readonly SfxPoolItem[]): boolean {
    const set = new SfxItemSet(this.target.GetDoc().GetAttrPool(), WRITER_CHARACTER_WHICH_RANGES);
    try {
      for (const item of items) set.Put(item);
      return this.target.SetAttrSet(set);
    } finally {
      set.Dispose();
    }
  }
  /** Applies only the requested native pending item delta. @param items - Complete changed values. @returns Nothing. */
  private ApplyPendingCharacterItems(items: readonly SfxPoolItem[]): void {
    const pending = this.target.GetPendingCharacterItems();
    try {
      for (const item of items) pending.Put(item);
      this.target.SetPendingCharacterItems(pending);
    } finally {
      pending.Dispose();
    }
  }
  private readonly shell: SfxShell;
  /** Creates the text-shell slot owner. @param target - Active Writer editing shell. @param dialogs - Writer dialog controller. @param annotation - Original annotation slots. @returns Nothing. */
  public constructor(
    target: SwTextShellTarget,
    dialogs: WriterDialogController,
    annotation: readonly WriterSlotHandler<SwTextShell>[] = [],
  ) {
    super(target);
    const registry = createWriterTextCommandRegistry(this, dialogs, annotation, target);
    this.shell = createSfxShell(this, registry);
    this.shell.GetInterface().RegisterPopupMenu("text");
  }
  /** Reads the current native selection for the Character dialog. @returns Borrowed selection ring. */
  public GetCharacterDialogSelection(): SwPaM {
    return this.target.GetCursor();
  }

  /** Checks all selected boxes and cursor ranges for character formatting. @returns Whether the dialog is available. */
  public CanFormatCharacters(): boolean {
    return !this.target.GetViewOptions().IsReadonly() && !this.target.HasReadonlySel();
  }

  /** Returns the dispatcher-facing shell. @returns Registered Sfx shell. */
  public GetShell(): SfxShell {
    return this.shell;
  }
  /** Returns on/off/mixed state for one direct character format. @param format - Writer format. @returns Selection-aware state. */
  public GetCharacterFormatState(format: WriterCharacterFormat): "mixed" | "off" | "on" {
    const cursor = this.target.GetCursor();
    if (!cursor.HasMark() && !cursor.IsMultiSelection())
      return this.GetPendingCharacterAttributes()[format] ? "on" : "off";
    let state: "off" | "on" | undefined;
    for (const { node, start, end } of GetMarkedCharacterRanges(
      cursor,
      this.target.IsTableMode(),
    )) {
      let current: "off" | "on" | "mixed";
      if (start === end) {
        const items = node.GetCharacterItemsAt(start);
        try {
          current = projectWriterCharacterAttributes(items)[format] ? "on" : "off";
        } finally {
          items.Dispose();
        }
      } else current = node.GetTextRangeFormatState(start, end, format);
      if (current === "mixed" || (state !== undefined && state !== current)) return "mixed";
      state = current;
    }
    return state ?? "mixed";
  }
  /** Applies direct character formatting through the text-shell responsibility. @param format - Writer format. @param range - Optional resolved range. @returns Whether content changed. */
  public ToggleCharacterFormat(format: WriterCharacterFormat, range?: WriterTextRange): boolean {
    if (range !== undefined) {
      const paragraph = range.node;
      if (paragraph.GetDoc() !== this.target.GetDoc())
        throw new Error("Writer text range is foreign.");
      if (
        !Number.isInteger(range.start) ||
        !Number.isInteger(range.end) ||
        range.start < 0 ||
        range.end < range.start ||
        range.end > paragraph.Len()
      )
        throw new Error("Writer text range is outside the paragraph.");
      const current = getWriterSelectedTextRange(this.target.GetCursor());
      if (
        current?.node !== range.node ||
        current.start !== range.start ||
        current.end !== range.end
      )
        this.target.SetPaM(
          new SwPosition(range.node, range.end),
          new SwPosition(range.node, range.start),
        );
    }
    // Browser beforeinput formatting can also reach this handler directly.
    if (!this.CanFormatCharacters()) return false;
    // SfxBindings resolves an indeterminate toggle to true once. ExecTextCtrl
    // passes that same item set to every paragraph and selected table box.
    const enabled = this.GetCharacterFormatState(format) !== "on";
    return this.ApplyCharacterItems(createCharacterFormatItems(format, enabled));
  }
  /** Returns the uniform hyperlink at the active selection or caret. @returns Hyperlink or undefined. */
  public GetHyperlinkAtCursor(): WriterHyperlink | undefined {
    return getWriterHyperlinkAtCursor(this.target.GetDoc(), this.target.GetCursor());
  }
  /** Tests represented native HasSelection without treating an equal mark as selected; fly selection remains unrepresented. @returns Whether table mode or actual point/mark selection exists. */
  private HasHyperlinkSelection(): boolean {
    if (this.target.IsTableMode()) return true;
    const cursor = this.target.GetCursor();
    return cursor.HasMark() && cursor.GetPoint().compare(cursor.GetMark()) !== 0;
  }
  /** Implements represented SID_EDIT_HYPERLINK state: current SET or an unselected original nonempty Default-mode hint. @returns Whether edit is enabled. */
  public CanEditHyperlink(): boolean {
    if (!this.CanFormatCharacters()) return false;
    if (
      getWriterINetFormatStateAtCursor(this.target.GetDoc(), this.target.GetCursor()).GetItemState(
        RES_TXTATR_INETFMT,
        false,
      ) >= SfxItemState.SET
    )
      return true;
    if (this.HasHyperlinkSelection()) return false;
    const point = this.target.GetCursor().GetPoint(),
      node = point.GetNode(),
      hint =
        node instanceof SwTextNode
          ? node.GetTextAttrAt(point.GetContentIndex(), RES_TXTATR_INETFMT, GetTextAttrMode.Default)
          : undefined;
    return hint !== undefined && (hint.GetAttr() as SwFormatINetFormat).GetValue().length > 0;
  }
  /** Implements SID_EDIT_HYPERLINK beginning fallback before dialog: select the original native hint with the persistent point at its end and mark at its start. Full core overlap/readonly/fly movement is unrepresented. @returns Whether execution may proceed. */
  public PrepareEditHyperlink(): boolean {
    if (this.HasHyperlinkSelection() || this.GetHyperlinkAtCursor() !== undefined) return true;
    const cursor = this.target.GetCursor(),
      point = cursor.GetPoint(),
      node = point.GetNode(),
      hint =
        node instanceof SwTextNode
          ? node.GetTextAttrAt(point.GetContentIndex(), RES_TXTATR_INETFMT, GetTextAttrMode.Default)
          : undefined;
    if (hint === undefined) return false;
    cursor.DeleteMark();
    point.Assign(node, hint.GetStart());
    cursor.SetMark();
    point.Assign(node, hint.GetEnd());
    this.target.SetPendingCharacterItems((node as SwTextNode).GetCharacterItemsAt(hint.GetEnd()));
    this.target.GetDocShell().GetUndoManager().BreakUndoGrouping();
    this.target.NotifySelectionChanged();
    return true;
  }
  /** Returns document bookmarks in position order. @returns Names. */
  public GetBookmarkNames(): readonly string[] {
    return this.target.GetDoc().GetIDocumentMarkAccess().GetBookmarkNames();
  }
  /** Returns the collapsed mark exactly at the caret. @returns Name, when present. */
  public GetBookmarkAtCursor(): string | undefined {
    return this.target
      .GetDoc()
      .GetIDocumentMarkAccess()
      .FindMarkAtPosition(this.target.GetCursor().GetPoint())
      ?.GetName();
  }
  /** Applies one bookmark dialog choice to canonical marks and cursor. @param result - Accepted operation. @returns Whether model or cursor changed. */
  public ApplyBookmarkOperation(result: WriterBookmarkDialogResult): boolean {
    if (!this.CanFormatCharacters()) return false;
    return applyBookmarkOperation(this.target, result);
  }
  /** Inserts a hard page boundary through Writer paragraph structure. @param result - Optional selected page style and offset. @returns Whether inserted. */
  public InsertHardPageBreak(result?: WriterPageBreakOptions): boolean {
    return InsertPageBreak(this.target, this, result);
  }
  /** Applies or removes a hyperlink through the text shell. @param hyperlink - Link metadata. @param text - Optional inserted text. @param range - Optional resolved range. @returns Whether changed. */
  public SetHyperlink(
    hyperlink: WriterHyperlink | undefined,
    text?: string,
    range?: WriterTextRange,
  ): boolean {
    if (range !== undefined)
      this.target.SetPaM(
        new SwPosition(range.node, range.end),
        new SwPosition(range.node, range.start),
      );
    if (!this.CanFormatCharacters()) return false;
    const action = createWriterHyperlinkAction(
      this.target.GetDoc(),
      this.target.GetCursor(),
      this.target.GetPendingCharacterItems(),
      this.target.CaptureCursorState(),
      hyperlink,
      text,
    );
    return action === undefined ? false : this.target.ApplyAction(action);
  }
  /** Tests native selected Remove admission including INVALID mixed item state; collapsed Default/word fallback remains pending. @returns Whether the represented command is enabled. */
  public CanRemoveHyperlink(): boolean {
    if (!this.CanFormatCharacters()) return false;
    const state = getWriterINetFormatStateAtCursor(
      this.target.GetDoc(),
      this.target.GetCursor(),
    ).GetItemState(RES_TXTATR_INETFMT, false);
    return state >= SfxItemState.SET || state === SfxItemState.INVALID;
  }
  /** Resets internet attributes in original marked native ranges as one history operation. Full native SwUndoResetAttr/SwHistory and unmarked-ring word selection remain unverified. @returns Whether attributes changed. */
  public RemoveHyperlink(): boolean {
    if (!this.CanFormatCharacters()) return false;
    if (!this.HasHyperlinkSelection()) return this.SetHyperlink(undefined);
    const before = this.target.CaptureCursorState(),
      actions: SwUndoAttr[] = [];
    for (const range of getWriterSelectedTextRanges(this.target.GetCursor()) ?? []) {
      const original = range.node.CaptureTextFragment(range.start, range.end),
        replacement = range.node.CreateHyperlinkTextFragment(range.start, range.end, undefined);
      try {
        if (!original.hints.equals(replacement.hints))
          actions.push(
            new SwUndoAttr(range.node, range.start, original, replacement, before, before),
          );
      } finally {
        original.hints.Dispose();
        replacement.hints.Dispose();
      }
    }
    if (actions.length === 0) return false;
    let action: SfxUndoAction<SwUndoRedoContext> = actions[0] as SwUndoAttr;
    if (actions.length > 1) {
      const group = new SfxListUndoAction<SwUndoRedoContext>("Remove Hyperlink");
      for (const child of actions) group.AddAction(child);
      action = group;
    }
    return this.target.ApplyAction(
      action,
      false,
      /** Runs initial attribute reset without history cursor restoration. @returns Nothing. */
      () => {
        for (const child of actions) child.ApplyExact();
      },
    );
  }

  /** Applies a font family through one text-shell history action. @param fontFamily - Requested family. @returns Whether changed. */
  public SetFontFamily(fontFamily: string | SvxFontItem): boolean {
    const family = typeof fontFamily === "string" ? fontFamily.trim() : fontFamily;
    if (typeof family === "string" && family.length === 0)
      throw new Error("Writer font family must not be blank.");
    let font: SvxFontItem;
    if (family instanceof SvxFontItem) font = family;
    else {
      const pending = this.target.GetPendingCharacterItems();
      try {
        font = new SvxFontItem(pending.Get(RES_CHRATR_FONT) as SvxFontItem);
        font.SetFamilyName(family);
      } finally {
        pending.Dispose();
      }
    }
    const items = [];
    for (const which of [RES_CHRATR_FONT, RES_CHRATR_CJK_FONT, RES_CHRATR_CTL_FONT]) {
      const item = font.Clone();
      item.SetWhich(which);
      items.push(item);
    }
    return this.ApplySelectedFontChange(
      items,
      /** Creates one per-paragraph family change. @param before - Original cursor. @param after - Updated typing state. @param range - Selected range. @returns Undo action. */ (
        range,
        before,
        after,
      ) => CreateWriterFontUndo(range.node, range.start, range.end, family, before, after),
    );
  }

  /** Applies a font height through one text-shell history action. @param fontSizePt - Requested height in points. @returns Whether changed. */
  public SetFontSize(fontSizePt: number): boolean {
    const height = SvxFontHeightItem.CreateDefault();
    const requested = new Any([fontSizePt], "double");
    try {
      if (
        !Number.isFinite(fontSizePt) ||
        !height.PutValue(requested, MID_FONTHEIGHT | CONVERT_TWIPS)
      )
        throw new Error("Writer font size is outside the native font-height range.");
    } finally {
      requested.dispose();
    }
    const fontSizeTwips = height.GetHeight();
    const items = createFontHeightItems(fontSizeTwips);
    return this.ApplySelectedFontChange(
      items,
      /** Creates one per-paragraph height change. @param before - Original cursor. @param after - Updated typing state. @param range - Selected range. @returns Undo action. */ (
        range,
        before,
        after,
      ) =>
        CreateWriterFontSizeUndo(range.node, range.start, range.end, fontSizeTwips, before, after),
    );
  }

  /** Original font-step enabled state. @param grow - Original grow slot. @returns Enabled. */
  public CanChangeFontSize(grow: boolean): boolean {
    return canChangeWriterFontSize(this.target, grow);
  }
  /** Original font-step execution. @param grow - Original grow slot. @returns Whether selected ranges changed. */
  public ChangeFontSize(grow: boolean): boolean {
    return changeWriterFontSize(this.target, grow);
  }

  /** Resolves the palette selection from GetCurAttr using the visible highlight before the background brush. @param property - Color slot. @returns Native default for mixed values or the selected color. */
  public GetCharacterColor(property: "color" | "highlight"): string {
    const state = new SfxItemSet(
      this.target.GetDoc().GetAttrPool(),
      property === "color"
        ? [[RES_CHRATR_COLOR, RES_CHRATR_COLOR]]
        : [
            [RES_CHRATR_BACKGROUND, RES_CHRATR_BACKGROUND],
            [RES_CHRATR_HIGHLIGHT, RES_CHRATR_HIGHLIGHT],
          ],
    );
    try {
      this.target.GetCurAttr(state);
      if (property === "color") {
        // SwDocShell sets COL_AUTO over the generic item pool's black default in docshini.cxx.
        const item = state.GetItemIfSet(RES_CHRATR_COLOR);
        return item ? writerTextColorValue(item as SvxColorItem) : "auto";
      }
      const highlight = writerHighlightColorValue(state.Get(RES_CHRATR_HIGHLIGHT) as SvxBrushItem);
      return highlight === "transparent"
        ? writerHighlightColorValue(state.Get(RES_CHRATR_BACKGROUND) as SvxBrushItem)
        : highlight;
    } finally {
      state.Dispose();
    }
  }

  /** Applies foreground or highlight color at the caret or over selected text. @param property - Color attribute. @param value - Hex color or automatic marker. @returns Whether selected text changed. */
  public SetCharacterColor(property: "color" | "highlight", value: string): boolean {
    if (
      value !== (property === "color" ? "auto" : "transparent") &&
      !/^#[0-9a-fA-F]{6}$/.test(value)
    )
      throw new Error("Writer color must be a six-digit hex value or its automatic marker.");
    if (property === "highlight") return ToggleCharBackground(value, this.target);
    const items = createCharacterColorItems(property, value);
    return this.ApplySelectedFontChange(
      items,
      /** Handles Writer formatting state. @param before - Original cursor. @param after - Updated typing state. @param range - Input value. @returns Callback result. */ (
        range,
        before,
        after,
      ) => {
        const original = range.node.CaptureTextFragment(range.start, range.end);
        const replacement = range.node.CreateColorTextFragment(
          range.start,
          range.end,
          property,
          value,
        );
        try {
          return original.hints.equals(replacement.hints)
            ? undefined
            : new SwUndoAttr(range.node, range.start, original, replacement, before, after);
        } finally {
          original.hints.Dispose();
          replacement.hints.Dispose();
        }
      },
    );
  }

  /** Applies an item to active or selected paragraphs in one history entry. @param item - Paragraph attribute. @returns Whether a paragraph changed. */
  public SetParagraphItem(item: SfxPoolItem): boolean {
    return this.SetParagraphItems([item]);
  }

  /** Applies Execute's native combined indent item as three Writer attributes. @param item - Accepted slot item. @returns Whether changed. */
  public ApplyParagraphLRSpace(item: SvxLRSpaceItem): boolean {
    const first = new SvxFirstLineIndentItem(RES_MARGIN_FIRSTLINE),
      left = new SvxTextLeftMarginItem(RES_MARGIN_TEXTLEFT),
      right = new SvxRightMarginItem(RES_MARGIN_RIGHT);
    first.SetTextFirstLineOffset(item.GetTextFirstLineOffset(), item.GetPropTextFirstLineOffset());
    first.SetAutoFirst(item.IsAutoFirst());
    left.SetTextLeft(item.GetTextLeft(), item.GetPropLeft());
    right.SetRight(item.GetRight(), item.GetPropRight());
    return this.SetParagraphItems([first, left, right]);
  }

  /** Reads GetAttrState's combined native item only for a uniform selection. @returns Independent slot item or invalid mixed state. */
  public GetParagraphLRSpace(): SvxLRSpaceItem | undefined {
    return this.GetUniformParagraphItem(createSwParagraphLRSpaceItem);
  }

  /** Aggregates actual paragraph items using native value equality. @param createItem - Concrete state projection. @returns Uniform item or undefined for mixed state. */
  public GetUniformParagraphItem<Item extends SfxPoolItem>(
    createItem: (paragraph: SwTextNode) => Item,
  ): Item | undefined {
    const items = getParagraphAttributeNodes(this.target.GetDoc(), this.target.GetCursor()).map(
        createItem,
      ),
      first = items[0] as Item;
    return items.every(
      /** Retains only native uniform value state. @param item - Concrete selected value. @returns Whether equal. */
      (item) => first.equals(item),
    )
      ? first
      : undefined;
  }

  /** Applies paragraph-dialog items through one history entry. @param value - Accepted formatting fields. @param pageItems - Optional native dialog output items, empty when the item-based pages are unchanged. @returns Whether formatting changed. */
  public ApplyParagraphFormat(value: WriterParagraphFormatValue, pageItems?: SfxItemSet): boolean {
    if (
      !Number.isFinite(value.upperPt) ||
      value.upperPt < 0 ||
      !Number.isFinite(value.lowerPt) ||
      value.lowerPt < 0 ||
      !Number.isInteger(value.lineValue) ||
      value.lineValue < 0 ||
      (value.firstLineIndentPt !== undefined &&
        (!Number.isFinite(value.firstLineIndentPt) ||
          Math.abs(value.firstLineIndentPt * 20) > 32767)) ||
      (value.pageNumber !== undefined &&
        value.pageNumber !== "auto" &&
        (!Number.isInteger(value.pageNumber) ||
          value.pageNumber < 0 ||
          value.pageNumber > 65535)) ||
      (value.pageStyleName !== undefined &&
        value.pageStyleName !== "" &&
        this.target.GetDoc().FindPageDesc(value.pageStyleName) === undefined) ||
      ![value.orphans ?? 2, value.widows ?? 2].every(
        /** Checks ODF line-count bounds. @param count - Minimum lines. @returns Whether valid. */
        (count) => Number.isInteger(count) && count >= 0 && count <= 255,
      ) ||
      ![value.breakBefore ?? "auto", value.breakAfter ?? "auto"].every(
        /** Checks supported page break modes. @param mode - Break mode. @returns Whether valid. */
        (mode) => mode === "auto" || mode === "page",
      ) ||
      !["proportional", "fixed", "minimum", "leading"].includes(value.lineMode)
    )
      return false;
    const positions = value.tabStopsPt.map(
      /** Converts a dialog position to twips. @param position - Position in points. @returns Twips. */ (
        position,
      ) => Math.round(position * 20),
    );
    if (
      pageItems === undefined &&
      positions.some(
        /** Rejects positions outside the supported range. @param position - Twips. @returns Whether invalid. */ (
          position,
        ) => !Number.isInteger(position) || position <= 0 || position > 32767,
      )
    )
      return false;
    const first = new SvxFirstLineIndentItem(
      SvxIndentValue.twips(Math.round((value.firstLineIndentPt ?? 0) * 20)),
      RES_MARGIN_FIRSTLINE,
    );
    first.SetAutoFirst(value.autoTextIndent === true);
    const lineSpacing = new SvxLineSpacingItem(200, RES_PARATR_LINESPACING);
    if (value.lineMode === "proportional") lineSpacing.SetPropLineSpace(value.lineValue);
    else if (value.lineMode === "leading") lineSpacing.SetInterLineSpace(value.lineValue);
    else {
      lineSpacing.SetLineHeight(value.lineValue);
      if (value.lineMode === "fixed") lineSpacing.SetLineSpaceRule(SvxLineSpaceRule.Fix);
    }
    return this.ApplyParagraphItems(
      /** Builds each selected paragraph's items. @param paragraph - Selected paragraph. @returns Pooled items. */ (
        paragraph,
      ) => [
        new SvxULSpaceItem(
          Math.round(value.upperPt * 20),
          Math.round(value.lowerPt * 20),
          RES_UL_SPACE,
          value.contextual,
        ),
        lineSpacing,
        ...(pageItems?.entries() ?? [
          this.CreateTabStops(positions, paragraph),
          createParagraphLineCountItem(paragraph, value.countLineNumbers),
        ]),
        new SfxBoolItem(RES_KEEP, value.keepWithNext),
        new ParaItems.SvxFormatSplitItem(!(value.keepTogether ?? false), RES_PARATR_SPLIT),
        new ParaItems.SvxOrphansItem(value.orphans ?? 2, RES_PARATR_ORPHANS),
        new ParaItems.SvxWidowsItem(value.widows ?? 2, RES_PARATR_WIDOWS),
        new SfxInt16Item(
          RES_BREAK,
          value.breakBefore === "page" && value.breakAfter === "page"
            ? 6
            : value.breakBefore === "page"
              ? 4
              : value.breakAfter === "page"
                ? 5
                : 0,
        ),
        ...(value.firstLineIndentPt === undefined && value.autoTextIndent === undefined
          ? []
          : [first]),
        ...createParagraphPageDescItems(value),
      ],
    );
  }

  /** Original line-spacing item request retains all active and inactive fields while mapping slot to Writer Which. @param item - Actual request item. @returns Whether selected paragraphs changed. */
  public ApplyLineSpacing(item: SvxLineSpacingItem): boolean {
    const copy = item.Clone();
    copy.SetWhich(RES_PARATR_LINESPACING);
    return this.SetParagraphItem(copy);
  }

  /** Reads original uniform line-spacing item state over the selected paragraphs. @returns Slot item or undefined for mixed selection. */
  public GetLineSpacing(): SvxLineSpacingItem | undefined {
    return this.GetUniformParagraphItem(
      /** Copies actual pooled state for frame bindings. @param paragraph - Selected text node. @returns Slot item. */ (
        paragraph,
      ) => {
        const item = (paragraph.GetAttr(RES_PARATR_LINESPACING) as SvxLineSpacingItem).Clone();
        item.SetWhich(SID_ATTR_PARA_LINESPACE);
        return item;
      },
    );
  }

  /** Applies the toolbar's proportional line-spacing value. @param percent - Percent. @returns Whether changed. */
  public SetLineSpacingPercent(percent: number): boolean {
    if (!Number.isInteger(percent) || percent < 0) return false;
    const item = new SvxLineSpacingItem(200, RES_PARATR_LINESPACING);
    item.SetPropLineSpace(percent);
    return this.SetParagraphItem(item);
  }

  /** Reads paragraph-dialog values from the active pooled items. @returns Primitive current paragraph format. */
  public GetParagraphFormat(): WriterParagraphFormatValue {
    const paragraph = this.target.GetActiveParagraph();
    return readWriterParagraphFormat(
      /** Borrows effective edit attributes. @param which - Native item identity. @returns Effective item. */
      (which) => paragraph.GetAttr(which),
    );
  }

  /** Lists page descriptors for the paragraph Text Flow control. @returns Existing document page-style names. */
  public GetPageStyleNames(): readonly string[] {
    const document = this.target.GetDoc();
    return Array.from(
      { length: document.GetPageDescCnt() },
      /** Reads one canonical descriptor name. @param _unused - Array slot. @param index - Descriptor position. @returns Name. */
      (_unused, index) => document.GetPageDesc(index).GetValue().name,
    );
  }

  /** Reads document line-number visibility for the paragraph presenter. @returns Whether line numbers are painted. */
  public IsPaintLineNumbers(): boolean {
    return this.target.GetLineNumberInfo().IsPaintLineNumbers();
  }

  /** Applies line-number visibility through the Writer document owner. @param paint - Visible state. @returns Whether changed. */
  public SetPaintLineNumbers(paint: boolean): boolean {
    return this.target.SetPaintLineNumbers(paint);
  }

  /** Replaces tab positions while retaining unchanged stops' alignment and leader. @param positions - Twip positions. @returns Whether changed. */
  public SetTabStopPositions(positions: readonly number[]): boolean {
    if (
      positions.some(
        /** Rejects positions outside the supported range. @param position - Twips. @returns Whether invalid. */ (
          position,
        ) => !Number.isInteger(position) || position <= 0 || position > 32767,
      )
    )
      return false;
    return this.SetParagraphItem(this.CreateTabStops(positions));
  }

  /** Builds the item against a paragraph's tab metadata. @param positions - Valid twip positions. @param paragraph - Source paragraph. @returns Pooled item. */
  private CreateTabStops(
    positions: readonly number[],
    paragraph = this.target.GetActiveParagraph(),
  ): SvxTabStopItem {
    const current = paragraph.GetAttr(RES_PARATR_TABSTOP) as SvxTabStopItem;
    const item = new SvxTabStopItem(0, 0, SvxTabAdjust.Default, RES_PARATR_TABSTOP);
    item.SetDefaultDistance(current.GetDefaultDistance());
    for (const position of positions)
      item.Insert(
        current.GetPos(position) !== 65535
          ? current.At(current.GetPos(position))
          : new SvxTabStop(position),
      );
    return item;
  }

  /** Applies paragraph dialog attributes in one history entry. @param items - Paragraph attributes. @returns Whether a paragraph changed. */
  public SetParagraphItems(items: readonly SfxPoolItem[]): boolean {
    return this.ApplyParagraphItems(
      /** Reuses the direct item set for each paragraph. @returns Items. */ () => items,
    );
  }

  /** Builds selected paragraph actions with each paragraph's own item state. @param createItems - Item factory. @returns Whether changed. */
  private ApplyParagraphItems(
    createItems: (paragraph: SwTextNode) => readonly SfxPoolItem[],
  ): boolean {
    const paragraphs = getParagraphAttributeNodes(this.target.GetDoc(), this.target.GetCursor());
    const cursor = this.target.CaptureCursorState();
    const actions = paragraphs.flatMap(
      /** Handles Writer formatting state. @param paragraph - Input value. @returns Callback result. */ (
        paragraph,
      ) =>
        createItems(paragraph).flatMap(
          /** Handles Writer formatting state. @param item - Input value. @returns Callback result. */ (
            item,
          ) => {
            if (paragraphFormattingItemEquals(paragraph, item)) return [];
            return [
              new SwUndoParagraphItem(
                paragraph,
                paragraph.GetpSwAttrSet()?.GetItemIfSet(item.Which(), false),
                item,
                cursor,
                cursor,
              ),
            ];
          },
        ),
    );
    if (actions.length === 0) return false;
    if (actions.length === 1) return this.target.ApplyAction(actions[0] as SwUndoParagraphItem);
    const action = new SfxListUndoAction<SwUndoRedoContext>("Paragraph Formatting");
    for (const child of actions) action.AddAction(child);
    return this.target.ApplyAction(action);
  }

  /** Moves formatted attributes from the active selection to a style that has automatic update enabled. @param output - Accepted native paragraph items. @returns Whether a style changed. */
  public AutoUpdatePara(output: SfxItemSet): boolean {
    const doc = this.target.GetDoc();
    const paragraphs = getParagraphAttributeNodes(doc, this.target.GetCursor());
    const style = paragraphs[0]?.GetTextFormatColl();
    if (!style?.IsAutoUpdateOnDirectFormat()) return false;
    const native = new SfxItemSet(doc.GetAttrPool(), style.GetAttrSet().GetRanges());
    try {
      native.PutSet(output);
      if (!native.Count()) return false;
      const cursor = this.target.CaptureCursorState();
      for (const item of native.entries()) {
        const which = item.Which();
        if (
          !this.GetUniformParagraphItem(
            /** Checks the selection's original uniform attribute before resetting it. @param node - Selected paragraph. @returns Item. */
            (node) => node.GetAttr(which),
          )
        )
          continue;
        for (const node of paragraphs) {
          const direct = node.GetpSwAttrSet()?.GetItemIfSet(which, false);
          if (direct)
            this.target.ApplyAction(
              new SwUndoParagraphItem(node, direct, undefined, cursor, cursor),
            );
        }
      }
      doc.ChgFormat(style, native);
      doc.GetDocumentStateManager().SetModified();
      return true;
    } finally {
      native.Dispose();
    }
  }

  /** Applies one request to the entire selection, including empty table paragraphs. @param items - Requested script or color items. @param createAction - Existing text fragment history factory. @returns Whether document content changed. */
  private ApplySelectedFontChange(
    items: readonly SfxPoolItem[],
    createAction: (
      range: WriterTextRange,
      before: SwUndoCursorState,
      after: SwUndoCursorState,
    ) => SwUndoAttr | undefined,
  ): boolean {
    const cursor = this.target.GetCursor();
    if (!cursor.HasMark() && !cursor.IsMultiSelection()) return this.ApplyCharacterItems(items);
    const tableMode = this.target.IsTableMode();
    const includeEmpty = tableMode || cursor.Start().compare(cursor.End()) !== 0;
    const ranges = GetMarkedCharacterRanges(cursor, tableMode).filter(
      /** Excludes caret-only boundaries while retaining selected empty paragraphs. @param range - Native paragraph span. @returns Whether the request should affect this paragraph. */
      (range) => range.start < range.end || (includeEmpty && range.node.Len() === 0),
    );
    if (ranges.length === 0) {
      this.ApplyPendingCharacterItems(items);
      this.target.GetDocShell().GetUndoManager().BreakUndoGrouping();
      this.target.NotifySelectionChanged();
      return false;
    }
    const actions: SwUndoAttr[] = [];
    const before = this.target.CaptureCursorState();
    this.ApplyPendingCharacterItems(items);
    const after = this.target.CaptureCursorState();
    let emptyItems: SfxItemSet | undefined;
    try {
      for (const range of ranges) {
        if (range.start === range.end) {
          // Empty paragraphs have no text fragment. Store the requested items
          // on the node so the first character inherits them after navigation.
          if (
            items.every(
              /** Avoids a redundant history entry for an already formatted blank cell. @param item - Requested item. @returns Whether already directly set. */
              (item) => range.node.GetpSwAttrSet()?.GetItemIfSet(item.Which(), false)?.equals(item),
            )
          )
            continue;
          if (!emptyItems) {
            emptyItems = new SfxItemSet(
              this.target.GetDoc().GetAttrPool(),
              WRITER_CHARACTER_WHICH_RANGES,
            );
            for (const item of items) emptyItems.Put(item);
          }
          actions.push(MakeCharacterFormattingUndo(range, emptyItems, before, after));
        } else {
          const action = createAction(range, before, after);
          if (action) actions.push(action);
        }
      }
    } finally {
      emptyItems?.Dispose();
      before.pendingCharacterItems.Dispose();
      after.pendingCharacterItems.Dispose();
    }
    if (actions.length === 0) return false;
    if (actions.length === 1) return this.target.ApplyAction(actions[0] as SwUndoAttr);
    const action = new SfxListUndoAction<SwUndoRedoContext>("Character Formatting");
    for (const child of actions) action.AddAction(child);
    return this.target.ApplyAction(action);
  }

  /** Compares the full selection with a native adjustment slot. @param alignment - Connected toolbar command. @returns Checked state or undefined for a mixed selection. */
  public IsParagraphAlignment(alignment: WriterParagraphAlignment): boolean | undefined {
    const item = this.GetUniformParagraphItem(
      /** Reads the full adjustment including last-line settings. @param paragraph - Selected text node. @returns Effective item. */
      (paragraph) => paragraph.GetAttr(RES_PARATR_ADJUST) as SvxAdjustItem,
    );
    return item && item.GetAdjust() === paragraphAdjustments[alignment];
  }

  /** Applies paragraph alignment to all selected paragraphs in one history entry. @param alignment - Next alignment. @returns Whether changed. */
  public SetParagraphAlignment(alignment: WriterParagraphAlignment): boolean {
    return this.SetParagraphItem(
      new SvxAdjustItem(paragraphAdjustments[alignment], RES_PARATR_ADJUST),
    );
  }

  /** Executes Writer's context-sensitive text indent command. @param increase - Direction. @param modulus - Snap to the document tab grid. @returns Whether changed. */
  public ChangeParagraphIndent(increase: boolean, modulus = true): boolean {
    const paragraph = this.target.GetActiveParagraph();
    if (paragraph.GetListKind() !== "none") return this.target.NumUpDown(increase);
    return this.target.MoveLeftMargin(increase, modulus);
  }

  /** Reports whether the text indent command has an available transition. @param increase - Direction. @returns Whether enabled. */
  public CanChangeParagraphIndent(increase: boolean): boolean {
    const paragraph = this.target.GetActiveParagraph();
    if (paragraph.GetListKind() !== "none") return this.target.CanNumUpDown(increase);
    return this.target.IsMoveLeftMargin(increase);
  }

  /** Returns the active paragraph for command state. @returns Active text node. */
  public GetActiveParagraph(): SwTextNode {
    return this.target.GetActiveParagraph();
  }

  /** Returns pending character attributes for command state. @returns Attribute copy. */
  public GetPendingCharacterAttributes(): WriterCharacterAttributes {
    return projectWriterCharacterAttributes(this.target.GetPendingCharacterItems());
  }

  /** Returns the device-resolved default font. @returns Font family. */
  public GetDefaultFontFamily(): string {
    return this.target.GetDefaultFontFamily();
  }

  /** Returns the effective paragraph font height. @returns Font height in points. */
  public GetDefaultFontSizePt(): number {
    return this.target.GetDefaultFontSizePt();
  }

  /** Reads the comment of the next history action. @param redo - Read the redo stack. @returns Active action description. */
  public GetHistoryComment(redo: boolean): string | undefined {
    const manager = this.target.GetDoc().GetUndoManager();
    return (redo ? manager.GetRedoAction() : manager.GetUndoAction())?.GetComment();
  }
  /** Returns whether undo is available. @returns Availability. */
  public CanUndo(): boolean {
    return this.target.GetDocShell().GetUndoManager().GetUndoActionCount() > 0;
  }

  /** Returns whether redo is available. @returns Availability. */
  public CanRedo(): boolean {
    return this.target.GetDocShell().GetUndoManager().GetRedoActionCount() > 0;
  }

  /** Restores the previous Writer history state through cursor-owning SwWrtShell. @returns Whether navigation occurred. */
  public Undo(): boolean {
    return this.target.Undo();
  }

  /** Restores the following Writer history state through cursor-owning SwWrtShell. @returns Whether navigation occurred. */
  public Redo(): boolean {
    return this.target.Redo();
  }
  /** Applies or removes numbering over every selected native paragraph. @param kind - Requested list kind. @returns Whether a command changed list state. */
  public SetParagraphListKind(kind: WriterParagraphListKind): boolean {
    if (!isWriterParagraphListKind(kind))
      throw new Error("Unsupported Writer paragraph list kind: " + kind);
    if (!this.CanFormatCharacters()) return false;
    const doc = this.target.GetDoc(),
      range = this.target.GetCursor();
    if (kind === "none") {
      const changed = this.target.DelNumRules();
      if (changed) this.target.SetInFrontOfLabel(false);
      return changed;
    }
    if (this.GetListKind() === kind) return false;
    const listId = { value: "" },
      point = range.GetPoint(),
      previous = doc.SearchNumRule(point, false, kind === "numbered", false, 0, listId);
    if (previous) return this.target.SetCurNumRule(previous, false, listId.value, true);
    const rule = doc.GetDocumentListsManager().CreateAutomaticNumRule(kind);
    const node = point.GetNode();
    const prefixes = new Map<SwTextNode, string>();
    for (const selection of range.GetRingContainer()) {
      for (
        let index = selection.Start().GetNodeIndex();
        index <= selection.End().GetNodeIndex();
        index++
      ) {
        const paragraph = doc.GetNodes().at(index);
        if (!(paragraph instanceof SwTextNode)) continue;
        const prefix = /^[ \t]+/u.exec(paragraph.GetText())?.[0];
        if (prefix) prefixes.set(paragraph, prefix);
      }
    }
    if (node instanceof SwTextNode) {
      let delta =
        node.GetAdditionalIndentForStartingNewList() +
        this.target.GetLayout().GetWidthOfLeadingTabs(node, prefixes.get(node)?.length ?? 0);
      if (delta !== 0) {
        // Switching list families already includes the old marker's offset.
        if (node.GetNumRule()) {
          const format = rule.Get(Math.max(0, Math.min(9, node.GetActualListLevel())));
          delta -= format.GetIndentAt() + format.GetFirstLineIndent();
        }
        rule.ChangeIndent(delta);
      }
    }
    const undo = doc.GetUndoManager();
    if (prefixes.size) undo.EnterListAction("Numbering");
    try {
      for (const [paragraph, prefix] of prefixes) {
        const before = this.target.CaptureCursorState();
        const action = new SwUndoDelete(paragraph, 0, prefix, "delete", undefined, before, before);
        before.pendingCharacterItems.Dispose();
        this.target.ApplyAction(
          action,
          false,
          /** Keep the registered selection ring while deleting the paragraph prefix. @returns Nothing. */ () => {
            action.DeleteTextRange();
            const after = this.target.CaptureCursorState();
            action.SetAfterDelete(after);
            after.pendingCharacterItems.Dispose();
          },
        );
      }
      // CreateAutomaticNumRule has already registered the fresh rule and its default list.
      return this.target.SetCurNumRule(rule, false, rule.GetDefaultListId(), true);
    } finally {
      if (prefixes.size) undo.LeaveListAction();
    }
  }

  /** Continues the nearest native list through the inherited core rule command and rule-sensitive restart actions. @returns Whether selected list state changed. */
  public ContinueNumbering(): boolean {
    if (!this.CanFormatCharacters()) return false;
    const doc = this.target.GetDoc(),
      range = this.target.GetCursor(),
      listId = { value: "" },
      rule = this.target.SearchNumRule(true, listId) ?? this.target.SearchNumRule(false, listId);
    if (rule === undefined) return false;
    let changed = false;
    for (const selected of range.GetRingContainer())
      for (
        let index = selected.Start().GetNodeIndex();
        index <= selected.End().GetNodeIndex();
        index++
      ) {
        const node = doc.GetNodes().at(index);
        if (node instanceof SwTextNode)
          changed ||=
            node.GetNumRule() !== rule ||
            node.GetListId() !== listId.value ||
            !node.IsCountedInList();
      }
    if (!changed) return false;
    const undo = doc.GetUndoManager();
    undo.EnterListAction("Continue Numbering");
    try {
      for (const selected of range.GetRingContainer())
        for (
          let index = selected.Start().GetNodeIndex();
          index <= selected.End().GetNodeIndex();
          index++
        ) {
          const node = doc.GetNodes().at(index);
          if (!(node instanceof SwTextNode)) continue;
          const position = new SwPosition(node),
            paragraph = new SwPaM(position);
          try {
            if (this.target.IsNumRuleStart(paragraph) && node.GetNumRule() !== rule)
              this.target.SetNumRuleStart(false, paragraph);
          } finally {
            paragraph.Dispose();
            position.Dispose();
          }
        }
      return this.target.SetCurNumRule(rule, false, listId.value);
    } finally {
      undo.LeaveListAction();
    }
  }

  /** Returns the native selection list family. @returns Current list kind. */
  public GetListKind(): WriterParagraphListKind {
    if (this.target.SelectionHasNumber()) return "numbered";
    if (this.target.SelectionHasBullet()) return "bullet";
    return "none";
  }

  /** Reports native continuation availability independently of the active paragraph's list kind. @returns Whether an earlier list was found. */
  public CanContinueNumbering(): boolean {
    if (!this.CanFormatCharacters()) return false;
    const listId = { value: "" };
    return (
      (this.target.SearchNumRule(true, listId) ?? this.target.SearchNumRule(false, listId)) !==
      undefined
    );
  }
}
